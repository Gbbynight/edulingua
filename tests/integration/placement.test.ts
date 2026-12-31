import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

let db: DB;
let svc: typeof import("@/server/services/placement.service");
const ids: Record<string, string> = {};
let classId: string;
let attemptId: string;

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/placement.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
  const c = await db.execute(sql`select id from classes where teacher_id = ${ids["gv.lananh"]} limit 1`);
  classId = (c.rows[0] as { id: string }).id;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

const S = () => ids["hs.minhanh"];

describe("Kiểm tra đầu vào", () => {
  it("bắt đầu: đề có đủ kỹ năng, từ vựng sinh từ từ điển; mở lại thì tiếp tục bài dở", async () => {
    const a = await svc.startPlacement(db, S());
    attemptId = a.id;
    expect(a.resumed).toBe(false);
    expect((await svc.startPlacement(db, S())).id).toBe(attemptId);
    const v = await svc.getPlacementView(db, S(), attemptId);
    const skills = new Set(v.items.map((i) => i.skill));
    for (const s of ["VOCABULARY", "GRAMMAR", "READING", "LISTENING", "PRONUNCIATION", "WRITING"]) expect(skills).toContain(s);
    expect(v.items.filter((i) => i.id.startsWith("v-"))).toHaveLength(12); // 3 câu × A1–B2 sinh từ từ điển (+ câu từ vựng của đề HSG)
    expect(v.groups.some((g) => g.isListening)).toBe(true);
  });

  it("học sinh nhận đề không có đáp án, lời giải, lời thoại; người khác không mở được", async () => {
    const v = await svc.getPlacementView(db, S(), attemptId);
    const json = JSON.stringify(v);
    expect(json).not.toContain("correctIndex");
    expect(json).not.toContain("accepted");
    expect(json).not.toContain("explanationVi");
    expect(json).not.toContain("transcript");
    expect(v).not.toHaveProperty("profile");
    await expect(svc.getPlacementView(db, ids["hs.baokhang"], attemptId)).rejects.toMatchObject({ status: 404 });
    await expect(svc.submitPlacement(db, ids["hs.baokhang"], attemptId, { answers: {} })).rejects.toMatchObject({ status: 404 });
  });

  it("bài nghe: giới hạn số lượt do máy chủ đếm", async () => {
    const v = await svc.getPlacementView(db, S(), attemptId);
    const g = v.groups.find((x) => x.isListening)!;
    const first = await svc.registerPlacementListen(db, S(), attemptId, g.id);
    expect(first.playsUsed).toBe(1);
    expect(first.ttsText).toBeTruthy();
    await svc.registerPlacementListen(db, S(), attemptId, g.id);
    await expect(svc.registerPlacementListen(db, S(), attemptId, g.id)).rejects.toMatchObject({ status: 409, code: "NO_PLAYS_LEFT" });
  });

  it("nộp bài: chấm ở máy chủ, bỏ qua phần nghe theo yêu cầu, ghi hoạt động; nộp lần 2 → 409", async () => {
    const raw = await db.execute(sql`select test from placement_attempts where id = ${attemptId}`);
    const test = (raw.rows[0] as { test: { items: { id: string; skill: string; kind: string; answer: { correctIndex?: number; accepted?: string[] } }[] } }).test;
    // Làm đúng toàn bộ phần Ngữ pháp, bỏ trống phần còn lại
    const answers: Record<string, number | string> = {};
    for (const i of test.items.filter((x) => x.skill === "GRAMMAR")) answers[i.id] = i.kind === "MCQ" ? i.answer.correctIndex! : i.answer.accepted![0];
    const r = await svc.submitPlacement(db, S(), attemptId, { answers: { ...answers, bogus: 1 }, skipped: ["LISTENING", "GRAMMAR"], durationSeconds: 900 });
    const by = Object.fromEntries(r.profile.skills.map((s) => [s.skill, s]));
    expect(by.GRAMMAR.percent).toBe(100); // chỉ được bỏ qua phần Nghe
    expect(by.LISTENING).toBeUndefined();
    expect(r.profile.skipped).toEqual(["LISTENING"]);
    expect(by.READING.percent).toBe(0);
    expect(r.profile.focus).toContain("READING");
    expect(r.profile.focus).not.toContain("GRAMMAR");
    await expect(svc.submitPlacement(db, S(), attemptId, { answers: {} })).rejects.toMatchObject({ status: 409 });
    const act = await db.execute(sql`select module from learning_activities where user_id = ${S()} and kind = 'placement.submit'`);
    expect(act.rows).toEqual([{ module: "PLACEMENT" }]);
    const v = await svc.getPlacementView(db, S(), attemptId);
    expect(v.profile).toBeTruthy();
    expect(JSON.stringify(v.results)).toContain("explanationVi"); // lời giải có SAU khi nộp
  });

  it("giáo viên xem hồ sơ lớp mình; lớp người khác → 404", async () => {
    const rows = await svc.classPlacementProfiles(db, ids["gv.lananh"], classId);
    const me = rows.find((x) => x.studentId === S())!;
    expect(me.profile?.skills.find((s) => s.skill === "GRAMMAR")?.percent).toBe(100);
    expect(rows.filter((x) => x.profile === null).length).toBe(rows.length - 1);
    await expect(svc.classPlacementProfiles(db, ids["gv.quanghuy"], classId)).rejects.toMatchObject({ status: 404 });
  });

  it("làm lại: tạo bài mới, hồ sơ mới nhất dùng bài nộp gần nhất", async () => {
    const again = await svc.startPlacement(db, S());
    expect(again.id).not.toBe(attemptId);
    expect((await svc.latestProfile(db, S()))?.id).toBe(attemptId);
    expect(await svc.listPlacements(db, S())).toHaveLength(2);
  });
});

it("khi thiếu đề mặc định, đề dự phòng không lấy từ nhánh Ôn thi vào 10 THPT", async () => {
  const { importExam } = await import("@/server/services/exam-import.service");
  await importExam(db, JSON.parse(readFileSync("content/vao10/V10-BD01.json", "utf8")), ids["admin"]);
  await db.execute(sql`update exam_sets set code = code || 'X' where code in ('HSG6-01', 'HSG8-01')`);
  // Khối 10 gần V10-BD01 nhất, nhưng vẫn phải lấy đề HSG lớp 8
  expect((await svc.buildPlacementTest(db, 10, "seed")).code).toBe("HSG8-01X");
});
