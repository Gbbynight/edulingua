import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import { importExamSchema } from "@/lib/exam-import";
import type { DB } from "@/server/db/client";
import np01 from "../../content/hsg9/HSG9-NP01.json";
import dh01 from "../../content/hsg9/HSG9-DH01.json";
import pa01 from "../../content/hsg9/HSG9-PA01.json";
import vt01 from "../../content/hsg9/HSG9-VT01.json";

let db: DB;
let imp: typeof import("@/server/services/exam-import.service");
let upd: typeof import("@/server/services/exam-update.service");
let exam: typeof import("@/server/services/exam.service");
let practice: typeof import("@/server/services/exam-practice.service");
let skills: typeof import("@/server/services/skill-lessons.service");
let admin = "";
let student = "";
type Exam = typeof np01;
type Q = { prompt: string; section?: string; speakEn?: string; options?: string[]; correctIndex?: number; wrongOptions?: { index: number; why: string }[]; accepted?: string[]; translationVi?: string };
type Loose = { title: string; durationMinutes: number; groups: { questions: Q[] }[] };
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

/** Giống bản đang có trên web: tên cũ, chưa có bản dịch, thiếu vài cách trả lời đúng. */
function oldVersion(src: Exam | typeof dh01, title: string) {
  const d = clone(src) as { title: string; groups: { title: string; summaryVi?: string; passageVi?: string; questions: { translationVi?: string; speakEn?: string; accepted?: string[] }[] }[] };
  d.title = title;
  d.groups.forEach((g, i) => {
    g.title = `Part ${i + 1}. Old`;
    delete g.summaryVi; delete g.passageVi;
    for (const q of g.questions) { delete q.translationVi; delete q.speakEn; if (q.accepted) q.accepted = q.accepted.slice(0, 1); }
  });
  return d;
}
const snapshot = async (code: string) => (await db.execute(sql`select q.id, q.position, q.prompt, q.options, q.answer->'correctIndex' k, q.points, q.content_hash, q.group_id from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = ${code} order by q.position`)).rows;

beforeAll(async () => {
  db = await freshDatabase();
  imp = await import("@/server/services/exam-import.service");
  upd = await import("@/server/services/exam-update.service");
  exam = await import("@/server/services/exam.service");
  practice = await import("@/server/services/exam-practice.service");
  skills = await import("@/server/services/skill-lessons.service");
  const u = (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[];
  admin = u.find((r) => r.email.startsWith("admin"))!.id;
  student = u.find((r) => r.email.startsWith("hs.minhanh"))!.id;
  await imp.importExam(db, oldVersion(np01, "HSG lớp 9 – Ngữ pháp & từ vựng (Bộ 1)"), admin);
  await imp.importExam(db, oldVersion(dh01, "HSG lớp 9 – Đọc hiểu (Bộ 1)"), admin);
  await imp.setExamStatus(db, "HSG9-NP01", "PUBLISHED", admin);
  await imp.setExamStatus(db, "HSG9-DH01", "PUBLISHED", admin);
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Cập nhật lời giải của bộ đề đang có (v0.13.5)", () => {
  let attemptId = "";
  it("bộ đã có học sinh làm: cập nhật được, kết quả và Kho câu sai còn nguyên", async () => {
    ({ attemptId } = await exam.startAttempt(db, student, "HSG9-NP01"));
    await exam.submitAttempt(db, student, attemptId, {});
    const attempts = async () => (await db.execute(sql`select id, score, max_score, results from exam_attempts order by id`)).rows;
    const mistakes = async () => (await db.execute(sql`select question_id, wrong_count, resolved from mistake_entries order by question_id`)).rows;
    const before = [await attempts(), await mistakes(), await snapshot("HSG9-NP01")];
    expect((before[1] as unknown[]).length).toBeGreaterThan(0);

    expect(await imp.previewImport(db, np01)).toMatchObject({ codeExists: true, replaceable: false });
    expect(await upd.updateExamExplanations(db, np01, admin)).toEqual({ code: "HSG9-NP01", updated: 40, added: 0 });
    expect([await attempts(), await mistakes(), await snapshot("HSG9-NP01")]).toEqual(before);
    const s = (await db.execute(sql`select title, status from exam_sets where code = 'HSG9-NP01'`)).rows[0];
    expect(s).toEqual({ title: np01.title, status: "PUBLISHED" });
    const log = await db.execute(sql`select meta from audit_logs where action = 'exam.update_explanations' and subject = 'HSG9-NP01'`);
    expect(log.rows).toHaveLength(1);
  });

  it("sau khi cập nhật: mở được luyện từng câu, nhận cách trả lời mới, có giải thích toàn bài", async () => {
    const view = await practice.getPracticeView(db, student, "HSG9-NP01");
    const q = view.groups[3].questions[0];
    expect(q.prompt).toContain("congratulated Hoa");
    const fb = await practice.checkPracticeAnswer(db, student, "HSG9-NP01", q.id, "for");
    expect(fb).toMatchObject({ correct: true, detail: { translationVi: np01.groups[3].questions[0].translationVi } });
    expect((await practice.getPracticeSummary(db, student, "HSG9-NP01", view.groups[3].id))?.summaryVi).toBe(np01.groups[3].summaryVi);
  });

  it("bộ đề lớp 9 dưới 3 kĩ năng là chuyên đề, từng bài vào đúng kĩ năng", async () => {
    await upd.updateExamExplanations(db, dh01, admin);
    const sets = (await exam.listExamSetsForStudent(db, student)).filter((s) => /^HSG9-(NP|DH)01$/.test(s.code));
    expect(sets.map((s) => [s.code, s.category, s.questionCount])).toEqual([["HSG9-DH01", "DOC", 24], ["HSG9-NP01", "KIEN_THUC", 40]]);
    const l = (await skills.listSkillLessons(db, student)).filter((x) => x.grade === 9);
    const of = (c: string) => l.filter((x) => x.category === c).map((x) => `${x.setName}: ${x.kind}`).sort();
    expect(of("KIEN_THUC")).toEqual(["Chuyên đề Ngữ pháp, từ vựng: Chọn đáp án đúng", "Chuyên đề Ngữ pháp, từ vựng: Cấu tạo từ", "Chuyên đề Ngữ pháp, từ vựng: Giới từ", "Chuyên đề Ngữ pháp, từ vựng: Tìm và sửa lỗi sai"].sort());
    expect(of("DOC")).toEqual(["Chuyên đề Đọc hiểu: Đọc hiểu", "Chuyên đề Đọc hiểu: Đọc hiểu", "Chuyên đề Đọc hiểu: Đọc hiểu"]);
    expect(of("VIET")).toEqual(["Chuyên đề Ngữ pháp, từ vựng: Viết lại câu"]);
    expect(l).toHaveLength(8);
  });

  it("Chuyên đề Phát âm, Viết lớp 9: có mục Phát âm và Viết; phần viết đoạn văn do giáo viên chấm không nằm trong luyện từng câu", async () => {
    for (const d of [pa01, vt01]) {
      await imp.importExam(db, d, admin);
      await imp.setExamStatus(db, d.code, "PUBLISHED", admin);
    }
    const l = (await skills.listSkillLessons(db, student)).filter((x) => ["HSG9-PA01", "HSG9-VT01"].includes(x.setCode));
    expect(l.map((x) => [x.setName, x.category, x.kind, x.questionCount]).sort()).toEqual([
      ["Chuyên đề Phát âm, trọng âm", "PHAT_AM", "Phát âm", 15],
      ["Chuyên đề Phát âm, trọng âm", "PHAT_AM", "Trọng âm", 15],
      ["Chuyên đề Viết", "VIET", "Sắp xếp câu", 5],
      ["Chuyên đề Viết", "VIET", "Viết lại câu", 7],
      ["Chuyên đề Viết", "VIET", "Viết lại câu với từ cho sẵn", 5],
    ].sort());
    expect((await practice.getPracticeView(db, student, "HSG9-VT01")).groups).toHaveLength(3);
  });

  it("file giống hệt → báo không có gì thay đổi; mã chưa có → 404; file sai khuôn → 422", async () => {
    await expect(upd.updateExamExplanations(db, np01, admin)).rejects.toMatchObject({ status: 409, code: "NO_CHANGES" });
    await expect(upd.updateExamExplanations(db, { ...np01, code: "CHUA-CO" }, admin)).rejects.toMatchObject({ status: 404 });
    await expect(upd.updateExamExplanations(db, { code: "HSG9-NP01" }, admin)).rejects.toMatchObject({ status: 422 });
  });

  it.each<[string, (d: Loose) => void, string]>([
    ["đổi câu hỏi", (d) => { d.groups[0].questions[0].prompt += " x"; }, "Câu 1: nội dung câu hỏi bị đổi"],
    ["đổi phương án", (d) => { d.groups[0].questions[0].options!.reverse(); d.groups[0].questions[0].correctIndex = 3; d.groups[0].questions[0].wrongOptions = [0, 1, 2].map((index) => ({ index, why: "lý do" })); }, "đáp án đúng bị đổi (A → D)"],
    ["bớt cách trả lời đúng", (d) => { d.groups[3].questions[0].accepted = ["on"]; }, "Câu 33: file bỏ cách trả lời đúng đang có: for"],
    ["thiếu câu", (d) => { d.groups[0].questions.pop(); }, "Khác số câu: đang có 40, file có 39"],
    ["mất bản dịch", (d) => { delete d.groups[0].questions[0].translationVi; }, "Câu 1: file thiếu bản dịch"],
    ["mất câu đọc mẫu", (d) => { delete d.groups[0].questions[0].speakEn; }, "Câu 1: file thiếu câu đọc mẫu"],
    ["đổi mục của câu", (d) => { d.groups[0].questions[0].section = "Khác"; }, "Câu 1: mục, kỹ năng hoặc Unit bị đổi"],
    ["đổi thời gian làm bài", (d) => { d.durationMinutes = 15; }, "Thời gian làm bài bị đổi"],
    ["chuyển câu sang bài khác", (d) => { d.groups[1].questions.unshift(d.groups[0].questions.pop()!); }, "Câu 20: nằm ở bài khác"],
  ])("từ chối và không ghi gì khi file %s", async (_n, change, message) => {
    const d: Loose & { code: string } = clone(np01);
    d.title = "Không được ghi";
    change(d);
    const before = await snapshot("HSG9-NP01");
    await expect(upd.updateExamExplanations(db, d, admin)).rejects.toMatchObject({ status: 409, code: "NOT_UPDATABLE", message: expect.stringContaining(message) });
    expect(await snapshot("HSG9-NP01")).toEqual(before);
    expect((await db.execute(sql`select title from exam_sets where code = 'HSG9-NP01'`)).rows[0]).toEqual({ title: np01.title });
  });

  it("chỉ thêm phần Nghe: nhận khi đề cũ y nguyên, từ chối và không ghi gì khi file còn đổi chỗ khác", async () => {
    type Full = { code: string; title: string; durationMinutes: number; groups: { part: string; title: string; instructions: string; questions: Q[] }[] };
    const file = JSON.parse(readFileSync("content/hsg6/HSG6-BD02.json", "utf8")) as Full;
    const old = { ...clone(file), durationMinutes: file.durationMinutes - 15, groups: clone(file).groups.slice(2).map((g, i) => ({ ...g, title: g.title.replace(/^Bài \d+\./, `Bài ${i + 1}.`) })) };
    await imp.importExam(db, old, admin);
    const only = (d: unknown) => upd.updateExamExplanations(db, d, admin, null, { listeningOnly: true });
    const edits: ((d: Full) => void)[] = [(d) => { d.title += " (mới)"; }, (d) => { d.groups[2].title += " (mới)"; }, (d) => { d.groups[2].instructions += " (mới)"; }, (d) => { d.groups[2].questions[0].translationVi += " (mới)"; }];
    for (const edit of edits) {
      const d = clone(file); edit(d);
      const before = await snapshot("HSG6-BD02");
      expect((await upd.previewExamUpdate(db, importExamSchema.parse(d)))!.listeningOnly).toBe(false);
      await expect(only(d)).rejects.toMatchObject({ status: 409, code: "NOT_LISTENING_ONLY" });
      expect(await snapshot("HSG6-BD02")).toEqual(before);
    }
    expect(await upd.previewExamUpdate(db, importExamSchema.parse(file))).toMatchObject({ errors: [], listeningOnly: true, added: 10, addedMinutes: 15 });
    expect(await only(file)).toMatchObject({ added: 10, updated: 0 });
    await expect(only(file)).rejects.toMatchObject({ status: 409, code: "NO_CHANGES" });
  });
});
