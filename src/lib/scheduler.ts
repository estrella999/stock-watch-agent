/**
 * Scheduler — node-cron wrapper with HMR-safe registration.
 *
 * - Guards against duplicate cron registration during dev HMR.
 * - Default mode: no automatic jobs. Only missions with frequency='hourly' get cron.
 * - Manual run is the primary demo path.
 */
import cron from "node-cron";

interface ScheduledJob {
  missionId: string;
  cronExpr: string;
  task: cron.ScheduledTask;
}

// Use global to survive HMR in dev
const globalRef = globalThis as typeof globalThis & {
  __scheduler_jobs?: Map<string, ScheduledJob>;
  __scheduler_initialized?: boolean;
};

function getJobs(): Map<string, ScheduledJob> {
  if (!globalRef.__scheduler_jobs) {
    globalRef.__scheduler_jobs = new Map();
  }
  return globalRef.__scheduler_jobs;
}

/** Initialize the scheduler. Safe to call multiple times (idempotent). */
export function initScheduler(): void {
  if (globalRef.__scheduler_initialized) return;
  globalRef.__scheduler_initialized = true;
  console.log("[Scheduler] Initialized (no automatic jobs by default)");
}

/**
 * Register a cron job for a mission.
 * Only call this for missions with frequency='hourly'.
 */
export function registerMissionCron(
  missionId: string,
  cronExpr: string,
  handler: () => Promise<void>
): void {
  const jobs = getJobs();

  // Prevent duplicate registration
  if (jobs.has(missionId)) {
    console.log(`[Scheduler] Job already registered for mission ${missionId}, skipping`);
    return;
  }

  if (!cron.validate(cronExpr)) {
    console.error(`[Scheduler] Invalid cron expression: ${cronExpr}`);
    return;
  }

  const task = cron.schedule(cronExpr, async () => {
    console.log(`[Scheduler] Running scheduled job for mission ${missionId}`);
    try {
      await handler();
    } catch (e) {
      console.error(`[Scheduler] Job failed for mission ${missionId}:`, e);
    }
  }, { scheduled: true });

  jobs.set(missionId, { missionId, cronExpr, task });
  console.log(`[Scheduler] Registered cron for mission ${missionId}: ${cronExpr}`);
}

/** Unregister a mission's cron job. */
export function unregisterMissionCron(missionId: string): void {
  const jobs = getJobs();
  const job = jobs.get(missionId);
  if (job) {
    job.task.stop();
    jobs.delete(missionId);
    console.log(`[Scheduler] Unregistered cron for mission ${missionId}`);
  }
}

/** Get status of all scheduled jobs. */
export function getSchedulerStatus(): {
  initialized: boolean;
  jobCount: number;
  jobs: Array<{ missionId: string; cronExpr: string }>;
} {
  const jobs = getJobs();
  return {
    initialized: !!globalRef.__scheduler_initialized,
    jobCount: jobs.size,
    jobs: Array.from(jobs.values()).map((j) => ({
      missionId: j.missionId,
      cronExpr: j.cronExpr,
    })),
  };
}

/** Stop all cron jobs. */
export function stopAll(): void {
  const jobs = getJobs();
  for (const job of jobs.values()) {
    job.task.stop();
  }
  jobs.clear();
  console.log("[Scheduler] All jobs stopped");
}
