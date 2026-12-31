import { ENTRANCE_GRADE } from "@/lib/exam-grade";
import type { DB } from "../db/client";
import { computeStreak, localDate } from "@/lib/learning";
import { activityDays, moduleActivityCounts, resourceActivityCounts, todayKinds } from "./activity.service";
import { listStudentAssignments, listStudentClasses } from "./class.service";
import { notebookCounts, dictionaryStats } from "./dictionary.service";
import { listSpeakingTopics, storyStatusCounts } from "./content.service";
import { listExamSetsForStudent } from "./exam.service";

/**
 * Toàn bộ số liệu trang chủ học sinh đều lấy từ CSDL – không có số cố định.
 * Khi học sinh chưa học gì, các chỉ số bằng 0 và giao diện hiển thị trạng thái
 * "bắt đầu hành trình".
 */
export async function getStudentDashboard(db: DB, userId: string) {
  const [days, modules, kinds, topicCounts, notebook, assignments, classList, topics, storyList, exams, dict] = await Promise.all([
    activityDays(db, userId),
    moduleActivityCounts(db, userId),
    todayKinds(db, userId),
    resourceActivityCounts(db, userId, "SPEAKING"),
    notebookCounts(db, userId),
    listStudentAssignments(db, userId, { upcomingOnly: true, limit: 5 }),
    listStudentClasses(db, userId),
    listSpeakingTopics(db),
    storyStatusCounts(db),
    listExamSetsForStudent(db, userId),
    dictionaryStats(db),
  ]);
  return {
    streakDays: computeStreak(days, localDate()),
    todayKinds: kinds,
    modules,
    notebook,
    assignments,
    classes: classList,
    catalog: {
      speakingTopics: topics.map((t) => ({ slug: t.slug, titleEn: t.titleEn, titleVi: t.titleVi, status: t.status, imageKey: t.imageKey, activityCount: topicCounts[t.slug] ?? 0 })),
      stories: Object.values(storyList).reduce((n, c) => n + c, 0),
      storiesPublished: storyList.PUBLISHED ?? 0,
      examSets: exams.filter((e) => e.grade !== ENTRANCE_GRADE).length,
      entranceSetsOpen: exams.filter((e) => e.grade === ENTRANCE_GRADE && e.takeable).length,
      examSetsOpen: exams.filter((e) => e.takeable).length,
      examsTaken: exams.reduce((n, e) => n + e.attemptCount, 0),
      dictionaryEntries: dict.total,
    },
  };
}

export type StudentDashboard = Awaited<ReturnType<typeof getStudentDashboard>>;
