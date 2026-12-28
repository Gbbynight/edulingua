import { asc, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { examQuestions, examSets, users } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { groupOfTopic, isKnowledgeGroup, isTopic, tagOf, type KnowledgeGroup } from "@/lib/knowledge-tags";

/**
 * v0.13 – Nhãn kiến thức câu hỏi do giáo viên gắn. Chỉ sửa 4 cột siêu dữ liệu (knowledge_*), KHÔNG sửa nội dung đề.
 * Mọi thay đổi ghi nhật ký hệ thống (audit_logs).
 */
export async function listQuestionsForLabeling(db: DB, code: string) {
  const [set] = await db.select({ id: examSets.id, code: examSets.code, title: examSets.title, grade: examSets.grade, status: examSets.status }).from(examSets).where(eq(examSets.code, code)).limit(1);
  if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");
  const rows = await db
    .select({
      id: examQuestions.id,
      position: examQuestions.position,
      type: examQuestions.type,
      prompt: examQuestions.prompt,
      skill: examQuestions.skill,
      section: examQuestions.section,
      knowledgeGroup: examQuestions.knowledgeGroup,
      knowledgeTopic: examQuestions.knowledgeTopic,
      knowledgeSetAt: examQuestions.knowledgeSetAt,
      setByName: users.fullName,
    })
    .from(examQuestions)
    .leftJoin(users, eq(users.id, examQuestions.knowledgeSetBy))
    .where(eq(examQuestions.examSetId, set.id))
    .orderBy(asc(examQuestions.position));
  return { set, questions: rows.map((r) => ({ ...r, effective: tagOf(r) })) };
}

export async function setQuestionKnowledge(db: DB, actorId: string, questionId: string, input: { group: string | null; topic: string | null }, ip?: string | null) {
  if (!/^[0-9a-f-]{36}$/i.test(questionId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  let group: KnowledgeGroup | null = null;
  let topic: string | null = null;
  if (input.topic) {
    if (!isTopic(input.topic)) throw new ApiError(422, "VALIDATION", "Chủ điểm không hợp lệ.");
    topic = input.topic;
    group = groupOfTopic(input.topic);
    if (input.group && input.group !== group) throw new ApiError(422, "VALIDATION", "Chủ điểm không thuộc nhóm kiến thức đã chọn.");
  } else if (input.group) {
    if (!isKnowledgeGroup(input.group)) throw new ApiError(422, "VALIDATION", "Nhóm kiến thức không hợp lệ.");
    group = input.group;
  }
  const [before] = await db.select({ g: examQuestions.knowledgeGroup, t: examQuestions.knowledgeTopic }).from(examQuestions).where(eq(examQuestions.id, questionId)).limit(1);
  if (!before) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  const cleared = group === null && topic === null;
  await db
    .update(examQuestions)
    .set({ knowledgeGroup: group, knowledgeTopic: topic, knowledgeSetBy: cleared ? null : actorId, knowledgeSetAt: cleared ? null : new Date() })
    .where(eq(examQuestions.id, questionId));
  await audit(db, { actorId, action: "question.knowledge_set", subject: questionId, meta: { before, after: { g: group, t: topic } }, ip });
  return { group, topic };
}
