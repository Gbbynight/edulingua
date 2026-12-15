import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { studentStoryDetail } from "@/server/services/story-exercise.service";
import { StoryReviewForm } from "@/components/teacher/StoryReviewForm";

export const metadata: Metadata = { title: "Bài đọc truyện của học sinh" };

const dt = (d: Date | string) => new Date(d).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });

export default async function StudentStory({ params }: { params: Promise<{ classId: string; studentId: string; slug: string }> }) {
  const { classId, studentId, slug } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/classes/${classId}/stories/${studentId}/${slug}`);
  const d = await studentStoryDetail(getDb(), user.id, classId, studentId, slug).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });
  const items = d.story.exercises ? [...d.story.exercises.comprehension, ...d.story.exercises.vocabulary] : [];
  return (
    <div className="flex flex-col gap-5">
      <Link href={`/teacher/classes/${classId}/stories`} className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Kết quả đọc truyện</Link>
      <header>
        <h1 className="font-headline text-2xl font-bold"><span data-testid="detail-student">{d.student?.fullName}</span> – <span lang="en">{d.story.title}</span></h1>
        <p className="text-sm text-ink-muted">{d.progress ? `Đã đọc ${d.progress.read}/${d.progress.total} câu${d.progress.completed ? " (xong)" : ""}` : "Chưa mở truyện"}</p>
      </header>

      <section className="card flex flex-col gap-3 p-5" data-testid="reading-recordings">
        <h2 className="font-headline text-lg font-bold">Bản ghi đọc thành tiếng ({d.recordings.length})</h2>
        {d.recordings.length === 0 && <p className="text-sm text-ink-muted">Chưa có bản ghi.</p>}
        <ul className="flex flex-col gap-2">
          {d.recordings.map((r) => (
            <li key={r.id} className="flex flex-col gap-1.5 rounded-xl bg-slate-50 p-3">
              <p className="text-sm" lang="en"><span className="font-mono text-xs text-ink-muted">{r.wordIndex !== null ? "Từ" : `Câu ${r.sentenceIndex + 1}`}:</span> {r.targetText}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                <audio controls preload="none" src={`/api/v1/teacher/classes/${classId}/story-recordings/${r.id}/audio`} className="h-9"><track kind="captions" /></audio>
                <span>{dt(r.createdAt)} • {r.accent === "en-GB" ? "Anh–Anh" : "Anh–Mỹ"}</span>
                <span className="font-semibold">{r.status === "ASSESSED" && r.assessment ? `Điểm phát âm ${r.assessment.overall.pron}%` : r.status === "FAILED" ? "Chấm lỗi" : "Chưa chấm (AI chưa cấu hình)"}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3" data-testid="exercise-attempts">
        <h2 className="font-headline text-lg font-bold">Bài tập & kể lại ({d.attempts.length} lần)</h2>
        {d.attempts.length === 0 && <p className="card p-4 text-sm text-ink-muted">Học sinh chưa làm bài tập.</p>}
        {d.attempts.map((a) => (
          <article key={a.id} className="card flex flex-col gap-3 p-5" data-testid="attempt-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold">Lần nộp {dt(a.createdAt)} • đọc hiểu + từ vựng: <span className="font-mono text-aurora-teal">{a.score}/{a.maxScore}</span></p>
            </div>
            <details>
              <summary className="cursor-pointer text-sm font-semibold text-aurora-blue">Xem từng câu</summary>
              <ol className="mt-2 flex flex-col gap-1 text-sm">
                {a.results.map((r, i) => {
                  const it = items.find((x) => x.id === r.id);
                  const given = r.given === null ? "(bỏ trống)" : it && it.kind === "MCQ" ? it.options[Number(r.given)] : String(r.given);
                  return (
                    <li key={r.id} className="flex items-start gap-1.5">
                      {r.correct ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="Đúng" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-error" aria-label="Sai" />}
                      <span><span className="font-mono text-xs text-ink-muted">{i + 1}.</span> <span lang="en">{it?.prompt}</span> – HS: <b>{given}</b>{!r.correct && <> • đúng: {r.expected}</>}</span>
                    </li>
                  );
                })}
              </ol>
            </details>
            <div className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3">
              <p className="text-xs font-bold text-ink-muted">Kể lại câu chuyện</p>
              {a.retellText ? <p className="whitespace-pre-line text-sm leading-relaxed" lang="en" data-testid="retell-view">{a.retellText}</p> : <p className="text-sm text-ink-muted">(không viết)</p>}
              {a.hasRetellAudio && <audio controls preload="none" src={`/api/v1/teacher/classes/${classId}/story-attempts/${a.id}/retell-audio`} className="h-9" data-testid="retell-audio-teacher"><track kind="captions" /></audio>}
            </div>
            <StoryReviewForm classId={classId} attemptId={a.id} initial={a.teacherRating ? { rating: a.teacherRating, comment: a.teacherComment ?? "" } : undefined} />
          </article>
        ))}
      </section>
    </div>
  );
}
