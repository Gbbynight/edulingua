import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getListening, listListening } from "@/server/services/listening.service";
import { ApiError } from "@/server/http";
import { localDate } from "@/lib/learning";
import { gradeLabel } from "@/lib/exam-grade";
import { BackLink } from "@/components/ui/BackLink";
import { ListeningCoach } from "@/components/listening/ListeningCoach";

export const metadata: Metadata = { title: "Luyện nghe 6 bước" };

export default async function ListeningLessonPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ on?: string; from?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const review = sp.on === "1";
  const fromHsg = sp.from === "hsg"; // mở từ mục Kĩ năng nghe thì quay lại đúng mục đó
  const grade = /^HSG(\d+)-/.exec(id)?.[1];
  const hsgHref = `/student/hsg?grade=${grade ?? "all"}&type=NGHE`;
  const hubHref = `/student/listening${grade ? `?lop=${grade}` : ""}`;
  const user = await requireRole(["STUDENT"], `/student/listening/${encodeURIComponent(id)}`);
  let view, all;
  try {
    [view, all] = await Promise.all([getListening(getDb(), user.id, id), listListening(getDb(), user.id)]);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    if (e instanceof ApiError && e.code === "EXAM_IN_PROGRESS") redirect(fromHsg ? hsgHref : hubHref); // trang danh sách ghi rõ bài đang khóa
    throw e;
  }
  const next = all.slice(all.findIndex((l) => l.id === id) + 1).find((l) => !l.locked && l.grade === view.grade);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-1">
        <BackLink href={fromHsg ? hsgHref : hubHref} label={fromHsg ? "Kĩ năng nghe" : "Luyện nghe 6 bước"} />
        <h1 className="font-headline text-2xl font-extrabold">{view.topic}</h1>
        <p className="text-sm text-ink-muted">{view.setName}, {gradeLabel(view.grade)}</p>
      </header>
      <ListeningCoach key={`${id}/${review}`} view={view} today={localDate()} review={review} listHref={fromHsg ? hsgHref : hubHref} next={next ? { href: `/student/listening/${next.id}${fromHsg ? "?from=hsg" : ""}`, topic: next.topic } : null} />
    </div>
  );
}
