import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { encodeWav } from "@/lib/wav";

let db: DB;
let svc: typeof import("@/server/services/story-exercise.service");
let dir: string;
let classId: string;
const ids: Record<string, string> = {};
const T = () => ({ id: ids["gv.lananh"], fullName: "Nguyễn Lan Anh" });
const T2 = () => ({ id: ids["gv.quanghuy"], fullName: "Trần Quang Huy" });
const wav = (sec = 2) => Buffer.from(encodeWav(new Float32Array(16000 * sec).fill(0.05)));
const RETELL = "A thirsty crow found a pitcher in a garden. The water was too low, so he dropped small stones into it. The water came up and he could drink. Little by little we can solve a big problem.";

beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "edulingua-ex-"));
  process.env.STORAGE_DIR = dir;
  process.env.RECORDING_ENCRYPTION_KEY = randomBytes(32).toString("hex");
  db = await freshDatabase();
  const st = await import("@/server/storage");
  st.setStorageDriver(null);
  svc = await import("@/server/services/story-exercise.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
  const c = await db.execute(sql`select id from classes where teacher_id = ${ids["gv.lananh"]} limit 1`);
  classId = (c.rows[0] as { id: string }).id;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
  await rm(dir, { recursive: true, force: true });
});

describe("Bài tập truyện – học sinh", () => {
  it("lấy bài tập không kèm đáp án", async () => {
    const r = await svc.getStoryExercises(db, ids["hs.minhanh"], "the-clever-crow");
    expect(r.exercises?.comprehension).toHaveLength(5);
    expect(JSON.stringify(r.exercises)).not.toMatch(/"answer"|"accepted"/);
    expect(r.attempts).toEqual([]);
  });

  it("nộp bài: chấm đọc hiểu + từ vựng, lưu kể lại (viết + ghi âm mã hóa), trả giải thích sau khi nộp", async () => {
    const r = await svc.submitStoryExercises(db, ids["hs.minhanh"], "the-clever-crow", { answers: { c1: 1, c2: 2, c3: 0, c4: 3, c5: 1, v1: 1, v2: "reach", v3: 0, v4: "up" }, retellText: RETELL, retellWav: wav() });
    expect(r.attempt).toMatchObject({ score: 8, maxScore: 9, hasRetellAudio: true, teacherRating: null });
    expect(r.explanations.c1).toContain("rain");
    const files = await readdir(path.join(dir, "recordings"));
    expect(files).toHaveLength(1);
    expect((await svc.ownRetellAudio(db, ids["hs.minhanh"], r.attempt.id)).subarray(0, 4).toString()).toBe("RIFF");
    await expect(svc.ownRetellAudio(db, ids["hs.baokhang"], r.attempt.id)).rejects.toMatchObject({ status: 404 });
  });

  it("phải có phần kể lại; bài viết quá ngắn bị từ chối; truyện chưa xuất bản không làm được", async () => {
    await expect(svc.submitStoryExercises(db, ids["hs.minhanh"], "the-clever-crow", { answers: {} })).rejects.toMatchObject({ status: 422 });
    await expect(svc.submitStoryExercises(db, ids["hs.minhanh"], "the-clever-crow", { answers: {}, retellText: "A crow." })).rejects.toMatchObject({ status: 422 });
    await db.execute(sql`update stories set status = 'IN_REVIEW' where slug = 'green-eco-market'`);
    await expect(svc.getStoryExercises(db, ids["hs.minhanh"], "green-eco-market")).rejects.toMatchObject({ status: 404 });
    await db.execute(sql`update stories set status = 'PUBLISHED' where slug = 'green-eco-market'`);
  });
});

describe("Giáo viên – kết quả đọc truyện của lớp", () => {
  it("bảng kết quả lớp: chỉ học sinh trong lớp; giáo viên khác 404", async () => {
    await svc.submitStoryExercises(db, ids["hs.baokhang"], "the-clever-crow", { answers: { c1: 1 }, retellText: RETELL }); // HS không thuộc lớp
    const r = await svc.classStoryReport(db, ids["gv.lananh"], classId);
    expect(r.students.map((s) => s.fullName)).toEqual(["Lê Minh Anh"]);
    const crow = r.stories.find((s) => s.slug === "the-clever-crow")!;
    expect(r.students[0].stories[crow.id]).toMatchObject({ attempts: 1, latest: { score: 8, maxScore: 9, hasRetell: true, reviewed: false } });
    await expect(svc.classStoryReport(db, ids["gv.quanghuy"], classId)).rejects.toMatchObject({ status: 404 });
  });

  it("xem chi tiết, nghe bản ghi (ghi nhật ký), nhận xét → học sinh thấy nhận xét", async () => {
    const st = await import("@/server/services/story.service");
    const rec = await st.saveRecording(db, ids["hs.minhanh"], "the-clever-crow", { sentenceIndex: 0, wav: wav(1) }, null);
    const d = await svc.studentStoryDetail(db, ids["gv.lananh"], classId, ids["hs.minhanh"], "the-clever-crow");
    expect(d.recordings).toHaveLength(1);
    expect(d.attempts[0].retellText).toContain("pitcher");
    const audio = await svc.teacherRecordingAudio(db, T(), classId, "reading", rec.id, "127.0.0.1");
    expect(audio.subarray(0, 4).toString()).toBe("RIFF");
    expect((await svc.teacherRecordingAudio(db, T(), classId, "retell", d.attempts[0].id)).subarray(0, 4).toString()).toBe("RIFF");
    await expect(svc.teacherRecordingAudio(db, T2(), classId, "reading", rec.id)).rejects.toMatchObject({ status: 404 });
    await expect(svc.studentStoryDetail(db, ids["gv.lananh"], classId, ids["hs.baokhang"], "the-clever-crow")).rejects.toMatchObject({ status: 404 });
    const log = await db.execute(sql`select count(*)::int n from audit_logs where action = 'recording.teacher_listen'`);
    expect(log.rows[0]).toEqual({ n: 2 });

    const rv = await svc.reviewStoryAttempt(db, T(), classId, d.attempts[0].id, { rating: 4, comment: "Kể rõ ràng, cần thêm từ nối." });
    expect(rv).toMatchObject({ teacherRating: 4, reviewerName: "Nguyễn Lan Anh" });
    await expect(svc.reviewStoryAttempt(db, T2(), classId, d.attempts[0].id, { rating: 1 })).rejects.toMatchObject({ status: 404 });
    const mine = await svc.getStoryExercises(db, ids["hs.minhanh"], "the-clever-crow");
    expect(mine.attempts[0]).toMatchObject({ teacherRating: 4, teacherComment: "Kể rõ ràng, cần thêm từ nối." });
  });

  it("học sinh xóa bản ghi kể lại; hết thời hạn lưu trữ thì xóa file nhưng giữ bài viết & điểm", async () => {
    const r = await svc.submitStoryExercises(db, ids["hs.minhanh"], "the-windmill-dream", { answers: {}, retellWav: wav() });
    await svc.deleteOwnRetellAudio(db, ids["hs.minhanh"], r.attempt.id);
    await expect(svc.ownRetellAudio(db, ids["hs.minhanh"], r.attempt.id)).rejects.toMatchObject({ status: 404 });
    await db.execute(sql`update story_exercise_attempts set created_at = now() - interval '400 days'`);
    const core = await import("@/server/services/pronunciation-core");
    const p = await core.purgeExpiredRecordings(db);
    expect(p.retell).toBe(1);
    const left = await db.execute(sql`select count(*) filter (where retell_audio_path is not null)::int audio, count(*) filter (where retell_text is not null)::int text from story_exercise_attempts`);
    expect(left.rows[0]).toEqual({ audio: 0, text: 2 });
  });
});
