import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { getDb } from "@/server/db/client";
import { jsonError } from "@/server/http";
import { audit } from "@/server/services/audit";
import { purgeExpiredRecordings } from "@/server/services/pronunciation-core";
import { purgeExpiredTalks, purgeStaleTalkParts } from "@/server/services/discover.service";
import { purgeExamRecordings } from "@/server/services/teacher-exam-assign.service";
import { purgeStaleExamParts } from "@/server/services/teacher-exam.service";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Lịch xóa bản ghi âm quá hạn (v0.8.11) – Vercel Cron gọi mỗi ngày (vercel.json), kèm `Authorization: Bearer <CRON_SECRET>`.
 * Không có phiên đăng nhập: CHỈ chấp nhận đúng khóa CRON_SECRET (đặt trên Vercel, phía máy chủ). Chưa đặt khóa → từ chối, không xóa gì.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return jsonError(503, "CRON_NOT_CONFIGURED", "Chưa đặt CRON_SECRET – lịch xóa bản ghi quá hạn chưa bật.");
  const got = Buffer.from(req.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  if (got.length !== want.length || !timingSafeEqual(got, want)) return jsonError(401, "UNAUTHORIZED", "Sai khóa lịch chạy.");
  const db = getDb();
  const r = { ...(await purgeExpiredRecordings(db)), talkParts: await purgeStaleTalkParts(), talks: await purgeExpiredTalks(db), examParts: await purgeStaleExamParts(), examSpeaking: await purgeExamRecordings(db) };
  await audit(db, { action: "recordings.purge", subject: "cron", meta: r });
  return NextResponse.json({ ok: true, ...r });
}
