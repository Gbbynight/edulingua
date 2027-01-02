/**
 * Bản phát hành (phiên bản) của đề và kho đề chung.
 * - Bản phát hành chụp nguyên nội dung, KHÔNG có hàm nào sửa nội dung của nó.
 * - Kho chung: giáo viên đề nghị → quản trị viên duyệt, yêu cầu sửa, từ chối hoặc thu hồi.
 */
import { randomUUID } from "node:crypto";
import { and, asc, count, desc, eq, inArray, isNull, ne, sql } from "drizzle-orm";
import { z } from "zod";
import type { DB } from "../db/client";
import { classes, teacherExamAssignments, teacherExamFiles, teacherExamReleaseFiles, teacherExamReleases, teacherExams, users } from "../db/schema";
import { ApiError } from "../http";
import { can, type Role } from "@/lib/rbac";
import { answersOpen, releaseBlockers } from "@/lib/teacher-exam/assign";
import { examContentSchema, type ExamContent, type ExamKind, type ExamMeta, type Level } from "@/lib/teacher-exam/model";
import { audit } from "./audit";

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export type Release = typeof teacherExamReleases.$inferSelect;
type Exam = typeof teacherExams.$inferSelect;
type Actor = { id: string; role: Role };
const notFound = () => new ApiError(404, "NOT_FOUND", "Không tìm thấy đề.");

export const filesUsed = (c: ExamContent) =>
  new Set(c.groups.flatMap((g) => [g.audioId, ...g.passage.map((p) => (p.kind === "image" ? p.fileId : null)), ...g.questions.flatMap((q) => [q.audioId, ...q.imageIds])]).filter((x): x is string => Boolean(x)));
export const releaseMeta = (r: Release): ExamMeta => ({ title: r.title, grade: r.grade, kind: r.kind as ExamKind, level: r.level as Level | null, durationMinutes: r.durationMinutes, scale: r.scale, schoolYear: r.schoolYear ?? "" });

export async function lockOwnExam(tx: DB, ownerId: string, examId: string): Promise<Exam> {
  if (!UUID_RE.test(examId)) throw notFound();
  const [e] = await tx.select().from(teacherExams).where(and(eq(teacherExams.id, examId), eq(teacherExams.ownerId, ownerId))).limit(1).for("update");
  if (!e) throw notFound();
  return e;
}

/**
 * Chụp bản thảo thành bản phát hành (gọi trong giao dịch, đề đã khóa).
 * `version` là bản giáo viên đang nhìn: khác bản đã lưu thì dừng, không giao nhầm nội dung chưa xem.
 */
export async function makeRelease(tx: DB, exam: Exam, version: number): Promise<Release> {
  if (exam.status === "ARCHIVED") throw new ApiError(409, "ARCHIVED", "Đề đã lưu trữ. Hãy khôi phục đề trước.");
  if (exam.version !== version) throw new ApiError(409, "VERSION_CONFLICT", "Đề vừa được sửa ở nơi khác. Hãy tải lại trang để xem bản mới nhất rồi giao.");
  const content = examContentSchema.parse(exam.content);
  const blockers = releaseBlockers(content, exam);
  if (blockers.length) throw new ApiError(422, "NOT_READY", `Đề chưa giao được. ${blockers.join(" ")}`);
  const [last] = await tx.select().from(teacherExamReleases).where(eq(teacherExamReleases.examId, exam.id)).orderBy(desc(teacherExamReleases.number)).limit(1);
  if (last && last.sourceVersion === exam.version) return last;
  const [row] = await tx
    .insert(teacherExamReleases)
    .values({
      examId: exam.id, ownerId: exam.ownerId, number: (last?.number ?? 0) + 1, sourceVersion: exam.version, title: exam.title, grade: exam.grade, kind: exam.kind, level: exam.level,
      durationMinutes: exam.durationMinutes, scale: exam.scale, schoolYear: exam.schoolYear, content, questionCount: content.groups.reduce((n, g) => n + g.questions.length, 0),
    })
    .returning();
  const used = [...filesUsed(content)];
  if (used.length) {
    const files = await tx.select().from(teacherExamFiles).where(and(eq(teacherExamFiles.examId, exam.id), inArray(teacherExamFiles.id, used)));
    if (files.length !== used.length) throw new ApiError(422, "BAD_FILE", "Đề có dùng một hình hoặc bài nghe không còn trong đề. Hãy bỏ hình, bài nghe đó ra rồi lưu lại.");
    await tx.insert(teacherExamReleaseFiles).values(files.map((f) => ({ releaseId: row.id, fileId: f.id, role: f.role, name: f.name, mime: f.mime, sizeBytes: f.sizeBytes, sha256: f.sha256, storageKey: f.storageKey })));
  }
  await audit(tx, { actorId: exam.ownerId, action: "teacher_exam.release", subject: row.id, meta: { examId: exam.id, number: row.number } });
  return row;
}

export async function getRelease(db: DB, id: string): Promise<Release> {
  const [r] = UUID_RE.test(id) ? await db.select().from(teacherExamReleases).where(eq(teacherExamReleases.id, id)).limit(1) : [];
  if (!r) throw notFound();
  return { ...r, content: examContentSchema.parse(r.content) };
}

/** Ai xem được trọn bản phát hành (có đáp án): người soạn; giáo viên khác khi đề đã vào kho chung; người duyệt khi đề đã từng gửi duyệt. */
export async function releaseForStaff(db: DB, actor: Actor, id: string): Promise<Release> {
  const r = await getRelease(db, id);
  const ok =
    (can(actor.role, "exam.author") && (r.ownerId === actor.id || r.shareStatus === "PUBLISHED")) ||
    (can(actor.role, "content.moderate") && r.shareStatus !== "NONE");
  if (!ok) throw notFound();
  return r;
}

export async function releaseFile(db: DB, releaseId: string, fileId: string) {
  const [f] = UUID_RE.test(releaseId) && UUID_RE.test(fileId) ? await db.select().from(teacherExamReleaseFiles).where(and(eq(teacherExamReleaseFiles.releaseId, releaseId), eq(teacherExamReleaseFiles.fileId, fileId))).limit(1) : [];
  if (!f) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy file.");
  return f;
}
export async function releaseFileForStaff(db: DB, actor: Actor, releaseId: string, fileId: string) {
  await releaseForStaff(db, actor, releaseId);
  return releaseFile(db, releaseId, fileId);
}

/** Lịch sử phiên bản của một đề. */
export async function listReleases(db: DB, ownerId: string, examId: string) {
  const [e] = UUID_RE.test(examId) ? await db.select({ id: teacherExams.id, title: teacherExams.title, version: teacherExams.version, status: teacherExams.status }).from(teacherExams).where(and(eq(teacherExams.id, examId), eq(teacherExams.ownerId, ownerId))).limit(1) : [];
  if (!e) throw notFound();
  const rows = await db
    .select({
      id: teacherExamReleases.id, number: teacherExamReleases.number, sourceVersion: teacherExamReleases.sourceVersion, title: teacherExamReleases.title, questionCount: teacherExamReleases.questionCount, createdAt: teacherExamReleases.createdAt,
      shareStatus: teacherExamReleases.shareStatus, shareNote: teacherExamReleases.shareNote, reviewedAt: teacherExamReleases.reviewedAt,
      submissions: sql<number>`(select count(*)::int from teacher_exam_submissions s where s.release_id = "teacher_exam_releases"."id")`,
    })
    .from(teacherExamReleases)
    .where(eq(teacherExamReleases.examId, examId))
    .orderBy(desc(teacherExamReleases.number));
  const used = rows.length
    ? await db.select({ releaseId: teacherExamAssignments.releaseId, id: teacherExamAssignments.id, className: classes.name }).from(teacherExamAssignments).innerJoin(classes, eq(classes.id, teacherExamAssignments.classId)).where(inArray(teacherExamAssignments.releaseId, rows.map((r) => r.id))).orderBy(asc(classes.name))
    : [];
  return { exam: e, releases: rows.map((r) => ({ ...r, assigned: used.filter((u) => u.releaseId === r.id).map(({ id, className }) => ({ id, className })) })) };
}

/** Xóa hẳn bản thảo thì xóa luôn các bản phát hành chưa giao ai, chưa có bài làm và không ở kho chung. Trả về khóa file để dọn. */
export async function dropUnusedReleases(tx: DB, examId: string): Promise<string[]> {
  await tx.update(teacherExamReleases).set({ shareStatus: "NONE", shareRequestedAt: null }).where(and(eq(teacherExamReleases.examId, examId), eq(teacherExamReleases.shareStatus, "PENDING")));
  const idle = await tx.select({ id: teacherExamReleases.id }).from(teacherExamReleases).leftJoin(teacherExamAssignments, eq(teacherExamAssignments.releaseId, teacherExamReleases.id)).where(and(eq(teacherExamReleases.examId, examId), isNull(teacherExamAssignments.id), ne(teacherExamReleases.shareStatus, "PUBLISHED"),
    sql`not exists (select 1 from teacher_exam_submissions s where s.release_id = ${teacherExamReleases.id})`)); // bài cũ của học sinh còn trỏ tới bản này sau khi lớp chuyển sang bản mới
  if (!idle.length) return [];
  const ids = idle.map((x) => x.id);
  const files = await tx.select({ k: teacherExamReleaseFiles.storageKey }).from(teacherExamReleaseFiles).where(inArray(teacherExamReleaseFiles.releaseId, ids));
  await tx.delete(teacherExamReleases).where(inArray(teacherExamReleases.id, ids));
  return files.map((f) => f.k);
}

// ---------- Kho đề chung ----------

/** Đang kiểm tra bằng đề này mà chưa công bố đáp án thì chưa được đưa lên kho: học sinh tự luyện là xem được đáp án. */
async function guardRunningTests(tx: DB, r: { id: string; examId: string | null }) {
  const B = teacherExamAssignments;
  const rows = await tx.select({ a: B, className: classes.name }).from(B).innerJoin(teacherExamReleases, eq(teacherExamReleases.id, B.releaseId)).innerJoin(classes, eq(classes.id, B.classId))
    .where(and(eq(B.mode, "TEST"), r.examId ? eq(teacherExamReleases.examId, r.examId) : eq(B.releaseId, r.id)));
  const busy = [...new Set(rows.filter((x) => !answersOpen(x.a, 0)).map((x) => x.className))];
  if (busy.length) throw new ApiError(409, "TEST_RUNNING", `Đề đang dùng để kiểm tra lớp ${busy.join(", ")} và chưa công bố đáp án. Đưa lên kho chung lúc này sẽ lộ đáp án. Giáo viên công bố đáp án cho lớp trước, rồi mới đưa đề lên kho.`);
}

export async function requestShare(db: DB, ownerId: string, examId: string, version: number) {
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const exam = await lockOwnExam(t, ownerId, examId);
    if (!exam.grade) throw new ApiError(422, "NOT_READY", "Hãy chọn khối lớp cho đề trước khi gửi duyệt, để giáo viên khác dễ tìm.");
    const r = await makeRelease(t, exam, version);
    if (r.shareStatus === "PENDING" || r.shareStatus === "PUBLISHED") return { releaseId: r.id, status: r.shareStatus };
    if (r.shareStatus !== "NONE" && r.shareStatus !== "WITHDRAWN") throw new ApiError(409, "UNCHANGED", "Bản này đã được trả lại. Hãy sửa đề theo góp ý rồi gửi lại.");
    await guardRunningTests(t, r);
    // Mỗi đề chỉ có một bản chờ duyệt: bản gửi sau thay bản gửi trước
    await tx.update(teacherExamReleases).set({ shareStatus: "NONE" }).where(and(eq(teacherExamReleases.examId, examId), eq(teacherExamReleases.shareStatus, "PENDING")));
    await tx.update(teacherExamReleases).set({ shareStatus: "PENDING", shareNote: null, shareRequestedAt: new Date() }).where(eq(teacherExamReleases.id, r.id));
    await audit(t, { actorId: ownerId, action: "teacher_exam.share_request", subject: r.id, meta: { examId } });
    return { releaseId: r.id, status: "PENDING" };
  });
}

/** Giáo viên tự rút đề đang chờ duyệt. Đề đã vào kho thì người duyệt thu hồi. */
export async function cancelShare(db: DB, ownerId: string, examId: string) {
  await db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    await lockOwnExam(t, ownerId, examId);
    const rows = await tx.update(teacherExamReleases).set({ shareStatus: "NONE", shareRequestedAt: null }).where(and(eq(teacherExamReleases.examId, examId), eq(teacherExamReleases.shareStatus, "PENDING"))).returning({ id: teacherExamReleases.id });
    if (!rows.length) throw new ApiError(409, "NOT_PENDING", "Đề này không còn ở trạng thái chờ duyệt. Hãy tải lại trang.");
    await audit(t, { actorId: ownerId, action: "teacher_exam.share_cancel", subject: rows[0].id });
  });
}

export const reviewSchema = z
  .object({ decision: z.enum(["PUBLISH", "CHANGES", "REJECT", "WITHDRAW"]), note: z.string().trim().max(2000).default("") })
  .strict()
  .superRefine((v, ctx) => {
    if (v.decision !== "PUBLISH" && v.note.length < 5) ctx.addIssue({ code: "custom", path: ["note"], message: "Hãy ghi lý do để giáo viên biết cần làm gì." });
  });
const NEXT = { PUBLISH: "PUBLISHED", CHANGES: "CHANGES", REJECT: "REJECTED", WITHDRAW: "WITHDRAWN" } as const;

export async function reviewShare(db: DB, reviewerId: string, releaseId: string, raw: z.input<typeof reviewSchema>) {
  const { decision, note } = reviewSchema.parse(raw);
  if (!UUID_RE.test(releaseId)) throw notFound();
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const [r] = await tx.select().from(teacherExamReleases).where(and(eq(teacherExamReleases.id, releaseId), ne(teacherExamReleases.shareStatus, "NONE"))).limit(1).for("update");
    if (!r) throw notFound();
    if (r.shareStatus !== (decision === "WITHDRAW" ? "PUBLISHED" : "PENDING")) throw new ApiError(409, "STATUS_CHANGED", "Trạng thái của đề đã thay đổi. Hãy tải lại trang.");
    if (decision === "PUBLISH") await guardRunningTests(t, r);
    const now = new Date();
    const status = NEXT[decision];
    await tx.update(teacherExamReleases).set({ shareStatus: status, shareNote: note || null, reviewedBy: reviewerId, reviewedAt: now }).where(eq(teacherExamReleases.id, releaseId));
    if (decision === "WITHDRAW") await closePublic(t, [releaseId], now);
    if (decision === "PUBLISH") {
      // Bản mới của cùng đề thay bản cũ trong kho
      if (r.examId) {
        const old = await tx.update(teacherExamReleases).set({ shareStatus: "WITHDRAWN", shareNote: "Đã thay bằng bản mới hơn của chính đề này." }).where(and(eq(teacherExamReleases.examId, r.examId), eq(teacherExamReleases.shareStatus, "PUBLISHED"), ne(teacherExamReleases.id, releaseId))).returning({ id: teacherExamReleases.id });
        await closePublic(t, old.map((o) => o.id), now);
      }
      const [open] = await tx.select({ id: teacherExamAssignments.id }).from(teacherExamAssignments).where(and(eq(teacherExamAssignments.releaseId, releaseId), isNull(teacherExamAssignments.classId))).limit(1);
      if (open) await tx.update(teacherExamAssignments).set({ closedAt: null, updatedAt: now }).where(eq(teacherExamAssignments.id, open.id));
      else await tx.insert(teacherExamAssignments).values({ releaseId, classId: null, ownerId: r.ownerId, mode: "PRACTICE", revealWhen: "AFTER_SUBMIT", clientKey: randomUUID() });
    }
    await audit(t, { actorId: reviewerId, action: `teacher_exam.share_${decision.toLowerCase()}`, subject: releaseId, meta: note ? { note } : undefined });
    return { status };
  });
}
async function closePublic(tx: DB, releaseIds: string[], now: Date) {
  if (releaseIds.length) await tx.update(teacherExamAssignments).set({ closedAt: now, updatedAt: now }).where(and(inArray(teacherExamAssignments.releaseId, releaseIds), isNull(teacherExamAssignments.classId)));
}

const shareRow = {
  id: teacherExamReleases.id, title: teacherExamReleases.title, grade: teacherExamReleases.grade, kind: teacherExamReleases.kind, questionCount: teacherExamReleases.questionCount, number: teacherExamReleases.number,
  status: teacherExamReleases.shareStatus, note: teacherExamReleases.shareNote, requestedAt: teacherExamReleases.shareRequestedAt, reviewedAt: teacherExamReleases.reviewedAt, author: users.fullName,
};
/** Hàng chờ và lịch sử duyệt, đề chờ lâu nhất lên đầu. */
export async function listShareQueue(db: DB) {
  return db.select(shareRow).from(teacherExamReleases).innerJoin(users, eq(users.id, teacherExamReleases.ownerId)).where(ne(teacherExamReleases.shareStatus, "NONE"))
    .orderBy(sql`(${teacherExamReleases.shareStatus} = 'PENDING') desc`, sql`case when ${teacherExamReleases.shareStatus} = 'PENDING' then ${teacherExamReleases.shareRequestedAt} end asc`, desc(teacherExamReleases.reviewedAt)).limit(300);
}
export async function countPendingShares(db: DB) {
  const [r] = await db.select({ n: count() }).from(teacherExamReleases).where(eq(teacherExamReleases.shareStatus, "PENDING"));
  return Number(r.n);
}
/** Đề giáo viên chia sẻ đã duyệt: giáo viên khác nhân bản được. */
export async function listShared(db: DB) {
  return db.select(shareRow).from(teacherExamReleases).innerJoin(users, eq(users.id, teacherExamReleases.ownerId)).where(eq(teacherExamReleases.shareStatus, "PUBLISHED")).orderBy(asc(teacherExamReleases.grade), asc(teacherExamReleases.title)).limit(500);
}
