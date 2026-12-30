import { cache } from "react";
import { and, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { examQuestionGroups, examQuestions, examSets } from "../db/schema";
import { PHONETIC_SECTION_PATTERN } from "@/lib/exam-category";
import { classifyLesson, lessonKind, shortSetName, type SkillLesson } from "@/lib/skill-lessons";
import { listExamSetsForStudent } from "./exam.service";

/**
 * Luyện theo kĩ năng: các bài trong những Bộ đề và chuyên đề học sinh đang làm được, xếp vào 4 kĩ năng.
 * Chuyên đề (đề dưới 3 kĩ năng, v0.13.8) cũng chia bài như Bộ đề; mỗi bài vào đúng kĩ năng của nó.
 * Chỉ đọc – không sao chép câu hỏi, Bộ đề giữ nguyên; phát hành thêm Bộ đề thì bài tự có mặt ở đây.
 * Điều kiện mở giống isPracticable (đủ bản dịch, không có bài nghe) nên mọi bài liệt kê đều mở được chế độ luyện từng câu.
 */
export const listSkillLessons = cache(async (db: DB, userId: string): Promise<SkillLesson[]> => {
  const sets = (await listExamSetsForStudent(db, userId)).filter((s) => s.takeable);
  if (sets.length === 0) return [];
  const byId = new Map(sets.map((s) => [s.id, s]));
  const rows = await db
    .select({
      groupId: examQuestionGroups.id,
      examSetId: examQuestionGroups.examSetId,
      position: examQuestionGroups.position,
      part: examQuestionGroups.part,
      title: examQuestionGroups.title,
      questionCount: sql<number>`count(*)::int`,
      phoneticCount: sql<number>`(count(*) filter (where lower(${examQuestions.section}) ~ ${PHONETIC_SECTION_PATTERN}))::int`,
    })
    .from(examQuestionGroups)
    .innerJoin(examSets, eq(examSets.id, examQuestionGroups.examSetId))
    .innerJoin(examQuestions, eq(examQuestions.groupId, examQuestionGroups.id))
    .where(
      and(
        inArray(examSets.id, [...byId.keys()]),
        sql`${examQuestions.type} <> 'ESSAY'`,
        sql`not exists (select 1 from exam_question_groups lg where lg.exam_set_id = ${examSets.id} and lg.part = 'LISTENING')`,
        sql`not exists (select 1 from exam_questions uq where uq.exam_set_id = ${examSets.id} and uq.type <> 'ESSAY' and coalesce(uq.explanation_detail->>'translationVi', '') = '')`,
      ),
    )
    .groupBy(examQuestionGroups.id);
  return rows.flatMap((r) => {
    const set = byId.get(r.examSetId)!;
    const category = classifyLesson(r);
    if (!category) return [];
    return [{ groupId: r.groupId, setCode: set.code, setName: shortSetName(set.title), grade: set.grade, position: r.position, kind: lessonKind(r.title), category, questionCount: r.questionCount, locked: set.inProgressId !== null && !set.inProgressExpired, inReview: set.status === "IN_REVIEW" }];
  });
});
