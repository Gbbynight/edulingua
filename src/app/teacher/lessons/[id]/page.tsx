import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { getTeacherLesson, LESSON_IMAGE_KEYS, listLessonAttemptsForTeacher } from "@/server/services/lesson.service";
import { LessonEditor } from "@/components/lessons/LessonEditor";
import { LessonAttempts } from "@/components/lessons/LessonAttempts";
import type { LessonSkill } from "@/lib/lessons";

export const metadata: Metadata = { title: "Soạn bài học" };

export default async function EditLesson({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/lessons/${id}`);
  const db = getDb();
  let lesson, attempts;
  try {
    [lesson, { attempts }] = await Promise.all([getTeacherLesson(db, user.id, id), listLessonAttemptsForTeacher(db, user.id, id)]);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  if (lesson.status === "ARCHIVED") notFound();
  return (
    <div className="flex flex-col gap-6">
      <Link href="/teacher/lessons" className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Tất cả bài học</Link>
      <h1 className="font-headline text-2xl font-bold">Soạn bài: {lesson.title}</h1>
      <LessonEditor
        // Khóa cố định: sau khi lưu (version tăng) trình soạn không bị dựng lại, giữ thông báo và trạng thái đang soạn
        key={lesson.id}
        lessonId={lesson.id}
        initialMeta={{ title: lesson.title, description: lesson.description ?? "", grade: lesson.grade, cefr: lesson.cefr, skill: lesson.skill as LessonSkill, imageKey: lesson.imageKey }}
        initialContent={lesson.content}
        initialVersion={lesson.version}
        initialStatus={lesson.status}
        imageKeys={LESSON_IMAGE_KEYS}
      />
      <section className="flex flex-col gap-3" aria-labelledby="attempts-h">
        <h2 id="attempts-h" className="font-headline text-lg font-bold">Bài làm của học sinh ({attempts.length})</h2>
        <LessonAttempts attempts={attempts} currentVersion={lesson.version} />
      </section>
    </div>
  );
}
