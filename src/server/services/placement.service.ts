/**
 * Kiểm tra đầu vào & hồ sơ năng lực (GĐ1 dự thi).
 * - Đề sinh một lần khi bắt đầu, lưu kèm đáp án ở máy chủ; học sinh chỉ nhận bản không đáp án, không lời thoại.
 * - Chấm ở máy chủ; kỹ năng bị bỏ qua (máy không phát được bài nghe) không tính điểm.
 * - Giáo viên chỉ xem hồ sơ học sinh trong lớp mình.
 */
import { ENTRANCE_GRADE } from "@/lib/exam-grade";
import { and, asc, desc, eq, inArray, isNotNull, sql } from "drizzle-orm";
import { z } from "zod";
import type { DB } from "../db/client";
import { classMembers, dictionaryEntries, examQuestionGroups, examQuestions, examSets, mistakeEntries, notebookEntries, placementAttempts, placementBankGroups, placementBankItems, users } from "../db/schema";
import { ApiError } from "../http";
import { recordActivity } from "./activity.service";
import { mistakeReactivation, newMistakeSchedule } from "./mistake-schedule";
import { getTeacherClass } from "./class.service";
import {
  PLACEMENT_SKILLS,
  buildVocabItems,
  examCodeForGrade,
  gradePlacement,
  mapExamSkill,
  publicPlacement,
  type PlacementGroup,
  type PlacementItem,
  type PlacementSkill,
  type PlacementTest,
} from "@/lib/placement";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const notFound = () => new ApiError(404, "NOT_FOUND", "Không tìm thấy bài kiểm tra.");

/** Sinh đề đầu vào cho học sinh khối `grade`. */
export async function buildPlacementTest(db: DB, grade: number | null, seed: string): Promise<{ code: string; test: PlacementTest }> {
  let code = examCodeForGrade(grade);
  let [set] = await db.select().from(examSets).where(eq(examSets.code, code)).limit(1);
  if (!set) {
    // Dự phòng: bộ đề có câu hỏi gần khối nhất
    const rows = await db
      .select({ s: examSets })
      .from(examSets)
      .where(sql`${examSets.grade} <> ${ENTRANCE_GRADE} and exists (select 1 from ${examQuestions} q where q.exam_set_id = ${examSets.id})`)
      .orderBy(sql`abs(${examSets.grade} - ${grade ?? 7})`)
      .limit(1);
    set = rows[0]?.s;
    if (!set) throw new ApiError(503, "NO_QUESTIONS", "Chưa có ngân hàng câu hỏi để tạo bài kiểm tra đầu vào.");
    code = set.code;
  }
  const [groups, questions] = await Promise.all([
    db.select().from(examQuestionGroups).where(eq(examQuestionGroups.examSetId, set.id)).orderBy(asc(examQuestionGroups.position)),
    db.select().from(examQuestions).where(eq(examQuestions.examSetId, set.id)).orderBy(asc(examQuestions.position)),
  ]);
  const items: PlacementItem[] = [];
  const usedGroups = new Set<string>();
  for (const q of questions) {
    const skill = mapExamSkill(q.skill, q.type);
    if (!skill || q.type === "ESSAY") continue;
    items.push({
      id: q.id,
      skill,
      kind: q.type === "MCQ" ? "MCQ" : "TEXT",
      prompt: q.prompt,
      ...(q.options ? { options: q.options } : {}),
      ...(q.groupId ? { groupId: q.groupId } : {}),
      answer: q.answer,
      explanationVi: q.explanationVi,
    });
    if (q.groupId) usedGroups.add(q.groupId);
  }
  const outGroups: PlacementGroup[] = groups
    .filter((g) => usedGroups.has(g.id))
    .map((g) => {
      const first = items.find((i) => i.groupId === g.id);
      return {
        id: g.id,
        skill: g.part === "LISTENING" ? "LISTENING" : (first?.skill ?? "GRAMMAR"),
        title: g.title,
        instructions: g.instructions,
        passage: g.passage,
        transcript: g.transcript,
        audioUrl: g.audioUrl,
        maxPlays: g.maxPlays,
      };
    });
  // Từ vựng: sinh từ từ điển theo CEFR (chọn ngẫu nhiên cố định theo seed, lấy dư để đủ phương án nhiễu)
  const cands = await db
    .select({ id: dictionaryEntries.id, headword: dictionaryEntries.headword, partOfSpeech: dictionaryEntries.partOfSpeech, meaningVi: dictionaryEntries.meaningVi, cefr: dictionaryEntries.cefr })
    .from(dictionaryEntries)
    .where(and(isNotNull(dictionaryEntries.cefr), inArray(dictionaryEntries.cefr, ["A1", "A2", "B1", "B2"])))
    .orderBy(sql`md5(${dictionaryEntries.id}::text || ${seed})`)
    .limit(400);
  const vocab = buildVocabItems(cands.map((c) => ({ ...c, cefr: c.cefr ?? "" })), seed);

  // Ngân hàng câu theo khối (v0.10.1): kỹ năng có câu ĐÃ DUYỆT cho khối này → thay câu HSG của kỹ năng đó
  const bank = grade
    ? await db
        .select()
        .from(placementBankItems)
        .where(and(eq(placementBankItems.grade, grade), eq(placementBankItems.status, "PUBLISHED")))
        .orderBy(asc(placementBankItems.difficulty), asc(placementBankItems.code))
    : [];
  const bankSkills = new Set(bank.map((b) => b.skill));
  let finalItems = items.filter((i) => !bankSkills.has(i.skill));
  let finalGroups = outGroups.filter((g) => finalItems.some((i) => i.groupId === g.id));
  if (bank.length) {
    const keys = [...new Set(bank.map((b) => b.groupKey).filter(Boolean))] as string[];
    const bgs = keys.length ? await db.select().from(placementBankGroups).where(inArray(placementBankGroups.key, keys)) : [];
    finalItems = [
      ...finalItems,
      ...bank.map((b) => ({
        id: b.id,
        skill: b.skill as PlacementSkill,
        kind: b.kind === "TEXT" ? ("TEXT" as const) : ("MCQ" as const),
        prompt: b.prompt,
        ...(b.options ? { options: b.options } : {}),
        ...(b.groupKey ? { groupId: `bank:${b.groupKey}` } : {}),
        difficulty: b.difficulty,
        answer: b.answer,
        explanationVi: b.explanationVi,
      })),
    ];
    finalGroups = [
      ...finalGroups,
      ...bgs.map((g) => ({ id: `bank:${g.key}`, skill: g.skill as PlacementSkill, title: g.title, instructions: g.instructions, passage: g.passage, transcript: g.transcript, audioUrl: null, maxPlays: 2 })),
    ];
  }
  return { code: bank.length ? `${code}+BANK${grade}` : code, test: { groups: finalGroups, items: [...vocab, ...finalItems] } };
}

async function own(db: DB, userId: string, id: string) {
  if (!UUID.test(id)) throw notFound();
  const [a] = await db.select().from(placementAttempts).where(and(eq(placementAttempts.id, id), eq(placementAttempts.userId, userId))).limit(1);
  if (!a) throw notFound();
  return a;
}

/** Bắt đầu (hoặc tiếp tục bài đang làm dở). */
export async function startPlacement(db: DB, userId: string) {
  const [open] = await db
    .select({ id: placementAttempts.id })
    .from(placementAttempts)
    .where(and(eq(placementAttempts.userId, userId), eq(placementAttempts.status, "IN_PROGRESS")))
    .orderBy(desc(placementAttempts.startedAt))
    .limit(1);
  if (open) return { id: open.id, resumed: true };
  const [u] = await db.select({ grade: users.grade }).from(users).where(eq(users.id, userId)).limit(1);
  const seed = `${userId}:${Date.now()}`;
  const { code, test } = await buildPlacementTest(db, u?.grade ?? null, seed);
  const [row] = await db.insert(placementAttempts).values({ userId, grade: u?.grade ?? null, sourceCode: code, test }).returning({ id: placementAttempts.id });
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
    const known = new Set(a.test.items.map((i) => i.id));
    const answers = Object.fromEntries(Object.entries(data.answers).filter(([k]) => known.has(k)));
    // Chỉ cho bỏ qua phần Nghe (máy không phát được) – các kỹ năng khác phải chấm
    const skipped = (data.skipped ?? []).filter((s): s is PlacementSkill => s === "LISTENING");
    const { results, profile } = gradePlacement(a.test, answers, skipped);
    await tx
      .update(placementAttempts)
      .set({ status: "SUBMITTED", answers, skipped, results, profile, durationSeconds: data.durationSeconds ?? 0, submittedAt: new Date() })
      .where(eq(placementAttempts.id, id));
    // Nối vào ôn tập (v0.10.1): từ vựng làm sai → sổ từ (đến hạn ôn ngay); câu đề HSG làm sai → kho câu sai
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
    const examIds = new Set(a.test.items.filter((i) => !i.entryId && !i.groupId?.startsWith("bank:") && !("difficulty" in i && i.difficulty)).map((i) => i.id));
    const wrongExam = results.filter((r) => !r.correct && examIds.has(r.id) && UUID.test(r.id));
    let mistakesAdded = 0;
    if (wrongExam.length) {
      const known = await tx.select({ id: examQuestions.id }).from(examQuestions).where(inArray(examQuestions.id, wrongExam.map((r) => r.id)));
      const ok = new Set(known.map((k) => k.id));
      for (const r of wrongExam.filter((x) => ok.has(x.id))) {
        await tx
          .insert(mistakeEntries)
          .values({ userId, questionId: r.id, lastGiven: r.given === null ? null : String(r.given), ...newMistakeSchedule(new Date()) })
          .onConflictDoUpdate({ target: [mistakeEntries.userId, mistakeEntries.questionId], set: { ...mistakeReactivation(new Date()), lastGiven: r.given === null ? null : String(r.given) } });
        mistakesAdded++;
      }
    }
    await recordActivity(tx as unknown as DB, userId, "PLACEMENT", "placement.submit", { resourceRef: id, durationSeconds: data.durationSeconds ?? 0 });
    return { id, profile, wordsAdded, mistakesAdded };
  });
}

/** Lượt kiểm tra của học sinh (mới nhất trước). */
export async function listPlacements(db: DB, userId: string) {
  return db
    .select({ id: placementAttempts.id, status: placementAttempts.status, startedAt: placementAttempts.startedAt, submittedAt: placementAttempts.submittedAt, profile: placementAttempts.profile })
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
