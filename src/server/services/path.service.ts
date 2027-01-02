/**
 * Lộ trình học cá nhân (v0.10.1): gom dữ liệu học tập THẬT của học sinh rồi áp quy tắc ở lib/path.ts.
 * Chỉ đọc dữ liệu của chính học sinh; không ghi gì.
 */
import { reviewSummaryForRequest } from "./review.service";
import { and, desc, eq, gte, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities, lessonAttempts, notebookEntries, stories, storyExerciseAttempts, storyProgress, users } from "../db/schema";
import { localDate } from "@/lib/learning";
import { buildPath, lessonSkillToPlacement, type SkillEvidence } from "@/lib/path";
import { assignmentHref } from "@/lib/assignment-links";
import { latestProfile } from "./placement.service";
import { listStudentLessons } from "./lesson.service";
import { listStudentAssignments } from "./class.service";
import { listExamSetsForStudent } from "./exam.service";

const DAY = 86_400_000;

/** Bằng chứng kỹ năng 30 ngày gần đây từ bài học và bài tập truyện. */
export async function recentEvidence(db: DB, userId: string, since: Date): Promise<SkillEvidence[]> {
  const [la, sa] = await Promise.all([
    db.select({ results: lessonAttempts.results }).from(lessonAttempts).where(and(eq(lessonAttempts.userId, userId), gte(lessonAttempts.createdAt, since))).orderBy(desc(lessonAttempts.createdAt)).limit(50),
    db.select({ results: storyExerciseAttempts.results }).from(storyExerciseAttempts).where(and(eq(storyExerciseAttempts.userId, userId), gte(storyExerciseAttempts.createdAt, since))).orderBy(desc(storyExerciseAttempts.createdAt)).limit(50),
  ]);
  const ev: SkillEvidence[] = [];
  for (const a of la)
    for (const r of a.results) {
      const s = lessonSkillToPlacement(r.skill);
      if (s && r.correct !== null) ev.push({ skill: s, points: r.points, max: r.maxPoints, source: "LESSON" });
    }
  for (const a of sa)
    for (const r of a.results) ev.push({ skill: r.section === "comprehension" ? "READING" : "VOCABULARY", points: r.correct ? 1 : 0, max: 1, source: "STORY" });
  return ev;
}

export async function getStudentPath(db: DB, userId: string, now = new Date()) {
  const today = localDate(now);
  const startOfToday = new Date(`${today}T00:00:00+07:00`);
  // v0.12.1: truy vấn khối lớp chạy song song với các truy vấn khác (trước đây chạy trước, thêm một lượt chờ CSDL)
  const [[u], prof, evidence, lessonList, storyRows, progress, exBest, nb, mistakes, assigns, exams, todayRows] = await Promise.all([
    db.select({ grade: users.grade }).from(users).where(eq(users.id, userId)).limit(1),
    latestProfile(db, userId),
    recentEvidence(db, userId, new Date(now.getTime() - 30 * DAY)),
    listStudentLessons(db, userId),
    db.select({ id: stories.id, slug: stories.slug, title: stories.title, titleVi: stories.titleVi, readingLevel: stories.readingLevel, cefrRange: stories.cefrRange, audioPath: stories.audioPath }).from(stories).where(eq(stories.status, "PUBLISHED")),
    db.select({ storyId: storyProgress.storyId, completedAt: storyProgress.completedAt }).from(storyProgress).where(eq(storyProgress.userId, userId)),
    db
      .select({ storyId: storyExerciseAttempts.storyId, best: sql<number>`max(${storyExerciseAttempts.score}::float / nullif(${storyExerciseAttempts.maxScore}, 0))`.mapWith(Number) })
      .from(storyExerciseAttempts)
      .where(eq(storyExerciseAttempts.userId, userId))
      .groupBy(storyExerciseAttempts.storyId),
    db
      .select({
        total: sql<number>`count(*)::int`,
        due: sql<number>`count(*) filter (where ${notebookEntries.nextReviewAt} <= ${now})::int`,
        fromPlacementDue: sql<number>`count(*) filter (where ${notebookEntries.nextReviewAt} <= ${now} and ${notebookEntries.source} = 'PLACEMENT')::int`,
        reviewedToday: sql<boolean>`bool_or(${notebookEntries.lastReviewedAt} >= ${startOfToday})`,
      })
      .from(notebookEntries)
      .where(eq(notebookEntries.userId, userId)),
    // v0.13: cùng quy tắc "câu cần ôn hôm nay" với thẻ Smart Review (không dùng resolved = false riêng)
    reviewSummaryForRequest(db, userId).then((r) => [{ n: r.toReview }]),
    listStudentAssignments(db, userId, { upcomingOnly: true, limit: 10 }),
    listExamSetsForStudent(db, userId),
    db.select({ kind: learningActivities.kind, ref: learningActivities.resourceRef }).from(learningActivities).where(and(eq(learningActivities.userId, userId), eq(learningActivities.activityDate, today))),
  ]);
  const done = new Map(progress.map((p) => [p.storyId, Boolean(p.completedAt)]));
  const best = new Map(exBest.map((b) => [b.storyId, b.best]));
  // Bài giao là bài học đã làm rồi → không nhắc lại
  const lessonDone = new Set(lessonList.filter((l) => l.attempts > 0).map((l) => l.id));
  const todayDone = todayRows.flatMap((r) => [`${r.kind}|${r.ref ?? ""}`, `${r.kind}|`]);
  if (nb[0]?.reviewedToday) todayDone.push("notebook.review|");
  const path = buildPath({
    now,
    grade: u?.grade ?? null,
    profile: prof?.profile ?? null,
    profileAt: prof?.submittedAt ?? null,
    evidence,
    lessons: lessonList.map((l) => ({ id: l.id, title: l.title, skill: l.skill, grade: l.grade, bestPercent: l.bestPercent, attempts: l.attempts })),
    stories: storyRows.map((s) => ({
      slug: s.slug,
      title: s.title,
      titleVi: s.titleVi,
      readingLevel: s.readingLevel,
      cefrRange: s.cefrRange,
      completed: (done.get(s.id) ?? false) && (best.get(s.id) ?? 0) >= 0.6,
      hasAudio: true, // mọi truyện có giọng đọc mẫu (file giáo viên hoặc giọng máy) – karaoke theo từ
      exerciseBestPercent: best.has(s.id) ? Math.round((best.get(s.id) ?? 0) * 100) : null,
    })),
    notebook: { due: nb[0]?.due ?? 0, total: nb[0]?.total ?? 0, fromPlacementDue: nb[0]?.fromPlacementDue ?? 0, reviewedToday: Boolean(nb[0]?.reviewedToday) },
    openMistakes: mistakes[0]?.n ?? 0,
    hsgAvailable: exams.some((e) => e.takeable),
    assignments: assigns
      .filter((a) => !(a.module === "LESSONS" && a.resourceRef && lessonDone.has(a.resourceRef)))
      .map((a) => ({ title: a.title, href: assignmentHref(a.module, a.resourceRef), dueAt: a.dueAt })),
    todayDone,
  });
  return { ...path, profileAt: prof?.submittedAt ?? null, hasProfile: Boolean(prof), gradeLevel: prof?.profile?.gradeLevel ?? null };
}
export type StudentPath = Awaited<ReturnType<typeof getStudentPath>>;
