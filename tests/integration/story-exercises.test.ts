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

describe("Đồng bộ trạng thái đọc & thời gian đọc", () => {
  it("lỗi cũ: nộp bài tập mà chưa nghe/ghi âm → trước đây hiện “Chưa mở truyện”; nay có dòng tiến độ “đã mở”", async () => {
    const r = await db.execute(sql`select opened_at is not null opened, total_sentences from story_progress p join stories s on s.id = p.story_id where p.user_id = ${ids["hs.minhanh"]} and s.slug = 'the-clever-crow'`);
    expect(r.rows[0]).toMatchObject({ opened: true });
    expect((r.rows[0] as { total_sentences: number }).total_sentences).toBeGreaterThan(5);
  });

  it("thời gian đọc: chỉ cộng tối đa 60 giây/lần và không vượt thời gian thực đã trôi qua", async () => {
    const st = await import("@/server/services/story.service");
    const t0 = new Date("2026-12-16T08:00:00Z");
    const a = await st.addReadingTime(db, ids["hs.minhanh"], "the-windmill-dream", 30, t0);
    expect(a.added).toBe(30); // lần đầu: tối đa 60
    const b = await st.addReadingTime(db, ids["hs.minhanh"], "the-windmill-dream", 30, new Date(t0.getTime() + 5000));
    expect(b.added).toBe(5); // gửi dồn dập → chỉ tính 5 giây thực
    const c = await st.addReadingTime(db, ids["hs.minhanh"], "the-windmill-dream", 120, new Date(t0.getTime() + 600_000));
    expect(c).toMatchObject({ added: 60, total: 95 });
  });
});

describe("Giáo viên – kết quả đọc truyện của lớp", () => {
  it("bảng kết quả lớp: chỉ học sinh trong lớp; giáo viên khác 404", async () => {
    await svc.submitStoryExercises(db, ids["hs.baokhang"], "the-clever-crow", { answers: { c1: 1 }, retellText: RETELL }); // HS không thuộc lớp
    const r = await svc.classStoryReport(db, ids["gv.lananh"], classId);
    expect(r.students.map((s) => s.fullName)).toEqual(["Lê Minh Anh"]);
    const crow = r.stories.find((s) => s.slug === "the-clever-crow")!;
    expect(r.students[0].stories[crow.id]).toMatchObject({
      // v0.8.5: đã nộp bài tập (dù chưa xem/nghe truyện) → "Đang học"; 5 trạng thái tách riêng
      status: "IN_PROGRESS", statusVi: "Đang học", attempts: 1, improvement: null, completed: false,
      stages: { opened: true, exercises: { available: true, done: true }, listened: { count: 0 } },
      latest: { score: 8, maxScore: 9, hasRetell: true, reviewed: false, comprehension: { correct: 5, total: 5 }, vocabulary: { correct: 3, total: 4 } },
      best: { score: 8, maxScore: 9 },
    });
    const green = r.stories.find((s) => s.slug === "green-eco-market")!;
    expect(r.students[0].stories[green.id]).toMatchObject({ status: "NOT_STARTED", attempts: 0, latest: null, secondsSpent: 0 });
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

    const rubric = { content: 4, vocabulary: 3, grammar: 3, coherence: 2 };
    const rv = await svc.reviewStoryAttempt(db, T(), classId, d.attempts[0].id, { rubric, comment: "Kể rõ ràng, cần thêm từ nối." });
    expect(rv).toMatchObject({ teacherRubric: rubric, rubricTotal: 12, teacherRating: 4, reviewerName: "Nguyễn Lan Anh" });
    await expect(svc.reviewStoryAttempt(db, T2(), classId, d.attempts[0].id, { rubric })).rejects.toMatchObject({ status: 404 });
    // Sửa nhận xét: lưu lại, nhật ký ghi “review_update” kèm rubric cũ
    const rv2 = await svc.reviewStoryAttempt(db, T(), classId, d.attempts[0].id, { rubric: { ...rubric, coherence: 3 }, comment: "Đã tiến bộ về từ nối." });
    expect(rv2).toMatchObject({ rubricTotal: 13, teacherComment: "Đã tiến bộ về từ nối." });
    const upd = await db.execute(sql`select action from audit_logs where action like 'story.review%' order by created_at`);
    expect(upd.rows.map((x) => (x as { action: string }).action)).toEqual(["story.review", "story.review_update"]);
    const mine = await svc.getStoryExercises(db, ids["hs.minhanh"], "the-clever-crow");
    expect(mine.attempts[0]).toMatchObject({ rubricTotal: 13, teacherComment: "Đã tiến bộ về từ nối." });
  });

  it("tiến bộ qua các lần làm & xuất Excel số liệu thật", async () => {
    await svc.submitStoryExercises(db, ids["hs.minhanh"], "the-clever-crow", { answers: { c1: 1, c2: 2, c3: 0, c4: 3, c5: 1, v1: 1, v2: "reach", v3: 2, v4: "up" }, retellText: RETELL });
    const r = await svc.classStoryReport(db, ids["gv.lananh"], classId);
    const crow = r.stories.find((s) => s.slug === "the-clever-crow")!;
    const c = r.students[0].stories[crow.id];
    expect(c).toMatchObject({ attempts: 2, best: { score: 9 }, latest: { score: 9 } });
    expect(c.improvement).toBe(11); // 89% → 100%
    expect(c.pronunciation).toBeNull(); // bản ghi chưa được chấm thật → không có điểm phát âm
    const ExcelJS = (await import("exceljs")).default;
    const { buffer } = await svc.exportClassStoryReport(db, T(), classId);
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buffer as never);
    const ws = wb.getWorksheet("Kết quả đọc truyện")!;
    expect(ws.getRow(4).getCell(1).value).toBe("Học sinh");
    const rows: unknown[][] = [];
    ws.eachRow((row, n) => n > 4 && rows.push(row.values as unknown[]));
    const crowRow = rows.find((v) => v[2] === "The Clever Crow")!;
    expect(crowRow[1]).toBe("Lê Minh Anh");
    expect(crowRow[7]).toBe("Đã nộp"); // Bài tập
    expect(crowRow[8]).toBe("Chưa"); // Hoàn thành (chưa xem/nghe hết truyện)
    expect(crowRow[10]).toBe(2); // Số lần làm bài
    expect(crowRow[11]).toBe("5/5");
    expect(crowRow[14]).toBe("9/9");
    expect(crowRow[17]).toBe("Chưa chấm");
    expect(String(crowRow[22])).toContain("tiến bộ về từ nối");
    await expect(svc.exportClassStoryReport(db, T2(), classId)).rejects.toMatchObject({ status: 404 });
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
    expect(left.rows[0]).toEqual({ audio: 0, text: 3 });
  });
});
