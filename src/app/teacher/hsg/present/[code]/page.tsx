import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getPresentation } from "@/server/services/exam-import.service";
import { ApiError } from "@/server/http";
import { Presenter } from "@/components/exam/Presenter";

export const metadata: Metadata = { title: "Trình chiếu đề HSG" };

export default async function TeacherPresent({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code).slice(0, 20);
  await requireRole(["TEACHER"], `/teacher/hsg/present/${code}`);
  let p;
  try {
    p = await getPresentation(getDb(), code);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  return <Presenter code={p.set.code} title={p.set.title} sourceNote={p.set.sourceNote} status={p.set.status} groups={p.groups} questions={p.questions} />;
}
