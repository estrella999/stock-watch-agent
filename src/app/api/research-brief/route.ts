import { NextResponse } from "next/server";
import {
  generateResearchBrief,
  type BriefGenerationInput,
} from "@/services/researchBriefGenerator";

/**
 * POST /api/research-brief
 *
 * Server-side endpoint for Research Brief generation.
 * The Anthropic API key and SDK never leave the server.
 * The client sends the generation input; the server returns the brief or an error.
 */
export async function POST(request: Request) {
  try {
    const input: BriefGenerationInput = await request.json();

    // Basic input validation
    if (!input.ticker || typeof input.risk_score !== "number") {
      return NextResponse.json(
        { brief: null, source: "failed", errors: ["Invalid input: missing ticker or risk_score"] },
        { status: 400 }
      );
    }

    const result = await generateResearchBrief(input);

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { brief: null, source: "failed", errors: [message] },
      { status: 500 }
    );
  }
}
