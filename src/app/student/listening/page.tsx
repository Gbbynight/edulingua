import Link from "next/link";
import type { Metadata } from "next";
import { CalendarClock, Check, ChevronRight, Lightbulb, Lock } from "lucide-react";
import { LockedLessonNote, examRoomHref } from "@/components/exam/LockedLessonNote";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listListening, type ListeningHead } from "@/server/services/listening.service";
import { localDate } from "@/lib/learning";
import { gradeLabel } from "@/lib/exam-grade";
import { BackLink } from "@/components/ui/BackLink";
import { dueText } from "@/components/vocab-topics/due";

export const metadata: Metadata = { title: "Luyện nghe 6 bước" };
const PER_PAGE = 10;

export default async function ListeningHub({ searchParams }: { searchParams: Promise<{ lop?: string; nhom?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/listening");
  const all = await listListening(getDb(), user.id);
  const today = localDate();
  const due = all.filter((l) => !l.locked && l.schedule?.due && l.schedule.due <= today);
  const params = await searchParams;
  const grades = [...new Set(all.map((l) => l.grade))].sort((a, b) => a - b);
  // Chưa chọn lớp thì mở lớp của em; lớp đó không có bài nghe thì mở lớp cao nhất có bài nghe
  const grade = grades.find((g) => g === Number(params.lop)) ?? grades.find((g) => g === user.grade) ?? grades.at(-1);
  const shown = all.filter((l) => l.grade === grade);
  const sets = [...new Set(shown.map((l) => l.setId))].map((id) => shown.filter((l) => l.setId === id));
  const pages = Array.from({ length: Math.ceil(sets.length / PER_PAGE) }, (_, i) => sets.slice(i * PER_PAGE, (i + 1) * PER_PAGE));
  const page = Math.min(Math.max(1, Math.trunc(Number(params.nhom)) || 1), Math.max(1, pages.length));
  const num = (s: ListeningHead[]) => s[0].setName.replace(/^Bộ đề /, "");
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-2">
        <BackLink href="/student/practice" label="Luyện" />
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">Luyện nghe 6 bước</h1>
        <p className="text-ink-muted">Mỗi bài nghe dài khoảng một phút đến một phút rưỡi, luyện kĩ qua 6 bước. Một bài luyện kĩ có ích hơn nhiều bài nghe lướt.</p>
        <p className="text-sm text-ink-muted">Bài nghe lấy từ các Bộ đề học sinh giỏi, do máy đọc. Đề nào em định thi thử thì nên thi trước rồi hãy luyện.</p>
        <Link href="/student/listening/cach-hoc" className="btn-ghost self-start"><Lightbulb className="h-4 w-4 text-accent-orange" aria-hidden /> Cách luyện nghe</Link>
      </div>
      {due.length > 0 && (
        <section aria-labelledby="nghe-lai" className="flex flex-col gap-3" data-testid="listening-due">
          <h2 id="nghe-lai" className="flex items-center gap-2 font-headline text-xl font-bold"><CalendarClock className="h-5 w-5 text-accent-orange" aria-hidden /> Hôm nay nghe lại</h2>
          <ul className="flex flex-col gap-2">
            {due.map((l) => (
              <li key={l.id}>
                <Link href={`/student/listening/${l.id}?on=1`} prefetch={false} className="flex min-h-14 items-center gap-3 rounded-2xl bg-cham px-4 py-3 text-white hover:bg-cham-2">
                  <span className="min-w-0 flex-1"><span className="font-headline font-semibold">{l.topic}</span><span className="block text-sm text-[#D3DCEC]">{l.setName}, {gradeLabel(l.grade)}</span></span>
                  <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {sets.length === 0 && <p className="card p-6">Chưa có bài nghe nào mở để luyện.</p>}
      {grades.length > 1 && (
        <nav aria-label="Chọn lớp" className="flex flex-wrap gap-2" data-testid="listening-grades">
          {grades.map((g) => (
            <Link key={g} href={`/student/listening?lop=${g}`} aria-current={g === grade ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-2xl border-2 px-4 text-sm font-bold ${g === grade ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>{gradeLabel(g)}</Link>
          ))}
        </nav>
      )}
      {pages.length > 1 && (
        <nav aria-label="Chọn nhóm bộ đề" className="flex flex-wrap gap-2">
          {pages.map((p, i) => (
            <Link key={i} href={`/student/listening?lop=${grade}&nhom=${i + 1}`} aria-current={i + 1 === page ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-2xl border-2 px-4 text-sm font-bold tabular ${i + 1 === page ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>
              Bộ đề {num(p[0])}{p.length > 1 && <> đến {num(p[p.length - 1])}</>}
            </Link>
          ))}
        </nav>
      )}
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2" aria-label="Bài nghe">
        {(pages[page - 1] ?? []).map((items) => (
          <li key={items[0].setId} className="card flex flex-col gap-1 p-4" data-testid="listening-set">
            <h2 className="font-headline text-lg font-semibold">{items[0].setName} <span className="text-sm font-normal text-ink-muted">{gradeLabel(items[0].grade)}</span></h2>
            <ul className="divide-y divide-ke">
              {items.map((l) => {
                const body = (
                  <>
                    <span className="min-w-0 flex-1">
                      <span className="font-semibold">{l.topic}</span>
                      <span className="block text-sm text-ink-muted">{l.kind}</span>
                      {l.locked ? <LockedLessonNote /> : l.schedule && <span className="flex items-center gap-1 text-sm font-semibold text-ngoc-dam"><Check className="h-4 w-4 shrink-0" aria-hidden /> Cao nhất {l.schedule.best.correct}/{l.schedule.best.total} câu. {l.schedule.due === null ? "Đã nghe lại đủ." : dueText(l.schedule, today)}</span>}
                    </span>
                    {l.locked ? <Lock className="h-5 w-5 shrink-0 text-amber-900" aria-hidden /> : <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />}
                  </>
                );
                return <li key={l.id} data-testid={`listening-${l.id}`}>{l.attemptId ? <Link href={examRoomHref(l.attemptId)} prefetch={false} className="flex min-h-14 items-center gap-3 rounded-xl py-3 hover:bg-amber-50" data-locked="true">{body}</Link> : <Link href={`/student/listening/${l.id}`} prefetch={false} className="flex min-h-14 items-center gap-3 rounded-xl py-3 hover:bg-nen">{body}</Link>}</li>;
              })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
