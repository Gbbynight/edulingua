/**
 * Giao đề của giáo viên cho lớp, học sinh làm bài, chấm điểm.
 * - Học sinh chỉ nhận dữ liệu qua `studentView` (chép từng trường được phép). Đáp án chỉ ra khỏi máy chủ khi `answersOpen`.
 * - Lượt làm giữ `releaseId` riêng: giáo viên giao bản mới không đổi đề, đáp án, điểm của lượt đã bắt đầu.
 * - Giờ làm bài do máy chủ tính, không tin đồng hồ máy học sinh.
 */
import { createHash, randomInt } from "node:crypto";
import { and, asc, desc, eq, inArray, isNotNull, isNull, lt, or, sql } from "drizzle-orm";
import { z } from "zod";
import type { DB } from "../db/client";
import { classes, classMembers, teacherExamAssignments, teacherExamRecordings, teacherExamReleases, teacherExams, teacherExamSubmissions, users } from "../db/schema";
import { ApiError } from "../http";
import { decrypt, deleteStoredFile, encrypt, readEncrypted, recordingKey, storage } from "../storage";
import { TALK_CHUNK_BYTES, TALK_MAX_PARTS } from "@/lib/chunked-upload";
import { answersOpen, assignEditSchema, assignSchema, cleanAnswers, deadlineOf, gradeAll, GRACE_MS, maxScoreOf, mergeAnswers, studentView, sumScore, type ManualMark } from "@/lib/teacher-exam/assign";
import { allQuestions, examContentSchema, type ExamContent } from "@/lib/teacher-exam/model";
import { recordActivity } from "./activity.service";
import { audit } from "./audit";
import { retentionDays, validateWav } from "./pronunciation-core";
import { getRelease, lockOwnExam, makeRelease, releaseFile, UUID_RE } from "./teacher-exam-release.service";

type Assignment = typeof teacherExamAssignments.$inferSelect;
type Submission = typeof teacherExamSubmissions.$inferSelect;
const A = teacherExamAssignments, S = teacherExamSubmissions, R = teacherExamReleases;
const gone = (what = "bài này") => new ApiError(404, "NOT_FOUND", `Không tìm thấy ${what}.`);
const expired = (s: Pick<Submission, "deadlineAt">, now = Date.now()) => s.deadlineAt !== null && s.deadlineAt.getTime() + GRACE_MS < now;

// ====================== GIÁO VIÊN: giao đề ======================

export const assignExamSchema = z.object({ version: z.number().int().min(1), assign: assignSchema }).strict();

/** Giao cho một hoặc nhiều lớp của mình. Bấm hai lần (cùng clientKey) chỉ tạo một lần giao. */
export async function assignExam(db: DB, teacherId: string, examId: string, raw: z.input<typeof assignExamSchema>) {
  const { version, assign: a } = assignExamSchema.parse(raw);
  const now = new Date();
  if (a.dueAt && a.dueAt <= now) throw new ApiError(422, "VALIDATION", "Hạn nộp phải ở sau thời điểm hiện tại.", { dueAt: "Hạn nộp đã qua" });
  const classIds = [...new Set(a.classIds)];
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const exam = await lockOwnExam(t, teacherId, examId);
    const done = await tx.select().from(A).where(and(eq(A.ownerId, teacherId), eq(A.clientKey, a.clientKey)));
    if (done.length) {
      // Lần bấm trước đã giao xong nhưng trình duyệt không nhận được trả lời, rồi thầy cô đổi lựa chọn: không báo nhầm là đã giao theo lựa chọn mới
      const pick = (x: { mode: string; durationMinutes: number | null; maxAttempts: number | null; opensAt: Date | null; dueAt: Date | null; shuffleQuestions: boolean; shuffleOptions: boolean; revealWhen: string }, cls: (string | null)[], note: string | null) =>
        JSON.stringify([[...cls].sort(), x.mode, x.durationMinutes, x.maxAttempts, x.opensAt?.getTime() ?? null, x.dueAt?.getTime() ?? null, x.shuffleQuestions, x.shuffleOptions, x.revealWhen, note || null]);
      if (pick(done[0], done.map((d) => d.classId), done[0].instructions) !== pick(a, classIds, a.instructions)) throw new ApiError(409, "ALREADY_ASSIGNED", "Lần bấm trước đã giao xong đề này. Hãy mở mục “Bài đã giao” để xem và đổi thời hạn ở đó.");
      return { assignments: done.map(({ id, classId }) => ({ id, classId })), created: false };
    }
    const own = await tx.select({ id: classes.id }).from(classes).where(and(inArray(classes.id, classIds), eq(classes.teacherId, teacherId), eq(classes.archived, false)));
    if (own.length !== classIds.length) throw gone("lớp");
    const release = await makeRelease(t, exam, version);
    const rows = await tx
      .insert(A)
      .values(classIds.map((classId) => ({ releaseId: release.id, classId, ownerId: teacherId, clientKey: a.clientKey, mode: a.mode, instructions: a.instructions || null, durationMinutes: a.durationMinutes, maxAttempts: a.maxAttempts, opensAt: a.opensAt, dueAt: a.dueAt, shuffleQuestions: a.shuffleQuestions, shuffleOptions: a.shuffleOptions, revealWhen: a.revealWhen })))
      .returning({ id: A.id, classId: A.classId });
    for (const r of rows) await audit(t, { actorId: teacherId, action: "teacher_exam.assign", subject: r.id, meta: { classId: r.classId, releaseId: release.id } });
    return { assignments: rows, created: true };
  });
}

/** Lần giao của chính giáo viên VÀ lớp vẫn do giáo viên đó phụ trách. */
async function ownAssignment(db: DB, teacherId: string, id: string, lock = false) {
  if (!UUID_RE.test(id)) throw gone();
  const q = db.select({ a: A, className: classes.name }).from(A).innerJoin(classes, eq(classes.id, A.classId)).where(and(eq(A.id, id), eq(A.ownerId, teacherId), eq(classes.teacherId, teacherId))).limit(1);
  const [r] = lock ? await q.for("update", { of: A }) : await q;
  if (!r) throw gone();
  return { ...r.a, className: r.className };
}

export const assignActionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("edit"), limits: assignEditSchema }).strict(),
  z.object({ action: z.literal("close") }).strict(),
  /** Giao nhầm lớp: bỏ hẳn lần giao, chỉ khi chưa em nào vào làm. */
  z.object({ action: z.literal("cancel") }).strict(),
  z.object({ action: z.literal("reopen") }).strict(),
  z.object({ action: z.literal("reveal") }).strict(),
  z.object({ action: z.literal("upgrade"), version: z.number().int().min(1) }).strict(),
]);

/**
 * Bài kiểm tra: em nào đã xem được đáp án thì không được có thêm lượt làm.
 * Chặn khi mở lại bài, lùi hạn hay thêm lượt mà việc đó cho em ấy làm tiếp.
 */
async function guardSeen(tx: DB, a: Assignment, next: { maxAttempts: number | null; dueAt: Date | null; revealWhen: string }, now: Date) {
  if (a.mode !== "TEST") return;
  const rows = await tx.select({ used: sql<number>`count(*)::int`, sent: sql<number>`(count(*) filter (where ${S.status} = 'SUBMITTED'))::int` }).from(S).where(eq(S.assignmentId, a.id)).groupBy(S.studentId);
  const seen = rows.filter((r) => r.sent > 0 && answersOpen(a, r.sent));
  // Đổi lúc công bố sau khi có em đã xem thì đáp án vẫn lộ, mà lần đổi sau lại tưởng là chưa ai xem
  if (seen.length && next.revealWhen !== a.revealWhen) throw new ApiError(409, "REVEALED", "Có em đã xem được đáp án nên không đổi được lúc công bố đáp án.");
  if (next.dueAt && next.dueAt <= now) return;
  if (seen.some((r) => next.maxAttempts === null || r.used < next.maxAttempts)) throw new ApiError(409, "REVEALED", "Có em đã xem được đáp án của bài này nên không thể cho làm thêm. Hãy giao lại thành bài mới.");
}

export async function changeAssignment(db: DB, teacherId: string, id: string, raw: z.input<typeof assignActionSchema>) {
  const input = assignActionSchema.parse(raw);
  await ownAssignment(db, teacherId, id);
  await finalizeExpired(db, { assignmentId: id });
  const now = new Date();
  await db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    // Thứ tự khóa giống lúc giao đề: đề trước, lần giao sau
    if (input.action === "upgrade") {
      const cur = await ownAssignment(t, teacherId, id);
      const [rel] = await tx.select({ examId: R.examId }).from(R).where(eq(R.id, cur.releaseId)).limit(1);
      if (!rel?.examId) throw new ApiError(409, "NO_DRAFT", "Bản thảo của đề này đã bị xóa nên không có bản mới để cập nhật.");
      const next = await makeRelease(t, await lockOwnExam(t, teacherId, rel.examId), input.version);
      await ownAssignment(t, teacherId, id, true);
      await tx.update(A).set({ releaseId: next.id, updatedAt: now }).where(eq(A.id, id));
      await audit(t, { actorId: teacherId, action: "teacher_exam.assign_upgrade", subject: id, meta: { from: cur.releaseId, to: next.id } });
      return;
    }
    const a = await ownAssignment(t, teacherId, id, true);
    if (input.action === "edit") {
      const l = input.limits;
      if (a.closedAt || a.revealedAt) throw new ApiError(409, "CLOSED", "Bài đã kết thúc. Hãy mở lại bài trước khi đổi thời hạn.");
      const dueChanged = l.dueAt?.getTime() !== a.dueAt?.getTime();
      if (dueChanged && l.dueAt && l.dueAt <= now) throw new ApiError(422, "VALIDATION", "Hạn nộp phải ở sau thời điểm hiện tại. Muốn kết thúc ngay, hãy bấm “Thu bài”.", { dueAt: "Hạn nộp đã qua" });
      if (a.revealWhen === "AFTER_DUE" && a.dueAt && now > a.dueAt && (dueChanged || l.revealWhen !== a.revealWhen)) throw new ApiError(409, "REVEALED", "Đáp án đã được công bố theo hạn nộp cũ nên không đổi được hạn. Hãy giao lại thành bài mới.");
      await guardSeen(t, a, l, now);
      await tx.update(A).set({ durationMinutes: l.durationMinutes, maxAttempts: l.maxAttempts, opensAt: l.opensAt, dueAt: l.dueAt, revealWhen: l.revealWhen, instructions: l.instructions || null, updatedAt: now }).where(eq(A.id, id));
      // Các em đang làm theo hạn mới ngay
      const open = await tx.select({ id: S.id, startedAt: S.startedAt }).from(S).where(and(eq(S.assignmentId, id), eq(S.status, "IN_PROGRESS")));
      for (const s of open) await tx.update(S).set({ deadlineAt: deadlineOf(s.startedAt, l.durationMinutes, l.dueAt) }).where(eq(S.id, s.id));
    } else if (input.action === "reopen") {
      if (a.revealedAt) throw new ApiError(409, "REVEALED", "Đáp án đã công bố nên không mở lại được. Hãy giao lại thành bài mới.");
      await guardSeen(t, a, a, now);
      await tx.update(A).set({ closedAt: null, updatedAt: now }).where(eq(A.id, id));
    } else if (input.action === "cancel") {
      const [one] = await tx.select({ id: S.id }).from(S).where(eq(S.assignmentId, id)).limit(1);
      if (one) throw new ApiError(409, "HAS_WORK", "Đã có em vào làm nên không hủy được. Thầy cô dùng nút “Thu bài” để kết thúc.");
      await tx.delete(A).where(eq(A.id, id));
    } else {
      await tx.update(A).set({ closedAt: a.closedAt ?? now, ...(input.action === "reveal" ? { revealedAt: a.revealedAt ?? now } : {}), updatedAt: now }).where(eq(A.id, id));
    }
    await audit(t, { actorId: teacherId, action: `teacher_exam.assign_${input.action}`, subject: id });
  });
  // Thu bài, công bố: bài đang làm được nộp bằng những câu đã lưu
  if (input.action === "close" || input.action === "reveal") await finalizeExpired(db, { assignmentId: id, all: true });
}

const pendingCount = sql<number>`(select count(*)::int from ${S} s where s.assignment_id = "teacher_exam_assignments"."id" and s.status = 'SUBMITTED' and s.grading_status = 'PENDING_MANUAL')`;
export async function listAssigned(db: DB, teacherId: string) {
  await finalizeExpired(db, { teacherId });
  return db
    .select({
      id: A.id, title: R.title, className: classes.name, classId: classes.id, mode: A.mode, questionCount: R.questionCount, number: R.number, createdAt: A.createdAt, opensAt: A.opensAt, dueAt: A.dueAt, closedAt: A.closedAt,
      members: sql<number>`(select count(*)::int from ${classMembers} m where m.class_id = "classes"."id")`,
      submitted: sql<number>`(select count(distinct s.student_id)::int from ${S} s where s.assignment_id = "teacher_exam_assignments"."id" and s.status = 'SUBMITTED')`,
      pending: pendingCount,
    })
    .from(A).innerJoin(R, eq(R.id, A.releaseId)).innerJoin(classes, eq(classes.id, A.classId))
    .where(and(eq(A.ownerId, teacherId), eq(classes.teacherId, teacherId)))
    .orderBy(desc(A.createdAt)).limit(300);
}

/** Các bài có câu tự luận, câu nói đang chờ giáo viên chấm. Nộp trước xếp trước. */
export async function listToGrade(db: DB, teacherId: string) {
  await finalizeExpired(db, { teacherId });
  return db
    .select({ id: S.id, assignmentId: A.id, title: R.title, className: classes.name, student: users.fullName, attemptNo: S.attemptNo, submittedAt: S.submittedAt })
    .from(S).innerJoin(A, eq(A.id, S.assignmentId)).innerJoin(R, eq(R.id, S.releaseId)).innerJoin(classes, eq(classes.id, A.classId)).innerJoin(users, eq(users.id, S.studentId))
    .where(and(eq(A.ownerId, teacherId), eq(classes.teacherId, teacherId), eq(S.status, "SUBMITTED"), eq(S.gradingStatus, "PENDING_MANUAL")))
    .orderBy(asc(S.submittedAt)).limit(300);
}

/** Kết quả một lần giao: từng học sinh, từng câu. */
export async function assignmentReport(db: DB, teacherId: string, id: string) {
  const a = await ownAssignment(db, teacherId, id);
  await finalizeExpired(db, { assignmentId: id });
  const [release, members, subs] = await Promise.all([
    getRelease(db, a.releaseId),
    db.select({ id: users.id, name: users.fullName }).from(classMembers).innerJoin(users, eq(users.id, classMembers.studentId)).where(eq(classMembers.classId, a.classId!)),
    db.select({ s: S, name: users.fullName, number: R.number }).from(S).innerJoin(users, eq(users.id, S.studentId)).innerJoin(R, eq(R.id, S.releaseId)).where(eq(S.assignmentId, id)).orderBy(asc(S.attemptNo)),
  ]);
  const inClass = new Set(members.map((m) => m.id));
  const people = new Map<string, { id: string; name: string; left: boolean }>(members.map((m) => [m.id, { ...m, left: false }]));
  for (const x of subs) if (!inClass.has(x.s.studentId)) people.set(x.s.studentId, { id: x.s.studentId, name: x.name, left: true });
  const rows = [...people.values()].sort((x, y) => x.name.localeCompare(y.name, "vi")).map((p) => {
    const mine = subs.filter((x) => x.s.studentId === p.id);
    const attempts = mine.map(({ s, number }) => ({ id: s.id, no: s.attemptNo, status: s.status, score: s.score, maxScore: s.maxScore, gradingStatus: s.gradingStatus, startedAt: s.startedAt, submittedAt: s.submittedAt, autoSubmitted: s.autoSubmitted, version: number }));
    const best = attempts.filter((x) => x.status === "SUBMITTED").reduce<(typeof attempts)[number] | null>((b, x) => (!b || ratio(x) > ratio(b) ? x : b), null);
    return { ...p, attempts, best };
  });
  // Thống kê từng câu: lượt tốt nhất của mỗi em, chỉ tính bài làm đúng phiên bản đang giao
  const bestIds = new Set(rows.map((r) => r.best?.id));
  const counted = subs.filter((x) => bestIds.has(x.s.id) && x.s.releaseId === a.releaseId && x.s.marks);
  const items = allQuestions(release.content).map((q) => {
    const marks = counted.map((x) => ({ m: x.s.marks![q.id], hand: x.s.manual[q.id], given: x.s.answers[q.id] })).filter((x) => x.m);
    const graded = marks.filter((x) => x.hand || x.m.right !== null);
    const full = graded.filter((x) => (x.hand ? x.hand.points >= (q.points ?? 0) - 0.0001 : x.m.right)).length;
    const wrong = new Map<number, number>();
    if (q.type === "MCQ") for (const x of marks) if (Array.isArray(x.given) && !q.correct.includes(x.given[0])) wrong.set(x.given[0], (wrong.get(x.given[0]) ?? 0) + 1);
    const top = [...wrong].sort((x, y) => y[1] - x[1])[0];
    return { id: q.id, number: q.number, prompt: q.prompt, graded: graded.length, full, blank: marks.filter((x) => (q.type === "SPEAKING" ? x.m.right === false : x.given === undefined)).length, topWrong: top ? { option: top[0], count: top[1] } : null };
  });
  const [draft] = release.examId ? await db.select({ id: teacherExams.id, version: teacherExams.version, status: teacherExams.status }).from(teacherExams).where(eq(teacherExams.id, release.examId)).limit(1) : [];
  const upgradable = Boolean(draft && draft.status !== "ARCHIVED" && draft.version !== release.sourceVersion);
  return { assignment: a, release, rows, items, counted: counted.length, draft: draft ?? null, upgradable, answersOpen: answersOpen(a, 0) };
}
/** Nội dung đề của một lần giao, để trình chiếu. */
export async function assignmentRelease(db: DB, teacherId: string, id: string) {
  return getRelease(db, (await ownAssignment(db, teacherId, id)).releaseId);
}
const ratio = (x: { score: number | null; maxScore: number | null }) => (x.score ?? 0) / (x.maxScore || 1);
export type AssignmentReport = Awaited<ReturnType<typeof assignmentReport>>;

/** Bài làm của một học sinh, kèm đáp án, cho giáo viên chấm. */
export async function submissionForTeacher(db: DB, teacherId: string, id: string) {
  const [x] = UUID_RE.test(id) ? await db.select({ s: S, name: users.fullName }).from(S).innerJoin(users, eq(users.id, S.studentId)).where(eq(S.id, id)).limit(1) : [];
  if (!x) throw gone("bài làm");
  const a = await ownAssignment(db, teacherId, x.s.assignmentId);
  if (x.s.status !== "SUBMITTED") throw new ApiError(409, "IN_PROGRESS", "Học sinh đang làm bài này, chưa xem được.");
  const [release, recordings] = await Promise.all([getRelease(db, x.s.releaseId), recordingsOf(db, id)]);
  return { submission: x.s, student: x.name, assignment: a, release, recordings };
}

export const gradeSchema = z
  .object({
    /** `null` = bỏ điểm đã chấm tay, trở về điểm máy chấm. */
    marks: z.record(z.string().max(40), z.object({ points: z.number().min(0), comment: z.string().trim().max(2000).default("") }).strict().nullable()),
    feedback: z.string().trim().max(4000).default(""),
  })
  .strict();

export async function gradeSubmission(db: DB, teacherId: string, id: string, raw: z.input<typeof gradeSchema>) {
  const input = gradeSchema.parse(raw);
  const { release } = await submissionForTeacher(db, teacherId, id);
  const qs = new Map(allQuestions(release.content).map((q) => [q.id, q]));
  for (const [qid, m] of Object.entries(input.marks)) {
    const q = qs.get(qid);
    if (!q) throw new ApiError(422, "VALIDATION", "Có câu không thuộc đề này. Hãy tải lại trang.");
    if (m && m.points > (q.points ?? 0) + 0.0001) throw new ApiError(422, "VALIDATION", `Câu ${q.number} tối đa ${String(q.points ?? 0).replace(".", ",")} điểm.`);
  }
  return db.transaction(async (tx) => {
    const [s] = await tx.select().from(S).where(eq(S.id, id)).for("update");
    const manual: Record<string, ManualMark> = { ...s.manual };
    for (const [qid, m] of Object.entries(input.marks)) {
      if (m) manual[qid] = { points: m.points, ...(m.comment ? { comment: m.comment } : {}) };
      else delete manual[qid];
    }
    const { score, pending } = sumScore(s.marks ?? {}, manual);
    const gradingStatus = pending ? ("PENDING_MANUAL" as const) : Object.keys(manual).length ? ("GRADED" as const) : ("AUTO" as const);
    await tx.update(S).set({ manual, score, gradingStatus, feedback: input.feedback || null, gradedBy: teacherId, gradedAt: new Date() }).where(eq(S.id, id));
    await audit(tx as unknown as DB, { actorId: teacherId, action: "teacher_exam.grade", subject: id, meta: { from: s.score, to: score, questions: Object.keys(input.marks).length } });
    return { score, maxScore: s.maxScore, pending, gradingStatus };
  });
}

// ====================== HỌC SINH ======================

/** Lần giao mà học sinh này được thấy: lớp mình đang học, hoặc đề trong kho chung. */
async function visibleAssignment(db: DB, studentId: string, id: string) {
  if (!UUID_RE.test(id)) throw gone();
  const [r] = await db
    .select({ a: A, className: classes.name, title: R.title, grade: R.grade, questionCount: R.questionCount, share: R.shareStatus, author: users.fullName })
    .from(A).innerJoin(R, eq(R.id, A.releaseId)).innerJoin(users, eq(users.id, A.ownerId)).leftJoin(classes, eq(classes.id, A.classId)).leftJoin(classMembers, and(eq(classMembers.classId, A.classId), eq(classMembers.studentId, studentId)))
    .where(and(eq(A.id, id), or(and(isNotNull(classMembers.studentId), eq(classes.archived, false)), and(isNull(A.classId), eq(R.shareStatus, "PUBLISHED")))))
    .limit(1);
  if (!r) throw gone();
  return r;
}

const latest = (studentId: string) => sql<{ id: string; status: string; score: number | null; max: number | null; grading: string } | null>`(select json_build_object('id', s.id, 'status', s.status, 'score', s.score, 'max', s.max_score, 'grading', s.grading_status) from ${S} s where s.assignment_id = "teacher_exam_assignments"."id" and s.student_id = ${studentId} order by s.attempt_no desc limit 1)`;
const usedBy = (studentId: string) => sql<number>`(select count(*)::int from ${S} s where s.assignment_id = "teacher_exam_assignments"."id" and s.student_id = ${studentId})`;
const studentRow = (studentId: string) => ({ id: A.id, title: R.title, grade: R.grade, questionCount: R.questionCount, mode: A.mode, durationMinutes: A.durationMinutes, opensAt: A.opensAt, dueAt: A.dueAt, closedAt: A.closedAt, maxAttempts: A.maxAttempts, className: classes.name, author: users.fullName, last: latest(studentId), used: usedBy(studentId) });

export async function listForStudent(db: DB, studentId: string, withShared = true) {
  await finalizeExpired(db, { studentId });
  const base = () => db.select(studentRow(studentId)).from(A).innerJoin(R, eq(R.id, A.releaseId)).innerJoin(users, eq(users.id, A.ownerId));
  const [assigned, shared] = await Promise.all([
    base().innerJoin(classes, and(eq(classes.id, A.classId), eq(classes.archived, false))).innerJoin(classMembers, and(eq(classMembers.classId, A.classId), eq(classMembers.studentId, studentId))).orderBy(desc(A.createdAt)).limit(200),
    !withShared ? [] : base().leftJoin(classes, eq(classes.id, A.classId)).where(and(isNull(A.classId), isNull(A.closedAt), eq(R.shareStatus, "PUBLISHED"))).orderBy(asc(R.grade), asc(R.title)).limit(300),
  ]);
  const now = Date.now();
  return { assigned: assigned.map((r) => ({ ...r, state: stateOf(r, now) })), shared: shared.map((r) => ({ ...r, state: stateOf(r, now) })) };
}
export type StudentExamRow = Awaited<ReturnType<typeof listForStudent>>["assigned" | "shared"][number];
type StateInput = { opensAt: Date | null; dueAt: Date | null; closedAt: Date | null; maxAttempts: number | null; used: number; last: { status: string } | null };
/** DOING: đang làm dở; TODO: chưa làm; AGAIN: đã nộp, còn lượt; DONE: hết lượt hoặc đã kết thúc; SOON: chưa mở; MISSED: hết hạn mà chưa làm. */
function stateOf(r: StateInput, now: number): "DOING" | "TODO" | "AGAIN" | "DONE" | "SOON" | "MISSED" {
  if (r.last?.status === "IN_PROGRESS") return "DOING";
  const over = r.closedAt !== null || (r.dueAt !== null && now > r.dueAt.getTime());
  if (over) return r.used ? "DONE" : "MISSED";
  if (r.opensAt && now < r.opensAt.getTime()) return "SOON";
  if (!r.used) return "TODO";
  return r.maxAttempts !== null && r.used >= r.maxAttempts ? "DONE" : "AGAIN";
}

/** Bài cần làm, hiện ở trang chủ học sinh. */
export async function examsToDo(db: DB, studentId: string, limit = 5) {
  const { assigned } = await listForStudent(db, studentId, false);
  return assigned.filter((r) => r.state === "DOING" || r.state === "TODO").sort((a, b) => (a.dueAt?.getTime() ?? Infinity) - (b.dueAt?.getTime() ?? Infinity)).slice(0, limit);
}

export async function assignmentForStudent(db: DB, studentId: string, id: string) {
  const v = await visibleAssignment(db, studentId, id);
  await finalizeExpired(db, { assignmentId: id, studentId });
  const subs = await db.select({ id: S.id, no: S.attemptNo, status: S.status, score: S.score, maxScore: S.maxScore, gradingStatus: S.gradingStatus, submittedAt: S.submittedAt, deadlineAt: S.deadlineAt }).from(S).where(and(eq(S.assignmentId, id), eq(S.studentId, studentId))).orderBy(desc(S.attemptNo));
  const { a, share: _share, ...info } = v;
  void _share;
  return {
    ...info, id: a.id, mode: a.mode, instructions: a.instructions, durationMinutes: a.durationMinutes, maxAttempts: a.maxAttempts, opensAt: a.opensAt, dueAt: a.dueAt, closedAt: a.closedAt, revealWhen: a.revealWhen,
    attempts: subs, state: stateOf({ ...a, used: subs.length, last: subs[0] ?? null }, Date.now()),
  };
}

export async function startSubmission(db: DB, studentId: string, assignmentId: string) {
  await visibleAssignment(db, studentId, assignmentId);
  await finalizeExpired(db, { assignmentId, studentId });
  return db.transaction(async (tx) => {
    // Khóa chia sẻ lần giao: không bắt đầu được đúng lúc giáo viên thu bài hay đổi phiên bản
    const [a] = await tx.select().from(A).where(eq(A.id, assignmentId)).for("share");
    if (!a) throw gone(); // thầy cô vừa hủy giao
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`texam:${assignmentId}:${studentId}`}))`);
    const mine = await tx.select({ id: S.id, no: S.attemptNo, status: S.status }).from(S).where(and(eq(S.assignmentId, assignmentId), eq(S.studentId, studentId))).orderBy(desc(S.attemptNo));
    if (mine[0]?.status === "IN_PROGRESS") return { submissionId: mine[0].id, resumed: true };
    const now = new Date();
    if (a.closedAt || a.revealedAt) throw new ApiError(409, "CLOSED", "Bài này đã kết thúc.");
    if (a.opensAt && now < a.opensAt) throw new ApiError(409, "NOT_OPEN", "Bài này chưa đến giờ mở.");
    if (a.dueAt && now >= a.dueAt) throw new ApiError(409, "OVERDUE", "Bài này đã hết hạn nộp.");
    if (a.maxAttempts !== null && mine.length >= a.maxAttempts) throw new ApiError(409, "NO_ATTEMPTS", "Em đã dùng hết số lượt làm bài này.");
    const [row] = await tx.insert(S).values({ assignmentId, releaseId: a.releaseId, studentId, attemptNo: (mine[0]?.no ?? 0) + 1, startedAt: now, deadlineAt: deadlineOf(now, a.durationMinutes, a.dueAt), seed: randomInt(1, 2_000_000_000) }).returning({ id: S.id });
    return { submissionId: row.id, resumed: false };
  });
}

async function ownSubmission(db: DB, studentId: string, id: string, lock = false): Promise<Submission> {
  if (!UUID_RE.test(id)) throw gone("bài làm");
  const q = db.select().from(S).where(and(eq(S.id, id), eq(S.studentId, studentId))).limit(1);
  const [s] = lock ? await q.for("update") : await q;
  if (!s) throw gone("bài làm");
  return s;
}
const assignmentOf = async (db: DB, id: string): Promise<Assignment> => (await db.select().from(A).where(eq(A.id, id)).limit(1))[0];
/** Nội dung bản phát hành không bao giờ đổi nên giữ vài bản gần nhất trong bộ nhớ: tự lưu mỗi giây không phải đọc lại cả đề. */
const contents = new Map<string, ExamContent>();
async function contentOf(db: DB, releaseId: string): Promise<ExamContent> {
  const hit = contents.get(releaseId);
  if (hit) return hit;
  const c = examContentSchema.parse((await db.select({ c: R.content }).from(R).where(eq(R.id, releaseId)).limit(1))[0].c);
  if (contents.size >= 20) contents.delete(contents.keys().next().value!);
  contents.set(releaseId, c);
  return c;
}
const recordingsOf = (db: DB, submissionId: string) => db.select({ id: teacherExamRecordings.id, questionId: teacherExamRecordings.questionId, durationMs: teacherExamRecordings.durationMs }).from(teacherExamRecordings).where(eq(teacherExamRecordings.submissionId, submissionId));

/** Phòng làm bài: đề KHÔNG kèm đáp án, lời bài nghe hay ghi chú của giáo viên. */
export async function roomView(db: DB, studentId: string, id: string) {
  let s = await ownSubmission(db, studentId, id);
  if (s.status === "IN_PROGRESS" && expired(s)) {
    await finalize(db, id, { auto: true });
    s = await ownSubmission(db, studentId, id);
  }
  if (s.status !== "IN_PROGRESS") return { submitted: true as const, assignmentId: s.assignmentId };
  const [a, rel, recordings] = await Promise.all([assignmentOf(db, s.assignmentId), getRelease(db, s.releaseId), recordingsOf(db, id)]);
  return {
    submitted: false as const, id, assignmentId: a.id, title: rel.title, mode: a.mode, isPublic: a.classId === null, deadlineAt: s.deadlineAt, answers: s.answers, recordings,
    groups: studentView(rel.content, { seed: s.seed, shuffleQuestions: a.shuffleQuestions, shuffleOptions: a.shuffleOptions }, s.plays),
  };
}

export const answersSchema = z.object({ answers: z.record(z.string().max(40), z.union([z.array(z.number().int()).max(12), z.string().max(20_000), z.null()])) }).strict();

export async function saveSubmission(db: DB, studentId: string, id: string, raw: z.input<typeof answersSchema>) {
  const { answers } = answersSchema.parse(raw);
  const cur = await ownSubmission(db, studentId, id);
  if (cur.status === "IN_PROGRESS" && expired(cur)) {
    await finalize(db, id, { auto: true });
    throw new ApiError(409, "TIME_UP", "Đã hết giờ làm bài. Bài đã được nộp tự động.");
  }
  const patch = cleanAnswers(await contentOf(db, cur.releaseId), answers);
  return db.transaction(async (tx) => {
    const s = await ownSubmission(tx as unknown as DB, studentId, id, true);
    if (s.status !== "IN_PROGRESS") throw new ApiError(409, "ALREADY_SUBMITTED", "Bài đã nộp, không sửa được nữa.");
    const merged = mergeAnswers(s.answers, patch);
    await tx.update(S).set({ answers: merged, lastSavedAt: new Date() }).where(eq(S.id, id));
    return { answered: Object.keys(merged).length, deadlineAt: s.deadlineAt };
  });
}

export async function submitSubmission(db: DB, studentId: string, id: string, raw: z.input<typeof answersSchema>) {
  const { answers } = answersSchema.parse(raw);
  await ownSubmission(db, studentId, id);
  await finalize(db, id, { auto: false, answers });
  // Câu gửi tới sau khi bài đã khóa thì không được tính: đếm để báo thật cho học sinh
  const s = await ownSubmission(db, studentId, id);
  const sent = cleanAnswers(await contentOf(db, s.releaseId), answers);
  const missed = Object.entries(sent).filter(([k, v]) => JSON.stringify(s.answers[k] ?? null) !== JSON.stringify(v)).length;
  return { submissionId: id, missed };
}

/** Chấm và khóa một lượt. Gọi nhiều lần vẫn an toàn: lượt đã nộp thì không đổi gì. */
async function finalize(db: DB, id: string, o: { auto: boolean; answers?: z.infer<typeof answersSchema>["answers"] }) {
  await db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const [s] = await tx.select().from(S).where(eq(S.id, id)).for("update");
    if (!s || s.status === "SUBMITTED") return;
    const content = await contentOf(t, s.releaseId);
    const a = await assignmentOf(t, s.assignmentId);
    const recs = await recordingsOf(t, id);
    const late = expired(s);
    const answers = o.answers && !late ? mergeAnswers(s.answers, cleanAnswers(content, o.answers)) : s.answers;
    const marks = gradeAll(content, answers, new Set(recs.map((r) => r.questionId)));
    const { score, pending } = sumScore(marks, {});
    const end = new Date(Math.min(Date.now(), s.deadlineAt ? s.deadlineAt.getTime() + GRACE_MS : Infinity));
    // Đề kho chung không có giáo viên chấm: câu tự luận để học sinh tự so với bài mẫu
    await tx.update(S).set({ status: "SUBMITTED", answers, marks, score, maxScore: maxScoreOf(content), submittedAt: end, autoSubmitted: o.auto || late, gradingStatus: pending && a.classId ? "PENDING_MANUAL" : "AUTO" }).where(eq(S.id, id));
    await recordActivity(t, s.studentId, "HSG", "teacher_exam.submit", { resourceRef: a.id, durationSeconds: Math.min((end.getTime() - s.startedAt.getTime()) / 1000, 4 * 3600), at: end });
  });
}

/** Nộp hộ các lượt đã quá giờ (học sinh tắt máy) hoặc mọi lượt đang làm khi thu bài (`all`). */
async function finalizeExpired(db: DB, f: { assignmentId?: string; studentId?: string; teacherId?: string; all?: boolean }) {
  const conds = [eq(S.status, "IN_PROGRESS")];
  if (f.assignmentId) conds.push(eq(S.assignmentId, f.assignmentId));
  if (f.studentId) conds.push(eq(S.studentId, f.studentId));
  if (f.teacherId) conds.push(eq(A.ownerId, f.teacherId), isNotNull(A.classId));
  // Bài lớp đã thu mà lượt vẫn mở (máy chủ bị ngắt giữa chừng lúc thu) thì cũng nộp nốt
  if (!f.all) conds.push(or(lt(S.deadlineAt, new Date(Date.now() - GRACE_MS)), and(isNotNull(A.closedAt), isNotNull(A.classId)))!);
  const rows = await db.select({ id: S.id }).from(S).innerJoin(A, eq(A.id, S.assignmentId)).where(and(...conds)).limit(500);
  for (const r of rows) await finalize(db, r.id, { auto: true });
}

/** Ghi một lượt nghe rồi mới đưa đường dẫn file. Số lượt do máy chủ đếm. */
export async function listen(db: DB, studentId: string, id: string, key: string) {
  const s = await ownSubmission(db, studentId, id);
  if (s.status !== "IN_PROGRESS" || expired(s)) throw new ApiError(409, "ALREADY_SUBMITTED", "Bài đã nộp hoặc đã hết giờ.");
  const c = await contentOf(db, s.releaseId);
  const g = c.groups.find((x) => x.id === key || x.questions.some((q) => q.id === key && q.audioId));
  const fileId = g?.id === key ? g.audioId : g?.questions.find((q) => q.id === key)?.audioId;
  const url = fileId ? `/api/v1/student/exams/submissions/${id}/files/${fileId}` : g?.id === key ? g.audioUrl : null;
  if (!g || !url) throw gone("bài nghe");
  const limit = g.maxPlays;
  const [row] = await db
    .update(S)
    .set({ plays: sql`jsonb_set(${S.plays}, array[${key}], to_jsonb(coalesce((${S.plays}->>${key})::int, 0) + 1))` })
    .where(and(eq(S.id, id), eq(S.status, "IN_PROGRESS"), limit === null ? undefined : sql`coalesce((${S.plays}->>${key})::int, 0) < ${limit}`))
    .returning({ plays: S.plays });
  if (!row) throw new ApiError(409, "NO_PLAYS_LEFT", `Em đã nghe đủ ${limit} lần cho bài này.`);
  return { playsUsed: row.plays[key], maxPlays: limit, audioUrl: url, ttsText: null };
}

/** Hình, bài nghe trong đề. Bài nghe chỉ mở sau khi đã ghi lượt nghe, hoặc khi được xem đáp án. */
export async function fileForStudent(db: DB, studentId: string, id: string, fileId: string) {
  const s = await ownSubmission(db, studentId, id);
  const f = await releaseFile(db, s.releaseId, fileId);
  if (f.role === "AUDIO" && !(s.status === "SUBMITTED" && (await canSeeAnswers(db, s)))) {
    const c = await contentOf(db, s.releaseId);
    const keys = c.groups.flatMap((g) => [...(g.audioId === fileId ? [g.id] : []), ...g.questions.filter((q) => q.audioId === fileId).map((q) => q.id)]);
    if (s.status !== "IN_PROGRESS" || !keys.some((k) => s.plays[k])) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy file.");
  }
  return f;
}

async function canSeeAnswers(db: DB, s: Submission) {
  const a = await assignmentOf(db, s.assignmentId);
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(S).where(and(eq(S.assignmentId, s.assignmentId), eq(S.studentId, s.studentId), eq(S.status, "SUBMITTED")));
  return answersOpen(a, n);
}

/** Kết quả của học sinh. Chưa được xem đáp án thì chỉ có tổng điểm và nhận xét, không có đúng/sai từng câu. */
export async function resultForStudent(db: DB, studentId: string, id: string) {
  const s = await ownSubmission(db, studentId, id);
  if (s.status === "IN_PROGRESS") {
    if (!expired(s)) return { inProgress: true as const, id };
    await finalize(db, id, { auto: true });
    return resultForStudent(db, studentId, id);
  }
  const [a, rel, open, recordings] = await Promise.all([assignmentOf(db, s.assignmentId), getRelease(db, s.releaseId), canSeeAnswers(db, s), recordingsOf(db, id)]);
  const base = {
    inProgress: false as const, id, assignmentId: a.id, title: rel.title, mode: a.mode, isPublic: a.classId === null, attemptNo: s.attemptNo, submittedAt: s.submittedAt, autoSubmitted: s.autoSubmitted, score: s.score, maxScore: s.maxScore, gradingStatus: s.gradingStatus, feedback: s.feedback,
    revealWhen: a.revealWhen, dueAt: a.dueAt, shuffled: a.shuffleQuestions || a.shuffleOptions,
  };
  if (!open) return { ...base, open: false as const };
  // Lời bài nghe chỉ kèm khi giáo viên cho phép; ghi chú soạn đề của giáo viên không bao giờ gửi
  const content: ExamContent = { notes: [], groups: rel.content.groups.map((g) => ({ ...g, src: undefined, transcript: g.transcriptWhen === "AFTER_SUBMIT" ? g.transcript : "", questions: g.questions.map((q) => ({ ...q, notes: [], src: undefined })) })) };
  return { ...base, open: true as const, content, answers: s.answers, marks: s.marks ?? {}, manual: s.manual, recordings };
}
export type StudentResult = Exclude<Awaited<ReturnType<typeof resultForStudent>>, { inProgress: true }>;

// ====================== Ghi âm câu nói ======================

const REC_PARTS = "exam-speaking-parts";
const DAY = 86_400_000;
const MAX_SPEAK_MS = 180_000;
function recKey() {
  const k = recordingKey();
  if (!k) throw new ApiError(503, "STORAGE_NOT_CONFIGURED", "Máy chủ chưa cấu hình khóa mã hóa bản ghi âm. Em báo thầy cô giúp nhé.");
  return k;
}
async function speakingTarget(db: DB, studentId: string, id: string, questionId: string) {
  const s = await ownSubmission(db, studentId, id);
  if (s.status !== "IN_PROGRESS" || expired(s)) throw new ApiError(409, "ALREADY_SUBMITTED", "Bài đã nộp hoặc đã hết giờ.");
  if ((await assignmentOf(db, s.assignmentId)).classId === null) throw new ApiError(409, "NO_RECORDING", "Đề tự luyện không lưu bản ghi âm.");
  const q = allQuestions(await contentOf(db, s.releaseId)).find((x) => x.id === questionId && x.type === "SPEAKING");
  if (!q) throw gone("câu nói");
  return s;
}
const recPrefix = (studentId: string, uploadId: string) => `${REC_PARTS}/${studentId}.${uploadId.toLowerCase()}.`;

export async function putRecordingPart(db: DB, studentId: string, id: string, questionId: string, p: { uploadId: string; index: number; total: number; data: Buffer }) {
  await speakingTarget(db, studentId, id, questionId);
  if (!UUID_RE.test(p.uploadId) || !Number.isInteger(p.total) || p.total < 1 || p.total > TALK_MAX_PARTS || !Number.isInteger(p.index) || p.index < 0 || p.index >= p.total) throw new ApiError(422, "VALIDATION", "Lượt gửi bản ghi không hợp lệ.");
  if (!p.data.length || p.data.length > TALK_CHUNK_BYTES) throw new ApiError(413, "TOO_LARGE", "Phần bản ghi gửi lên quá lớn.");
  if ((await storage().list(`${REC_PARTS}/${studentId}.`)).length >= TALK_MAX_PARTS * 6) throw new ApiError(429, "TOO_MANY", "Em đang có nhiều bản ghi gửi dở. Hãy đợi vài phút rồi thử lại.");
  await storage().put(`${recPrefix(studentId, p.uploadId)}${Date.now()}.${p.index}.bin`, encrypt(p.data, recKey()));
  return { index: p.index };
}

export const recordingDoneSchema = z.object({ uploadId: z.string().regex(UUID_RE), total: z.number().int().min(1).max(TALK_MAX_PARTS), sha256: z.string().regex(/^[0-9a-f]{64}$/) }).strict();
/** Ghép bản ghi, kiểm tra toàn vẹn, lưu mã hóa. Ghi lại thì thay bản cũ. */
export async function finishRecording(db: DB, studentId: string, id: string, questionId: string, raw: z.input<typeof recordingDoneSchema>) {
  const input = recordingDoneSchema.parse(raw);
  await speakingTarget(db, studentId, id, questionId);
  const filePath = `exam-speaking/u-${input.uploadId.toLowerCase()}.bin`;
  const T = teacherExamRecordings;
  const [dup] = await db.select({ id: T.id, questionId: T.questionId, durationMs: T.durationMs, path: T.filePath }).from(T).where(and(eq(T.submissionId, id), eq(T.questionId, questionId))).limit(1);
  if (dup?.path === filePath) return { id: dup.id, questionId, durationMs: dup.durationMs };
  const prefix = recPrefix(studentId, input.uploadId);
  const keys = await storage().list(prefix);
  const byIndex = new Map(keys.map((k) => [Number(k.slice(prefix.length).split(".")[1]), k]));
  const clean = () => Promise.all(keys.map((k) => storage().remove(k).catch(() => undefined)));
  if (Array.from({ length: input.total }, (_, i) => i).some((i) => !byIndex.has(i))) throw new ApiError(409, "MISSING_PARTS", "Bản ghi gửi lên chưa đủ do mạng chập chờn. Em bấm Gửi lại nhé.");
  const wav = Buffer.concat(await Promise.all(Array.from({ length: input.total }, async (_, i) => decrypt(await storage().get(byIndex.get(i)!), recKey()))));
  if (createHash("sha256").update(wav).digest("hex") !== input.sha256) {
    await clean();
    throw new ApiError(422, "CHECKSUM", "Bản ghi bị lỗi khi truyền. Em bấm Gửi lại nhé.");
  }
  const info = validateWav(wav, 1000, MAX_SPEAK_MS + 1000);
  await storage().put(filePath, encrypt(wav, recKey()));
  try {
    const { row, old } = await db.transaction(async (tx) => {
      const s = await ownSubmission(tx as unknown as DB, studentId, id, true);
      if (s.status !== "IN_PROGRESS") throw new ApiError(409, "ALREADY_SUBMITTED", "Bài đã nộp, không gửi thêm bản ghi được.");
      const [prev] = await tx.select({ path: T.filePath }).from(T).where(and(eq(T.submissionId, id), eq(T.questionId, questionId))).limit(1);
      const values = { filePath, sizeBytes: wav.length, durationMs: Math.round(info.durationMs), createdAt: new Date() };
      const [r] = await tx.insert(T).values({ submissionId: id, questionId, ...values }).onConflictDoUpdate({ target: [T.submissionId, T.questionId], set: values }).returning({ id: T.id, questionId: T.questionId, durationMs: T.durationMs });
      return { row: r, old: prev?.path };
    });
    if (old && old !== filePath) await deleteStoredFile(old).catch(() => undefined);
    await clean();
    return row;
  } catch (e) {
    await deleteStoredFile(filePath).catch(() => undefined);
    throw e;
  }
}

/** Nghe lại: chính học sinh, hoặc giáo viên đã giao bài cho lớp. Mỗi lần giáo viên nghe đều ghi nhật ký. */
export async function recordingAudio(db: DB, actor: { id: string; role: string }, recordingId: string) {
  const T = teacherExamRecordings;
  const [r] = UUID_RE.test(recordingId) ? await db.select({ path: T.filePath, submissionId: T.submissionId, studentId: S.studentId, assignmentId: S.assignmentId }).from(T).innerJoin(S, eq(S.id, T.submissionId)).where(eq(T.id, recordingId)).limit(1) : [];
  if (!r || (actor.role === "STUDENT" ? r.studentId !== actor.id : actor.role !== "TEACHER")) throw gone("bản ghi");
  if (actor.role === "TEACHER") {
    await ownAssignment(db, actor.id, r.assignmentId);
    await audit(db, { actorId: actor.id, action: "teacher_exam.recording_listen", subject: recordingId });
  }
  return readEncrypted(r.path);
}

/** Dọn hằng ngày: bản ghi quá hạn lưu (RECORDING_RETENTION_DAYS) và phần gửi dở quá 24 giờ. Điểm và nhận xét vẫn giữ. */
export async function purgeExamRecordings(db: DB, now = Date.now()) {
  const T = teacherExamRecordings;
  const out = { recordings: 0, parts: 0 };
  const days = retentionDays();
  if (days) {
    for (const r of await db.select({ id: T.id, path: T.filePath }).from(T).where(lt(T.createdAt, new Date(now - days * DAY)))) {
      await deleteStoredFile(r.path);
      await db.delete(T).where(eq(T.id, r.id));
      out.recordings++;
    }
  }
  for (const k of await storage().list(`${REC_PARTS}/`)) {
    const at = Number(k.split("/")[1]?.split(".")[2]);
    if (Number.isFinite(at) && at >= now - DAY) continue;
    await storage().remove(k).catch(() => undefined);
    out.parts++;
  }
  return out;
}
