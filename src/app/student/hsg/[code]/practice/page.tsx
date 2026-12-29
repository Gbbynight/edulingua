import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getPracticeView } from "@/server/services/exam-practice.service";
import { ApiError } from "@/server/http";
import { PracticeSession } from "@/components/exam/PracticeSession";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }) {
  return { title: `Luyện từng câu ${decodeURIComponent((await params).code)}` };
}

export default async function PracticePage({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code);
  const user = await requireRole(["STUDENT"], `/student/hsg/${code}/practice`);
  let view;
  try {
    view = await getPracticeView(getDb(), user.id, code);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    if (e instanceof ApiError && e.code === "EXAM_IN_PROGRESS") redirect(`/student/hsg/${encodeURIComponent(code)}`);
    throw e;
  }
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href={`/student/hsg/${encodeURIComponent(view.set.code)}`} className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Thông tin bộ đề
      </Link>
      <header>
        <p className="font-mono text-xs font-bold text-aurora-blue">{view.set.code} • Lớp {view.set.grade} • Luyện từng câu</p>
        <h1 className="font-headline text-2xl font-extrabold">{view.set.title}</h1>
        <p className="mt-1 text-sm text-ink-muted">Làm từng câu rồi bấm “Kiểm tra”. Kiểm tra hết các câu của một bài, em sẽ xem được giải thích chi tiết toàn bài. Phần nghe dùng giọng máy của thiết bị.</p>
      </header>
      <PracticeSession view={view} userId={user.id} />
    </div>
  );
}
