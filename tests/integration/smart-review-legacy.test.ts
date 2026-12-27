import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

/**
 * v0.13 (đợt hoàn thiện) – câu sai cũ trước Smart Review, đồng bộ sau rollback, lượt có hỗ trợ, Kho câu sai thu gọn đáp án,
 * đổi trạng thái bộ đề giữa phiên, nhất quán số liệu giữa các màn hình. CSDL kiểm thử độc lập, dữ liệu mẫu.
 */
let db: DB;
let exam: typeof import("@/server/services/exam.service");
let review: typeof import("@/server/services/review.service");
let cls: typeof import("@/server/services/class.service");
let studentId: string;
let otherId: string;
let teacherId: string;
type Q = { id: string; type: string; position: number; answer: { correctIndex?: number; accepted?: string[] }; options: string[] | null; part: string | null };
let qs: Q[] = [];

const idOf = async (email: string) => ((await db.execute(sql`select id from users where email = ${email}`)).rows[0] as { id: string }).id;
const wrongOf = (q: Q) => (q.type === "MCQ" ? (q.answer.correctIndex! + 1) % (q.options?.length ?? 4) : "sai hoàn toàn");
const rightOf = (q: Q) => (q.type === "MCQ" ? q.answer.correctIndex! : q.answer.accepted![0]);
const mcq = (i: number) => qs.filter((x) => x.type === "MCQ" && x.part !== "LISTENING")[i];
const row = async (qid: string, uid = studentId) =>
  (await db.execute(sql`select review_stage, next_review_at, mastered_at, review_count, lapse_count, wrong_count, synced_wrong_count, resolved, review_enrolled_at, assisted_until from mistake_entries where user_id = ${uid} and question_id = ${qid}`))
    .rows[0] as Record<string, unknown> | undefined;
const answer = (q: Q, given: string | number, now: Date, uid = studentId) => review.submitAnswer(db, uid, { questionId: q.id, given, requestId: randomUUID(), mode: "REVIEW" }, now);

beforeAll(async () => {
  db = await freshDatabase();
  exam = await import("@/server/services/exam.service");
  review = await import("@/server/services/review.service");
  cls = await import("@/server/services/class.service");
  studentId = await idOf("hs.minhanh@edulingua.local");
  otherId = await idOf("hs.baokhang@edulingua.local");
  teacherId = await idOf("gv.lananh@edulingua.local");
  qs = (
    await db.execute(sql`
      select q.id, q.type, q.position, q.answer, q.options, g.part from exam_questions q join exam_sets s on s.id = q.exam_set_id
      left join exam_question_groups g on g.id = q.group_id where s.code = 'HSG8-01' order by q.position`)
  ).rows as Q[];
  const { attemptId } = await exam.startAttempt(db, studentId, "HSG8-01");
  await exam.submitAttempt(db, studentId, attemptId, {});
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

describe("câu sai cũ đã khắc phục trước Smart Review", () => {
  it("không tự vào lịch ôn; nằm trong lịch sử Kho câu sai; chủ động đưa vào lịch thì ôn được ngay", async () => {
    const q = mcq(0);
    // Trạng thái sau migration 0017 của một câu cũ đã khắc phục
    await db.execute(sql`update mistake_entries set resolved = true, review_enrolled_at = null, review_origin = 'LEGACY' where user_id = ${studentId} and question_id = ${q.id}`);
    const before = await review.reviewSummary(db, studentId);
    const list = await review.listReviewItems(db, studentId, { tab: "all", filters: {}, page: 1 });
    expect(list.items.some((i) => i.questionId === q.id)).toBe(false);
    await expect(answer(q, rightOf(q), new Date())).rejects.toMatchObject({ status: 404 });
    const bank = await review.mistakeBank(db, studentId);
    expect(bank.open.some((i) => i.questionId === q.id)).toBe(false);
    expect(bank.history.find((h) => h.questionId === q.id)).toMatchObject({ canEnroll: true, position: q.position });
    await review.enrollForReview(db, studentId, q.id);
    await expect(review.enrollForReview(db, studentId, q.id)).rejects.toMatchObject({ status: 409 });
    expect(await row(q.id)).toMatchObject({ review_stage: 0, resolved: true });
    expect((await review.reviewSummary(db, studentId)).newCount).toBe(before.newCount + 1);
    expect((await review.mistakeBank(db, studentId)).history.some((h) => h.questionId === q.id)).toBe(false);
    // học sinh khác không đưa được câu của người khác
    await expect(review.enrollForReview(db, otherId, q.id)).rejects.toMatchObject({ status: 404 });
  });

  it("làm sai lại câu cũ đã khắc phục trong bài thi → tự kích hoạt Smart Review", async () => {
    const q = mcq(1);
    await db.execute(sql`update mistake_entries set resolved = true, review_enrolled_at = null where user_id = ${studentId} and question_id = ${q.id}`);
    expect((await review.listReviewItems(db, studentId, { tab: "all", filters: {}, page: 1 })).items.some((i) => i.questionId === q.id)).toBe(false);
    const { attemptId } = await exam.startAttempt(db, studentId, "HSG8-01");
    await exam.submitAttempt(db, studentId, attemptId, {});
    const r = await row(q.id);
    expect(r).toMatchObject({ review_stage: 0, resolved: false });
    expect(r!.review_enrolled_at).not.toBeNull();
    expect(r!.synced_wrong_count).toBe(r!.wrong_count);
    expect((await review.listReviewItems(db, studentId, { tab: "new", filters: {}, page: 1 })).items.some((i) => i.questionId === q.id)).toBe(true);
  });

  it("câu đang có lịch ôn, làm ĐÚNG lại trong bài thi (resolved = true) → vẫn giữ lịch ôn đang chạy", async () => {
    const q = mcq(2);
    await answer(q, rightOf(q), new Date()); // mốc 1
    const { attemptId } = await exam.startAttempt(db, studentId, "HSG8-01");
    await exam.submitAttempt(db, studentId, attemptId, { [q.id]: rightOf(q) });
    expect(await row(q.id)).toMatchObject({ resolved: true, review_stage: 1 });
    const list = await review.listReviewItems(db, studentId, { tab: "learning", filters: {}, page: 1 });
    expect(list.items.find((i) => i.questionId === q.id)).toMatchObject({ stage: 1, resolved: true });
  });
});

describe("tương thích bản cũ (v0.12.1) và rollback", () => {
  it("bản cũ ghi câu sai lại (chỉ tăng wrong_count) cho câu đang ở mốc 3 → bản mới đưa về mốc 0, tính một lần quên; câu khác không đổi", async () => {
    const q = mcq(3);
    const untouched = mcq(4);
    await db.execute(sql`update mistake_entries set review_stage = 3, next_review_at = now() + interval '5 days', review_count = 3, best_stage = 3, lapse_count = 0 where user_id = ${studentId} and question_id in (${q.id}, ${untouched.id})`);
    const beforeOther = await row(untouched.id);
    // Đúng câu lệnh upsert của v0.12.1 (không biết cột lịch ôn)
    await db.execute(sql`update mistake_entries set wrong_count = wrong_count + 1, resolved = false, updated_at = now() where user_id = ${studentId} and question_id = ${q.id}`);
    expect(await row(q.id)).toMatchObject({ review_stage: 3 }); // chưa đồng bộ
    await review.reviewSummary(db, studentId); // bản mới đọc → đồng bộ
    const r = await row(q.id);
    // lần sai đã nằm trong wrong_count → không cộng thêm lapse_count (giao diện hiện wrong_count + lapse_count, không đếm hai lần)
    expect(r).toMatchObject({ review_stage: 0, lapse_count: 0, mastered_at: null });
    expect(r!.synced_wrong_count).toBe(r!.wrong_count);
    expect(await row(untouched.id)).toEqual(beforeOther);
    // chạy lại nhiều lần không đổi kết quả
    await review.reconcileSchedules(db, [studentId]);
    expect(await row(q.id)).toEqual(r);
  });

  it("bản cũ thêm câu sai MỚI sau migration (cột mới nhận giá trị mặc định) → bản mới đưa vào lịch, mốc 0", async () => {
    const q = qs.find((x) => x.type === "MCQ")!;
    await db.execute(sql`delete from mistake_entries where user_id = ${otherId}`);
    await db.execute(sql`insert into mistake_entries (user_id, question_id, last_given, wrong_count) values (${otherId}, ${q.id}, '0', 1)`);
    const s = await review.reviewSummary(db, otherId);
    expect(s).toMatchObject({ newCount: 1, total: 1 });
    expect(await row(q.id, otherId)).toMatchObject({ review_stage: 0, synced_wrong_count: 1 });
    await db.execute(sql`delete from mistake_entries where user_id = ${otherId}`);
  });

  it("lượt ôn gửi khi dòng chưa đồng bộ (vừa rollback) → tính từ mốc 0, không lên mốc sai", async () => {
    const q = mcq(5);
    await db.execute(sql`update mistake_entries set review_stage = 2, next_review_at = now() - interval '1 hour', synced_wrong_count = wrong_count - 1 where user_id = ${studentId} and question_id = ${q.id}`);
    const fb = await answer(q, rightOf(q), new Date());
    expect(fb).toMatchObject({ stageBefore: 0, stageAfter: 1 });
    expect((await row(q.id))!.synced_wrong_count).toBe((await row(q.id))!.wrong_count);
  });
});

describe("lượt có hỗ trợ và Kho câu sai", () => {
  it("câu đang cần ôn: Kho câu sai KHÔNG gửi đáp án; xem lời giải → ghi nhận ở máy chủ, lượt đúng trong 12 giờ không tăng mốc; sau đó tính bình thường", async () => {
    const q = mcq(6);
    const bank = await review.mistakeBank(db, studentId);
    const item = bank.open.find((i) => i.questionId === q.id)!;
    expect(item.status).toBe("NEEDS_REVIEW");
    expect(item.solution).toBeNull();
    expect(JSON.stringify(item)).not.toContain("correctIndex");
    const t0 = new Date();
    const sol = await review.revealSolution(db, studentId, q.id, t0);
    expect(sol.answer.correctIndex).toBe(q.answer.correctIndex);
    expect(new Date(sol.assistedUntil).getTime()).toBe(t0.getTime() + 12 * 3_600_000);
    const s1 = await review.startSession(db, studentId, "all", {}, new Date(t0.getTime() + 60_000), q.id);
    expect(s1.questions).toHaveLength(1);
    expect(s1.questions[0]).toMatchObject({ questionId: q.id, assisted: true });
    const fb = await answer(q, rightOf(q), new Date(t0.getTime() + 60_000));
    expect(fb).toMatchObject({ correct: true, assisted: true, advanced: false, stageAfter: 0 });
    const ev = await db.execute(sql`select assisted from review_events where user_id = ${studentId} and question_id = ${q.id} order by created_at desc limit 1`);
    expect((ev.rows[0] as { assisted: boolean }).assisted).toBe(true);
    // hết 12 giờ → lượt tự làm, lên mốc
    const later = await answer(q, rightOf(q), new Date(t0.getTime() + 12 * 3_600_000 + 1000));
    expect(later).toMatchObject({ assisted: false, advanced: true, stageAfter: 1 });
    // câu đang củng cố (chưa đến hạn): Kho câu sai hiện đáp án như trước
    expect((await review.mistakeBank(db, studentId, new Date(t0.getTime() + 12 * 3_600_000 + 2000))).open.find((i) => i.questionId === q.id)).toMatchObject({ status: "SCHEDULED" });
  });

  it("trả lời sai trong phiên ôn (phản hồi hiện lời giải) → lượt đúng ngay sau đó là lượt có hỗ trợ", async () => {
    const q = mcq(7);
    const t = new Date();
    await answer(q, wrongOf(q), t);
    expect(await answer(q, rightOf(q), new Date(t.getTime() + 30_000))).toMatchObject({ assisted: true, advanced: false, stageAfter: 0 });
  });

  it("không xem được lời giải câu của người khác, hoặc khi đang làm dở bộ đề chứa câu; Kho câu sai đánh dấu tạm ẩn", async () => {
    const q = mcq(8);
    await expect(review.revealSolution(db, otherId, q.id)).rejects.toMatchObject({ status: 404 });
    const { attemptId } = await exam.startAttempt(db, studentId, "HSG8-01");
    try {
      await expect(review.revealSolution(db, studentId, q.id)).rejects.toMatchObject({ status: 409, code: "EXAM_IN_PROGRESS" });
      const item = (await review.mistakeBank(db, studentId)).open.find((i) => i.questionId === q.id)!;
      expect(item).toMatchObject({ status: "PAUSED", solution: null });
    } finally {
      await exam.submitAttempt(db, studentId, attemptId, {});
    }
  });
});

describe("luyện thêm không vượt quy tắc hỗ trợ", () => {
  it("luyện thêm một câu cũng đang nằm trong lịch ôn (thấy lời giải ở phản hồi) → câu đó 12 giờ là lượt có hỗ trợ", async () => {
    await db.execute(sql`update exam_sets set status = 'PUBLISHED' where code = 'HSG8-01'`);
    try {
      const src = qs.find((x) => x.type === "MCQ" && x.part !== "LISTENING" && x.position > 0 && qs.filter((y) => y.type === "MCQ").length > 0)!;
      // tìm một câu gốc có câu tương tự
      let pair: { src: Q; target: Q } | null = null;
      for (const cand of qs.filter((x) => x.type === "MCQ" && x.part !== "LISTENING")) {
        const r = await review.findSimilar(db, studentId, cand.id).catch(() => null);
        if (r?.questions.length) {
          pair = { src: cand, target: qs.find((x) => x.id === r.questions[0].questionId)! };
          break;
        }
      }
      expect(src).toBeTruthy();
      expect(pair).not.toBeNull();
      const { target } = pair!;
      await db.execute(sql`update mistake_entries set assisted_until = null, review_stage = 0, mastered_at = null, resolved = false, review_enrolled_at = now(), synced_wrong_count = wrong_count where user_id = ${studentId} and question_id = ${target.id}`);
      const t = new Date();
      const p = await review.submitAnswer(db, studentId, { questionId: target.id, given: rightOf(target), requestId: randomUUID(), mode: "PRACTICE", sourceQuestionId: pair!.src.id }, t);
      expect(p).toMatchObject({ mode: "PRACTICE", correct: true });
      const r = await row(target.id);
      expect(new Date(r!.assisted_until as string).getTime()).toBeGreaterThan(t.getTime());
      await db.execute(sql`update exam_sets set status = 'IN_REVIEW' where code = 'HSG8-01'`);
      expect(await answer(target, rightOf(target), new Date(t.getTime() + 60_000))).toMatchObject({ assisted: true, advanced: false });
    } finally {
      await db.execute(sql`update exam_sets set status = 'IN_REVIEW' where code = 'HSG8-01'`);
    }
  });
});

describe("đổi trạng thái bộ đề giữa phiên ôn", () => {
  it("giáo viên chuyển bộ đề về bản nháp khi học sinh đang ôn → không chấm (409), lịch không đổi, câu tạm rời Smart Review; mở lại thì trở lại", async () => {
    const q = mcq(9);
    const sess = await review.startSession(db, studentId, "all", {});
    expect(sess.questions.some((x) => x.questionId === q.id)).toBe(true);
    const before = await row(q.id);
    const total = (await review.reviewSummary(db, studentId)).total;
    await db.execute(sql`update exam_sets set status = 'DRAFT' where code = 'HSG8-01'`);
    try {
      await expect(answer(q, rightOf(q), new Date())).rejects.toMatchObject({ status: 409, code: "QUESTION_UNAVAILABLE" });
      expect(await row(q.id)).toEqual(before);
      expect((await review.reviewSummary(db, studentId)).total).toBe(0);
      expect((await review.mistakeBank(db, studentId)).open.find((i) => i.questionId === q.id)).toMatchObject({ status: "NOT_REVIEWABLE" });
    } finally {
      await db.execute(sql`update exam_sets set status = 'IN_REVIEW' where code = 'HSG8-01'`);
    }
    expect((await review.reviewSummary(db, studentId)).total).toBe(total);
  });
});

describe("nhất quán số liệu giữa các màn hình", () => {
  it("Hôm nay = Smart Review (tab) = Hành trình = trang giáo viên = Kho câu sai (câu cần ôn chưa khắc phục)", async () => {
    const s = await review.reviewSummary(db, studentId);
    const list = await review.listReviewItems(db, studentId, { tab: "today", filters: {}, page: 1 });
    expect(list.tabCounts.today).toBe(s.toReview);
    expect(list.tabCounts.new).toBe(s.newCount);
    expect(list.tabCounts.learning).toBe(s.learningCount);
    expect(list.tabCounts.mastered).toBe(s.masteredCount);
    expect(list.tabCounts.all).toBe(s.total);
    expect(s.toReview).toBe(s.newCount + s.dueCount);
    expect(s.total).toBe(s.newCount + s.dueCount + s.learningCount + s.masteredCount);
    const { getStudentPath } = await import("@/server/services/path.service");
    const path = await getStudentPath(db, studentId);
    const rec = JSON.stringify(path);
    if (s.toReview > 0) expect(rec).toContain(`Ôn lại ${s.toReview} câu`);
    const classId = (await cls.listTeacherClasses(db, teacherId))[0].id;
    const { members } = await cls.getTeacherClass(db, teacherId, classId);
    const a = await review.classMistakeAnalysis(db, members.map((m) => m.id), { days: null });
    expect(a.students.find((x) => x.userId === studentId)).toMatchObject({ total: s.total, toReview: s.toReview, mastered: s.masteredCount });
    const bank = await review.mistakeBank(db, studentId);
    const enrolledResolvedDue = (
      await db.execute(sql`select count(*)::int n from mistake_entries m join exam_questions q on q.id = m.question_id
        where m.user_id = ${studentId} and m.resolved = true and m.review_enrolled_at is not null and q.type <> 'ESSAY' and m.mastered_at is null and (m.review_stage = 0 or m.next_review_at <= now())`)
    ).rows[0] as { n: number };
    expect(bank.open.filter((i) => i.status === "NEEDS_REVIEW").length + enrolledResolvedDue.n).toBe(s.toReview);
  });
});
