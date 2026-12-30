import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { vnStartOfDayPlus } from "@/lib/smart-review";

/**
 * v0.13 Smart Review – kiểm thử tích hợp trên CSDL kiểm thử độc lập (không đụng CSDL đang dùng).
 * Thời điểm "bây giờ" được truyền vào service để kiểm tra các mốc 1–3–7–14–30 ngày mà không chờ thật.
 */
let db: DB;
let exam: typeof import("@/server/services/exam.service");
let review: typeof import("@/server/services/review.service");
let studentId: string;
let otherId: string;
type Q = { id: string; type: string; section: string; answer: { correctIndex?: number; accepted?: string[] }; options: string[] | null; part: string | null };
let qs: Q[] = [];
let attemptScore: { score: number | null; results: unknown } | null = null;

async function idOf(email: string) {
  const r = await db.execute(sql`select id from users where email = ${email}`);
  return (r.rows[0] as { id: string }).id;
}
const wrongOf = (q: Q) => (q.type === "MCQ" ? (q.answer.correctIndex! + 1) % (q.options?.length ?? 4) : "sai hoàn toàn");
const rightOf = (q: Q) => (q.type === "MCQ" ? q.answer.correctIndex! : q.answer.accepted![0]);
const row = async (uid: string, qid: string) =>
  (await db.execute(sql`select review_stage, next_review_at, mastered_at, review_count, lapse_count, best_stage, wrong_count, resolved from mistake_entries where user_id = ${uid} and question_id = ${qid}`)).rows[0] as
    | { review_stage: number; next_review_at: Date | null; mastered_at: Date | null; review_count: number; lapse_count: number; best_stage: number; wrong_count: number; resolved: boolean }
    | undefined;
const answer = (uid: string, q: Q, given: string | number, now: Date, requestId = randomUUID()) => review.submitAnswer(db, uid, { questionId: q.id, given, requestId, mode: "REVIEW" }, now);

beforeAll(async () => {
  db = await freshDatabase();
  exam = await import("@/server/services/exam.service");
  review = await import("@/server/services/review.service");
  studentId = await idOf("hs.minhanh@edulingua.local");
  otherId = await idOf("hs.baokhang@edulingua.local");
  const r = await db.execute(sql`
    select q.id, q.type, q.section, q.answer, q.options, g.part from exam_questions q join exam_sets s on s.id = q.exam_set_id
    left join exam_question_groups g on g.id = q.group_id where s.code = 'HSG8-01' order by q.position`);
  qs = r.rows as Q[];
  // Học sinh làm đề HSG8-01, sai toàn bộ câu khách quan (bỏ trống) → kho câu sai
  const { attemptId } = await exam.startAttempt(db, studentId, "HSG8-01");
  await exam.submitAttempt(db, studentId, attemptId, {});
  const a = await db.execute(sql`select score, results from exam_attempts where id = ${attemptId}`);
  attemptScore = a.rows[0] as { score: number | null; results: unknown };
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

describe("tạo lịch ôn và số liệu", () => {
  it("làm sai trong bài thi → câu vào Smart Review ở mốc 0, ôn được ngay; tự luận không vào", async () => {
    const objective = qs.filter((q) => q.type !== "ESSAY");
    const s = await review.reviewSummary(db, studentId);
    expect(s).toMatchObject({ newCount: objective.length, dueCount: 0, overdueCount: 0, learningCount: 0, masteredCount: 0, total: objective.length, toReview: objective.length, minutes: objective.length });
    const r = await row(studentId, objective[0].id);
    expect(r).toMatchObject({ review_stage: 0, mastered_at: null, review_count: 0 });
    expect(new Date(r!.next_review_at!).getTime()).toBeLessThanOrEqual(Date.now());
    expect(await review.reviewSummary(db, otherId)).toMatchObject({ total: 0, toReview: 0 });
  });

  it("câu sai cũ chưa có lịch (next_review_at trống) vẫn ôn được, không bị coi là đã ghi nhớ", async () => {
    const q = qs.find((x) => x.type === "MCQ")!;
    await db.execute(sql`update mistake_entries set next_review_at = null where user_id = ${studentId} and question_id = ${q.id}`);
    const sess = await review.startSession(db, studentId, "all", {});
    expect(sess.questions.some((x) => x.questionId === q.id)).toBe(true);
    const fb = await answer(studentId, q, rightOf(q), new Date());
    expect(fb).toMatchObject({ correct: true, advanced: true, stageAfter: 1 });
  });

  it("phiên ôn: câu hỏi không kèm đáp án/lời giải; câu đọc hiểu giữ đoạn văn; câu nghe có thông tin nghe", async () => {
    const sess = await review.startSession(db, studentId, "all", {});
    for (const q of sess.questions) {
      expect(q).not.toHaveProperty("answer");
      expect(q).not.toHaveProperty("explanationVi");
      expect(JSON.stringify(q)).not.toContain("accepted");
    }
    const reading = qs.find((q) => q.part === "READING" && q.type === "MCQ")!;
    expect(sess.questions.find((q) => q.questionId === reading.id)?.context?.passage).toBeTruthy();
    const listening = qs.filter((q) => q.part === "LISTENING").at(-1)!; // câu nghe chưa ôn (câu nghe đầu đã ôn ở ca trước)
    const lp = sess.questions.find((q) => q.questionId === listening.id)!;
    expect(lp.context?.listening).toBeTruthy();
    expect(JSON.stringify(lp)).not.toContain("transcript");
    const sized = await review.startSession(db, studentId, 5, {});
    expect(sized.questions).toHaveLength(5);
  });
});

describe("thuật toán qua máy chủ", () => {
  it("đúng từng mốc 1–3–7–14–30 rồi ghi nhớ; ôn sớm không tăng mốc; điểm thi cũ không đổi", async () => {
    const q = qs.filter((x) => x.type === "MCQ")[3];
    let now = new Date("2027-01-05T02:00:00Z");
    const days = [1, 3, 7, 14, 30];
    for (let i = 0; i < 5; i++) {
      const fb = await answer(studentId, q, rightOf(q), now);
      expect(fb).toMatchObject({ correct: true, advanced: true, stageAfter: i + 1, mastered: false });
      // mốc 1: muộn hơn giữa 00:00 hôm sau và +20 giờ; mốc sau: ngày lịch giờ VN
      expect(fb.nextReviewAt).toBe((i === 0 ? new Date(Math.max(vnStartOfDayPlus(now, 1).getTime(), now.getTime() + 20 * 3_600_000)) : vnStartOfDayPlus(now, days[i])).toISOString());
      // ôn lại ngay trong buổi: đúng nhưng chưa đến hạn → không tăng mốc
      const early = await answer(studentId, q, rightOf(q), new Date(now.getTime() + 60_000));
      expect(early).toMatchObject({ early: true, advanced: false, stageAfter: i + 1 });
      now = new Date(new Date(fb.nextReviewAt!).getTime() + 2 * 3_600_000);
    }
    const last = await answer(studentId, q, rightOf(q), now);
    expect(last).toMatchObject({ mastered: true, stageAfter: 6, nextReviewAt: null });
    expect(await row(studentId, q.id)).toMatchObject({ review_stage: 6, review_count: 11, best_stage: 6 });
    const a = await db.execute(sql`select score, results from exam_attempts where user_id = ${studentId} and status = 'SUBMITTED' order by submitted_at limit 1`);
    expect(a.rows[0]).toEqual(attemptScore);
  });

  it("sai sau khi đã ghi nhớ → mở lại lịch ôn, giữ lịch sử", async () => {
    const q = qs.filter((x) => x.type === "MCQ")[3];
    const fb = await answer(studentId, q, wrongOf(q), new Date("2027-04-01T02:00:00Z"));
    expect(fb).toMatchObject({ correct: false, reactivated: true, stageAfter: 0, mastered: false });
    expect(fb.answer.correctIndex).toBe(q.answer.correctIndex);
    expect(fb.explanationVi.length).toBeGreaterThan(0);
    expect(await row(studentId, q.id)).toMatchObject({ review_stage: 0, mastered_at: null, lapse_count: 1, best_stage: 6 });
    const n = await db.execute(sql`select count(*)::int n from review_events where user_id = ${studentId} and question_id = ${q.id}`);
    expect((n.rows[0] as { n: number }).n).toBe(12);
  });

  it("ôn quá hạn: chỉ tăng 1 mốc, hạn mới tính từ ngày ôn; số liệu quá hạn đúng", async () => {
    const q = qs.filter((x) => x.type === "MCQ")[4];
    const t0 = new Date("2027-01-05T02:00:00Z");
    await answer(studentId, q, rightOf(q), t0); // mốc 1, hạn 06/01
    const late = new Date("2027-01-20T02:00:00Z");
    const s = await review.reviewSummary(db, studentId, late);
    expect(s.overdueCount).toBeGreaterThanOrEqual(1);
    expect(s.overdueCount).toBeLessThanOrEqual(s.dueCount);
    const fb = await answer(studentId, q, rightOf(q), late);
    expect(fb).toMatchObject({ stageAfter: 2, nextReviewAt: vnStartOfDayPlus(late, 3).toISOString() });
  });

  it("chuyển ngày theo giờ Việt Nam: 23:59 và 00:00 (giờ VN); mốc 1 không sớm hơn 20 giờ", async () => {
    const [a, b] = qs.filter((x) => x.type === "MCQ").slice(5, 7);
    const before = await answer(studentId, a, rightOf(a), new Date("2027-12-31T16:59:00Z")); // 23:59 31/12 VN
    const after = await answer(studentId, b, rightOf(b), new Date("2027-12-31T17:00:00Z")); // 00:00 01/01/2028 VN
    expect(before.nextReviewAt).toBe("2028-01-01T12:59:00.000Z"); // 19:59 01/01/2028 VN (20 giờ, muộn hơn 00:00)
    expect(after.nextReviewAt).toBe("2028-01-01T17:00:00.000Z"); // 00:00 02/01/2028 VN (muộn hơn 20:00 01/01)
    // 00:01 01/01 (VN): câu a chưa đến hạn → ôn sớm, không tăng mốc
    expect(await answer(studentId, a, rightOf(a), new Date("2027-12-31T17:01:00Z"))).toMatchObject({ early: true, stageAfter: 1 });
  });
});

describe("gửi lặp, hai tab, quyền", () => {
  it("gửi lặp cùng mã yêu cầu: chỉ ghi một lượt, trả lại đúng kết quả cũ", async () => {
    const q = qs.filter((x) => x.type === "MCQ")[7];
    const rid = randomUUID();
    const now = new Date();
    const first = await answer(studentId, q, rightOf(q), now, rid);
    const again = await answer(studentId, q, wrongOf(q), now, rid); // lần gửi lại (kể cả nội dung khác) không được tính
    expect(first.duplicate).toBe(false);
    expect(again).toMatchObject({ duplicate: true, correct: true, stageAfter: first.stageAfter });
    expect(await row(studentId, q.id)).toMatchObject({ review_count: 1, review_stage: 1 });
  });

  it("hai tab cùng gửi một câu (mã khác nhau, cùng lúc): chỉ tăng một mốc", async () => {
    const q = qs.filter((x) => x.type === "MCQ")[8];
    const now = new Date();
    const res = await Promise.all([answer(studentId, q, rightOf(q), now), answer(studentId, q, rightOf(q), now)]);
    expect(res.filter((r) => r.advanced)).toHaveLength(1);
    expect(res.filter((r) => r.early)).toHaveLength(1);
    expect(await row(studentId, q.id)).toMatchObject({ review_stage: 1, review_count: 2 });
  });

  it("câu điền có nhiều đáp án hợp lệ: mọi đáp án được chấp nhận (chuẩn hóa như bài thi)", async () => {
    const text = qs.filter((x) => x.type === "TEXT" && (x.answer.accepted?.length ?? 0) >= 1);
    expect(text.length).toBeGreaterThan(0);
    for (const q of text) {
      const variants = q.answer.accepted!;
      const fb = await answer(studentId, q, `  ${variants[variants.length - 1].toUpperCase()} `, new Date());
      expect(fb.correct).toBe(true);
      expect(fb.answer.accepted).toEqual(variants);
    }
  });

  it("phân quyền: học sinh khác không ôn câu không thuộc kho của mình; đang làm dở đề → không ôn câu của đề đó", async () => {
    const q = qs.filter((x) => x.type === "MCQ")[9];
    await expect(answer(otherId, q, 0, new Date())).rejects.toMatchObject({ status: 404, code: "NOT_IN_REVIEW" });
    await expect(review.findSimilar(db, otherId, q.id)).rejects.toMatchObject({ status: 404 });
    await expect(review.reviewListenText(db, otherId, qs.find((x) => x.part === "LISTENING")!.id)).rejects.toMatchObject({ status: 404 });
    const { attemptId } = await exam.startAttempt(db, studentId, "HSG8-01");
    try {
      await expect(answer(studentId, q, 0, new Date())).rejects.toMatchObject({ status: 409, code: "EXAM_IN_PROGRESS" });
      const paused = await review.reviewSummary(db, studentId);
      expect(paused.total).toBe(0);
      expect(paused.paused.sets).toEqual([{ code: "HSG8-01", name: "HSG8-01" }]);
      expect(paused.paused.count).toBeGreaterThan(0);
      expect((await review.startSession(db, studentId, "all", {})).questions).toHaveLength(0);
    } finally {
      await db.execute(sql`delete from exam_attempts where id = ${attemptId}`);
    }
  });

  it("câu tự luận và câu trả lời rỗng / không hợp lệ bị từ chối", async () => {
    const essay = qs.find((x) => x.type === "ESSAY")!;
    await expect(answer(studentId, essay, "abc", new Date())).rejects.toMatchObject({ status: 400 });
    const q = qs.filter((x) => x.type === "MCQ")[10];
    await expect(review.submitAnswer(db, studentId, { questionId: q.id, given: null, requestId: randomUUID(), mode: "REVIEW" })).rejects.toMatchObject({ status: 422 });
    await expect(answer(studentId, q, 99, new Date())).rejects.toMatchObject({ status: 422 });
  });
});

describe("bộ đề ngừng xuất bản, câu tương tự", () => {
  it("chưa có câu tương tự (bộ đề chưa xuất bản) → danh sách rỗng, báo trung thực", async () => {
    const q = qs.find((x) => x.section === "Ngữ âm")!;
    const r = await review.findSimilar(db, studentId, q.id);
    expect(r).toEqual({ questions: [], reason: "NONE" });
  });

  it("bộ đề đã xuất bản: câu cùng nhóm/mục, khác câu gốc, không có bài nghe, không kèm đáp án; luyện thêm sai → vào kho ôn, không đổi điểm thi", async () => {
    await db.execute(sql`update exam_sets set status = 'PUBLISHED' where code = 'HSG8-01'`);
    try {
      const src = qs.find((x) => x.section === "Ngữ âm")!;
      const r = await review.findSimilar(db, studentId, src.id);
      expect(r.questions.length).toBeGreaterThanOrEqual(1);
      expect(r.questions.length).toBeLessThanOrEqual(5);
      for (const p of r.questions) {
        expect(p.questionId).not.toBe(src.id);
        expect(p.section).toBe("Ngữ âm");
        expect(p).not.toHaveProperty("answer");
        expect(p.context?.listening ?? null).toBeNull();
      }
      const target = qs.find((x) => x.id === r.questions[0].questionId)!;
      await db.execute(sql`delete from mistake_entries where user_id = ${otherId}`);
      // học sinh khác: câu gốc không có trong kho → không luyện được
      await expect(review.submitAnswer(db, otherId, { questionId: target.id, given: 0, requestId: randomUUID(), mode: "PRACTICE", sourceQuestionId: src.id })).rejects.toMatchObject({ status: 404 });
      await db.execute(sql`delete from mistake_entries where user_id = ${studentId} and question_id = ${target.id}`);
      const fb = await review.submitAnswer(db, studentId, { questionId: target.id, given: wrongOf(target), requestId: randomUUID(), mode: "PRACTICE", sourceQuestionId: src.id });
      expect(fb).toMatchObject({ mode: "PRACTICE", correct: false, stageAfter: null });
      expect(await row(studentId, target.id)).toMatchObject({ review_stage: 0, wrong_count: 1 });
      const a = await db.execute(sql`select score, results from exam_attempts where user_id = ${studentId} and status = 'SUBMITTED' order by submitted_at limit 1`);
      expect(a.rows[0]).toEqual(attemptScore);
      // câu đã xuất bản nhưng KHÔNG phải câu tương tự của câu gốc → không chấm, không trả đáp án
      const unrelated = qs.find((x) => x.section === "Đọc hiểu" && x.type === "MCQ")!;
      await expect(review.submitAnswer(db, studentId, { questionId: unrelated.id, given: 0, requestId: randomUUID(), mode: "PRACTICE", sourceQuestionId: src.id })).rejects.toMatchObject({ status: 403 });
      // dùng lại mã yêu cầu của câu khác để dò đáp án → 409, không có phản hồi, không ghi gì
      const usedId = randomUUID();
      await review.submitAnswer(db, studentId, { questionId: target.id, given: wrongOf(target), requestId: usedId, mode: "PRACTICE", sourceQuestionId: src.id });
      const second = r.questions[1] ? qs.find((x) => x.id === r.questions[1].questionId)! : null;
      if (second) await expect(review.submitAnswer(db, studentId, { questionId: second.id, given: 0, requestId: usedId, mode: "PRACTICE", sourceQuestionId: src.id })).rejects.toMatchObject({ status: 409, code: "REQUEST_ID_REUSED" });
      const nEv = await db.execute(sql`select count(*)::int n from review_events where user_id = ${studentId} and request_id = ${usedId}`);
      expect((nEv.rows[0] as { n: number }).n).toBe(1);
      // học sinh chưa nộp bài bộ đề này → không được gợi ý câu của đề đó (không lộ đáp án đề chưa làm)
      await db.execute(sql`insert into mistake_entries (user_id, question_id, last_given, wrong_count) values (${otherId}, ${src.id}, '0', 1) on conflict do nothing`);
      expect(await review.findSimilar(db, otherId, src.id)).toEqual({ questions: [], reason: "NONE" });
      await db.execute(sql`delete from mistake_entries where user_id = ${otherId}`);
      // câu bài nghe không được luyện tự do
      const listening = qs.find((x) => x.part === "LISTENING")!;
      await expect(review.submitAnswer(db, studentId, { questionId: listening.id, given: 0, requestId: randomUUID(), mode: "PRACTICE", sourceQuestionId: src.id })).rejects.toMatchObject({ status: 403 });
    } finally {
      await db.execute(sql`update exam_sets set status = 'IN_REVIEW' where code = 'HSG8-01'`);
    }
    // bộ đề không còn xuất bản → không luyện thêm được nữa
    const src = qs.find((x) => x.section === "Ngữ âm")!;
    const other = qs.find((x) => x.section === "Ngữ âm" && x.id !== src.id)!;
    await expect(review.submitAnswer(db, studentId, { questionId: other.id, given: 0, requestId: randomUUID(), mode: "PRACTICE", sourceQuestionId: src.id })).rejects.toMatchObject({ status: 403 });
  });

  it("bộ đề đã lưu trữ: câu tạm rời Smart Review, không ôn được; dữ liệu câu sai vẫn giữ", async () => {
    const before = await review.reviewSummary(db, studentId);
    expect(before.total).toBeGreaterThan(0);
    await db.execute(sql`update exam_sets set status = 'ARCHIVED' where code = 'HSG8-01'`);
    try {
      expect((await review.reviewSummary(db, studentId)).total).toBe(0);
      const q = qs.filter((x) => x.type === "MCQ")[11];
      await expect(answer(studentId, q, 0, new Date())).rejects.toMatchObject({ status: 409, code: "QUESTION_UNAVAILABLE" });
      const n = await db.execute(sql`select count(*)::int n from mistake_entries where user_id = ${studentId}`);
      expect((n.rows[0] as { n: number }).n).toBeGreaterThan(0);
    } finally {
      await db.execute(sql`update exam_sets set status = 'IN_REVIEW' where code = 'HSG8-01'`);
    }
    expect((await review.reviewSummary(db, studentId)).total).toBe(before.total);
  });
});

describe("thống kê", () => {
  it("phân tích điểm yếu dùng cả lượt đúng và sai của bài thi + Smart Review, khớp với đếm trực tiếp", async () => {
    const a = await review.weaknessAnalysis(db, studentId);
    const exam1 = await db.execute(sql`
      select count(*)::int n, count(*) filter (where (r->>'correct')::boolean)::int c from exam_attempts a
      cross join lateral jsonb_array_elements(a.results) r join exam_questions q on q.id = (r->>'questionId')::uuid
      where a.user_id = ${studentId} and a.status = 'SUBMITTED' and q.type <> 'ESSAY'`);
    const ev = await db.execute(sql`select count(*)::int n, count(*) filter (where correct)::int c from review_events where user_id = ${studentId}`);
    const e = exam1.rows[0] as { n: number; c: number };
    const v = ev.rows[0] as { n: number; c: number };
    expect(a.groups.reduce((s, g) => s + g.answered, 0)).toBe(e.n + v.n);
    expect(a.groups.reduce((s, g) => s + g.correct, 0)).toBe(e.c + v.c);
    for (const g of a.groups) {
      expect(g.accuracy).toBe(g.answered ? Math.round((g.correct / g.answered) * 100) : null);
      if (g.answered < 5) expect(g.level).toBe("INSUFFICIENT");
    }
    const sum = await review.reviewSummary(db, studentId);
    expect(a.groups.reduce((s, g) => s + g.reviewing + g.mastered, 0)).toBe(sum.total);
    expect(a.groups.reduce((s, g) => s + g.mastered, 0)).toBe(sum.masteredCount);
  });

  it("danh sách theo tab: các tab cần ôn / đang củng cố / đã ghi nhớ không giao nhau và khớp số liệu", async () => {
    const now = new Date();
    const s = await review.reviewSummary(db, studentId, now);
    const all = await review.listReviewItems(db, studentId, { tab: "all", filters: {}, page: 1 }, now);
    const today = await review.listReviewItems(db, studentId, { tab: "today", filters: {}, page: 1 }, now);
    const learning = await review.listReviewItems(db, studentId, { tab: "learning", filters: {}, page: 1 }, now);
    const mastered = await review.listReviewItems(db, studentId, { tab: "mastered", filters: {}, page: 1 }, now);
    expect(all.total).toBe(s.total);
    expect(today.total).toBe(s.toReview);
    expect(learning.total).toBe(s.learningCount);
    expect(mastered.total).toBe(s.masteredCount);
    expect(today.total + learning.total + mastered.total).toBe(all.total);
    expect(all.items.length).toBeLessThanOrEqual(review.PAGE_SIZE);
    const filtered = await review.listReviewItems(db, studentId, { tab: "all", filters: { group: "PRONUNCIATION" }, page: 1 }, now);
    expect(filtered.items.every((i) => i.tagLabel.startsWith("Phát âm"))).toBe(true);
  });
});

describe("giáo viên: nhãn kiến thức, phân tích lỗi sai lớp", () => {
  it("gắn nhãn chỉ đổi siêu dữ liệu (nội dung đề giữ nguyên), có ghi nhật ký; nhãn được dùng ngay trong Smart Review", async () => {
    const know = await import("@/server/services/knowledge.service");
    const teacherId = await idOf("gv.lananh@edulingua.local");
    const q = qs.find((x) => x.section === "Ngữ âm")!;
    const before = (await db.execute(sql`select prompt, options, answer, explanation_vi from exam_questions where id = ${q.id}`)).rows[0];
    await expect(know.setQuestionKnowledge(db, teacherId, q.id, { group: "GRAMMAR", topic: "PRONUNCIATION.ENDING_ED" })).rejects.toMatchObject({ status: 422 });
    await expect(know.setQuestionKnowledge(db, teacherId, q.id, { group: null, topic: "KHONG.CO" })).rejects.toMatchObject({ status: 422 });
    expect(await know.setQuestionKnowledge(db, teacherId, q.id, { group: null, topic: "PRONUNCIATION.ENDING_ED" })).toEqual({ group: "PRONUNCIATION", topic: "PRONUNCIATION.ENDING_ED" });
    expect((await db.execute(sql`select prompt, options, answer, explanation_vi from exam_questions where id = ${q.id}`)).rows[0]).toEqual(before);
    const log = await db.execute(sql`select actor_id from audit_logs where action = 'question.knowledge_set' and subject = ${q.id}`);
    expect((log.rows[0] as { actor_id: string }).actor_id).toBe(teacherId);
    const list = await review.listReviewItems(db, studentId, { tab: "all", filters: { topic: "PRONUNCIATION.ENDING_ED" }, page: 1 });
    expect(list.items.map((i) => i.questionId)).toEqual([q.id]);
    expect(list.items[0].tagLabel).toBe("Phát âm – Đuôi ed");
    await know.setQuestionKnowledge(db, teacherId, q.id, { group: null, topic: null }); // xóa nhãn → về nhãn suy ra
    expect((await review.listReviewItems(db, studentId, { tab: "all", filters: { topic: "PRONUNCIATION.ENDING_ED" }, page: 1 })).total).toBe(0);
  });

  it("phân tích lớp: chỉ học sinh trong lớp, số liệu khớp đếm trực tiếp, danh sách sắp theo tên", async () => {
    const cls = await import("@/server/services/class.service");
    const teacherId = await idOf("gv.lananh@edulingua.local");
    const classId = (await cls.listTeacherClasses(db, teacherId))[0].id;
    const { members } = await cls.getTeacherClass(db, teacherId, classId);
    const ids = members.map((m) => m.id);
    expect(ids).toContain(studentId);
    const a = await review.classMistakeAnalysis(db, ids, { days: null });
    const direct = await db.execute(sql`
      select count(*)::int n, count(*) filter (where not (r->>'correct')::boolean)::int w from exam_attempts a
      cross join lateral jsonb_array_elements(a.results) r join exam_questions q on q.id = (r->>'questionId')::uuid
      where a.user_id = any(${`{${ids.join(",")}}`}::uuid[]) and a.status = 'SUBMITTED' and q.type <> 'ESSAY' and coalesce((r->>'pending')::boolean, false) = false`);
    const ev = await db.execute(sql`select count(*)::int n, count(*) filter (where not correct)::int w from review_events where user_id = any(${`{${ids.join(",")}}`}::uuid[])`);
    const d = direct.rows[0] as { n: number; w: number };
    const e = ev.rows[0] as { n: number; w: number };
    expect(a.totals).toMatchObject({ answered: d.n + e.n, wrong: d.w + e.w, students: ids.length });
    expect(a.topics.reduce((s, t) => s + t.answered, 0)).toBe(a.totals.answered);
    expect(a.students.map((s) => s.fullName)).toEqual([...a.students.map((s) => s.fullName)].sort((x, y) => (x < y ? -1 : x > y ? 1 : 0)));
    const me = a.students.find((s) => s.userId === studentId)!;
    const sum = await review.reviewSummary(db, studentId);
    expect(me).toMatchObject({ total: sum.total, toReview: sum.toReview, mastered: sum.masteredCount });
    // Lớp của giáo viên khác: không truy cập được
    await expect(cls.getTeacherClass(db, await idOf("gv.lananh@edulingua.local"), "00000000-0000-4000-8000-000000000000")).rejects.toMatchObject({ status: 404 });
    expect(await review.classMistakeAnalysis(db, [], { days: 30 })).toMatchObject({ topics: [], students: [] });
  });
});

describe("chống dò đáp án bằng mã yêu cầu cũ", () => {
  it("mã yêu cầu đã dùng cho câu A gửi kèm câu B → 409, không trả đáp án, lịch câu B không đổi", async () => {
    const items = (await review.listReviewItems(db, studentId, { tab: "all", filters: {}, page: 1 })).items.filter((i) => i.bucket !== "MASTERED");
    const [a, b] = [qs.find((x) => x.id === items[0].questionId)!, qs.find((x) => x.id === items[1].questionId)!];
    const rid = randomUUID();
    await review.submitAnswer(db, studentId, { questionId: a.id, given: wrongOf(a), requestId: rid, mode: "REVIEW" });
    const before = await row(studentId, b.id);
    await expect(review.submitAnswer(db, studentId, { questionId: b.id, given: wrongOf(b), requestId: rid, mode: "REVIEW" })).rejects.toMatchObject({ status: 409, code: "REQUEST_ID_REUSED" });
    expect(await row(studentId, b.id)).toEqual(before);
  });
});
