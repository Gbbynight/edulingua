import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { LockedLessonNote, examRoomHref } from "@/components/exam/LockedLessonNote";
import { CATEGORY_STYLE } from "@/lib/exam-category";
import { groupByKind, lessonHref, type SkillLesson } from "@/lib/skill-lessons";
import { gradeLabel, gradeSuffix } from "@/lib/exam-grade";

/** Danh sách bài luyện của một kĩ năng, gom theo dạng bài; ghi rõ bài lấy từ Bộ đề nào. */
export function SkillLessonList({ lessons, showGrade }: { lessons: SkillLesson[]; showGrade: boolean }) {
  return (
    <div className="flex flex-col gap-4" data-testid="skill-lessons">
      <p className="text-sm text-ink-muted">Bài lấy từ các Bộ đề và chuyên đề. Em kiểm tra đáp án từng câu, xem giải thích, bản dịch và nghe phát âm; không giới hạn giờ, không tính điểm. Muốn thi thử đề nào thì nên thi trước rồi hãy luyện bài của đề đó.</p>
      {groupByKind(lessons).map(({ kind, lessons: items }) => (
        <div key={kind} className={`rounded-3xl border-l-[6px] bg-white p-4 shadow-sm sm:p-5 ${CATEGORY_STYLE[items[0].category].bar}`} data-testid="lesson-kind">
          <h3 className="font-headline text-lg font-semibold">{kind} <span className="text-sm font-semibold text-ink-muted tabular">· {items.length} bài</span></h3>
          <ul className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((l) => {
              const body = (
                <>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-bold">{l.setName}</span>
                    <span className="text-sm text-ink-muted tabular">{showGrade && `${gradeLabel(l.grade)} · `}Bài {l.position} · {l.questionCount} câu</span>
                    {l.inReview && <span className="text-sm font-semibold text-amber-900">Bản thử nghiệm</span>}
                    {l.locked && <LockedLessonNote />}
                  </span>
                  {l.locked ? <Lock className="h-4 w-4 shrink-0 text-amber-900" aria-hidden /> : <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />}
                </>
              );
              const cls = "flex h-full min-h-14 items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2";
              return (
                <li key={l.groupId}>
                  {l.attemptId ? (
                    <Link href={examRoomHref(l.attemptId)} prefetch={false} className={`${cls} border-amber-200 bg-amber-50 hover:border-amber-900`} data-testid={`lesson-${l.setCode}-${l.position}`} data-locked="true">{body}</Link>
                  ) : (
                    <Link href={lessonHref(l)} prefetch={false} aria-label={`${kind}, ${l.setName}, ${showGrade ? `${gradeSuffix(l.grade)}, ` : ""}bài ${l.position}, ${l.questionCount} câu${l.inReview ? ", bản thử nghiệm" : ""}`} className={`${cls} border-slate-200 bg-white hover:border-aurora-blue`} data-testid={`lesson-${l.setCode}-${l.position}`}>{body}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
