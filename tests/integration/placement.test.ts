import { afterAll, beforeAll, describe, expect, it } from "vitest";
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
type Item = { id: string; skill: string; kind: string; grade: number; answer: { correctIndex?: number; accepted?: string[] } };
const testOf = async (id: string) => ((await db.execute(sql`select test from placement_attempts where id = ${id}`)).rows[0] as { test: { form: string; stages: { grade: number }[]; items: Item[] } }).test;
/** Làm một chặng: đúng hết nếu lớp của chặng ≤ level, còn lại bỏ trống. */
async function doStage(user: string, id: string, stage: number, level: number, skipped?: ("LISTENING" | "GRAMMAR")[]) {
  const t = await testOf(id);
  const g = t.stages.at(-1)!.grade;
  const answers = g <= level ? Object.fromEntries(t.items.filter((i) => i.grade === g).map((i) => [i.id, i.kind === "MCQ" ? i.answer.correctIndex! : i.answer.accepted![0]])) : {};
  return svc.submitPlacement(db, user, id, { stage, answers: { ...answers, bogus: 1 }, skipped, durationSeconds: 600 });
}

describe("Kiểm tra đầu vào", () => {
  it("bắt đầu: chặng của lớp đang học, 18 câu đủ kỹ năng; mở lại thì tiếp tục bài dở", async () => {
    await db.execute(sql`update users set grade = 7 where id = ${S()}`);
    const a = await svc.startPlacement(db, S());
    attemptId = a.id;
    expect(a.resumed).toBe(false);
    expect(await svc.startPlacement(db, S())).toEqual({ id: attemptId, resumed: true });
    const v = await svc.getPlacementView(db, S(), attemptId);
    expect(v.stage).toBe(1);
    expect(v.items).toHaveLength(18);
    expect(new Set(v.items.map((i) => i.skill))).toEqual(new Set(["VOCABULARY", "GRAMMAR", "READING", "LISTENING", "PRONUNCIATION", "WRITING"]));
    expect((await testOf(attemptId)).items.every((i) => i.grade === 7)).toBe(true);
  });

  it("học sinh nhận đề không có đáp án, lời giải, lời thoại; người khác không mở được", async () => {
    const v = await svc.getPlacementView(db, S(), attemptId);
    const json = JSON.stringify(v);
    for (const k of ["correctIndex", "accepted", "explanationVi", "transcript"]) expect(json).not.toContain(k);
    expect(v).not.toHaveProperty("profile");
    await expect(svc.getPlacementView(db, ids["hs.baokhang"], attemptId)).rejects.toMatchObject({ status: 404 });
    await expect(svc.submitPlacement(db, ids["hs.baokhang"], attemptId, { stage: 1, answers: {} })).rejects.toMatchObject({ status: 404 });
  });

  it("bài nghe: phát file tiếng, giới hạn số lượt do máy chủ đếm", async () => {
    const g = (await svc.getPlacementView(db, S(), attemptId)).groups.find((x) => x.isListening)!;
    const first = await svc.registerPlacementListen(db, S(), attemptId, g.id);
    expect(first).toMatchObject({ playsUsed: 1, audioUrl: "/audio/placement/P7A.mp3" });
    expect(first.ttsText).toBeFalsy();
    await svc.registerPlacementListen(db, S(), attemptId, g.id);
    await expect(svc.registerPlacementListen(db, S(), attemptId, g.id)).rejects.toMatchObject({ status: 409, code: "NO_PLAYS_LEFT" });
  });

  it("nộp chặng 1 đạt → chặng 2 lớp trên; nộp lại chặng cũ → 409; chặng 2 chưa đạt → mức lớp 7", async () => {
    expect(await doStage(S(), attemptId, 1, 7, ["LISTENING", "GRAMMAR"])).toEqual({ id: attemptId, done: false, stage: 2 });
    await expect(svc.submitPlacement(db, S(), attemptId, { stage: 1, answers: {} })).rejects.toMatchObject({ status: 409, code: "STALE_STAGE" });
    const v = await svc.getPlacementView(db, S(), attemptId);
    expect(v.stage).toBe(2);
    expect(v.items).toHaveLength(18);
    expect(v.items.every((i) => i.id.startsWith("p8A"))).toBe(true);
    expect(JSON.stringify(v)).not.toContain("passed"); // không lộ kết quả giữa chừng

    const r = await doStage(S(), attemptId, 2, 7);
    if (!r.done) throw new Error("phải xong");
    expect(r.profile).toMatchObject({ gradeLevel: 7, ownGrade: 7, skipped: ["LISTENING"], correct: 15, total: 30 }); // chỉ được bỏ qua phần Nghe
    expect(r.profile.skills.find((s) => s.skill === "GRAMMAR")?.percent).toBe(100);
    await expect(svc.submitPlacement(db, S(), attemptId, { stage: 2, answers: {} })).rejects.toMatchObject({ status: 409 });
    const act = await db.execute(sql`select module, duration_seconds d from learning_activities where user_id = ${S()} and kind = 'placement.submit'`);
    expect(act.rows).toEqual([{ module: "PLACEMENT", d: 1200 }]);
    const done = await svc.getPlacementView(db, S(), attemptId);
    expect(done.stage).toBeNull();
    expect(JSON.stringify(done.results)).toContain("explanationVi"); // lời giải có SAU khi nộp
  });

  it("học sinh lớp 9 chỉ vững lớp 6 → xuống dần và kết luận mức 6", async () => {
    const U = ids["hs.baokhang"];
    await db.execute(sql`update users set grade = 9 where id = ${U}`);
    const { id } = await svc.startPlacement(db, U);
    for (const n of [1, 2, 3]) expect(await doStage(U, id, n, 6)).toMatchObject({ done: false, stage: n + 1 });
    const r = await doStage(U, id, 4, 6);
    expect(r).toMatchObject({ done: true, profile: { gradeLevel: 6, ownGrade: 9, correct: 18, total: 72 } });
  });

  it("bài dở của bản cũ được thay bằng bài mới, không nộp được bài cũ", async () => {
    const U = ids["hs.baokhang"];
    const old = await db.execute(sql`insert into placement_attempts (user_id, grade, source_code, test, answers) values (${U}, 9, 'HSG8-01', '{"groups":[],"items":[{"id":"x","skill":"GRAMMAR","kind":"MCQ","prompt":"?","options":["a","b"],"answer":{"correctIndex":0}}]}', '{"x":1}') returning id`);
    const id = (old.rows[0] as { id: string }).id;
    expect((await svc.getPlacementView(db, U, id)).stage).toBeNull();
    await expect(svc.submitPlacement(db, U, id, { stage: 1, answers: {} })).rejects.toMatchObject({ status: 409, code: "OLD_VERSION" });
    expect(await svc.startPlacement(db, U)).toEqual({ id, resumed: false });
    const v = await svc.getPlacementView(db, U, id);
    expect(v.stage).toBe(1);
    expect(v.items).toHaveLength(18);
    expect((await testOf(id)).form).toBe("B"); // đã làm đề A một lần
  });

  it("giáo viên xem hồ sơ lớp mình; lớp người khác → 404", async () => {
    const rows = await svc.classPlacementProfiles(db, ids["gv.lananh"], classId);
    const me = rows.find((x) => x.studentId === S())!;
    expect(me.profile?.skills.find((s) => s.skill === "GRAMMAR")?.percent).toBe(100);
    expect(rows.filter((x) => x.profile === null).length).toBe(rows.length - 1);
    await expect(svc.classPlacementProfiles(db, ids["gv.quanghuy"], classId)).rejects.toMatchObject({ status: 404 });
  });

  it("làm lại: tạo bài mới với đề còn lại, hồ sơ mới nhất dùng bài nộp gần nhất", async () => {
    const again = await svc.startPlacement(db, S());
    expect(again.id).not.toBe(attemptId);
    expect((await testOf(again.id)).form).toBe("B");
    expect((await svc.latestProfile(db, S()))?.id).toBe(attemptId);
    expect(await svc.listPlacements(db, S())).toHaveLength(2);
  });
});
