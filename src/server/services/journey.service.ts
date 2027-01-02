/** Số liệu thật cho trang Hành trình: bốn chặng (lib/journey.ts) và năng lực từng kĩ năng. Chỉ đọc dữ liệu của chính học sinh. */
import { and, eq, inArray, isNotNull, or, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { examAttempts, examQuestions, examSets, learningActivities, lessonAttempts, lessons, mistakeEntries, reviewEvents } from "../db/schema";
import { PHONETIC_SECTION_PATTERN } from "@/lib/exam-category";
import { computeStreak, localDate } from "@/lib/learning";
import { currentSkills, lessonSkillToPlacement } from "@/lib/path";
import type { PlacementSkill } from "@/lib/placement";
import { classifyLesson, type SkillCategory } from "@/lib/skill-lessons";
import { activityDays } from "./activity.service";
import { PRACTICE_KIND } from "./exam-practice.service";
import { recentEvidence } from "./path.service";
import { latestProfile } from "./placement.service";
import { countedReview, eligibleSql, REVIEW_CLEARED_KIND, reviewSummaryForRequest, uncountedMistake } from "./review.service";

/** Hoạt động đã nộp bài → kĩ năng đã luyện. */
const KIND_SKILL: Record<string, PlacementSkill> = {
  "listening.test": "LISTENING",
  "pronunciation.lesson": "PRONUNCIATION",
  "vocab.write": "VOCABULARY",
  "vocab.test": "VOCABULARY",
  "vocab.map": "VOCABULARY",
  "grammar.check": "GRAMMAR",
  "story.exercise": "READING",
};
const CATEGORY_SKILL: Record<SkillCategory, PlacementSkill> = { PHAT_AM: "PRONUNCIATION", KIEN_THUC: "GRAMMAR", DOC: "READING", VIET: "WRITING" };

/** Bài luyện từng câu: tính là đã luyện khi em tự trả lời từ nửa số câu của bài trở lên. */
async function practisedInSets(db: DB, userId: string): Promise<PlacementSkill[]> {
  const r = await db.execute(sql`
    with a as materialized (
      select distinct resource_ref::uuid as qid from ${learningActivities} where user_id = ${userId} and kind = ${PRACTICE_KIND}
    ), g as (
      select q.group_id, count(*)::int as answered from a join ${examQuestions} q on q.id = a.qid where q.group_id is not null group by q.group_id
    )
    select eg.part, eg.title, g.answered, count(*)::int as total, (count(*) filter (where lower(q.section) ~ ${PHONETIC_SECTION_PATTERN}))::int as phonetic
    from g join exam_question_groups eg on eg.id = g.group_id join ${examQuestions} q on q.group_id = g.group_id and q.type <> 'ESSAY'
    group by eg.id, g.answered`);
  return (r.rows as { part: string; title: string; answered: number; total: number; phonetic: number }[]).flatMap((g) => {
    const c = g.answered * 2 >= g.total ? classifyLesson({ part: g.part, title: g.title, questionCount: g.total, phoneticCount: g.phonetic }) : null;
    return c ? [CATEGORY_SKILL[c]] : [];
  });
}

export async function practisedSkills(db: DB, userId: string): Promise<PlacementSkill[]> {
  const [kinds, taught, sets] = await Promise.all([
    db.selectDistinct({ kind: learningActivities.kind }).from(learningActivities).where(and(eq(learningActivities.userId, userId), inArray(learningActivities.kind, Object.keys(KIND_SKILL)))),
    db.selectDistinct({ skill: lessons.skill }).from(lessonAttempts).innerJoin(lessons, eq(lessons.id, lessonAttempts.lessonId)).where(eq(lessonAttempts.userId, userId)),
    practisedInSets(db, userId),
  ]);
  return [...new Set([...kinds.map((k) => KIND_SKILL[k.kind]), ...taught.flatMap((t) => lessonSkillToPlacement(t.skill) ?? []), ...sets])];
}

/** Câu sai đã ôn đúng, câu chưa ôn đúng lần nào (kể cả câu tạm ẩn vì đang thi dở) và trong đó câu ôn được ngay để tính thêm. */
async function reviewProgress(db: DB, userId: string, now: Date) {
  const cols = { userId: mistakeEntries.userId, type: examQuestions.type, setStatus: examSets.status, setId: examSets.id, enrolledAt: mistakeEntries.reviewEnrolledAt, resolved: mistakeEntries.resolved };
  const [[a], [b], cleared] = await Promise.all([
    db.select({ n: sql<number>`count(distinct ${reviewEvents.questionId})::int` }).from(reviewEvents).where(countedReview(userId)),
    db
      .select({ n: sql<number>`count(*)::int`, ready: sql<number>`count(*) filter (where (${eligibleSql(cols)}) and (${mistakeEntries.assistedUntil} is null or ${mistakeEntries.assistedUntil} <= ${now}))::int` })
      .from(mistakeEntries)
      .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
      .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
      .where(and(eq(mistakeEntries.userId, userId), or(eligibleSql(cols), eligibleSql(cols, true)), uncountedMistake(userId))),
    db.select({ id: learningActivities.id }).from(learningActivities).where(and(eq(learningActivities.userId, userId), eq(learningActivities.kind, REVIEW_CLEARED_KIND))).limit(1),
  ]);
  return { reviewed: a.n, unreviewed: b.n, reviewableNow: b.ready, reviewCleared: cleared.length > 0 };
}

export async function getJourneyData(db: DB, userId: string, now = new Date()) {
  const [prof, evidence, practised, progress, [exams], days, review] = await Promise.all([
    latestProfile(db, userId),
    recentEvidence(db, userId, new Date(now.getTime() - 30 * 86_400_000)),
    practisedSkills(db, userId),
    reviewProgress(db, userId, now),
    // Đề nộp trắng (hết giờ mà chưa trả lời câu nào) không tính là đã thi
    db.select({ n: sql<number>`count(*)::int` }).from(examAttempts).where(and(eq(examAttempts.userId, userId), eq(examAttempts.status, "SUBMITTED"), isNotNull(examAttempts.submittedAt), sql`exists (select 1 from jsonb_each_text(${examAttempts.answers}) e where coalesce(e.value, '') <> '')`)),
    activityDays(db, userId),
    reviewSummaryForRequest(db, userId),
  ]);
  return {
    placementDone: Boolean(prof),
    ...progress,
    /** Câu cần ôn hôm nay theo Smart Review, gồm cả câu đến hạn ôn lại. */
    dueToday: review.toReview,
    practised,
    examsSubmitted: exams.n,
    streakDays: computeStreak(days, localDate(now)),
    skills: currentSkills(prof?.profile ?? null, evidence),
  };
}
