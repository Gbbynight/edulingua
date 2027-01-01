import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import full01 from "../../content/hsg6/HSG6-BD01.json";

// Chế độ luyện từng câu không dùng phần Nghe (có mục Luyện nghe riêng): kiểm thử với các bài viết của bộ đề
const bd01 = { ...full01, groups: full01.groups.filter((g) => g.part !== "LISTENING") };

let db: DB;
let practice: typeof import("@/server/services/exam-practice.service");
let imp: typeof import("@/server/services/exam-import.service");
let exam: typeof import("@/server/services/exam.service");
let admin = "";
let student = "";
const CODE = "HSG6-BD01";
const total = bd01.groups.reduce((n, g) => n + g.questions.length, 0);
const count = async (t: string) => Number(((await db.execute(sql.raw(`select count(*)::int n from ${t}`))).rows[0] as { n: number }).n);

beforeAll(async () => {
  db = await freshDatabase();
  practice = await import("@/server/services/exam-practice.service");
  imp = await import("@/server/services/exam-import.service");
  exam = await import("@/server/services/exam.service");
  const rows = (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[];
  admin = rows.find((r) => r.email.startsWith("admin"))!.id;
  student = rows.find((r) => r.email.startsWith("hs.minhanh"))!.id;
  await imp.importExam(db, bd01, admin);
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Luyện từng câu (v0.13.1)", () => {
  it("bản nháp: không xem, không kiểm tra được", async () => {
    await expect(practice.getPracticeView(db, student, CODE)).rejects.toMatchObject({ status: 404 });
    const id = ((await db.execute(sql`select q.id from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = ${CODE} limit 1`)).rows[0] as { id: string }).id;
    await expect(practice.checkPracticeAnswer(db, student, CODE, id, 0)).rejects.toMatchObject({ status: 404 });
  });

  it("phát hành: nằm ở mục Bộ đề lớp 6; đề tải về không chứa đáp án, giải thích, bản dịch", async () => {
    await imp.setExamStatus(db, CODE, "PUBLISHED", admin);
    const set = (await exam.listExamSetsForStudent(db, student)).find((s) => s.code === CODE);
    expect(set).toMatchObject({ category: "BO_DE", grade: 6, takeable: true, questionCount: total });
    expect((await exam.getExamIntro(db, CODE)).practicable).toBe(true);
    const view = await practice.getPracticeView(db, student, CODE);
    expect(view.groups.map((g) => g.questions.length)).toEqual(bd01.groups.map((g) => g.questions.length));
    expect(JSON.stringify(view)).not.toMatch(/accepted|correctIndex|explanation|translation|speakEn|summaryVi|passageVi|groupNotes/);
  });

  it("chấm từng câu ở máy chủ, trả đủ giải thích, dịch, phát âm; không ghi lượt thi hay câu sai", async () => {
    const before = [await count("exam_attempts"), await count("mistake_entries"), await count("review_events")];
    const view = await practice.getPracticeView(db, student, CODE);
    for (const [gi, g] of view.groups.entries()) {
      for (const [qi, q] of g.questions.entries()) {
        const src = bd01.groups[gi].questions[qi] as { correctIndex?: number; accepted?: string[]; translationVi: string };
        const ok = await practice.checkPracticeAnswer(db, student, CODE, q.id, src.correctIndex ?? src.accepted![0]);
        expect(ok.correct, q.prompt).toBe(true);
        expect(ok.detail.translationVi).toBe(src.translationVi);
        expect(ok.detail.speakEn).toBeTruthy();
        expect(ok.detail).not.toHaveProperty("groupNotes");
      }
    }
    const q0 = view.groups[0].questions[0];
    const wrong = (bd01.groups[0].questions[0] as { correctIndex: number }).correctIndex === 0 ? 1 : 0;
    expect((await practice.checkPracticeAnswer(db, student, CODE, q0.id, wrong)).correct).toBe(false);
    expect((await practice.checkPracticeAnswer(db, student, CODE, q0.id, null)).correct).toBe(false);
    expect([await count("exam_attempts"), await count("mistake_entries"), await count("review_events")]).toEqual(before);
  }, 60_000);

  it("giải thích toàn bài có ở mọi bài", async () => {
    const view = await practice.getPracticeView(db, student, CODE);
    for (const [i, g] of view.groups.entries()) expect((await practice.getPracticeSummary(db, student, CODE, g.id))?.summaryVi).toBe(bd01.groups[i].summaryVi);
  });

  it("đề cũ (kể cả đề kiểm tra đầu vào) KHÔNG xem được đáp án qua chế độ luyện; câu của đề khác bị từ chối", async () => {
    expect((await exam.getExamIntro(db, "HSG6-01")).practicable).toBe(false);
    await expect(practice.getPracticeView(db, student, "HSG6-01")).rejects.toMatchObject({ status: 404 });
    const other = ((await db.execute(sql`select q.id from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = 'HSG6-01' limit 1`)).rows[0] as { id: string }).id;
    await expect(practice.checkPracticeAnswer(db, student, "HSG6-01", other, 0)).rejects.toMatchObject({ status: 404 });
    await expect(practice.checkPracticeAnswer(db, student, CODE, other, 0)).rejects.toMatchObject({ status: 404 });
  });

  it("đang thi dở bộ đề: không xem được đáp án qua chế độ luyện; hết giờ hoặc nộp rồi thì mở lại", async () => {
    const view = await practice.getPracticeView(db, student, CODE);
    const { attemptId } = await exam.startAttempt(db, student, CODE);
    const g = view.groups[0];
    await expect(practice.getPracticeView(db, student, CODE)).rejects.toMatchObject({ status: 409, code: "EXAM_IN_PROGRESS" });
    await expect(practice.checkPracticeAnswer(db, student, CODE, g.questions[0].id, null)).rejects.toMatchObject({ status: 409 });
    await expect(practice.getPracticeSummary(db, student, CODE, g.id)).rejects.toMatchObject({ status: 409 });
    expect((await practice.getPracticeView(db, admin, CODE)).groups.length).toBeGreaterThan(0); // người khác không bị ảnh hưởng
    await db.execute(sql`update exam_attempts set deadline_at = now() - interval '1 hour' where id = ${attemptId}`);
    expect((await practice.getPracticeView(db, student, CODE)).groups.length).toBeGreaterThan(0);
    await exam.submitAttempt(db, student, attemptId);
    // Nộp trống → câu vào Kho câu sai; xem lại bằng chế độ luyện thì được tính là lượt có hỗ trợ
    await db.execute(sql`update mistake_entries set assisted_until = null where user_id = ${student}`);
    await practice.checkPracticeAnswer(db, student, CODE, g.questions[0].id, null);
    const rows = (await db.execute(sql`select question_id, assisted_until from mistake_entries where user_id = ${student} and assisted_until is not null`)).rows as { question_id: string }[];
    expect(rows.map((r) => r.question_id)).toEqual([g.questions[0].id]);
  });
});
