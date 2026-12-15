import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/server/db/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const started = Date.now();
  try {
    await getDb().execute(sql`select 1`);
    return NextResponse.json({
      status: "ok",
      db: "ok",
      dbLatencyMs: Date.now() - started,
      ai: {
        llm: process.env.AI_LLM_PROVIDER && process.env.AI_LLM_API_KEY ? "configured" : "not_configured",
        speech: process.env.AI_SPEECH_PROVIDER && process.env.AI_SPEECH_API_KEY ? "configured" : "not_configured",
      },
    });
  } catch {
    return NextResponse.json({ status: "degraded", db: "unreachable" }, { status: 503 });
  }
}
