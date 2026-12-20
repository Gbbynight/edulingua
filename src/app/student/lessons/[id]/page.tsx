import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { getLessonForStudent } from "@/server/services/lesson.service";
import { LessonPlayer } from "@/components/lessons/LessonPlayer";
import { Illustration } from "@/components/ui/Illustration";
import { SKILL_VI } from "@/lib/lessons";

export const metadata: Metadata = { title: "Làm bài học" };

export default async function StudentLesson({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["STUDENT"], `/student/lessons/${id}`);
  let data;
  try {
    data = await getLessonForStudent(getDb(), user.id, id);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  const { lesson, attempts } = data;
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6 sm:px-6">
      <Link href="/student/lessons" className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Bài học của thầy cô</Link>
      <header className="card flex items-center gap-4 overflow-hidden p-0">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-slate-100 sm:h-28 sm:w-32">
          {lesson.imageKey && <Illustration assetKey={lesson.imageKey} className="h-full w-full object-cover" afterLoad />}
        </div>
        <div className="min-w-0 py-3 pr-4">
          <h1 className="font-headline text-xl font-bold" data-testid="lesson-heading">{lesson.title}</h1>
          <p className="text-xs text-ink-muted">{SKILL_VI[lesson.skill]}{lesson.grade ? ` • Lớp ${lesson.grade}` : ""}{lesson.cefr ? ` • ${lesson.cefr}` : ""} • {lesson.teacherName}</p>
        </div>
      </header>
      {lesson.description && <p className="whitespace-pre-line rounded-2xl bg-blue-50 p-4 text-sm">{lesson.description}</p>}
      <LessonPlayer lessonId={lesson.id} version={lesson.version} items={lesson.items} attempts={attempts} ownerId={user.id} />
    </div>
  );
}
