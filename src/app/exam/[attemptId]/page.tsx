import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getAttemptView } from "@/server/services/exam.service";
import { ApiError } from "@/server/http";
import { ExamRunner } from "@/components/student/ExamRunner";

export const metadata: Metadata = { title: "Phòng thi" };
export const dynamic = "force-dynamic";

/** Phòng thi chế độ tập trung: không có thanh điều hướng để tránh rời trang khi đang làm bài. */
export default async function ExamRoom({ params }: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = await params;
  const user = await requireRole(["STUDENT"], `/exam/${attemptId}`);
  let view;
  try {
    view = await getAttemptView(getDb(), user.id, attemptId);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  if (view.attempt.status === "SUBMITTED") redirect(`/student/hsg/result/${attemptId}`);
  return (
    <ExamRunner
      attemptId={attemptId}
      setCode={view.set.code}
      setTitle={view.set.title}
      questions={view.questions.map((q) => ({ id: q.id, position: q.position, section: q.section, skill: q.skill, type: q.type, prompt: q.prompt, options: q.options }))}
      initialAnswers={view.attempt.answers}
      deadlineAt={view.attempt.deadlineAt.toISOString()}
      serverNow={new Date().toISOString()}
    />
  );
}
