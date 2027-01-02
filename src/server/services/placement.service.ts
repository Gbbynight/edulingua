/**
 * Kiểm tra đầu vào & hồ sơ năng lực (GĐ1 dự thi).
 * - Làm theo chặng (lib/placement.ts). Câu của chặng lưu kèm đáp án ở máy chủ; học sinh chỉ nhận câu chặng đang làm, không đáp án, không lời thoại.
 * - Chấm ở máy chủ; kỹ năng bị bỏ qua (máy không phát được bài nghe) không tính điểm.
 * - Giáo viên chỉ xem hồ sơ học sinh trong lớp mình.
 */
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import type { DB } from "../db/client";
import { classMembers, dictionaryEntries, notebookEntries, placementAttempts, placementBankGroups, placementBankItems, users } from "../db/schema";
import { ApiError } from "../http";
import { recordActivity } from "./activity.service";
import { getTeacherClass } from "./class.service";
import {
  PLACEMENT_SKILLS,
  PLACEMENT_VERSION,
  currentStage,
  gradePlacement,
  gradeStage,
  nextStage,
  publicPlacement,
  startGrade,
  type PlacementGroup,
  type PlacementItem,
  type PlacementSkill,
  type PlacementTest,
} from "@/lib/placement";
import blocksJson from "../../../content/placement/blocks.json";

/** Bản của bài (null = trước v0.32), đọc riêng để không tải cả đề. */
const version = sql<number | null>`(${placementAttempts.test}->>'version')::int`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const notFound = () => new ApiError(404, "NOT_FOUND", "Không tìm thấy bài kiểm tra.");

type Block = { grade: number; form: string; groups: PlacementGroup[]; items: PlacementItem[] };
const BLOCKS = blocksJson as unknown as Block[];
const FORMS = ["A", "B"];

/**
 * Câu hỏi của chặng lớp `grade`. Câu ở Ngân hàng câu đầu vào mà thầy cô ĐÃ DUYỆT được dùng trước, câu có sẵn bù cho đủ số.
 * Câu đã duyệt (xếp theo độ khó) chia xen kẽ cho hai đề: lần làm lại không gặp câu cũ, và đề nào cũng có câu dễ lẫn câu khó;
 * bài đọc, bài nghe của ngân hàng chỉ thay khi cả bài có đủ câu đã duyệt.
 */
export async function buildStage(db: DB, grade: number, form: string): Promise<{ groups: PlacementGroup[]; items: PlacementItem[] }> {
  const block = BLOCKS.find((b) => b.grade === grade && b.form === form)!;
  const bank = await db.select().from(placementBankItems).where(and(eq(placementBankItems.grade, grade), eq(placementBankItems.status, "PUBLISHED"))).orderBy(asc(placementBankItems.difficulty), asc(placementBankItems.code));
  const turn = Math.max(0, FORMS.indexOf(form));
  const items: PlacementItem[] = [], groups: PlacementGroup[] = [];
  for (const skill of PLACEMENT_SKILLS) {
    const own = block.items.filter((i) => i.skill === skill);
    const approved = bank.filter((b) => b.skill === skill);
    const toItem = (b: (typeof bank)[number], groupId?: string): PlacementItem => ({ id: b.id, skill, kind: b.kind === "TEXT" ? "TEXT" : "MCQ", prompt: b.prompt, ...(b.options ? { options: b.options } : {}), ...(groupId ? { groupId } : {}), answer: b.answer, explanationVi: b.explanationVi });
    if (skill === "READING" || skill === "LISTENING") {
      const key = [...new Set(approved.map((b) => b.groupKey))].filter((k) => k && approved.filter((b) => b.groupKey === k).length >= own.length)[turn];
      const [g] = key ? await db.select().from(placementBankGroups).where(eq(placementBankGroups.key, key)) : [];
      if (g) {
        groups.push({ id: `bank:${g.key}`, skill, title: g.title, instructions: g.instructions, passage: g.passage, transcript: g.transcript, audioUrl: null, maxPlays: 2 });
        items.push(...approved.filter((b) => b.groupKey === key).slice(0, own.length).map((b) => toItem(b, `bank:${g.key}`)));
      } else {
        groups.push(...block.groups.filter((x) => x.skill === skill));
        items.push(...own);
      }
      continue;
    }
    const mine = approved.filter((_, k) => k % FORMS.length === turn);
    // Nhiều hơn số câu cần: lấy rải từ dễ đến khó
    const first = (mine.length <= own.length ? mine : own.map((_, k) => mine[Math.round((k * (mine.length - 1)) / (own.length - 1))])).map((b) => toItem(b));
    items.push(...first, ...own.filter((i) => !first.some((f) => f.prompt === i.prompt && JSON.stringify(f.options) === JSON.stringify(i.options))).slice(0, own.length - first.length));
  }
  // Từ vựng: nối với mục từ điển để từ làm sai được đưa vào sổ từ
  const word = (i: PlacementItem) => (i.skill === "VOCABULARY" && i.kind === "MCQ" ? (i.options?.[i.answer.correctIndex ?? -1] ?? "").toLowerCase() : "");
  const words = items.map(word).filter((w) => /^[a-z-]+$/.test(w));
  const entries = words.length ? await db.select({ id: dictionaryEntries.id, headword: dictionaryEntries.headword }).from(dictionaryEntries).where(inArray(sql`lower(${dictionaryEntries.headword})`, words)) : [];
  const byWord = new Map(entries.map((e) => [e.headword.toLowerCase(), e.id]));
  return { groups, items: items.map((i) => ({ ...i, grade, ...(byWord.has(word(i)) ? { entryId: byWord.get(word(i)) } : {}) })) };
}

async function own(db: DB, userId: string, id: string) {
  if (!UUID.test(id)) throw notFound();
  const [a] = await db.select().from(placementAttempts).where(and(eq(placementAttempts.id, id), eq(placementAttempts.userId, userId))).limit(1);
  if (!a) throw notFound();
  return a;
}

/** Bắt đầu (hoặc tiếp tục bài đang làm dở). Bài dở của bản trước v0.32 được đổi sang bài mới. */
export async function startPlacement(db: DB, userId: string) {
  const mine = await db
    .select({ id: placementAttempts.id, status: placementAttempts.status, version })
    .from(placementAttempts)
    .where(eq(placementAttempts.userId, userId))
    .orderBy(desc(placementAttempts.startedAt));
  const open = mine.find((a) => a.status === "IN_PROGRESS");
  if (open && open.version === PLACEMENT_VERSION) return { id: open.id, resumed: true };
  const [u] = await db.select({ grade: users.grade }).from(users).where(eq(users.id, userId)).limit(1);
  // Lần làm lại dùng đề còn lại, để không gặp ngay câu cũ
  const form = FORMS[mine.filter((a) => a.status === "SUBMITTED" && a.version === PLACEMENT_VERSION).length % FORMS.length];
  const grade = startGrade(u?.grade);
  const test: PlacementTest = { version: PLACEMENT_VERSION, form, stages: [{ grade }], ...(await buildStage(db, grade, form)) };
  const values = { grade: u?.grade ?? null, sourceCode: `DV2-${form}`, test };
  if (open) {
    await db.update(placementAttempts).set({ ...values, answers: null, skipped: null, listenCounts: {}, durationSeconds: 0, startedAt: new Date() }).where(and(eq(placementAttempts.id, open.id), eq(placementAttempts.status, "IN_PROGRESS")));
    return { id: open.id, resumed: false };
  }
  const [row] = await db.insert(placementAttempts).values({ userId, ...values }).returning({ id: placementAttempts.id });
  return { id: row.id, resumed: false };
}

/** Bài cho học sinh: chưa nộp → không đáp án; đã nộp → kèm kết quả và hồ sơ. */
export async function getPlacementView(db: DB, userId: string, id: string) {
  const a = await own(db, userId, id);
  const pub = publicPlacement(a.test);
  return {
    id: a.id,
    status: a.status,
    grade: a.grade,
    startedAt: a.startedAt,
    submittedAt: a.submittedAt,
    listenCounts: a.listenCounts,
    /** Chặng đang làm (số thứ tự từ 1); null = bài bản cũ hoặc đã nộp. */
    stage: a.status === "IN_PROGRESS" && a.test.version === PLACEMENT_VERSION ? (a.test.stages?.length ?? 1) : null,
    /** Đã chọn bỏ qua phần Nghe ở chặng trước: áp dụng cho cả bài. */
    listeningOff: a.status === "IN_PROGRESS" && (a.skipped ?? []).includes("LISTENING"),
    groups: pub.groups,
    items: pub.items,
    ...(a.status === "SUBMITTED" ? { results: a.results, profile: a.profile, skipped: a.skipped ?? [] } : {}),
  };
}

export async function registerPlacementListen(db: DB, userId: string, id: string, groupId: string) {
  const a = await own(db, userId, id);
  if (a.status !== "IN_PROGRESS") throw new ApiError(409, "ALREADY_SUBMITTED", "Bài đã nộp.");
  const g = a.test.groups.find((x) => x.id === groupId && x.skill === "LISTENING");
  if (!g) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nghe.");
  const max = g.maxPlays ?? 2;
  const used = a.listenCounts?.[groupId] ?? 0;
  if (used >= max) throw new ApiError(409, "NO_PLAYS_LEFT", `Em đã nghe đủ ${max} lần cho bài này.`);
  const counts = { ...(a.listenCounts ?? {}), [groupId]: used + 1 };
  // Cập nhật có điều kiện để 2 lần bấm cùng lúc không vượt số lượt
  const done = await db
    .update(placementAttempts)
    .set({ listenCounts: counts })
    .where(and(eq(placementAttempts.id, id), sql`coalesce((${placementAttempts.listenCounts}->>${groupId})::int, 0) = ${used}`))
    .returning({ id: placementAttempts.id });
  if (!done.length) throw new ApiError(409, "RETRY", "Đang xử lý lượt nghe trước, em thử lại nhé.");
  return { playsUsed: used + 1, maxPlays: max, audioUrl: g.audioUrl ?? null, ttsText: g.audioUrl ? null : (g.transcript ?? null) };
}

export const submitPlacementSchema = z.object({
  answers: z.record(z.string().max(60), z.union([z.number().int().min(0).max(10), z.string().max(300), z.null()])),
  skipped: z.array(z.enum(PLACEMENT_SKILLS)).max(PLACEMENT_SKILLS.length).optional(),
  /** Chặng đang nộp – chống bấm hai lần hoặc nộp từ thẻ cũ. */
  stage: z.number().int().min(1).max(4),
  durationSeconds: z.number().int().min(0).max(6 * 3600).optional(),
});

export async function submitPlacement(db: DB, userId: string, id: string, input: z.infer<typeof submitPlacementSchema>) {
  const data = submitPlacementSchema.parse(input);
  return db.transaction(async (tx) => {
    if (!UUID.test(id)) throw notFound();
    const [a] = await tx
      .select()
      .from(placementAttempts)
      .where(and(eq(placementAttempts.id, id), eq(placementAttempts.userId, userId)))
      .for("update")
      .limit(1);
    if (!a) throw notFound();
    if (a.status === "SUBMITTED") throw new ApiError(409, "ALREADY_SUBMITTED", "Bài đã nộp.");
    const now = currentStage(a.test);
    const stages = a.test.stages ?? [];
    if (a.test.version !== PLACEMENT_VERSION || !now) throw new ApiError(409, "OLD_VERSION", "Bài kiểm tra đầu vào đã được làm mới. Em quay lại trang Kiểm tra đầu vào để bắt đầu bài mới nhé.");
    if (data.stage !== stages.length) throw new ApiError(409, "STALE_STAGE", "Em đã nộp chặng này rồi. Tải lại trang để làm tiếp nhé.");
    const known = new Set(a.test.items.filter((i) => i.grade === now.grade).map((i) => i.id));
    const answers = { ...(a.answers ?? {}), ...Object.fromEntries(Object.entries(data.answers).filter(([k]) => known.has(k))) };
    // Chỉ cho bỏ qua phần Nghe (máy không phát được) – các kỹ năng khác phải chấm. Chặng trước đã bỏ qua thì cả bài không chấm Nghe
    const skipped = [...new Set([...(a.skipped ?? []), ...(data.skipped ?? [])])].filter((s): s is PlacementSkill => s === "LISTENING");
    const done = stages.map((s) => gradeStage(a.test, s.grade, answers, skipped));
    const durationSeconds = Math.min(6 * 3600, a.durationSeconds + (data.durationSeconds ?? 0));
    const step = nextStage(done);
    if ("next" in step) {
      const more = await buildStage(tx as unknown as DB, step.next, a.test.form ?? FORMS[0]);
      const test: PlacementTest = { ...a.test, stages: [...done, { grade: step.next }], groups: [...a.test.groups, ...more.groups], items: [...a.test.items, ...more.items] };
      await tx.update(placementAttempts).set({ test, answers, skipped, durationSeconds }).where(eq(placementAttempts.id, id));
      return { id, done: false as const, stage: done.length + 1 };
    }
    const { results, profile } = gradePlacement(a.test, answers, skipped, a.grade);
    await tx
      .update(placementAttempts)
      .set({ status: "SUBMITTED", test: { ...a.test, stages: done }, answers, skipped, results, profile, durationSeconds, submittedAt: new Date() })
      .where(eq(placementAttempts.id, id));
    // Nối vào ôn tập : từ vựng làm sai → sổ từ (đến hạn ôn ngay)
    const missedWords = [...new Set(results.filter((r) => r.skill === "VOCABULARY" && !r.correct && r.entryId).map((r) => r.entryId!))];
    let wordsAdded = 0;
    if (missedWords.length) {
      const ins = await tx
        .insert(notebookEntries)
        .values(missedWords.map((entryId) => ({ userId, entryId, source: "PLACEMENT", stage: 0, nextReviewAt: new Date() })))
        .onConflictDoNothing()
        .returning({ entryId: notebookEntries.entryId });
      wordsAdded = ins.length;
    }
    await recordActivity(tx as unknown as DB, userId, "PLACEMENT", "placement.submit", { resourceRef: id, durationSeconds });
    return { id, done: true as const, profile, wordsAdded };
  });
}

/** Lượt kiểm tra của học sinh (mới nhất trước). */
export async function listPlacements(db: DB, userId: string) {
  return db
    .select({ id: placementAttempts.id, status: placementAttempts.status, startedAt: placementAttempts.startedAt, submittedAt: placementAttempts.submittedAt, profile: placementAttempts.profile, version })
    .from(placementAttempts)
    .where(eq(placementAttempts.userId, userId))
    .orderBy(desc(placementAttempts.startedAt))
    .limit(20);
}

/** Hồ sơ năng lực mới nhất của học sinh (null nếu chưa làm). */
export async function latestProfile(db: DB, userId: string) {
  const [a] = await db
    .select({ id: placementAttempts.id, profile: placementAttempts.profile, submittedAt: placementAttempts.submittedAt })
    .from(placementAttempts)
    .where(and(eq(placementAttempts.userId, userId), eq(placementAttempts.status, "SUBMITTED")))
    .orderBy(desc(placementAttempts.submittedAt))
    .limit(1);
  return a ?? null;
}

/** Hồ sơ năng lực cả lớp (bài nộp gần nhất của từng học sinh) – chỉ lớp của giáo viên. */
export async function classPlacementProfiles(db: DB, teacherId: string, classId: string) {
  await getTeacherClass(db, teacherId, classId); // 404 nếu không phải lớp của mình
  const members = await db
    .select({ id: users.id, name: users.fullName })
    .from(classMembers)
    .innerJoin(users, eq(users.id, classMembers.studentId))
    .where(eq(classMembers.classId, classId))
    .orderBy(asc(users.fullName));
  if (!members.length) return [];
  const rows = await db
    .selectDistinctOn([placementAttempts.userId], { userId: placementAttempts.userId, profile: placementAttempts.profile, submittedAt: placementAttempts.submittedAt })
    .from(placementAttempts)
    .where(and(inArray(placementAttempts.userId, members.map((m) => m.id)), eq(placementAttempts.status, "SUBMITTED")))
    .orderBy(placementAttempts.userId, desc(placementAttempts.submittedAt));
  const byUser = new Map(rows.map((r) => [r.userId, r]));
  return members.map((m) => ({ studentId: m.id, name: m.name, profile: byUser.get(m.id)?.profile ?? null, submittedAt: byUser.get(m.id)?.submittedAt ?? null }));
}
