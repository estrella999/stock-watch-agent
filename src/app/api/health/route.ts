import { NextResponse } from "next/server";
import { checkDbHealth } from "@/lib/db";
import { getSchedulerStatus } from "@/lib/scheduler";
import { getProviderStatus } from "@/services/marketDataService";

/**
 * GET /api/health
 *
 * Returns status of all infrastructure components:
 *   - store: JSON file store health, record counts, limitations
 *   - scheduler: initialized, active cron jobs
 *   - marketData: provider name, auth status, availability, fallback
 */
export async function GET() {
  const store = checkDbHealth();
  const scheduler = getSchedulerStatus();
  const marketData = await getProviderStatus();

  const allOk = store.ok && scheduler.initialized;

  return NextResponse.json(
    {
      status: allOk ? "ok" : "degraded",
      timestamp: new Date().toISOString(),
      components: {
        store,
        scheduler,
        marketData,
      },
    },
    { status: allOk ? 200 : 503 }
  );
}
