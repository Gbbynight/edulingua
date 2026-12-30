import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getAttemptView } from "@/server/services/exam.service";
import { ApiError } from "@/server/http";
import { isTrial } from "@/lib/exam-labels";
import { ExamRunner } from "@/components/student/ExamRunner";
import { setRef } from "@/lib/skill-lessons";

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
      setCode={setRef(view.set)}
      setTitle={view.set.title}
      trial={isTrial(view.set.status)}
      groups={view.groups.map((g) => ({ id: g.id, part: g.part, title: g.title, instructions: g.instructions, passage: g.passage, hasAudioFile: g.hasAudioFile, hasTranscript: g.hasTranscript, maxPlays: g.maxPlays, playsUsed: g.playsUsed }))}
      questions={view.questions.map((q) => ({ id: q.id, position: q.position, section: q.section, skill: q.skill, type: q.type, prompt: q.prompt, options: q.options, points: q.points, groupId: q.groupId }))}
      initialAnswers={view.attempt.answers}
      deadlineAt={view.attempt.deadlineAt.toISOString()}
      serverNow={new Date().toISOString()}
    />
  );
}
