import { and, eq, isNull, or, sql, type SQL } from "drizzle-orm";
import type { DB } from "./client";
import { auditLogs, dictionaryEntries, examQuestionGroups, examQuestions, examSets, speakingTopicLevels, speakingTopics, stories, storyTranslations, placementBankGroups, placementBankItems, localLessons } from "./schema";
import { STORY_TRANSLATIONS } from "./seed-data/story-translations";
import { parseStory } from "../../lib/story-text";
import { DICTIONARY_SEED } from "./seed-data/dictionary";
import OXFORD_3000 from "./seed-data/oxford3000.json";
import MIND_MAP_WORDS from "./seed-data/mind-map-words.json";
import { importVocabulary } from "./vocab-import";
import type { VocabRow } from "../../lib/vocab-import";
import { EXAM_SETS, SPEAKING_TOPICS, STORIES } from "./seed-data/content";
import { STORY_BODIES } from "./seed-data/story-bodies";
import { STORY_EXERCISES } from "./seed-data/story-exercises";
import { EXAM_CONTENT } from "./seed-data/exam-questions";
import { PLACEMENT_GROUPS, PLACEMENT_ITEMS } from "./seed-data/placement-items";
import { CONTENT_FIXES } from "./content-fixes";
import { DISCOVER_LESSONS } from "./seed-data/discover-lang-son";
import { discoverSourceText } from "../../lib/discover";

/**
 * Cập nhật HỌC LIỆU mẫu một cách an toàn (dùng cho cả dev lẫn production).
 *
 * Chỉ đụng tới các bảng học liệu: speaking_topics(+levels), stories, exam_sets/groups/questions, dictionary_entries.
 * KHÔNG đọc/ghi: users, sessions, classes, class_members, assignments, mọi bảng kết quả/tiến độ/bản ghi âm.
 *
 * Quy tắc:
 *  1. Mục chưa có → thêm mới.
 *  2. Mục đã có → chỉ điền trường đang TRỐNG (null/""), không ghi đè giá trị đã có.
 *  3. Sửa lỗi nội dung đã xác định (content-fixes.ts) → chỉ khi CSDL còn đúng nguyên văn bản cũ.
 *  4. Không bao giờ xóa dữ liệu; không đổi trạng thái xuất bản của mục đã có.
 *
 * dryRun = true: chạy toàn bộ trong một giao dịch rồi HỦY (rollback) → báo cáo chính xác, CSDL không đổi.
 */
export type ContentChange = {
  area: "Chủ đề nói" | "Truyện" | "Bản dịch truyện" | "Bộ đề" | "Từ điển" | "Sửa lỗi" | "Ngân hàng đầu vào" | "Khám phá Xứ Lạng";
  action: "thêm mới" | "điền ô trống" | "bổ sung dẫn chứng" | "sửa lỗi" | "bỏ qua (đã được chỉnh sửa)" | "bỏ qua (đang được chỉnh sửa)" | "bỏ qua (do giáo viên tạo/sửa tay)";
  key: string;
  detail?: string;
};
export type ContentReport = { dryRun: boolean; changes: ContentChange[]; vocabulary: { inserted: number; filled: number; enriched: number; unchanged: number } };

class DryRunRollback extends Error {}

const empty = (v: unknown) => v === null || v === undefined || v === "";

export type UpdateContentOptions = {
  dryRun?: boolean;
  log?: (...a: unknown[]) => void;
  /** CHỈ dùng trong kiểm thử: chạy sau khi đọc một dòng, trước khi ghi – mô phỏng giáo viên lưu chỉnh sửa xen giữa. */
  _afterRead?: (kind: "story" | "exam_question" | "dictionary" | "topic", key: string) => Promise<void>;
};

export async function updateContent(db: DB, opts: UpdateContentOptions = {}): Promise<ContentReport> {
  const report: ContentReport = { dryRun: !!opts.dryRun, changes: [], vocabulary: { inserted: 0, filled: 0, enriched: 0, unchanged: 0 } };
  try {
    await db.transaction(async (txRaw) => {
      const tx = txRaw as unknown as DB;
      await run(tx, report, opts._afterRead ?? (async () => {}));
      if (opts.dryRun) throw new DryRunRollback();
      const real = report.changes.filter((c) => !c.action.startsWith("bỏ qua"));
      if (real.length || report.vocabulary.inserted || report.vocabulary.filled || report.vocabulary.enriched) {
        await tx.insert(auditLogs).values({
          action: "content.update",
          subject: "seed-content",
          meta: { changes: real.length, vocabulary: report.vocabulary, fixes: real.filter((c) => c.action === "sửa lỗi").map((c) => c.key) },
        });
      }
    });
  } catch (e) {
    if (!(e instanceof DryRunRollback)) throw e;
  }
  opts.log?.(formatReport(report));
  return report;
}

/** Điều kiện "còn trống" kiểm tra TRONG câu UPDATE (so sánh-rồi-ghi): ai đó vừa lưu giá trị → không ghi đè. */
const emptyCond = (col: SQL.Aliased | unknown): SQL => or(isNull(col as never), sql`${col}::text = ''`)!;

async function run(db: DB, report: ContentReport, afterRead: NonNullable<UpdateContentOptions["_afterRead"]>) {
  const busy = (area: ContentChange["area"], key: string, detail?: string) => report.changes.push({ area, action: "bỏ qua (đang được chỉnh sửa)", key, detail });
  const add = (c: ContentChange) => report.changes.push(c);

  // ── Chủ đề luyện nói ─────────────────────────────────────────────
  for (const [i, t] of SPEAKING_TOPICS.entries()) {
    let [topic] = await db.select().from(speakingTopics).where(eq(speakingTopics.slug, t.slug)).limit(1);
    if (!topic) {
      [topic] = await db
        .insert(speakingTopics)
        .values({ slug: t.slug, titleEn: t.titleEn, titleVi: t.titleVi, descriptionVi: t.descriptionVi, imageKey: t.imageKey, sortOrder: i, status: "IN_REVIEW" })
        .returning();
      add({ area: "Chủ đề nói", action: "thêm mới", key: t.slug });
    } else {
      const fill: Record<string, unknown> = {};
      for (const k of ["titleEn", "titleVi", "descriptionVi", "imageKey"] as const) if (empty(topic[k]) && !empty(t[k])) fill[k] = t[k];
      if (Object.keys(fill).length) {
        await afterRead("topic", t.slug);
        const done = await db
          .update(speakingTopics)
          .set(fill)
          .where(and(eq(speakingTopics.id, topic.id), ...Object.keys(fill).map((k) => emptyCond(speakingTopics[k as "titleVi"]))))
          .returning({ id: speakingTopics.id });
        if (done.length) add({ area: "Chủ đề nói", action: "điền ô trống", key: t.slug, detail: Object.keys(fill).join(", ") });
        else busy("Chủ đề nói", t.slug);
      }
    }
    for (const l of t.levels) {
      const ins = await db
        .insert(speakingTopicLevels)
        .values({ topicId: topic.id, band: l.band, focusVi: l.focusVi, vocabulary: l.vocabulary, inMvp: l.inMvp })
        .onConflictDoNothing()
        .returning({ id: speakingTopicLevels.id });
      if (ins.length) add({ area: "Chủ đề nói", action: "thêm mới", key: `${t.slug} / ${l.band}` });
    }
  }

  // ── Truyện ───────────────────────────────────────────────────────
  for (const s of STORIES) {
    const extra = STORY_BODIES[s.slug];
    const exercises = STORY_EXERCISES[s.slug] ?? null;
    const [row] = await db.select().from(stories).where(eq(stories.slug, s.slug)).limit(1);
    if (!row) {
      // Truyện mẫu tự biên soạn: xuất bản để dùng thử (vẫn chờ GV rà soát chuyên môn)
      const content = extra ? { body: extra.body, source: extra.source, rightsConfirmed: true, status: "PUBLISHED" as const } : { status: "DRAFT" as const };
      await db.insert(stories).values({ ...s, ...content, exercises });
      add({ area: "Truyện", action: "thêm mới", key: s.slug });
      continue;
    }
    if (row.createdBy) {
      // Truyện mang slug trùng truyện mẫu nhưng do giáo viên tạo → không đụng tới
      add({ area: "Truyện", action: "bỏ qua (do giáo viên tạo/sửa tay)", key: s.slug });
      continue;
    }
    await afterRead("story", s.slug);
    const fill: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(s)) if (empty(row[k as keyof typeof row]) && !empty(v)) fill[k] = v;
    if (empty(row.body) && extra) fill.body = extra.body;
    if (empty(row.source) && extra) fill.source = extra.source;
    if (empty(row.exercises) && exercises) fill.exercises = exercises;
    if (Object.keys(fill).length) {
      const done = await db
        .update(stories)
        .set(fill)
        .where(and(eq(stories.id, row.id), isNull(stories.createdBy), ...Object.keys(fill).map((k) => emptyCond(stories[k as "body"]))))
        .returning({ id: stories.id });
      if (done.length) add({ area: "Truyện", action: "điền ô trống", key: s.slug, detail: Object.keys(fill).join(", ") });
      else busy("Truyện", s.slug, "điền ô trống");
    }
    // Bổ sung dẫn chứng còn thiếu – chỉ khi câu hỏi trong CSDL trùng mã & đề với bản mẫu (GV chưa sửa đề)
    if (row.exercises && exercises) {
      let n = 0;
      const fillEvidence = <T extends { id: string; prompt: string; evidence?: string }>(cur: T[], src: T[]) =>
        cur.map((it) => {
          const s0 = src.find((x) => x.id === it.id && x.prompt === it.prompt);
          if (empty(it.evidence) && s0?.evidence) {
            n++;
            return { ...it, evidence: s0.evidence };
          }
          return it;
        });
      const next = {
        ...row.exercises,
        comprehension: fillEvidence(row.exercises.comprehension, exercises.comprehension),
        vocabulary: fillEvidence(row.exercises.vocabulary, exercises.vocabulary),
      };
      if (n) {
        // So sánh-rồi-ghi trên toàn bộ bài tập: nếu bài tập vừa bị sửa (khác bản đã đọc) → không ghi
        const done = await db
          .update(stories)
          .set({ exercises: next })
          .where(and(eq(stories.id, row.id), sql`${stories.exercises} = ${JSON.stringify(row.exercises)}::jsonb`))
          .returning({ id: stories.id });
        if (done.length) add({ area: "Truyện", action: "bổ sung dẫn chứng", key: s.slug, detail: `${n} câu` });
        else busy("Truyện", s.slug, "bổ sung dẫn chứng");
      }
    }
  }

  // ── Bản dịch đề xuất từng câu truyện (v0.8.8) – chỉ thêm câu CHƯA có bản dịch; không ghi đè bản giáo viên đã sửa ──
  for (const [slug, list] of Object.entries(STORY_TRANSLATIONS)) {
    const [row] = await db.select({ id: stories.id, body: stories.body }).from(stories).where(eq(stories.slug, slug)).limit(1);
    if (!row?.body) continue;
    const sentences = parseStory(row.body).sentences;
    if (sentences.length !== list.length) {
      add({ area: "Bản dịch truyện", action: "bỏ qua (đã được chỉnh sửa)", key: slug, detail: `nội dung truyện có ${sentences.length} câu, bản dịch có ${list.length} câu` });
      continue;
    }
    const ins = await db
      .insert(storyTranslations)
      .values(sentences.map((x) => ({ storyId: row.id, sentenceIndex: x.index, sourceText: x.text, textVi: list[x.index], status: "DRAFT", origin: "seed" })))
      .onConflictDoNothing()
      .returning({ id: storyTranslations.id });
    if (ins.length) add({ area: "Bản dịch truyện", action: "thêm mới", key: slug, detail: `${ins.length} câu (bản nháp chờ giáo viên duyệt)` });
  }

  // ── Bộ đề HSG ────────────────────────────────────────────────────
  for (const e of EXAM_SETS) {
    const groups = EXAM_CONTENT[e.code] ?? [];
    const total = groups.reduce((n, g) => n + g.questions.length, 0);
    let [set] = await db.select().from(examSets).where(eq(examSets.code, e.code)).limit(1);
    if (!set) {
      [set] = await db
        .insert(examSets)
        .values({ ...e, skills: [...e.skills], status: total ? "IN_REVIEW" : "DRAFT", plannedQuestions: total || e.plannedQuestions })
        .returning();
      add({ area: "Bộ đề", action: "thêm mới", key: e.code });
    }
    const [{ n: existingQuestions }] = await db.select({ n: sql<number>`count(*)::int` }).from(examQuestions).where(eq(examQuestions.examSetId, set.id));
    // Chỉ nạp câu hỏi cho bộ đề CHƯA có câu nào; bộ đề đã có câu hỏi giữ nguyên (không ghi đè, không xóa – tránh mất bài làm của học sinh)
    if (existingQuestions > 0 || !total) continue;
    let position = 0;
    for (const [gi, g] of groups.entries()) {
      const [group] = await db
        .insert(examQuestionGroups)
        .values({ examSetId: set.id, position: gi + 1, part: g.part, title: g.title, instructions: g.instructions, passage: g.passage ?? null, transcript: g.transcript ?? null, audioUrl: g.audioUrl ?? null, maxPlays: g.maxPlays ?? 2 })
        .onConflictDoNothing()
        .returning({ id: examQuestionGroups.id });
      const groupId =
        group?.id ??
        (await db.select({ id: examQuestionGroups.id }).from(examQuestionGroups).where(and(eq(examQuestionGroups.examSetId, set.id), eq(examQuestionGroups.position, gi + 1))))[0].id;
      for (const q of g.questions) {
        position++;
        await db.insert(examQuestions).values({
          examSetId: set.id,
          position,
          groupId,
          curriculumRef: q.curriculumRef ?? null,
          rubric: q.rubric ?? null,
          section: q.section,
          skill: q.skill,
          type: q.type,
          prompt: q.prompt,
          options: q.options ?? null,
          answer: q.type === "MCQ" ? { correctIndex: q.correctIndex } : q.type === "TEXT" ? { accepted: q.accepted } : {},
          explanationVi: q.explanationVi,
          points: q.points ?? 1,
        });
      }
    }
    const setFill: Record<string, unknown> = { plannedQuestions: total };
    if (set.status === "DRAFT") setFill.status = "IN_REVIEW";
    await db.update(examSets).set(setFill).where(eq(examSets.id, set.id));
    add({ area: "Bộ đề", action: "thêm mới", key: `${e.code}: ${position} câu hỏi` });
  }

  // ── Ngân hàng câu đầu vào (v0.10.1): chỉ THÊM câu chưa có, trạng thái chờ duyệt; không ghi đè câu đã sửa/duyệt ──
  {
    const g = await db.insert(placementBankGroups).values(PLACEMENT_GROUPS.map((x) => ({ ...x, passage: x.passage ?? null, transcript: x.transcript ?? null }))).onConflictDoNothing().returning({ key: placementBankGroups.key });
    const it = await db
      .insert(placementBankItems)
      .values(PLACEMENT_ITEMS.map((x) => ({ ...x, options: x.options ?? null, groupKey: x.groupKey ?? null, status: "IN_REVIEW" as const, source: "AI_DRAFT" })))
      .onConflictDoNothing()
      .returning({ code: placementBankItems.code });
    if (g.length || it.length) add({ area: "Ngân hàng đầu vào", action: "thêm mới", key: "placement-bank", detail: `${it.length} câu, ${g.length} bài đọc/nghe (chờ giáo viên duyệt)` });
  }

  // ── Discover Lang Son (v0.11.0): bài địa phương = truyện CHỜ DUYỆT + thông tin địa phương + bản dịch nháp.
  //    Chỉ thêm bài chưa có (theo slug); không ghi đè bài giáo viên đã sửa, không đổi trạng thái xuất bản.
  for (const [i, l] of DISCOVER_LESSONS.entries()) {
    let [row] = await db.select({ id: stories.id, body: stories.body }).from(stories).where(eq(stories.slug, l.slug)).limit(1);
    if (!row) {
      [row] = await db
        .insert(stories)
        .values({
          slug: l.slug, title: l.title, titleVi: l.titleVi, readingLevel: l.readingLevel, cefrRange: l.cefrRange, targetWords: l.targetWords,
          summaryVi: l.summaryVi, imageKey: null, status: "IN_REVIEW", body: l.body, source: discoverSourceText(l.meta), rightsConfirmed: false, exercises: l.exercises,
        })
        .returning({ id: stories.id, body: stories.body });
      add({ area: "Khám phá Xứ Lạng", action: "thêm mới", key: l.slug, detail: "bài địa phương – chờ giáo viên duyệt" });
    }
    const meta = await db.insert(localLessons).values({ storyId: row.id, placeKey: l.meta.placeKey, position: (i + 1) * 10, meta: l.meta, origin: "AI_DRAFT" }).onConflictDoNothing().returning({ id: localLessons.id });
    if (meta.length) add({ area: "Khám phá Xứ Lạng", action: "thêm mới", key: `${l.slug} (thông tin địa phương)` });
    if (row.body === l.body) {
      const sentences = parseStory(row.body).sentences;
      if (sentences.length === l.translations.length) {
        await db
          .insert(storyTranslations)
          .values(sentences.map((x) => ({ storyId: row.id, sentenceIndex: x.index, sourceText: x.text, textVi: l.translations[x.index], status: "DRAFT", origin: "seed" })))
          .onConflictDoNothing();
      }
    }
  }

  // ── Sửa lỗi đã xác định (chỉ khi còn nguyên văn bản cũ) ───────────
  for (const f of CONTENT_FIXES) {
    if (f.kind === "exam_question") {
      const [q] = await db
        .select({ id: examQuestions.id, prompt: examQuestions.prompt, explanationVi: examQuestions.explanationVi })
        .from(examQuestions)
        .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
        .where(and(eq(examSets.code, f.examSet), eq(examQuestions.position, f.position)))
        .limit(1);
      if (!q) continue;
      const cur = q[f.field];
      if (cur === f.from) {
        await afterRead("exam_question", f.id);
        const col = f.field === "prompt" ? examQuestions.prompt : examQuestions.explanationVi;
        const done = await db.update(examQuestions).set({ [f.field]: f.to }).where(and(eq(examQuestions.id, q.id), eq(col, f.from))).returning({ id: examQuestions.id });
        if (done.length) add({ area: "Sửa lỗi", action: "sửa lỗi", key: f.id, detail: `${f.examSet} câu ${f.position}` });
        else busy("Sửa lỗi", f.id);
      } else if (cur !== f.to) add({ area: "Sửa lỗi", action: "bỏ qua (đã được chỉnh sửa)", key: f.id });
    } else {
      const [row] = await db.select({ id: stories.id, exercises: stories.exercises, createdBy: stories.createdBy }).from(stories).where(eq(stories.slug, f.story)).limit(1);
      if (!row?.exercises || row.createdBy) continue;
      let hit: "fixed" | "custom" | "done" | null = null;
      const map = <T extends { id: string; prompt: string; explanationVi?: string }>(items: T[]) =>
        items.map((it) => {
          if (it.id !== f.item) return it;
          const cur = it[f.field];
          if (cur === f.from) {
            hit = "fixed";
            return { ...it, [f.field]: f.to };
          }
          hit = cur === f.to ? "done" : "custom";
          return it;
        });
      const next = { ...row.exercises, comprehension: map(row.exercises.comprehension), vocabulary: map(row.exercises.vocabulary) };
      if (hit === "fixed") {
        await afterRead("story", f.id);
        const done = await db
          .update(stories)
          .set({ exercises: next })
          .where(and(eq(stories.id, row.id), sql`${stories.exercises} = ${JSON.stringify(row.exercises)}::jsonb`))
          .returning({ id: stories.id });
        if (done.length) add({ area: "Sửa lỗi", action: "sửa lỗi", key: f.id, detail: `${f.story} / ${f.item}` });
        else busy("Sửa lỗi", f.id);
      } else if (hit === "custom") add({ area: "Sửa lỗi", action: "bỏ qua (đã được chỉnh sửa)", key: f.id });
    }
  }

  // ── Từ điển: bộ biên soạn (125 mục) – thêm mục thiếu, điền ô trống ──
  for (const [headword, pos, ipaUk, ipaUs, meaningVi, definitionEn, example, grade] of DICTIONARY_SEED) {
    const values = { headword, partOfSpeech: pos, ipaUk, ipaUs, meaningVi, definitionEn, example, grade };
    const [found] = await db
      .select()
      .from(dictionaryEntries)
      .where(and(sql`lower(${dictionaryEntries.headword}) = ${headword.toLowerCase()}`, eq(dictionaryEntries.partOfSpeech, pos)))
      .limit(1);
    if (!found) {
      await db.insert(dictionaryEntries).values(values);
      add({ area: "Từ điển", action: "thêm mới", key: `${headword} (${pos})` });
      continue;
    }
    // Mục giáo viên/quản trị đã sửa tay hoặc đã duyệt: KHÔNG điền (ô trống có thể do họ cố ý xóa)
    if (found.editedAt || found.reviewed) continue;
    const fill: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(values)) if (empty(found[k as keyof typeof found]) && !empty(v)) fill[k] = v;
    if (Object.keys(fill).length) {
      await afterRead("dictionary", `${headword} (${pos})`);
      const done = await db
        .update(dictionaryEntries)
        .set(fill)
        .where(
          and(
            eq(dictionaryEntries.id, found.id),
            isNull(dictionaryEntries.editedAt),
            eq(dictionaryEntries.reviewed, false),
            ...Object.keys(fill).map((k) => emptyCond(dictionaryEntries[k as "example"])),
          ),
        )
        .returning({ id: dictionaryEntries.id });
      if (done.length) add({ area: "Từ điển", action: "điền ô trống", key: `${headword} (${pos})`, detail: Object.keys(fill).join(", ") });
      else busy("Từ điển", `${headword} (${pos})`);
    }
  }
  // Bộ Oxford 3000 – trình nhập vốn chỉ thêm mục thiếu & điền ô trống (không ghi đè)
  const ox = await importVocabulary(db, OXFORD_3000 as VocabRow[], "oxford3000", { skipStaffEdited: true });
  // Từ của mind map nằm ngoài bộ Oxford (content/vocab/maps/src/build.py sinh ra)
  const mm = await importVocabulary(db, MIND_MAP_WORDS as VocabRow[], "mind-map", { skipStaffEdited: true, skipCovered: true });
  report.vocabulary = { inserted: ox.inserted + mm.inserted, filled: ox.filled + mm.filled, enriched: ox.enriched + mm.enriched, unchanged: ox.unchanged + mm.unchanged };
}

export function formatReport(r: ContentReport): string {
  const lines: string[] = [];
  lines.push(r.dryRun ? "══ XEM TRƯỚC (dry-run) – CHƯA ghi gì vào cơ sở dữ liệu ══" : "══ ĐÃ CẬP NHẬT HỌC LIỆU ══");
  const real = r.changes.filter((c) => !c.action.startsWith("bỏ qua"));
  const skipped = r.changes.filter((c) => c.action.startsWith("bỏ qua"));
  if (!real.length) lines.push("• Học liệu đã đầy đủ – không có thay đổi.");
  for (const c of real) lines.push(`• [${c.area}] ${c.action}: ${c.key}${c.detail ? ` – ${c.detail}` : ""}`);
  for (const c of skipped) lines.push(`• [${c.area}] ${c.action}: ${c.key} – giữ nguyên bản đã chỉnh`);
  const v = r.vocabulary;
  lines.push(`• [Từ vựng Oxford 3000 và mind map] thêm ${v.inserted}, điền ô trống ${v.filled}, bổ sung CEFR ${v.enriched}, giữ nguyên ${v.unchanged}`);
  lines.push("Không thay đổi: tài khoản, mật khẩu, phân quyền, lớp học, điểm số, tiến độ, bản ghi âm.");
  return lines.join("\n");
}
