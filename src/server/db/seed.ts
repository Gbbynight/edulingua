import { and, eq, gt, sql } from "drizzle-orm";
import type { DB } from "./client";
import { assignments, classes, classMembers, dictionaryEntries, examQuestionGroups, examQuestions, examSets, speakingTopicLevels, speakingTopics, stories, users } from "./schema";
import { hashPassword } from "../auth/password";
import { DICTIONARY_SEED } from "./seed-data/dictionary";
import OXFORD_3000 from "./seed-data/oxford3000.json";
import { importVocabulary } from "./vocab-import";
import type { VocabRow } from "../../lib/vocab-import";
import { EXAM_SETS, SPEAKING_TOPICS, STORIES } from "./seed-data/content";
import { STORY_BODIES } from "./seed-data/story-bodies";
import { STORY_EXERCISES } from "./seed-data/story-exercises";
import { EXAM_CONTENT } from "./seed-data/exam-questions";
import { currentSchoolYear } from "../../lib/learning";

export const DEFAULT_DEMO_PASSWORD = "EduLingua@2026";

/** Tài khoản thử nghiệm – dữ liệu giả lập, KHÔNG phải học sinh thật. */
export const DEMO_ACCOUNTS = [
  { email: "admin@edulingua.local", fullName: "Quản trị Hệ thống", role: "ADMIN" as const },
  { email: "gv.lananh@edulingua.local", fullName: "Nguyễn Lan Anh", role: "TEACHER" as const },
  { email: "gv.quanghuy@edulingua.local", fullName: "Trần Quang Huy", role: "TEACHER" as const },
  { email: "hs.minhanh@edulingua.local", fullName: "Lê Minh Anh", role: "STUDENT" as const, grade: 8, level: "B1" as const },
  { email: "hs.baokhang@edulingua.local", fullName: "Phạm Bảo Khang", role: "STUDENT" as const, grade: 6, level: "A1" as const },
];

export const DEMO_CLASS_CODE = "HSG8A1EL";

export async function seedDatabase(db: DB, opts: { log?: (...a: unknown[]) => void } = {}) {
  const log = opts.log ?? (() => {});
  if (process.env.NODE_ENV === "production" && !process.env.SEED_DEMO_PASSWORD) {
    throw new Error("Production: cần đặt SEED_DEMO_PASSWORD hoặc không chạy seed tài khoản thử nghiệm.");
  }
  const password = process.env.SEED_DEMO_PASSWORD || DEFAULT_DEMO_PASSWORD;
  const passwordHash = await hashPassword(password);

  const ids: Record<string, string> = {};
  for (const a of DEMO_ACCOUNTS) {
    const values = {
      email: a.email,
      fullName: a.fullName,
      role: a.role,
      passwordHash,
      status: "ACTIVE" as const,
      grade: "grade" in a ? a.grade : null,
      level: "level" in a ? a.level : null,
      consentAcceptedAt: a.role === "STUDENT" ? new Date() : null,
    };
    const [found] = await db.select({ id: users.id }).from(users).where(sql`lower(${users.email}) = ${a.email}`).limit(1);
    if (found) {
      await db.update(users).set(values).where(eq(users.id, found.id));
      ids[a.email] = found.id;
    } else {
      const [row] = await db.insert(users).values(values).returning({ id: users.id });
      ids[a.email] = row.id;
    }
  }
  log(`✔ ${DEMO_ACCOUNTS.length} tài khoản thử nghiệm`);

  // Lớp mẫu của GV Lan Anh, có HS Minh Anh
  const teacherId = ids["gv.lananh@edulingua.local"];
  const [cls] = await db
    .insert(classes)
    .values({ name: "8A1 – Đội tuyển HSG", grade: 8, type: "HSG_TEAM", schoolYear: currentSchoolYear(), joinCode: DEMO_CLASS_CODE, teacherId })
    .onConflictDoUpdate({ target: classes.joinCode, set: { teacherId, archived: false } })
    .returning({ id: classes.id });
  await db.insert(classMembers).values({ classId: cls.id, studentId: ids["hs.minhanh@edulingua.local"] }).onConflictDoNothing();
  const existingAssignment = await db.select({ id: assignments.id }).from(assignments).where(eq(assignments.classId, cls.id)).limit(1);
  if (!existingAssignment.length) {
    await db.insert(assignments).values({
      classId: cls.id,
      createdBy: teacherId,
      title: "Chuẩn bị từ vựng chủ đề Technology & Study Habits",
      instructions: "Học 9 từ/cụm từ của chủ đề, lưu các từ mới vào Sổ tay từ vựng.",
      module: "SPEAKING",
      resourceRef: "technology-study-habits",
      dueAt: new Date(Date.now() + 5 * 86_400_000),
    });
  }
  log("✔ Lớp mẫu 8A1 (mã lớp " + DEMO_CLASS_CODE + ")");

  for (const [i, t] of SPEAKING_TOPICS.entries()) {
    const [topic] = await db
      .insert(speakingTopics)
      .values({ slug: t.slug, titleEn: t.titleEn, titleVi: t.titleVi, descriptionVi: t.descriptionVi, imageKey: t.imageKey, sortOrder: i, status: "IN_REVIEW" })
      .onConflictDoUpdate({ target: speakingTopics.slug, set: { titleEn: t.titleEn, titleVi: t.titleVi, descriptionVi: t.descriptionVi, imageKey: t.imageKey, sortOrder: i } })
      .returning({ id: speakingTopics.id });
    for (const l of t.levels) {
      await db
        .insert(speakingTopicLevels)
        .values({ topicId: topic.id, band: l.band, focusVi: l.focusVi, vocabulary: l.vocabulary, inMvp: l.inMvp })
        .onConflictDoUpdate({ target: [speakingTopicLevels.topicId, speakingTopicLevels.band], set: { focusVi: l.focusVi, vocabulary: l.vocabulary, inMvp: l.inMvp } });
    }
  }
  log(`✔ ${SPEAKING_TOPICS.length} chủ đề luyện nói`);

  for (const s of STORIES) {
    const extra = STORY_BODIES[s.slug];
    // Dữ liệu mẫu tự biên soạn: xuất bản ở môi trường dev/test để thử chức năng (vẫn chờ GV rà soát chuyên môn)
    const content = extra ? { body: extra.body, source: extra.source, rightsConfirmed: true, status: "PUBLISHED" as const } : {};
    const exercises = STORY_EXERCISES[s.slug] ?? null;
    await db
      .insert(stories)
      .values({ status: "DRAFT", ...s, ...content, exercises })
      // Chạy lại seed KHÔNG ghi đè nội dung, bài tập, trạng thái xuất bản đã có
      .onConflictDoUpdate({
        target: stories.slug,
        set: {
          ...s,
          body: sql`coalesce(${stories.body}, excluded.body)`,
          source: sql`coalesce(${stories.source}, excluded.source)`,
          exercises: sql`coalesce(${stories.exercises}, excluded.exercises)`,
        },
      });
  }
  // Sửa lời giải thích trích dẫn sai truyện (v0.8.3) – CHỈ khi nội dung trong CSDL còn đúng bản cũ (không đè bản giáo viên đã sửa)
  const EXPLANATION_FIXES: Record<string, string> = {
    "Đầu truyện: “There was no rain for many weeks, and the fields were dry.”": "Đầu truyện: “There was no rain for many weeks, and the fields were dry and brown.”",
    "“The water was too low. He could not reach it.”": "Trong truyện: “…the water was too low. He could not reach it.” (nước quá thấp, quạ không với tới).",
  };
  // Bổ sung dẫn chứng (evidence) còn thiếu cho bài tập mẫu đã có – chỉ thêm trường trống, không sửa nội dung khác
  for (const [slug, ex] of Object.entries(STORY_EXERCISES)) {
    const [row] = await db.select({ id: stories.id, exercises: stories.exercises }).from(stories).where(eq(stories.slug, slug)).limit(1);
    if (!row?.exercises) continue;
    let changed = false;
    const fill = <T extends { id: string; prompt: string; evidence?: string; explanationVi?: string }>(cur: T[], src: T[]) =>
      cur.map((it) => {
        const s0 = src.find((x) => x.id === it.id && x.prompt === it.prompt);
        let out = it;
        if (!it.evidence && s0?.evidence) out = { ...out, evidence: s0.evidence };
        const fixed = it.explanationVi ? EXPLANATION_FIXES[it.explanationVi] : undefined;
        if (s0 && fixed && s0.explanationVi === fixed) out = { ...out, explanationVi: fixed };
        if (out !== it) changed = true;
        return out;
      });
    const next = { ...row.exercises, comprehension: fill(row.exercises.comprehension, ex.comprehension), vocabulary: fill(row.exercises.vocabulary, ex.vocabulary) };
    if (changed) await db.update(stories).set({ exercises: next }).where(eq(stories.id, row.id));
  }
  log(`✔ ${STORIES.length} truyện mẫu tự biên soạn (nội dung đọc + bài tập)`);

  let questionCount = 0;
  for (const e of EXAM_SETS) {
    const groups = EXAM_CONTENT[e.code] ?? [];
    const total = groups.reduce((n, g) => n + g.questions.length, 0);
    // Bộ đề có câu hỏi mẫu → IN_REVIEW (làm được ở chế độ thử nghiệm); chưa có câu hỏi → DRAFT
    const status = total ? ("IN_REVIEW" as const) : ("DRAFT" as const);
    const setValues = { ...e, skills: [...e.skills], status, plannedQuestions: total || e.plannedQuestions };
    const [set] = await db.insert(examSets).values(setValues).onConflictDoUpdate({ target: examSets.code, set: setValues }).returning({ id: examSets.id });
    let position = 0;
    for (const [gi, g] of groups.entries()) {
      const gValues = {
        examSetId: set.id,
        position: gi + 1,
        part: g.part,
        title: g.title,
        instructions: g.instructions,
        passage: g.passage ?? null,
        transcript: g.transcript ?? null,
        audioUrl: g.audioUrl ?? null,
        maxPlays: g.maxPlays ?? 2,
      };
      const [group] = await db
        .insert(examQuestionGroups)
        .values(gValues)
        .onConflictDoUpdate({ target: [examQuestionGroups.examSetId, examQuestionGroups.position], set: gValues })
        .returning({ id: examQuestionGroups.id });
      for (const q of g.questions) {
        position++;
        const values = {
          examSetId: set.id,
          position,
          groupId: group.id,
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
        };
        await db.insert(examQuestions).values(values).onConflictDoUpdate({ target: [examQuestions.examSetId, examQuestions.position], set: values });
        questionCount++;
      }
    }
    // Xóa câu/nhóm thừa nếu đề được rút gọn
    await db.delete(examQuestions).where(and(eq(examQuestions.examSetId, set.id), gt(examQuestions.position, position)));
    await db.delete(examQuestionGroups).where(and(eq(examQuestionGroups.examSetId, set.id), gt(examQuestionGroups.position, groups.length)));
  }
  log(`✔ ${questionCount} câu hỏi mẫu (chờ giáo viên rà soát)`);
  log(`✔ ${EXAM_SETS.length} bộ đề`);

  for (const [headword, pos, ipaUk, ipaUs, meaningVi, definitionEn, example, grade] of DICTIONARY_SEED) {
    const values = { headword, partOfSpeech: pos, ipaUk, ipaUs, meaningVi, definitionEn, example, grade };
    const [found] = await db
      .select({ id: dictionaryEntries.id })
      .from(dictionaryEntries)
      .where(and(sql`lower(${dictionaryEntries.headword}) = ${headword.toLowerCase()}`, eq(dictionaryEntries.partOfSpeech, pos)))
      .limit(1);
    if (found) await db.update(dictionaryEntries).set(values).where(eq(dictionaryEntries.id, found.id));
    else await db.insert(dictionaryEntries).values(values);
  }
  log(`✔ ${DICTIONARY_SEED.length} mục từ điển (chưa rà soát chuyên môn)`);
  const oxford = await importVocabulary(db, OXFORD_3000 as VocabRow[], "oxford3000");
  log(`✔ Bộ Oxford 3000: thêm ${oxford.inserted}, điền ô trống ${oxford.filled}, bổ sung CEFR ${oxford.enriched}, giữ nguyên ${oxford.unchanged} (chờ rà soát)`);
}
