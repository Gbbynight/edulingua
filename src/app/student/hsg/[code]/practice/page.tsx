import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getPracticeView } from "@/server/services/exam-practice.service";
import { LISTENING_GRADES } from "@/server/services/listening.service";
import { listSkillLessons } from "@/server/services/skill-lessons.service";
import { EXAM_CATEGORIES } from "@/lib/exam-category";
import { lessonHref, nextLesson, setRef } from "@/lib/skill-lessons";
import { ApiError } from "@/server/http";
import { PracticeSession } from "@/components/exam/PracticeSession";
import { gradeLabel } from "@/lib/exam-grade";

export const metadata = { title: "Luyện từng câu" };

/** `?bai=N`: chỉ luyện một bài, mở từ mục kĩ năng. Không có `bai`: luyện cả bộ đề như trước. */
export default async function PracticePage({ params, searchParams }: { params: Promise<{ code: string }>; searchParams: Promise<{ bai?: string }> }) {
  const code = decodeURIComponent((await params).code);
  const { bai } = await searchParams;
  const user = await requireRole(["STUDENT"], `/student/hsg/${code}/practice${typeof bai === "string" ? `?bai=${encodeURIComponent(bai)}` : ""}`);
  let view, lessons;
  try {
    [view, lessons] = await Promise.all([getPracticeView(getDb(), user.id, code), bai === undefined ? [] : listSkillLessons(getDb(), user.id)]);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    if (e instanceof ApiError && e.code === "EXAM_IN_PROGRESS") redirect(`/student/hsg/${encodeURIComponent(code)}`);
    throw e;
  }
  if (bai !== undefined) {
    const lesson = lessons.find((l) => l.setCode === view.set.code && String(l.position) === bai);
    const group = view.groups.find((g) => g.id === lesson?.groupId);
    if (!lesson || !group) notFound();
    const next = nextLesson(lessons, lesson);
    return (
      <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
        <Link href={`/student/hsg?grade=${lesson.grade}&type=${lesson.category}`} className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline" data-testid="back-to-skill">
          <ArrowLeft className="h-4 w-4" aria-hidden /> {EXAM_CATEGORIES[lesson.category]}
        </Link>
        <header>
          <p className="text-sm font-bold text-aurora-blue">{EXAM_CATEGORIES[lesson.category]} • {gradeLabel(lesson.grade)}</p>
          <h1 className="font-headline text-2xl font-extrabold">{lesson.kind}</h1>
          <p className="mt-1 text-sm text-ink-muted" data-testid="lesson-source">Lấy từ {lesson.setName}, Bài {lesson.position}{lesson.inReview && " (bản thử nghiệm, giáo viên đang rà soát)"}. Phần đã làm chỉ giữ khi em còn mở thẻ trình duyệt này. Phần nghe dùng giọng máy của thiết bị.</p>
        </header>
        <PracticeSession key={lesson.groupId} view={{ ...view, groups: [group] }} userId={user.id} />
        {next && (
          <Link href={lessonHref(next)} className="btn-ghost self-start" data-testid="next-lesson">
            Bài tiếp theo: {next.kind} – {next.setName}, Bài {next.position} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        )}
      </div>
    );
  }
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href={`/student/hsg/${encodeURIComponent(view.set.code)}`} className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Thông tin bộ đề
      </Link>
      <header>
        <p className="font-mono text-xs font-bold text-aurora-blue">{setRef(view.set)} • {gradeLabel(view.set.grade)} • Luyện từng câu</p>
        <h1 className="font-headline text-2xl font-extrabold">{view.set.title}</h1>
        <p className="mt-1 text-sm text-ink-muted">Làm từng câu rồi bấm “Kiểm tra”. Kiểm tra hết các câu của một bài, em sẽ xem được giải thích chi tiết toàn bài. Phần nghe dùng giọng máy của thiết bị.</p>
        {view.hasListening && <p className="mt-1 text-sm text-ink-muted" data-testid="practice-no-listening">Bài nghe không có ở đây. Em làm phần Nghe khi bấm “Bắt đầu làm bài” ở trang bộ đề{LISTENING_GRADES.includes(view.set.grade) && <>, hoặc luyện kĩ hơn ở mục <Link href={`/student/listening?lop=${view.set.grade}`} className="font-bold text-aurora-blue underline">Luyện nghe 6 bước</Link></>} nhé.</p>}
      </header>
      <PracticeSession view={view} userId={user.id} />
    </div>
  );
}
