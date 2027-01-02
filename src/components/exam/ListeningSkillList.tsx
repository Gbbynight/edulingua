import Link from "next/link";
import { ArrowRight, CalendarClock, Check, Lightbulb, Lock } from "lucide-react";
import { CATEGORY_STYLE } from "@/lib/exam-category";
import { gradeLabel } from "@/lib/exam-grade";
import { LockedLessonNote, examRoomHref } from "@/components/exam/LockedLessonNote";
import type { ListeningHead } from "@/server/services/listening.service";

/** Mục Kĩ năng nghe: bài nghe của các Bộ đề, gom theo dạng bài. Bấm vào là mở Luyện nghe 6 bước; Bộ đề giữ nguyên. */
export function ListeningSkillList({ items, showGrade, today }: { items: ListeningHead[]; showGrade: boolean; today: string }) {
  const kinds = [...new Set(items.map((l) => l.kind))];
  const due = items.filter((l) => !l.locked && l.schedule?.due && l.schedule.due <= today).length;
  return (
    <div className="flex flex-col gap-4" data-testid="listening-skill">
      <p className="text-sm text-ink-muted">Bài nghe lấy từ các Bộ đề, do máy đọc. Mỗi bài luyện qua 6 bước: nghe thử, nghe kèm lời, nghe lại, chép và nói theo, đổi tốc độ, nghe cách ngày. Muốn thi thử đề nào thì nên thi trước rồi hãy luyện bài nghe của đề đó.</p>
      <div className="flex flex-wrap gap-2">
        {due > 0 && <Link href="/student/listening" className="btn-ghost" data-testid="listening-skill-due"><CalendarClock className="h-4 w-4 text-accent-orange" aria-hidden /> Hôm nay nghe lại {due} bài</Link>}
        <Link href="/student/listening/cach-hoc" className="btn-ghost"><Lightbulb className="h-4 w-4 text-accent-orange" aria-hidden /> Cách luyện nghe</Link>
      </div>
      {kinds.length > 1 && (
        <nav className="flex flex-wrap gap-2" aria-label="Chọn dạng bài nghe">
          {kinds.map((kind, i) => <a key={kind} href={`#nghe-${i + 1}`} className="btn-ghost">{kind} ({items.filter((l) => l.kind === kind).length})</a>)}
        </nav>
      )}
      {kinds.map((kind, i) => {
        const list = items.filter((l) => l.kind === kind);
        return (
          <div key={kind} id={`nghe-${i + 1}`} className={`scroll-mt-24 rounded-3xl border-l-[6px] bg-white p-4 shadow-sm sm:p-5 ${CATEGORY_STYLE.NGHE.bar}`} data-testid="listening-kind">
            <h3 className="font-headline text-lg font-semibold">{kind} <span className="text-sm font-semibold text-ink-muted tabular">· {list.length} bài</span></h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((l) => {
                const body = (
                  <>
                    <span className="flex min-w-0 flex-col">
                      <span className="font-bold">{l.setName}{showGrade && <span className="text-sm font-normal text-ink-muted"> · {gradeLabel(l.grade)}</span>}</span>
                      <span className="text-sm text-ink-muted">{l.topic}</span>
                      {l.inReview && <span className="text-sm font-semibold text-amber-900">Bản thử nghiệm</span>}
                      {l.locked ? <LockedLessonNote /> : l.schedule && <span className="flex items-center gap-1 text-sm font-semibold text-ngoc-dam tabular"><Check className="h-4 w-4 shrink-0" aria-hidden /> Cao nhất {l.schedule.best.correct}/{l.schedule.best.total} câu</span>}
                    </span>
                    {l.locked ? <Lock className="h-4 w-4 shrink-0 text-amber-900" aria-hidden /> : <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />}
                  </>
                );
                const cls = "flex h-full min-h-14 items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2";
                return (
                  <li key={l.id} data-testid={`listening-skill-${l.id}`}>
                    {l.attemptId ? <Link href={examRoomHref(l.attemptId)} prefetch={false} className={`${cls} border-amber-200 bg-amber-50 hover:border-amber-900`} data-locked="true">{body}</Link> : <Link href={`/student/listening/${l.id}?from=hsg`} prefetch={false} className={`${cls} border-slate-200 bg-white hover:border-aurora-blue`}>{body}</Link>}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
