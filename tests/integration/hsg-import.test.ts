import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import sample from "../fixtures/hsg-import-sample.json";

let db: DB;
let imp: typeof import("@/server/services/exam-import.service");
let exam: typeof import("@/server/services/exam.service");
const ids: Record<string, string> = {};
const clone = () => JSON.parse(JSON.stringify(sample));

beforeAll(async () => {
  db = await freshDatabase();
  imp = await import("@/server/services/exam-import.service");
  exam = await import("@/server/services/exam.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Nhập đề HSG (v0.12)", () => {
  it("xem trước không ghi gì; file sai khuôn báo lỗi rõ", async () => {
    const p = await imp.previewImport(db, sample);
    expect(p).toMatchObject({ ok: true, total: 3, kept: 3, codeExists: false });
    const bad = clone(); delete bad.groups[0].questions[0].whyCorrect;
    const q = await imp.previewImport(db, bad);
    expect(q.ok).toBe(false);
    const n = await db.execute(sql`select count(*)::int n from exam_sets where code = 'MAU-HSG9'`);
    expect((n.rows[0] as { n: number }).n).toBe(0);
  });

  it("nhập: bản nháp, đủ giải thích chi tiết, có dấu vân tay; học sinh KHÔNG thấy bản nháp", async () => {
    const r = await imp.importExam(db, sample, ids["admin"], "127.0.0.1");
    expect(r.imported).toBe(3);
    const s = await db.execute(sql`select status, source_note, planned_questions from exam_sets where code = 'MAU-HSG9'`);
    expect(s.rows[0]).toMatchObject({ status: "DRAFT", planned_questions: 3 });
    const q = await db.execute(sql`select explanation_detail, content_hash from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = 'MAU-HSG9' order by position`);
    for (const row of q.rows as { explanation_detail: { whyCorrect: string }; content_hash: string }[]) {
      expect(row.explanation_detail.whyCorrect.length).toBeGreaterThan(10);
      expect(row.content_hash).toMatch(/^[0-9a-f]{64}$/);
    }
    const list = await exam.listExamSetsForStudent(db, ids["hs.minhanh"]);
    expect(list.find((x: { code: string }) => x.code === "MAU-HSG9")).toBeUndefined();
    await expect(exam.startAttempt(db, ids["hs.minhanh"], "MAU-HSG9")).rejects.toMatchObject({ status: expect.any(Number) });
    await expect(exam.getExamIntro(db, "MAU-HSG9")).rejects.toMatchObject({ status: 404 });
    const log = await db.execute(sql`select meta from audit_logs where action = 'exam.import' and subject = 'MAU-HSG9'`);
    expect(log.rows).toHaveLength(1);
  });

  it("không ghi đè mã đề đã có; nhập lại cùng câu với mã mới → mọi câu bị loại vì trùng", async () => {
    await expect(imp.importExam(db, sample, ids["admin"])).rejects.toMatchObject({ status: 409 });
    const again = clone(); again.code = "MAU-HSG9B";
    const p = await imp.previewImport(db, again);
    expect(p).toMatchObject({ ok: true, kept: 0 });
    if (p.ok) expect(p.duplicates.every((d) => d.reason === "IN_DATABASE" && d.otherRef.startsWith("MAU-HSG9 câu"))).toBe(true);
    await expect(imp.importExam(db, again, ids["admin"])).rejects.toMatchObject({ status: 422 });
  });

  it("nhánh Ôn thi vào 10 THPT: nhập được grade 10, phát hành xong học sinh có đề khối 10 trong danh sách; khối 11 bị từ chối", async () => {
    const v10 = JSON.parse(readFileSync("content/vao10/V10-BD01.json", "utf8"));
    expect(await imp.previewImport(db, { ...v10, grade: 11 })).toMatchObject({ ok: false });
    expect(await imp.previewImport(db, v10)).toMatchObject({ ok: true, total: 40, kept: 40 });
    expect((await imp.importExam(db, v10, ids["admin"])).imported).toBe(40);
    await db.execute(sql`update exam_sets set status = 'PUBLISHED' where code = 'V10-BD01'`);
    const list = await exam.listExamSetsForStudent(db, ids["hs.minhanh"]);
    expect(list.find((x: { code: string }) => x.code === "V10-BD01")).toMatchObject({ grade: 10, category: "BO_DE", takeable: true });
  });

  it("thay bản nháp chưa ai làm: nội dung mới, không nhân đôi, có nhật ký; lỗi khuôn thì giữ bản cũ", async () => {
    const next = clone(); next.title = "Bản đã sửa"; next.groups[0].questions[0].explanationVi = "Giải thích đã sửa.";
    expect(await imp.previewImport(db, next)).toMatchObject({ ok: true, codeExists: true, replaceable: true, kept: 3 });
    const bad = clone(); delete bad.groups[0].questions[0].whyCorrect;
    await expect(imp.importExam(db, bad, ids["admin"], null, { replaceDraft: true })).rejects.toMatchObject({ status: 422 });
    expect((await imp.importExam(db, next, ids["admin"], null, { replaceDraft: true })).imported).toBe(3);
    const r = await db.execute(sql`select s.title, s.status, count(q.id)::int n, bool_or(q.explanation_vi = 'Giải thích đã sửa.') fixed from exam_sets s join exam_questions q on q.exam_set_id = s.id where s.code = 'MAU-HSG9' group by s.id`);
    expect(r.rows).toEqual([{ title: "Bản đã sửa", status: "DRAFT", n: 3, fixed: true }]);
    const log = await db.execute(sql`select 1 from audit_logs where action = 'exam.replace_draft' and subject = 'MAU-HSG9'`);
    expect(log.rows).toHaveLength(1);
    await imp.importExam(db, sample, ids["admin"], null, { replaceDraft: true });
  });

  it("không thay được bộ đã phát hành hoặc bản nháp đã có lượt làm bài", async () => {
    await imp.setExamStatus(db, "MAU-HSG9", "PUBLISHED", ids["admin"]);
    expect(await imp.previewImport(db, sample)).toMatchObject({ codeExists: true, replaceable: false });
    await expect(imp.importExam(db, sample, ids["admin"], null, { replaceDraft: true })).rejects.toMatchObject({ status: 409, code: "NOT_REPLACEABLE" });
    const { attemptId } = await exam.startAttempt(db, ids["hs.minhanh"], "MAU-HSG9");
    await imp.setExamStatus(db, "MAU-HSG9", "DRAFT", ids["admin"]);
    await expect(imp.importExam(db, sample, ids["admin"], null, { replaceDraft: true })).rejects.toMatchObject({ status: 409, code: "NOT_REPLACEABLE" });
    const kept = await db.execute(sql`select 1 from exam_attempts where id = ${attemptId}`);
    expect(kept.rows).toHaveLength(1);
    await db.execute(sql`delete from exam_attempts where id = ${attemptId}`);
  });

  it("không thay bản nháp có câu nằm trong Kho câu sai của học sinh (bài đầu vào không tạo lượt làm bài)", async () => {
    const q = await db.execute(sql`select q.id from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = 'MAU-HSG9' order by q.position limit 1`);
    const qid = (q.rows[0] as { id: string }).id;
    await db.execute(sql`insert into mistake_entries (user_id, question_id) values (${ids["hs.minhanh"]}, ${qid})`);
    expect(await imp.previewImport(db, sample)).toMatchObject({ codeExists: true, replaceable: false });
    await expect(imp.importExam(db, sample, ids["admin"], null, { replaceDraft: true })).rejects.toMatchObject({ status: 409, code: "NOT_REPLACEABLE" });
    expect((await db.execute(sql`select 1 from mistake_entries where question_id = ${qid}`)).rows).toHaveLength(1);
    await db.execute(sql`delete from mistake_entries where question_id = ${qid}`);
  });

  it("hai người cùng thay một bản nháp: không mất câu hỏi", async () => {
    const run = () => imp.importExam(db, sample, ids["admin"], null, { replaceDraft: true });
    const r = await Promise.allSettled([run(), run()]);
    expect(r.some((x) => x.status === "fulfilled")).toBe(true);
    const n = await db.execute(sql`select count(q.id)::int n, count(distinct s.id)::int sets from exam_sets s join exam_questions q on q.exam_set_id = s.id where s.code = 'MAU-HSG9'`);
    expect(n.rows[0]).toEqual({ n: 3, sets: 1 });
  });

  it("phát hiện trùng với cả đề cũ (chưa lưu dấu vân tay)", async () => {
    const old = await db.execute(sql`select prompt, options from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code <> 'MAU-HSG9' and q.type = 'MCQ' and jsonb_array_length(q.options) = 4 order by s.code, position limit 1`);
    const o = old.rows[0] as { prompt: string; options: string[] };
    const d = clone(); d.code = "MAU-HSG9C";
    d.groups[0].questions[0].prompt = o.prompt + "  ";
    d.groups[0].questions[0].options = [...o.options].reverse();
    d.groups[0].questions[0].correctIndex = 0;
    d.groups[0].questions[0].wrongOptions = o.options.slice(1).map((_, i) => ({ index: i + 1, why: "lý do sai minh họa" }));
    const p = await imp.previewImport(db, d);
    expect(p.ok && p.duplicates.some((x) => x.reason === "IN_DATABASE" && !x.otherRef.startsWith("MAU-HSG9"))).toBe(true);
  });

  it("phát hành rồi học sinh làm bài: đáp án/giải thích chi tiết chỉ có SAU khi nộp", async () => {
    await imp.setExamStatus(db, "MAU-HSG9", "PUBLISHED", ids["admin"]);
    const { attemptId } = await exam.startAttempt(db, ids["hs.minhanh"], "MAU-HSG9");
    const before = await exam.getAttemptView(db, ids["hs.minhanh"], attemptId);
    const json = JSON.stringify(before.questions);
    expect(json).not.toContain("whyCorrect");
    expect(json).not.toContain("correctIndex");
    expect(json).not.toContain("explanationVi");
    expect(json).not.toContain("activity");
    await exam.submitAttempt(db, ids["hs.minhanh"], attemptId, {});
    const after = await exam.getAttemptView(db, ids["hs.minhanh"], attemptId);
    expect(after.questions[0]).toMatchObject({ answer: { correctIndex: 2 }, explanationDetail: { whyCorrect: expect.stringContaining("had left") } });
    expect(after.set.sourceNote).toContain("tự soạn");
  });

  it("trình chiếu: đề không kèm đáp án; đáp án lấy riêng từng câu, đúng mã đề", async () => {
    const p = await imp.getPresentation(db, "MAU-HSG9");
    expect(JSON.stringify(p)).not.toMatch(/correctIndex|accepted|explanation/);
    const r = await imp.revealQuestion(db, "MAU-HSG9", p.questions[0].id);
    expect(r.answer).toEqual({ correctIndex: 2 });
    expect(r.detail?.wrongOptions).toHaveLength(3);
    await expect(imp.revealQuestion(db, "HSG9-01", p.questions[0].id)).rejects.toMatchObject({ status: 404 });
    await expect(imp.revealQuestion(db, "MAU-HSG9", "khong-hop-le")).rejects.toMatchObject({ status: 404 });
  });

  it("lưu trữ thì không trình chiếu được; phát hành bộ đề rỗng bị chặn", async () => {
    await imp.setExamStatus(db, "MAU-HSG9", "ARCHIVED", ids["admin"]);
    await expect(imp.getPresentation(db, "MAU-HSG9")).rejects.toMatchObject({ status: 404 });
    await imp.setExamStatus(db, "MAU-HSG9", "DRAFT", ids["admin"]);
    await expect(imp.setExamStatus(db, "KHONG-CO", "PUBLISHED", ids["admin"])).rejects.toMatchObject({ status: 404 });
  });
});
