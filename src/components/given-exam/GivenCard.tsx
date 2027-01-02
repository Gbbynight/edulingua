import Link from "next/link";
import { fmtScore } from "@/lib/teacher-exam/assign";
import { viTime } from "@/lib/teacher-exam/time";
import type { StudentExamRow } from "@/server/services/teacher-exam-assign.service";

const STATE: Record<StudentExamRow["state"], [string, string]> = {
  DOING: ["Đang làm dở", "bg-info-container text-on-info-container"], TODO: ["Chưa làm", "bg-warning-container text-on-warning-container"], AGAIN: ["Đã nộp, làm lại được", "bg-success-container text-on-success-container"],
  DONE: ["Đã nộp", "bg-success-container text-on-success-container"], SOON: ["Chưa mở", "bg-slate-100 text-slate-700"], MISSED: ["Đã hết hạn", "bg-slate-100 text-slate-700"],
};
export function GivenCard({ r }: { r: StudentExamRow }) {
  const [label, cls] = STATE[r.state];
  return (
    <li className="flex flex-col gap-2 rounded-2xl border-l-[6px] border-l-hoi bg-[#FDF5EE] p-4 sm:flex-row sm:items-center" data-testid="given">
      <div className="min-w-0 flex-1">
        <h3 className="break-words font-headline text-base font-semibold">{r.title}</h3>
        <p className="break-words text-sm text-[#7A3409]">{[r.className ?? `Cô/thầy ${r.author}`, r.mode === "TEST" ? "Kiểm tra" : "Tự luyện", `${r.questionCount} câu`, r.durationMinutes && `${r.durationMinutes} phút`, r.state === "SOON" ? `Mở ${viTime(r.opensAt)}` : r.dueAt && `Hạn ${viTime(r.dueAt)}`].filter(Boolean).join(" • ")}</p>
        {(r.className || r.used > 0) && <p className="mt-1"><span className={`chip ${cls}`}>{label}{r.last?.status === "SUBMITTED" && r.last.score !== null ? `: ${r.last.grading === "PENDING_MANUAL" ? "chờ thầy cô chấm" : `${fmtScore(r.last.score)}/${fmtScore(r.last.max)} điểm`}` : ""}</span></p>}
      </div>
      <Link href={`/student/exams/${r.id}`} className="inline-flex min-h-11 shrink-0 items-center self-start rounded-xl bg-cham px-4 text-sm font-bold text-white sm:self-center">{r.state === "DOING" ? "Làm tiếp" : r.state === "TODO" ? "Vào làm" : "Xem bài"}</Link>
    </li>
  );
}
