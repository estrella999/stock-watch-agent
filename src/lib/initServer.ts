/**
 * Server initialization — called once when the Next.js server starts.
 *
 * Initializes:
 *   1. JSON file store (creates data/db.json if needed)
 *   2. Scheduler (no automatic jobs by default)
 *   3. Registers cron for any existing hourly missions
 *
 * Called from src/instrumentation.ts (Next.js instrumentation hook).
 */
import { missions, checkDbHealth } from "./db";
import { initScheduler, registerMissionCron } from "./scheduler";

const globalRef = globalThis as typeof globalThis & {
  __server_initialized?: boolean;
};

export function initServer(): void {
  if (globalRef.__server_initialized) return;
  globalRef.__server_initialized = true;

  console.log("[InitServer] Starting server initialization...");

  // 1. Initialize JSON file store
  try {
    const health = checkDbHealth();
    console.log(`[InitServer] Store ready (${health.storeType}). Records: ${JSON.stringify(health.recordCounts)}`);
  } catch (e) {
    console.error("[InitServer] Store initialization failed:", e);
    return;
  }

  // 2. Initialize scheduler
  initScheduler();

  // 3. Register cron for existing hourly missions
  try {
    const hourlyMissions = missions.findAll().filter(
      (m) => m.frequency === "hourly" && m.status === "active"
    );

    for (const mission of hourlyMissions) {
      registerMissionCron(mission.id, "0 * * * *", async () => {
        // Will be wired to pipeline runner in Phase 1a
        console.log(`[InitServer] Hourly run placeholder for mission ${mission.id}`);
      });
    }

    if (hourlyMissions.length > 0) {
      console.log(`[InitServer] Registered ${hourlyMissions.length} hourly mission(s)`);
    }
  } catch (e) {
    console.error("[InitServer] Failed to register existing missions:", e);
  }

  console.log("[InitServer] Server initialization complete.");
}
