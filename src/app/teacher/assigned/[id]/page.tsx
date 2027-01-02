import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import Link from "next/link";
import { ArrowLeft, Download, MonitorPlay } from "lucide-react";
import { AssignActions } from "@/components/teacher-exam/AssignActions";
import { MarkedText } from "@/components/ui/MarkedText";
import { fmtScore, MODE_VI, revealText, type Mode, type Reveal } from "@/lib/teacher-exam/assign";
import { LETTERS } from "@/lib/teacher-exam/model";
import { viTime } from "@/lib/teacher-exam/time";
import { assignmentReport } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Kết quả bài đã giao" };

export default async function AssignedDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ moi?: string }> }) {
  const { id } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/assigned/${id}`);
  const r = await orNotFound(assignmentReport(getDb(), user.id, id));
  const a = r.assignment;
  const done = r.rows.filter((x) => x.best).length;
  const scored = r.rows.filter((x) => x.best && x.best.gradingStatus !== "PENDING_MANUAL");
  const mean = scored.length ? scored.reduce((s, x) => s + ((x.best!.score ?? 0) / (x.best!.maxScore || 1)) * r.release.scale, 0) / scored.length : null;
  const { moi } = await searchParams;
  const shuffled = [a.shuffleQuestions && "câu", a.shuffleOptions && "phương án"].filter(Boolean).join(", ");
  const hardest = [...r.items].filter((i) => i.graded).sort((x, y) => x.full / x.graded - y.full / y.graded);
  return (
    <div className="flex flex-col gap-6">
      <Link href="/teacher/assigned" className="inline-flex min-h-11 items-center gap-1 self-start font-bold text-aurora-blue"><ArrowLeft className="h-4 w-4" aria-hidden /> Bài đã giao</Link>
      {moi && <p role="status" className="rounded-2xl bg-success-container p-4 font-bold text-on-success-container" data-testid="assigned-ok">Đã giao đề cho {a.className}. Học sinh thấy bài ở trang chủ và mục Bài thầy cô giao.</p>}
      <div className="flex flex-col gap-1">
        <h1 className="break-words font-headline text-2xl font-bold sm:text-3xl">{r.release.title}</h1>
        <p>{[a.className, MODE_VI[a.mode as Mode], `Bản ${r.release.number}`, a.durationMinutes ? `${a.durationMinutes} phút` : "Không giới hạn giờ", a.maxAttempts ? `${a.maxAttempts} lượt` : "Không giới hạn lượt"].join(" • ")}</p>
        <p className="text-sm text-ink-muted">{[a.opensAt && `Mở ${viTime(a.opensAt)}`, a.dueAt ? `Hạn ${viTime(a.dueAt)}` : "Không có hạn nộp", shuffled && `Đảo ${shuffled}`, a.closedAt && `Đã thu bài ${viTime(a.closedAt)}`].filter(Boolean).join(" • ")}</p>
        <p className="text-sm text-ink-muted" data-testid="reveal-state">{r.answersOpen && (a.mode === "TEST" || a.revealWhen !== "AFTER_SUBMIT" || a.revealedAt) ? "Học sinh đã được xem đáp án." : `Đáp án: ${revealText(a.revealWhen as Reveal, a.mode as Mode, a.maxAttempts !== null).toLowerCase()}.`}</p>
      </div>
      <AssignActions key={String(a.updatedAt)} newVersion={r.upgradable ? r.draft!.version : null} a={{ id, mode: a.mode, durationMinutes: a.durationMinutes, maxAttempts: a.maxAttempts, opensAt: a.opensAt?.toISOString() ?? null, dueAt: a.dueAt?.toISOString() ?? null, revealWhen: a.revealWhen, instructions: a.instructions, closed: Boolean(a.closedAt), revealed: Boolean(a.revealedAt), untouched: r.rows.every((x) => !x.attempts.length) }} />
      <div className="flex flex-wrap gap-2">
        <Link href={`/teacher/assigned/${id}/present`} className="btn-primary"><MonitorPlay className="h-4 w-4" aria-hidden /> Trình chiếu chữa bài</Link>
        <a href={`/api/v1/teacher/exam-assignments/${id}/export`} className="btn-ghost" data-testid="export"><Download className="h-4 w-4" aria-hidden /> Tải bảng điểm Excel</a>
      </div>
      <section className="flex flex-col gap-3" aria-labelledby="st-h">
        <h2 id="st-h" className="font-headline text-xl font-bold">Học sinh</h2>
        <p data-testid="summary">{done}/{r.rows.length} em đã nộp.{mean !== null && ` Điểm trung bình ${fmtScore(mean)}/${fmtScore(r.release.scale)} (${scored.length} em đã có điểm, lấy lượt cao nhất).`}</p>
        <ul className="flex flex-col gap-2">
          {r.rows.map((x) => (
            <li key={x.id} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-center" data-testid="student-row">
              <p className="min-w-0 flex-1 break-words font-bold">{x.name}{x.left && <span className="font-normal text-ink-muted"> (đã rời lớp)</span>}</p>
              {!x.attempts.length && <p className="text-ink-muted">Chưa làm</p>}
              <div className="flex flex-wrap gap-2">
                {x.attempts.map((t) => t.status === "SUBMITTED" ? (
                  <Link key={t.id} href={`/teacher/assigned/${id}/${t.id}`} className={`inline-flex min-h-11 items-center gap-1 rounded-xl border px-3 font-bold ${t.gradingStatus === "PENDING_MANUAL" ? "border-hoi bg-warning-container text-on-warning-container" : "border-slate-300 bg-white"}`}>
                    {x.attempts.length > 1 && `Lượt ${t.no}: `}{t.gradingStatus === "PENDING_MANUAL" ? `Chấm bài (tạm ${fmtScore(t.score)})` : `${fmtScore(t.score)}/${fmtScore(t.maxScore)}`}{t.version !== r.release.number && <span className="text-sm font-normal"> bản {t.version}</span>}
                  </Link>
                ) : <span key={t.id} className="inline-flex min-h-11 items-center rounded-xl bg-info-container px-3 text-on-info-container">Đang làm</span>)}
              </div>
            </li>
          ))}
        </ul>
        {!r.rows.length && <p className="card p-4">Lớp chưa có học sinh nào. Hãy gửi mã lớp cho các em.</p>}
      </section>
      {r.counted > 0 && (
        <section className="flex flex-col gap-3" aria-labelledby="it-h">
          <h2 id="it-h" className="font-headline text-xl font-bold">Thống kê từng câu</h2>
          <p>Tính trên {r.counted} bài của bản đề đang giao (mỗi em lấy lượt cao nhất). Câu nhiều em sai nhất xếp trước.</p>
          <ul className="flex flex-col gap-2" data-testid="items">
            {hardest.map((i) => {
              const pct = Math.round((i.full / i.graded) * 100);
              return (
                <li key={i.id} className="card grid grid-cols-[3rem_1fr] items-center gap-x-3 gap-y-1 p-3 sm:grid-cols-[3rem_1fr_16rem]">
                  <strong>Câu {i.number}</strong>
                  <span className="de-thi line-clamp-2 min-w-0 break-words text-sm"><MarkedText text={i.prompt} /></span>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="h-2.5 overflow-hidden rounded-full bg-surface-container" aria-hidden><div className={`h-full rounded-full ${pct < 50 ? "bg-error" : "bg-ngoc"}`} style={{ width: `${pct}%` }} /></div>
                    <p className="text-sm">{i.full}/{i.graded} em trọn điểm ({pct}%){i.blank ? `, ${i.blank} em bỏ trống` : ""}{i.topWrong ? `. Chọn sai nhiều nhất: ${LETTERS[i.topWrong.option]} (${i.topWrong.count})` : ""}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
