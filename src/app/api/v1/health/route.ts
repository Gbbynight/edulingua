import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDb, getPool } from "@/server/db/client";
import { storageStatus } from "@/server/storage";
import pkg from "../../../../../package.json";

export const dynamic = "force-dynamic";

// true cho tới khi phiên bản máy chủ này đã phục vụ một yêu cầu (phát hiện "khởi động lạnh")
let firstRequest = true;

/** Vùng của CSDL suy từ tên máy chủ Supabase (aws-0-ap-southeast-1.pooler.supabase.com → ap-southeast-1). */
function dbRegion(): string | null {
  try {
    const host = new URL(process.env.DATABASE_URL ?? "").hostname;
    return host.match(/aws-\d+-([a-z0-9-]+)\.pooler\.supabase\.com$/)?.[1] ?? (host === "localhost" || host === "127.0.0.1" ? "local" : null);
  } catch {
    return null;
  }
}

/** Đo chi tiết: thời gian lấy kết nối (gồm mở kết nối mới nếu chưa có) và 3 lượt đi–về liên tiếp. */
async function measure() {
  const pool = getPool();
  const idleBefore = pool.idleCount;
  const t0 = performance.now();
  const client = await pool.connect();
  const acquireMs = Math.round(performance.now() - t0);
  const roundTripsMs: number[] = [];
  try {
    for (let i = 0; i < 3; i++) {
      const t = performance.now();
      await client.query("select 1");
      roundTripsMs.push(Math.round(performance.now() - t));
    }
  } finally {
    client.release();
  }
  return { reusedConnection: idleBefore > 0, acquireMs, roundTripsMs, poolSize: pool.totalCount };
}

export async function GET(req: Request) {
  const cold = firstRequest;
  firstRequest = false;
  const started = Date.now();
  try {
    await getDb().execute(sql`select 1`);
    const base = {
      status: "ok",
      db: "ok",
      dbLatencyMs: Date.now() - started,
      version: pkg.version,
      storage: { driver: storageStatus().driver, ok: storageStatus().ok },
      ai: {
        llm: process.env.AI_LLM_PROVIDER && process.env.AI_LLM_API_KEY ? "configured" : "not_configured",
        speech: process.env.AI_SPEECH_PROVIDER && process.env.AI_SPEECH_API_KEY ? "configured" : "not_configured",
        translator: process.env.AI_TRANSLATOR_PROVIDER && process.env.AI_TRANSLATOR_API_KEY ? "configured" : "not_configured",
      },
      // v0.8.8: CSDL đã có bảng mốc thời gian & bản dịch (migration 0009) chưa – chưa có thì trang đọc vẫn chạy (tô theo câu, không bản dịch)
      schema: { storySync: Boolean(((await getDb().execute(sql`select to_regclass('public.story_translations')::text as t`)).rows[0] as { t: string | null }).t) },
    };
    if (new URL(req.url).searchParams.get("detail") !== "1") return NextResponse.json(base);
    // Chỉ thông tin kỹ thuật không nhạy cảm: phiên bản, commit, vùng – không lộ địa chỉ/mật khẩu CSDL
    return NextResponse.json({
      ...base,
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
      functionRegion: process.env.VERCEL_REGION ?? null,
      dbRegion: dbRegion(),
      coldStart: cold,
      timing: await measure(),
    });
  } catch {
    return NextResponse.json({ status: "degraded", db: "unreachable", version: pkg.version }, { status: 503 });
  }
}
