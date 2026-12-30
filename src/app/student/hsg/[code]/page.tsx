import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Timer, ListOrdered, Save, WifiOff, ShieldCheck, ListChecks } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getExamIntro, listExamSetsForStudent } from "@/server/services/exam.service";
import { ApiError } from "@/server/http";
import { StartExamButton } from "@/components/student/StartExamButton";
import { ContentStatus } from "@/components/ui/Status";
import { DIFFICULTY, isTrial, sourceNoteFor } from "@/lib/exam-labels";
import { EXAM_PARTS } from "@/lib/curriculum";
import { setRef } from "@/lib/skill-lessons";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }) {
  return { title: `Đề ${decodeURIComponent((await params).code)}` };
}

export default async function ExamIntro({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code);
  const user = await requireRole(["STUDENT"], `/student/hsg/${code}`);
  const db = getDb();
  let intro;
  try {
    intro = await getExamIntro(db, code);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  const mine = (await listExamSetsForStudent(db, user.id)).find((s) => s.code === code);
  const { set } = intro;
  const sourceNote = sourceNoteFor(set.sourceNote, set.status);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href="/student/hsg" className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Ngân hàng đề
      </Link>
      <div className="card flex flex-col gap-4 p-6">
        <span className="font-mono text-xs font-bold text-aurora-blue">{setRef(set)} • Lớp {set.grade}</span>
        <h1 className="font-headline text-2xl font-extrabold">{set.title}</h1>
        {sourceNote && <p className="text-sm text-ink-muted" data-testid="source-note">{sourceNote}</p>}
        <div className="flex flex-wrap gap-2">
          <span className={`chip border ${DIFFICULTY[set.difficulty]?.cls}`}>{DIFFICULTY[set.difficulty]?.label}</span>
          {set.skills.map((s) => <span key={s} className="chip border border-slate-200 bg-slate-50 text-ink-muted">{s}</span>)}
        </div>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-slate-50 p-3"><dt className="flex items-center gap-1 text-xs text-ink-muted"><Timer className="h-3.5 w-3.5" aria-hidden /> Thời gian</dt><dd className="font-mono text-lg font-bold">{set.durationMinutes} phút</dd></div>
          <div className="rounded-2xl bg-slate-50 p-3"><dt className="flex items-center gap-1 text-xs text-ink-muted"><ListOrdered className="h-3.5 w-3.5" aria-hidden /> Số câu</dt><dd className="font-mono text-lg font-bold">{intro.questionCount}</dd></div>
        </dl>
        {intro.parts.length > 0 ? (
          <div>
            <h2 className="text-xs font-bold text-ink-muted">Cấu trúc đề ({intro.maxScore} điểm thô, quy đổi hệ 10)</h2>
            <ol className="mt-2 grid gap-2 sm:grid-cols-4" data-testid="exam-parts">
              {EXAM_PARTS.filter((p) => intro.parts.includes(p.key)).map((p, i) => (
                <li key={p.key} className="rounded-xl border border-blue-100 bg-blue-50 p-2.5 text-sm"><span className="font-mono text-xs text-aurora-blue">Phần {i + 1}</span><br /><strong>{p.vi}</strong> <span className="text-xs text-ink-muted">({p.en})</span></li>
              ))}
            </ol>
            {intro.hasEssay && <p className="mt-2 text-xs text-ink-muted">Phần viết đoạn văn do giáo viên chấm – điểm tổng sẽ cập nhật sau khi giáo viên chấm.</p>}
          </div>
        ) : intro.sections.length > 0 && (
          <div>
            <h2 className="text-xs font-bold text-ink-muted">Cấu trúc đề</h2>
            <ul className="mt-1 list-inside list-disc text-sm">{intro.sections.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        )}
        <ul className="grid gap-2 text-xs text-ink-muted sm:grid-cols-3">
          <li className="flex items-start gap-1.5"><Save className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> Bài tự động lưu sau mỗi câu trả lời.</li>
          <li className="flex items-start gap-1.5"><WifiOff className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> Mất mạng vẫn làm tiếp, có mạng sẽ tự đồng bộ.</li>
          <li className="flex items-start gap-1.5"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> Bài nghe được nghe tối đa 2 lần. Hết giờ, hệ thống tự nộp bài.</li>
        </ul>
        {intro.takeable ? (
          <>
            {intro.practicable && (
              <div className="flex flex-col gap-2 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4" data-testid="practice-entry">
                {mine?.inProgressId && !mine.inProgressExpired ? (
                  <p className="text-sm font-semibold" data-testid="practice-blocked">Em đang làm dở bài thi của bộ đề này. Nộp bài xong em sẽ luyện được từng câu.</p>
                ) : (
                  <Link href={`/student/hsg/${encodeURIComponent(set.code)}/practice`} className="btn-primary self-start" data-testid="practice-link">
                    <ListChecks className="h-5 w-5" aria-hidden /> Luyện từng câu
                  </Link>
                )}
                <p className="text-sm text-ink-muted">Kiểm tra đáp án từng câu, xem giải thích, bản dịch và nghe phát âm. Không giới hạn thời gian, không tính điểm.</p>
              </div>
            )}
            <StartExamButton code={set.code} resume={Boolean(mine?.inProgressId)} />
            {isTrial(set.status) && <p className="text-[11px] text-ink-muted" data-testid="trial-note">Bộ đề thử nghiệm: câu hỏi do nhóm phát triển biên soạn, đang chờ giáo viên rà soát chuyên môn.</p>}
          </>
        ) : (
          <div className="flex items-center gap-2 text-sm text-ink-muted"><ContentStatus status={set.status} /> Bộ đề chưa mở làm bài.</div>
        )}
      </div>
    </div>
  );
}
