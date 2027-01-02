/**
 * Đăng đề của giáo viên: bản thảo, file đính kèm, đọc file Word, nhân bản.
 * - Mọi hàm nhận `ownerId` và chỉ thao tác trên đề của người đó; đề của người khác → 404 (không lộ là có tồn tại).
 * - Lưu có `version`: bản cũ hơn không bao giờ ghi đè bản mới hơn (409).
 * - File lưu trong kho riêng tư, chỉ trả qua API sau khi kiểm tra người sở hữu.
 */
import { createHash, randomUUID } from "node:crypto";
import { and, asc, count, desc, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import type { DB } from "../db/client";
import { examQuestionGroups, examQuestions, examSets, teacherExamFiles, teacherExamReleaseFiles, teacherExamReleases, teacherExams } from "../db/schema";
import { DocxError, readDocx, type DocxResult } from "../docx/read-docx";
import { ApiError } from "../http";
import { storage } from "../storage";
import { audit } from "./audit";
import { dropUnusedReleases, releaseForStaff, releaseMeta } from "./teacher-exam-release.service";
import { blocksSchema } from "@/lib/teacher-exam/blocks";
import { buildExam, roleByContent, type SourceDoc } from "@/lib/teacher-exam/build-exam";
import { checkExam } from "@/lib/teacher-exam/check-exam";
import { allQuestions, blankGroup, blankQuestion, DEFAULT_META, examContentSchema, examMetaSchema, EXAM_KINDS, FILE_ROLES, UNTITLED, type ExamContent, type ExamMeta, type FileRole, type Level, type ExamKind } from "@/lib/teacher-exam/model";
import { fillPoints } from "@/lib/teacher-exam/points";
import { contentFromTemplate, TEMPLATES } from "@/lib/teacher-exam/templates";
import { familyOfRole, fmtSize, LIMITS, PART_BYTES, type FileFamily } from "@/lib/teacher-exam/uploads";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const notFound = () => new ApiError(404, "NOT_FOUND", "Không tìm thấy đề.");
type Exam = typeof teacherExams.$inferSelect;
type ExamFile = typeof teacherExamFiles.$inferSelect;

// ---------- Đọc ----------

async function ownExam(db: DB, ownerId: string, id: string, lock = false): Promise<Exam> {
  if (!UUID_RE.test(id)) throw notFound();
  const q = db.select().from(teacherExams).where(and(eq(teacherExams.id, id), eq(teacherExams.ownerId, ownerId))).limit(1);
  const [e] = lock ? await q.for("update") : await q;
  if (!e) throw notFound();
  return e;
}

const sharing = {
  /** Số lớp đang được giao đề này. */
  assigned: sql<number>`(select count(distinct a.class_id)::int from teacher_exam_assignments a join teacher_exam_releases r on r.id = a.release_id where r.exam_id = "teacher_exams"."id")`,
  share: sql<string | null>`(select r.share_status from teacher_exam_releases r where r.exam_id = "teacher_exams"."id" and r.share_status <> 'NONE' order by r.number desc limit 1)`,
  shareNote: sql<string | null>`(select r.share_note from teacher_exam_releases r where r.exam_id = "teacher_exams"."id" and r.share_status <> 'NONE' order by r.number desc limit 1)`,
  /** Học sinh toàn trường đang tự luyện được đề này (một bản bất kỳ còn ở kho chung). */
  isPublic: sql<boolean>`exists (select 1 from teacher_exam_releases r where r.exam_id = "teacher_exams"."id" and r.share_status = 'PUBLISHED')`,
};
export async function listExams(db: DB, ownerId: string) {
  return db
    .select({
      id: teacherExams.id,
      title: teacherExams.title,
      grade: teacherExams.grade,
      kind: teacherExams.kind,
      status: teacherExams.status,
      questionCount: teacherExams.questionCount,
      issueCount: teacherExams.issueCount,
      updatedAt: teacherExams.updatedAt,
      ...sharing,
    })
    .from(teacherExams)
    .where(eq(teacherExams.ownerId, ownerId))
    .orderBy(desc(teacherExams.updatedAt))
    .limit(500);
}

/** Đề đã giao mấy lớp, tình trạng ở kho chung (nơi gọi đã kiểm tra chủ đề). */
export async function examSharing(db: DB, examId: string) {
  const [r] = await db.select({ ...sharing }).from(teacherExams).where(eq(teacherExams.id, examId)).limit(1);
  return { assigned: r?.assigned ?? 0, status: r?.share ?? null, note: r?.shareNote ?? null, isPublic: r?.isPublic ?? false };
}

const fileView = (f: ExamFile) => ({ id: f.id, role: f.role as FileRole, name: f.name, mime: f.mime, sizeBytes: f.sizeBytes, extracted: f.extractedFrom !== null });
export type ExamFileView = ReturnType<typeof fileView>;

function examView(e: Exam, files: ExamFile[]) {
  const meta: ExamMeta = { title: e.title, grade: e.grade, kind: e.kind as ExamKind, level: e.level as Level | null, durationMinutes: e.durationMinutes, scale: e.scale, schoolYear: e.schoolYear ?? "" };
  return { id: e.id, version: e.version, status: e.status, method: e.method as ExamMethod, meta, content: examContentSchema.parse(e.content), original: e.original, files: files.map(fileView), updatedAt: e.updatedAt.toISOString() };
}
export type ExamView = ReturnType<typeof examView>;

const filesOf = (db: DB, examId: string) => db.select().from(teacherExamFiles).where(eq(teacherExamFiles.examId, examId)).orderBy(asc(teacherExamFiles.createdAt), asc(teacherExamFiles.name));

export async function getExam(db: DB, ownerId: string, id: string): Promise<ExamView> {
  const e = await ownExam(db, ownerId, id);
  return examView(e, await filesOf(db, id));
}

// ---------- Tạo, lưu ----------

export const METHODS = ["WORD", "PASTE", "MANUAL", "COPY", "AI"] as const;
export type ExamMethod = (typeof METHODS)[number];
const metaInput = examMetaSchema.extend({ title: z.string().trim().max(160, "Tên đề tối đa 160 ký tự") });

export const createSchema = z
  .object({
    /** Trình duyệt tạo một lần cho mỗi lần đăng; gửi lại cùng mã thì nhận lại đúng đề đã tạo. */
    clientKey: z.string().regex(UUID_RE),
    method: z.enum(["WORD", "PASTE", "MANUAL"]),
    meta: metaInput.partial().default({}),
    template: z.enum(TEMPLATES.map((t) => t.key) as [string, ...string[]]).optional(),
  })
  .strict();

const columnsOf = (m: ExamMeta) => ({ title: m.title, grade: m.grade, kind: m.kind, level: m.level, durationMinutes: m.durationMinutes, scale: m.scale, schoolYear: m.schoolYear || null });
const countsOf = (c: ExamContent, scale: number) => {
  const r = checkExam(c, scale);
  return { questionCount: r.total, issueCount: r.missing + r.review };
};

export async function createExam(db: DB, ownerId: string, raw: z.input<typeof createSchema>) {
  const input = createSchema.parse(raw);
  const template = TEMPLATES.find((t) => t.key === input.template);
  const meta = { ...DEFAULT_META, ...(template ? { scale: template.scale, durationMinutes: template.minutes, ...(template.key === "HSG105" ? { kind: "HSG" as const, level: "HSG" as const } : { kind: "REGULAR" as const }) } : {}), ...input.meta };
  const content = template ? contentFromTemplate(template) : { groups: [], notes: [] };
  return insertOnce(db, ownerId, input.clientKey, { ...columnsOf(meta), method: input.method, content, ...countsOf(content, meta.scale) });
}

/** Bản nháp mới dựng sẵn nội dung (đề tương tự do AI hỗ trợ). */
export const insertDraft = (db: DB, ownerId: string, clientKey: string, method: ExamMethod, meta: ExamMeta, content: ExamContent) => insertOnce(db, ownerId, clientKey, { ...columnsOf(meta), method, content, ...countsOf(content, meta.scale) });

/** Chèn đề, chống tạo trùng bằng ràng buộc duy nhất (người soạn, clientKey) trong CSDL. */
async function insertOnce(db: DB, ownerId: string, clientKey: string, values: Omit<typeof teacherExams.$inferInsert, "ownerId" | "clientKey">) {
  const [row] = await db.insert(teacherExams).values({ ...values, ownerId, clientKey }).onConflictDoNothing({ target: [teacherExams.ownerId, teacherExams.clientKey] }).returning({ id: teacherExams.id, version: teacherExams.version });
  if (row) {
    await audit(db, { actorId: ownerId, action: "teacher_exam.create", subject: row.id, meta: { method: values.method } });
    return { ...row, created: true };
  }
  const [old] = await db.select({ id: teacherExams.id, version: teacherExams.version }).from(teacherExams).where(and(eq(teacherExams.ownerId, ownerId), eq(teacherExams.clientKey, clientKey))).limit(1);
  return { ...old, created: false };
}

export const saveSchema = z.object({ version: z.number().int().min(1), meta: metaInput, content: examContentSchema }).strict();

function assertEditable(e: Exam, version: number) {
  if (e.status === "ARCHIVED") throw new ApiError(409, "ARCHIVED", "Đề đã lưu trữ. Hãy khôi phục đề trước khi sửa.");
  if (e.version !== version) throw new ApiError(409, "VERSION_CONFLICT", "Đề này vừa được sửa ở nơi khác (máy khác hoặc cửa sổ khác).");
}

/** Mọi file mà nội dung nhắc tới phải thuộc chính đề này. */
function assertOwnFiles(c: ExamContent, files: readonly ExamFile[]) {
  const ids = new Map(files.map((f) => [f.id, f.role]));
  const used = (id: string | null, audio: boolean) => id === null || (ids.has(id) && (ids.get(id) === "AUDIO") === audio);
  const ok = c.groups.every((g) => used(g.audioId, true) && g.passage.every((p) => p.kind !== "image" || used(p.fileId, false)) && g.questions.every((q) => used(q.audioId, true) && q.imageIds.every((i) => used(i, false))));
  if (!ok) throw new ApiError(422, "BAD_FILE", "Đề có dùng một hình hoặc bài nghe không còn trong đề. Hãy bỏ hình, bài nghe đó ra rồi lưu lại.");
}

export async function saveExam(db: DB, ownerId: string, id: string, raw: z.input<typeof saveSchema>) {
  const input = saveSchema.parse(raw);
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const cur = await ownExam(t, ownerId, id, true);
    assertEditable(cur, input.version);
    assertOwnFiles(input.content, await filesOf(t, id));
    const [row] = await tx
      .update(teacherExams)
      .set({ ...columnsOf(input.meta), content: input.content, ...countsOf(input.content, input.meta.scale), version: cur.version + 1, updatedAt: new Date() })
      .where(eq(teacherExams.id, id))
      .returning({ version: teacherExams.version, updatedAt: teacherExams.updatedAt });
    return { version: row.version, updatedAt: row.updatedAt.toISOString() };
  });
}

export async function setArchived(db: DB, ownerId: string, id: string, archived: boolean) {
  const e = await ownExam(db, ownerId, id);
  const status = archived ? "ARCHIVED" : "DRAFT";
  if ((e.status === "ARCHIVED") !== archived) {
    await db.update(teacherExams).set({ status, updatedAt: new Date() }).where(eq(teacherExams.id, id));
    await audit(db, { actorId: ownerId, action: archived ? "teacher_exam.archive" : "teacher_exam.restore", subject: id });
  }
  return { status };
}

/** Xóa hẳn: chỉ với đề đã lưu trữ (hai bước, tránh xóa nhầm). */
export async function deleteExam(db: DB, ownerId: string, id: string) {
  const keys = await db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const e = await ownExam(t, ownerId, id, true);
    if (e.status !== "ARCHIVED") throw new ApiError(409, "NOT_ARCHIVED", "Hãy lưu trữ đề trước khi xóa hẳn.");
    const files = await filesOf(t, id);
    const released = await dropUnusedReleases(t, id);
    await tx.delete(teacherExams).where(eq(teacherExams.id, id));
    await audit(t, { actorId: ownerId, action: "teacher_exam.delete", subject: id, meta: { title: e.title, questions: e.questionCount } });
    return [...files.map((f) => f.storageKey), ...released];
  });
  await removeUnused(db, keys);
}

/** Đề nhân bản và bản đã giao dùng chung file trong kho với đề gốc → chỉ xóa file khi không còn nơi nào dùng. */
async function removeUnused(db: DB, keys: string[]) {
  if (!keys.length) return;
  const [drafts, released] = await Promise.all([
    db.select({ k: teacherExamFiles.storageKey }).from(teacherExamFiles).where(inArray(teacherExamFiles.storageKey, keys)),
    db.select({ k: teacherExamReleaseFiles.storageKey }).from(teacherExamReleaseFiles).where(inArray(teacherExamReleaseFiles.storageKey, keys)),
  ]);
  const still = new Set([...drafts, ...released].map((r) => r.k));
  for (const k of new Set(keys)) if (!still.has(k)) await storage().remove(k).catch((e) => console.warn("[teacher-exam] chưa xóa được file", k, e));
}

// ---------- Nhân bản ----------

export const copySchema = z.union([
  z.object({ clientKey: z.string().regex(UUID_RE), from: z.literal("mine"), id: z.string().regex(UUID_RE), /** Giữ phần đang soạn khi bản trên máy chủ đã mới hơn. */ content: examContentSchema.optional(), meta: metaInput.optional() }).strict(),
  /** Một phiên bản đã giao của mình, hoặc đề giáo viên khác đã được duyệt vào kho chung. */
  z.object({ clientKey: z.string().regex(UUID_RE), from: z.literal("release"), id: z.string().regex(UUID_RE) }).strict(),
  z.object({ clientKey: z.string().regex(UUID_RE), from: z.literal("library"), code: z.string().max(20) }).strict(),
]);

export async function copyExam(db: DB, ownerId: string, raw: z.input<typeof copySchema>) {
  const input = copySchema.parse(raw);
  if (input.from === "library") return copyFromLibrary(db, ownerId, input.clientKey, input.code);
  if (input.from === "release") return copyFromRelease(db, ownerId, input.clientKey, input.id);
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const src = await ownExam(t, ownerId, input.id, true); // khóa: không để file bị xóa trong lúc nhân bản
    const files = await filesOf(t, src.id);
    const ids = new Map(files.map((f) => [f.id, randomUUID() as string]));
    const source = input.content ?? examContentSchema.parse(src.content);
    assertOwnFiles(source, files);
    const content = remapFiles(source, ids);
    const meta = input.meta ?? { title: src.title, grade: src.grade, kind: src.kind as ExamKind, level: src.level as Level | null, durationMinutes: src.durationMinutes, scale: src.scale, schoolYear: src.schoolYear ?? "" };
    const title = `${meta.title || UNTITLED} (bản sao)`.slice(-160);
    const made = await insertOnce(t, ownerId, input.clientKey, {
      ...columnsOf({ ...meta, title }),
      method: "COPY",
      content,
      original: JSON.parse(JSON.stringify(src.original), (_k, v) => (typeof v === "string" ? (ids.get(v) ?? v) : v)),
      ...countsOf(content, meta.scale),
    });
    if (made.created && files.length) await tx.insert(teacherExamFiles).values(files.map((f) => ({ ...f, id: ids.get(f.id)!, examId: made.id, extractedFrom: f.extractedFrom ? (ids.get(f.extractedFrom) ?? null) : null })));
    return made;
  });
}

async function copyFromRelease(db: DB, ownerId: string, clientKey: string, releaseId: string) {
  const r = await releaseForStaff(db, { id: ownerId, role: "TEACHER" }, releaseId);
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const files = await tx.select().from(teacherExamReleaseFiles).where(eq(teacherExamReleaseFiles.releaseId, releaseId));
    const ids = new Map(files.map((f) => [f.fileId, randomUUID() as string]));
    const content = remapFiles(r.content, ids);
    const meta = releaseMeta(r);
    const made = await insertOnce(t, ownerId, clientKey, { ...columnsOf({ ...meta, title: `${meta.title} (bản sao)`.slice(-160) }), method: "COPY", content, ...countsOf(content, meta.scale) });
    if (made.created && files.length) await tx.insert(teacherExamFiles).values(files.map((f) => ({ id: ids.get(f.fileId)!, examId: made.id, role: f.role, name: f.name, mime: f.mime, sizeBytes: f.sizeBytes, sha256: f.sha256, storageKey: f.storageKey })));
    return made;
  });
}

function remapFiles(c: ExamContent, ids: Map<string, string>): ExamContent {
  const m = (id: string) => ids.get(id)!;
  return {
    ...c,
    groups: c.groups.map((g) => ({
      ...g,
      audioId: g.audioId && m(g.audioId),
      passage: g.passage.map((p) => (p.kind === "image" ? { ...p, fileId: m(p.fileId) } : p)),
      questions: g.questions.map((q) => ({ ...q, audioId: q.audioId && m(q.audioId), imageIds: q.imageIds.map(m) })),
    })),
  };
}

/** Đề đã phát hành trong kho EduLingua mà giáo viên được nhân bản (giáo viên vốn xem được đáp án khi trình chiếu). */
export async function listLibrary(db: DB) {
  return db
    .select({ code: examSets.code, title: examSets.title, grade: examSets.grade, questionCount: count(examQuestions.id) })
    .from(examSets)
    .innerJoin(examQuestions, eq(examQuestions.examSetId, examSets.id))
    .where(eq(examSets.status, "PUBLISHED"))
    .groupBy(examSets.id)
    .orderBy(asc(examSets.grade), asc(examSets.title), asc(examSets.code));
}

async function copyFromLibrary(db: DB, ownerId: string, clientKey: string, code: string) {
  const [set] = await db.select().from(examSets).where(and(eq(examSets.code, code), eq(examSets.status, "PUBLISHED"))).limit(1);
  if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy đề trong kho.");
  const [groups, questions] = await Promise.all([
    db.select().from(examQuestionGroups).where(eq(examQuestionGroups.examSetId, set.id)).orderBy(asc(examQuestionGroups.position)),
    db.select().from(examQuestions).where(eq(examQuestions.examSetId, set.id)).orderBy(asc(examQuestions.position)),
  ]);
  if (!questions.length) throw new ApiError(404, "NOT_FOUND", "Đề này chưa có câu hỏi.");
  const toQuestion = (q: (typeof questions)[number]) =>
    blankQuestion(q.type, String(q.position), {
      prompt: q.prompt,
      options: q.options ?? [],
      correct: q.answer.correctIndex === undefined ? [] : [q.answer.correctIndex],
      accepted: (q.answer.accepted ?? []).slice(0, 40),
      explanation: [q.explanationVi, q.explanationDetail?.whyCorrect].filter((x, i, a) => x && a.indexOf(x) === i).join("\n").slice(0, 6000),
      translation: (q.explanationDetail?.translationVi ?? "").slice(0, 3000),
      rubric: (q.rubric ?? "").slice(0, 4000),
      points: q.points,
    });
  const outGroups = groups
    .map((g) =>
      blankGroup(g.part, {
        section: "",
        title: g.title,
        instructions: g.instructions.slice(0, 4000),
        passage: g.passage ? [{ kind: "text", text: g.passage }] : [],
        audioUrl: g.audioUrl,
        transcript: g.transcript ?? "",
        maxPlays: g.maxPlays,
        questions: questions.filter((q) => q.groupId === g.id).map(toQuestion),
      }),
    )
    .filter((g) => g.questions.length);
  const loose = questions.filter((q) => !q.groupId || !groups.some((g) => g.id === q.groupId));
  if (loose.length) outGroups.push(blankGroup("LANGUAGE", { title: "Câu hỏi", questions: loose.map(toQuestion) }));
  const content = examContentSchema.parse({ groups: outGroups, notes: [] });
  const total = allQuestions(content).reduce((s, q) => s + (q.points ?? 0), 0);
  const scale = Math.min(200, Math.max(1, total));
  const entrance = (set.grade ?? 0) > 9;
  const meta = { ...DEFAULT_META, title: `${set.title} (bản sao)`.slice(0, 160), grade: entrance ? 9 : set.grade, kind: entrance ? ("ENTRANCE" as const) : ("HSG" as const), level: entrance ? null : ("HSG" as const), durationMinutes: set.durationMinutes, scale };
  return insertOnce(db, ownerId, clientKey, { ...columnsOf(meta), method: "COPY", content, ...countsOf(content, scale) });
}

// ---------- File: tải lên từng phần (giới hạn 4,5 MB mỗi yêu cầu của Vercel), kiểm tra, lưu riêng tư ----------

const PART_FOLDER = "teacher-exam-parts";
const FILE_FOLDER = "teacher-exams";
const DAY = 86_400_000;
const MAX_PARTS = Math.ceil(LIMITS.audio / PART_BYTES);
const partPrefix = (ownerId: string, uploadId: string) => `${PART_FOLDER}/${ownerId}.${uploadId.toLowerCase()}.`;

export async function putFilePart(db: DB, ownerId: string, examId: string, p: { uploadId: string; index: number; total: number; data: Buffer }) {
  await ownExam(db, ownerId, examId);
  if (!UUID_RE.test(p.uploadId)) throw new ApiError(422, "VALIDATION", "Lượt tải file không hợp lệ.");
  if (!Number.isInteger(p.total) || p.total < 1 || p.total > MAX_PARTS || !Number.isInteger(p.index) || p.index < 0 || p.index >= p.total) throw new ApiError(422, "VALIDATION", "Lượt tải file không hợp lệ.");
  if (!p.data.length || p.data.length > PART_BYTES) throw new ApiError(413, "TOO_LARGE", "Phần file gửi lên quá lớn.");
  // Phần gửi dở không được vượt mức của hai file nghe lớn nhất
  if ((await storage().list(`${PART_FOLDER}/${ownerId}.`)).length > MAX_PARTS * 2) {
    await purgeStaleExamParts(Date.now() + DAY - 600_000, ownerId); // phần dở quá 10 phút của chính người này
    if ((await storage().list(`${PART_FOLDER}/${ownerId}.`)).length > MAX_PARTS * 2) throw new ApiError(429, "TOO_MANY", "Đang có nhiều file tải dở. Hãy đợi vài phút rồi thử lại.");
  }
  await storage().put(`${partPrefix(ownerId, p.uploadId)}${Date.now()}.${p.index}.bin`, p.data);
  return { index: p.index };
}

export const finishSchema = z
  .object({
    uploadId: z.string().regex(UUID_RE),
    total: z.number().int().min(1).max(MAX_PARTS),
    sha256: z.string().regex(/^[0-9a-f]{64}$/),
    name: z.string().trim().min(1).max(255),
    role: z.enum(FILE_ROLES).optional(),
  })
  .strict();

/** Ghép các phần, kiểm tra toàn vẹn và định dạng THẬT của file (không tin phần đuôi tên file). */
export async function finishFile(db: DB, ownerId: string, examId: string, raw: z.input<typeof finishSchema>) {
  const input = finishSchema.parse(raw);
  const name = input.name.replace(/[\\/\u0000-\u001f]/g, " ").trim().slice(-255) || "file";
  await ownExam(db, ownerId, examId);
  const known = await db.select().from(teacherExamFiles).where(and(eq(teacherExamFiles.examId, examId), eq(teacherExamFiles.sha256, input.sha256), eq(teacherExamFiles.name, name))).limit(1);
  if (known[0]) return { file: fileView(known[0]), duplicate: true };

  const prefix = partPrefix(ownerId, input.uploadId);
  const keys = await storage().list(prefix);
  // Phần gửi lại sau khi rớt mạng có thể có hai bản; lấy bản mới nhất
  const byIndex = new Map<number, string>();
  for (const k of keys) byIndex.set(Number(k.slice(prefix.length).split(".")[1]), k);
  const missing = Array.from({ length: input.total }, (_, i) => i).filter((i) => !byIndex.has(i));
  if (missing.length) throw new ApiError(409, "MISSING_PARTS", "File tải lên chưa đủ do mạng chập chờn. Hãy bấm thử lại.");
  const parts: Buffer[] = new Array(input.total);
  for (let i = 0; i < input.total; i += 6) await Promise.all(Array.from({ length: Math.min(6, input.total - i) }, async (_, k) => void (parts[i + k] = await storage().get(byIndex.get(i + k)!))));
  const data = Buffer.concat(parts);
  const clean = () => Promise.all(keys.map((k) => storage().remove(k).catch(() => undefined)));
  if (createHash("sha256").update(data).digest("hex") !== input.sha256) {
    await clean();
    throw new ApiError(422, "CHECKSUM", "File bị lỗi khi truyền. Hãy tải lại file.");
  }
  let kind: Sniffed;
  let role: FileRole;
  try {
    kind = sniff(data);
    if (data.length > LIMITS[kind.family]) throw new ApiError(413, "TOO_LARGE", `File lớn quá mức cho phép (tối đa ${fmtSize(LIMITS[kind.family])}).`);
    if (kind.family === "doc") {
      const doc = read(data); // báo lỗi file hỏng ngay lúc tải, không đợi tới lúc đọc đề
      role = input.role && familyOfRole(input.role) === "doc" ? input.role : roleByContent(name, doc.blocks);
    } else role = kind.family === "audio" ? "AUDIO" : "IMAGE";
  } catch (e) {
    await clean();
    throw e;
  }
  const key = `${FILE_FOLDER}/${randomUUID()}.${kind.ext}`;
  await storage().put(key, data, kind.mime);
  try {
    const file = await addFileRow(db, ownerId, { examId, role, name, mime: kind.mime, sizeBytes: data.length, sha256: input.sha256, storageKey: key });
    if (file.storageKey !== key) await storage().remove(key).catch(() => undefined);
    await clean();
    return { file: fileView(file), duplicate: file.storageKey !== key };
  } catch (e) {
    await storage().remove(key).catch(() => undefined);
    throw e;
  }
}

/** Ghi dòng file trong giao dịch có khóa đề: kiểm tra hạn mức chính xác kể cả khi tải nhiều file cùng lúc. */
async function addFileRow(db: DB, ownerId: string, v: typeof teacherExamFiles.$inferInsert): Promise<ExamFile> {
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${"teacher-exam-quota:" + ownerId}))`);
    const e = await ownExam(t, ownerId, v.examId, true);
    if (e.status === "ARCHIVED") throw new ApiError(409, "ARCHIVED", "Đề đã lưu trữ. Hãy khôi phục đề trước khi sửa.");
    const files = await filesOf(t, v.examId);
    const same = files.find((f) => f.sha256 === v.sha256 && f.name === v.name);
    if (same) return same;
    if (!v.extractedFrom && files.filter((f) => !f.extractedFrom).length >= LIMITS.filesPerExam) throw new ApiError(422, "LIMIT", `Mỗi đề tối đa ${LIMITS.filesPerExam} file.`);
    if (files.reduce((s, f) => s + f.sizeBytes, 0) + v.sizeBytes > LIMITS.perExam) throw new ApiError(422, "LIMIT", `Tổng dung lượng file của một đề tối đa ${fmtSize(LIMITS.perExam)}.`);
    const used = await usedBytes(t, ownerId);
    if (used + v.sizeBytes > LIMITS.perTeacher) throw new ApiError(422, "QUOTA", `Kho file của thầy cô đã dùng ${fmtSize(used)} trên ${fmtSize(LIMITS.perTeacher)}. Hãy xóa hẳn các đề chưa giao trong mục “Đã lưu trữ” hoặc dùng file nghe nhẹ hơn. File của đề đã giao được giữ lại để học sinh và thầy cô xem lại bài.`);
    const [row] = await tx.insert(teacherExamFiles).values(v).returning();
    return row;
  });
}

async function usedBytes(db: DB, ownerId: string) {
  const r = await db.execute(sql`select coalesce(sum(size_bytes), 0)::bigint as n from (
    select distinct on (storage_key) size_bytes from (
      select f.storage_key, f.size_bytes from ${teacherExamFiles} f join ${teacherExams} e on e.id = f.exam_id where e.owner_id = ${ownerId}
      union all select rf.storage_key, rf.size_bytes from ${teacherExamReleaseFiles} rf join ${teacherExamReleases} r on r.id = rf.release_id where r.owner_id = ${ownerId}
    ) u) x`);
  return Number((r.rows[0] as { n: string }).n);
}

type Sniffed = { family: FileFamily; mime: string; ext: string };
export function sniff(b: Buffer): Sniffed {
  const ascii = (from: number, to: number) => b.subarray(from, to).toString("latin1");
  if (b.length > 4 && b.readUInt32BE(0) === 0x504b0304) return { family: "doc", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", ext: "docx" };
  if (b.length > 4 && b.readUInt32BE(0) === 0xd0cf11e0) read(b); // .doc đời cũ hoặc có mật khẩu → báo hướng dẫn
  if (ascii(0, 5) === "%PDF-") throw new ApiError(422, "BAD_FILE", "Hệ thống chưa đọc được file PDF đủ chính xác. Hãy mở file bằng Word, xem lại rồi lưu thành .docx.");
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { family: "image", mime: "image/png", ext: "png" };
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { family: "image", mime: "image/jpeg", ext: "jpg" };
  if (/^GIF8[79]a/.test(ascii(0, 6))) return { family: "image", mime: "image/gif", ext: "gif" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { family: "image", mime: "image/webp", ext: "webp" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WAVE") return { family: "audio", mime: "audio/wav", ext: "wav" };
  if (ascii(0, 3) === "ID3" || (b.length > 2 && b[0] === 0xff && (b[1] & 0xe0) === 0xe0 && (b[1] & 0x06) !== 0)) return { family: "audio", mime: "audio/mpeg", ext: "mp3" };
  if (ascii(4, 8) === "ftyp" && /^(M4A |M4B |mp42|mp41|isom|iso2|dash)/.test(ascii(8, 12))) return { family: "audio", mime: "audio/mp4", ext: "m4a" };
  throw new ApiError(422, "BAD_FILE", "File này không đúng định dạng. Hãy chọn file Word (.docx), file nghe (.mp3, .wav, .m4a) hoặc hình ảnh (.png, .jpg).");
}

function read(data: Buffer): DocxResult {
  try {
    return readDocx(data);
  } catch (e) {
    if (e instanceof DocxError) throw new ApiError(422, "BAD_FILE", e.message);
    throw e;
  }
}

async function ownFile(db: DB, ownerId: string, examId: string, fileId: string) {
  if (!UUID_RE.test(examId) || !UUID_RE.test(fileId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy file.");
  const [r] = await db
    .select({ f: teacherExamFiles })
    .from(teacherExamFiles)
    .innerJoin(teacherExams, eq(teacherExams.id, teacherExamFiles.examId))
    .where(and(eq(teacherExamFiles.id, fileId), eq(teacherExamFiles.examId, examId), eq(teacherExams.ownerId, ownerId)))
    .limit(1);
  if (!r) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy file.");
  return r.f;
}
export const fileForReading = ownFile;

export async function setFileRole(db: DB, ownerId: string, examId: string, fileId: string, role: FileRole) {
  const f = await ownFile(db, ownerId, examId, fileId);
  if (familyOfRole(role) !== familyOfRole(f.role as FileRole)) throw new ApiError(422, "BAD_ROLE", "Loại file này không dùng được cho mục đích đó.");
  const [row] = await db.update(teacherExamFiles).set({ role }).where(eq(teacherExamFiles.id, f.id)).returning();
  return fileView(row);
}

export async function removeFile(db: DB, ownerId: string, examId: string, fileId: string) {
  const keys = await db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const e = await ownExam(t, ownerId, examId, true); // khóa đề: không ai lưu đề dùng file này trong lúc đang xóa
    const f = await ownFile(t, ownerId, examId, fileId);
    const text = JSON.stringify(e.content);
    if (text.includes(f.id)) throw new ApiError(409, "IN_USE", f.role === "AUDIO" ? "File nghe này đang được dùng trong đề. Hãy bỏ chọn file nghe ở phần đó trước, đợi đề lưu xong rồi xóa." : "Hình này đang được dùng trong đề. Hãy bỏ hình ra khỏi câu hỏi trước, đợi đề lưu xong rồi xóa.");
    // Hình lấy từ file Word này: hình đề còn dùng thì giữ và cho hiện trong danh sách file, hình không dùng thì xóa theo
    const all = await filesOf(t, examId);
    const taken = all.filter((x) => x.extractedFrom === f.id);
    const gone = [f, ...taken.filter((x) => !text.includes(x.id))];
    const names = new Set(all.map((x) => x.name));
    for (const x of taken.filter((y) => text.includes(y.id))) {
      let n = 1;
      while (names.has(`Hình ${n} trong ${f.name}`.slice(0, 250))) n++;
      const name = `Hình ${n} trong ${f.name}`.slice(0, 250);
      names.add(name);
      await tx.update(teacherExamFiles).set({ extractedFrom: null, name }).where(eq(teacherExamFiles.id, x.id));
    }
    await tx.delete(teacherExamFiles).where(inArray(teacherExamFiles.id, gone.map((x) => x.id)));
    return gone.map((x) => x.storageKey);
  });
  await removeUnused(db, keys);
}

/** Dọn các phần tải dở quá 24 giờ (chạy cùng lịch hằng ngày). */
export async function purgeStaleExamParts(now = Date.now(), ownerId?: string) {
  let removed = 0;
  for (const k of await storage().list(ownerId ? `${PART_FOLDER}/${ownerId}.` : `${PART_FOLDER}/`)) {
    const at = Number(k.split("/")[1]?.split(".")[2]);
    if (!Number.isFinite(at) || at < now - DAY) {
      await storage().remove(k).catch(() => undefined);
      removed++;
    }
  }
  return removed;
}

// ---------- Đọc đề từ file hoặc từ phần dán ----------

const AUTO_FIELDS = ["title", "grade", "kind", "level", "durationMinutes", "scale", "schoolYear"] as const;
export const analyzeSchema = z
  .object({
    version: z.number().int().min(1),
    /** Các ô giáo viên để trống → điền theo thông tin nhận ra trong file. */
    auto: z.array(z.enum(AUTO_FIELDS)).default([]),
    /** File gom nhiều đề: đọc đề thứ mấy (từ 0). */
    test: z.number().int().min(0).max(200).default(0),
    paste: z.object({ exam: blocksSchema, answers: blocksSchema.default([]) }).strict().optional(),
  })
  .strict();

/** Đọc toàn bộ file của đề (hoặc phần dán) và thay nội dung đề bằng kết quả mới. */
export async function analyzeExam(db: DB, ownerId: string, id: string, raw: z.input<typeof analyzeSchema>) {
  const input = analyzeSchema.parse(raw);
  const cur = await ownExam(db, ownerId, id);
  assertEditable(cur, input.version);
  const files = await filesOf(db, id);
  const docs: SourceDoc[] = [];
  if (input.paste) {
    docs.push({ name: "Nội dung đã dán", role: "EXAM", pasted: true, blocks: input.paste.exam });
    if (input.paste.answers.length) docs.push({ name: "Đáp án đã dán", role: "ANSWER", blocks: input.paste.answers });
  } else {
    for (const f of files) {
      if (f.extractedFrom || familyOfRole(f.role as FileRole) !== "doc") continue;
      const r = read(await storage().get(f.storageKey));
      const images = f.role === "EXAM" ? await keepImages(db, ownerId, id, f, r) : {};
      docs.push({ name: f.name, role: f.role as FileRole, blocks: r.blocks, warnings: r.warnings, images });
    }
  }
  if (!docs.some((d) => d.role === "EXAM")) throw new ApiError(422, "NO_EXAM", "Chưa có file đề thi. Hãy thêm file Word chứa đề, hoặc đổi loại của một file thành “Đề thi”.");
  const built = buildExam(docs, files.filter((f) => f.role === "AUDIO").map((f) => ({ id: f.id, name: f.name })), { test: input.test });
  if (!allQuestions(built.content).length) built.content.notes.unshift("Chưa tách được câu hỏi nào. Hãy xem bản gốc bên cạnh: các câu nên bắt đầu bằng số thứ tự, ví dụ “1.” hoặc “Câu 1:”. Thầy cô cũng có thể thêm câu hỏi bằng tay.");

  const fields: Partial<ExamMeta> = {};
  for (const k of input.auto) if (built.meta[k] !== undefined) Object.assign(fields, { [k]: built.meta[k] });
  if (fields.kind && !(EXAM_KINDS as readonly string[]).includes(fields.kind)) delete fields.kind;
  const scale = fields.scale ?? cur.scale;
  const content = examContentSchema.parse(fillPoints(built.content, scale));
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    const now = await ownExam(t, ownerId, id, true);
    assertEditable(now, input.version);
    const title = fields.title ?? now.title;
    await tx
      .update(teacherExams)
      .set({ ...fields, title, schoolYear: fields.schoolYear ?? now.schoolYear, content, original: built.original, ...countsOf(content, scale), version: now.version + 1, updatedAt: new Date() })
      .where(eq(teacherExams.id, id));
    await audit(t, { actorId: ownerId, action: "teacher_exam.analyze", subject: id, meta: { files: docs.length, questions: allQuestions(content).length } });
    return { exam: examView(await ownExam(t, ownerId, id), await filesOf(t, id)), tests: built.tests };
  });
}

/** Lưu hình trong file Word vào kho riêng, trả về bảng mã hình → mã file. */
async function keepImages(db: DB, ownerId: string, examId: string, f: ExamFile, r: DocxResult) {
  const out: Record<string, string> = {};
  const old = await db.select().from(teacherExamFiles).where(and(eq(teacherExamFiles.examId, examId), eq(teacherExamFiles.extractedFrom, f.id)));
  let skipped = 0;
  for (const img of r.images) {
    const sha256 = createHash("sha256").update(img.data).digest("hex");
    const known = old.find((o) => o.sha256 === sha256);
    if (known) {
      out[img.id] = known.id;
      continue;
    }
    let kind: Sniffed | null = null;
    try {
      kind = sniff(img.data);
    } catch {
      /* hình hỏng: đếm vào số hình không đọc được */
    }
    if (kind?.family !== "image" || img.data.length > LIMITS.image) {
      skipped++;
      continue;
    }
    const key = `${FILE_FOLDER}/${randomUUID()}.${kind.ext}`;
    await storage().put(key, img.data, kind.mime);
    let row: ExamFile;
    try {
      row = await addFileRow(db, ownerId, { examId, role: "IMAGE", name: `${f.id}-${img.id}.${kind.ext}`, mime: kind.mime, sizeBytes: img.data.length, sha256, storageKey: key, extractedFrom: f.id });
    } catch (e) {
      await storage().remove(key).catch(() => undefined);
      throw e;
    }
    if (row.storageKey !== key) await storage().remove(key).catch(() => undefined);
    out[img.id] = row.id;
  }
  if (skipped) r.warnings.push(`Có ${skipped} hình trong file bị lỗi hoặc quá lớn nên không lấy được. Hãy thêm lại hình vào câu hỏi.`);
  return out;
}

