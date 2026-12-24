import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

let db: DB;
let exam: typeof import("@/server/services/exam.service");
let dict: typeof import("@/server/services/dictionary.service");
let studentId: string;
let otherId: string;

async function idOf(email: string) {
  const r = await db.execute(sql`select id from users where email = ${email}`);
  return (r.rows[0] as { id: string }).id;
}

beforeAll(async () => {
  db = await freshDatabase();
  exam = await import("@/server/services/exam.service");
  dict = await import("@/server/services/dictionary.service");
  studentId = await idOf("hs.minhanh@edulingua.local");
  otherId = await idOf("hs.baokhang@edulingua.local");
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

describe("Ôn luyện HSG – lượt làm bài", () => {
  it("chỉ đề có câu hỏi & đã qua biên soạn mới làm được", async () => {
    const sets = await exam.listExamSetsForStudent(db, studentId);
    expect(sets.filter((s) => s.takeable).map((s) => s.code).sort()).toEqual(["HSG6-01", "HSG8-01"]);
    // Dạng bài suy ra từ câu hỏi: đề đủ 4 phần là "Bộ đề"; đề chưa có câu đoán theo tên
    const cat = Object.fromEntries(sets.map((s) => [s.code, s.category]));
    expect(cat["HSG6-01"]).toBe("BO_DE");
    expect(cat["HSG9-01"]).toBe("VIET");
    await expect(exam.startAttempt(db, studentId, "HSG9-02")).rejects.toMatchObject({ status: 409 });
    await expect(exam.startAttempt(db, studentId, "KHONG-CO")).rejects.toMatchObject({ status: 404 });
  });

  it("không lộ đáp án khi đang làm; tiếp tục đúng lượt cũ; hạn nộp do server đặt", async () => {
    const a = await exam.startAttempt(db, studentId, "HSG8-01");
    const again = await exam.startAttempt(db, studentId, "HSG8-01");
    expect(again).toEqual({ attemptId: a.attemptId, resumed: true });
    const view = await exam.getAttemptView(db, studentId, a.attemptId);
    expect(view.questions).toHaveLength(38);
    expect(view.groups.map((g) => g.part)).toEqual(["LISTENING", "LANGUAGE", "LANGUAGE", "LANGUAGE", "READING", "READING", "WRITING", "WRITING"]);
    for (const g of view.groups) expect(g).not.toHaveProperty("transcript");
    for (const q of view.questions) {
      expect(q).not.toHaveProperty("answer");
      expect(q).not.toHaveProperty("explanationVi");
    }
    const mins = (view.attempt.deadlineAt.getTime() - view.attempt.startedAt.getTime()) / 60000;
    expect(Math.round(mins)).toBe(90);
  });

  it("học sinh khác không xem/sửa/nộp được bài của mình (404)", async () => {
    const { attemptId } = await exam.startAttempt(db, studentId, "HSG8-01");
    await expect(exam.getAttemptView(db, otherId, attemptId)).rejects.toMatchObject({ status: 404 });
    await expect(exam.saveAnswers(db, otherId, attemptId, {})).rejects.toMatchObject({ status: 404 });
    await expect(exam.submitAttempt(db, otherId, attemptId)).rejects.toMatchObject({ status: 404 });
  });

  it("tự lưu, bỏ câu trả lời không hợp lệ, chấm đúng, kho câu sai, nộp lại an toàn", async () => {
    const { attemptId } = await exam.startAttempt(db, studentId, "HSG8-01");
    const view = await exam.getAttemptView(db, studentId, attemptId);
    const qs = view.questions;
    // Câu 1 đúng (B=1), câu 2 sai, câu 20 điền đúng (hoa thường), id lạ & chỉ số ngoài phạm vi bị bỏ qua
    const saved = await exam.saveAnswers(db, studentId, attemptId, { [qs[0].id]: 1, [qs[1].id]: 0, [qs[19].id]: " POLLUTION ", "khong-co": 1, [qs[2].id]: 9 });
    expect(saved.answered).toBe(3);
    const r = await exam.submitAttempt(db, studentId, attemptId);
    // 37 câu khách quan × 1đ + bài viết 5đ = 42; bài viết bỏ trống → không chờ chấm
    expect(r).toMatchObject({ score: 2, maxScore: 42, gradingStatus: "AUTO" });
    // Nộp lần 2 trả kết quả cũ, không chấm lại
    expect(await exam.submitAttempt(db, studentId, attemptId)).toMatchObject({ score: 2 });
    await expect(exam.saveAnswers(db, studentId, attemptId, { [qs[3].id]: 1 })).rejects.toMatchObject({ status: 409 });

    const after = await exam.getAttemptView(db, studentId, attemptId);
    expect(after.questions[0]).toHaveProperty("explanationVi");
    const mistakes = await exam.listMistakes(db, studentId);
    expect(mistakes).toHaveLength(35); // bài viết tự luận không vào kho câu sai

    // Lượt mới làm đúng câu 2 → câu 2 rời kho câu sai
    const second = await exam.startAttempt(db, studentId, "HSG8-01");
    expect(second.resumed).toBe(false);
    await exam.submitAttempt(db, studentId, second.attemptId, { [qs[1].id]: 2 });
    const left = await exam.listMistakes(db, studentId);
    expect(left.find((m) => m.questionId === qs[1].id)).toBeUndefined();
    expect(left.find((m) => m.questionId === qs[3].id)?.wrongCount).toBe(2);
  });

  it("hết giờ: không lưu được nữa, bài tự nộp với đáp án đã lưu", async () => {
    const { attemptId } = await exam.startAttempt(db, studentId, "HSG6-01");
    const v = await exam.getAttemptView(db, studentId, attemptId);
    await exam.saveAnswers(db, studentId, attemptId, { [v.questions[0].id]: 1 });
    await db.execute(sql`update exam_attempts set deadline_at = now() - interval '5 minutes' where id = ${attemptId}`);
    await expect(exam.saveAnswers(db, studentId, attemptId, { [v.questions[1].id]: 2 })).rejects.toMatchObject({ status: 409, code: "TIME_UP" });
    const done = await exam.getAttemptView(db, studentId, attemptId);
    expect(done.attempt.status).toBe("SUBMITTED");
    expect(done.attempt.autoSubmitted).toBe(true);
    expect(done.attempt.score).toBe(1);
  });
});

describe("Đề 4 phần: bài nghe & bài viết", () => {
  it("giới hạn 2 lượt nghe do server đếm; chỉ nhóm Nghe mới nghe được", async () => {
    const { attemptId } = await exam.startAttempt(db, otherId, "HSG6-01");
    const v = await exam.getAttemptView(db, otherId, attemptId);
    const listening = v.groups.find((g) => g.part === "LISTENING")!;
    const reading = v.groups.find((g) => g.part === "READING")!;
    const p1 = await exam.registerListen(db, otherId, attemptId, listening.id);
    expect(p1).toMatchObject({ playsUsed: 1, maxPlays: 2, audioUrl: null });
    expect(p1.ttsText).toContain("Green Valley School");
    expect((await exam.registerListen(db, otherId, attemptId, listening.id)).playsUsed).toBe(2);
    await expect(exam.registerListen(db, otherId, attemptId, listening.id)).rejects.toMatchObject({ status: 409, code: "NO_PLAYS_LEFT" });
    await expect(exam.registerListen(db, otherId, attemptId, reading.id)).rejects.toMatchObject({ status: 404 });
    await expect(exam.registerListen(db, studentId, attemptId, listening.id)).rejects.toMatchObject({ status: 404 });
    expect((await exam.getAttemptView(db, otherId, attemptId)).groups[0].playsUsed).toBe(2);
  });

  it("bài viết: chờ giáo viên chấm → giáo viên lớp chấm → tổng điểm cập nhật", async () => {
    const report = await import("@/server/services/report.service");
    const cls = await import("@/server/services/class.service");
    const teacher = await db.execute(sql`select id, full_name from users where email = 'gv.lananh@edulingua.local'`);
    const t = teacher.rows[0] as { id: string; full_name: string };
    const classId = (await cls.listTeacherClasses(db, t.id))[0].id;
    const { attemptId } = await exam.startAttempt(db, studentId, "HSG6-01");
    const v = await exam.getAttemptView(db, studentId, attemptId);
    const essay = v.questions.find((q) => q.type === "ESSAY")!;
    const r = await exam.submitAttempt(db, studentId, attemptId, { [v.questions[0].id]: 1, [essay.id]: "My new school is Le Loi School. It is big and beautiful." });
    expect(r.gradingStatus).toBe("PENDING_MANUAL");
    expect(r.score).toBe(1);

    const other = await db.execute(sql`select id, full_name from users where email = 'gv.quanghuy@edulingua.local'`);
    const o = other.rows[0] as { id: string; full_name: string };
    await expect(report.gradeEssay(db, { id: o.id, fullName: o.full_name }, classId, attemptId, { questionId: essay.id, score: 4 })).rejects.toMatchObject({ status: 404 });
    await expect(report.gradeEssay(db, { id: t.id, fullName: t.full_name }, classId, attemptId, { questionId: essay.id, score: 6 })).rejects.toMatchObject({ status: 422 });
    await expect(report.gradeEssay(db, { id: t.id, fullName: t.full_name }, classId, attemptId, { questionId: v.questions[0].id, score: 1 })).rejects.toMatchObject({ status: 404 });

    const g = await report.gradeEssay(db, { id: t.id, fullName: t.full_name }, classId, attemptId, { questionId: essay.id, score: 3.75, comment: "Good ideas." });
    expect(g).toEqual({ score: 4.75, pending: 0 });
    const after = await exam.getAttemptView(db, studentId, attemptId);
    expect(after.attempt).toMatchObject({ score: 4.75, gradingStatus: "GRADED" });
    expect(after.attempt.manualScores[essay.id]).toMatchObject({ score: 3.75, comment: "Good ideas.", gradedBy: t.full_name });
    expect(after.groups.find((x) => x.part === "LISTENING")?.transcript).toContain("Green Valley School");
  });
});

describe("Flashcard ôn tập ngắt quãng", () => {
  it("Nhớ → 3 ngày, Chưa nhớ → 1 ngày; không ôn được từ của người khác", async () => {
    const [e] = await dict.searchDictionary(db, "habit");
    await dict.saveToNotebook(db, studentId, e.id);
    expect(await dict.listReviewCards(db, studentId)).toHaveLength(0); // chưa đến hạn
    expect((await dict.listReviewCards(db, studentId, true)).length).toBeGreaterThan(0);
    const r1 = await dict.reviewNotebookEntry(db, studentId, e.id, true);
    expect(r1.stage).toBe(1);
    expect(Math.round((r1.nextReviewAt.getTime() - Date.now()) / 86_400_000)).toBe(3);
    const r2 = await dict.reviewNotebookEntry(db, studentId, e.id, false);
    expect(r2.stage).toBe(0);
    expect(Math.round((r2.nextReviewAt.getTime() - Date.now()) / 86_400_000)).toBe(1);
    await expect(dict.reviewNotebookEntry(db, otherId, e.id, true)).rejects.toMatchObject({ status: 404 });
  });
});
