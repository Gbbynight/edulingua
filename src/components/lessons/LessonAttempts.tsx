"use client";
/** Giáo viên xem bài làm của học sinh lớp mình, chấm tự luận và nhận xét (v0.9.0). */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Hourglass, MessageSquare } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import type { ItemResult } from "@/lib/lessons";
import { ResultView } from "./LessonPlayer";

export type TeacherAttempt = {
  id: string;
  studentName: string;
  score: number;
  maxScore: number;
  essayPending: boolean;
  essayPoints: number | null;
  essayMax: number;
  total: number;
  teacherComment: string | null;
  createdAt: string | Date;
  lessonVersion: number;
  durationSeconds: number;
  results: ItemResult[];
};

const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

export function LessonAttempts({ attempts, currentVersion }: { attempts: TeacherAttempt[]; currentVersion: number }) {
  const [open, setOpen] = useState<string | null>(null);
  if (attempts.length === 0) return <p className="rounded-2xl border border-dashed border-slate-300 p-5 text-center text-sm text-ink-muted">Chưa có học sinh nào làm bài này.</p>;
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full min-w-[34rem] text-sm">
        <thead className="bg-slate-50 text-left text-xs">
          <tr>
            <th className="px-3 py-2">Học sinh</th>
            <th className="px-3 py-2">Nộp lúc</th>
            <th className="px-3 py-2 text-right">Điểm</th>
            <th className="px-3 py-2">Tự luận</th>
            <th className="px-3 py-2" />
          </tr>
        </thead>
        <tbody>
          {attempts.map((a) => (
            <Row key={a.id} a={a} open={open === a.id} toggle={() => setOpen(open === a.id ? null : a.id)} oldVersion={a.lessonVersion !== currentVersion} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Row({ a, open, toggle, oldVersion }: { a: TeacherAttempt; open: boolean; toggle: () => void; oldVersion: boolean }) {
  const router = useRouter();
  const [points, setPoints] = useState<string>(a.essayPoints === null ? "" : String(a.essayPoints));
  const [comment, setComment] = useState(a.teacherComment ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await apiFetch(`/api/v1/teacher/lesson-attempts/${a.id}`, { method: "PATCH", json: { essayPoints: points === "" ? null : Number(points), comment: comment || null } });
      setMsg({ ok: true, text: "Đã lưu." });
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof ClientApiError ? err.message : "Có lỗi xảy ra." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <tr className="border-t border-slate-100">
        <td className="px-3 py-2 font-semibold">{a.studentName}</td>
        <td className="px-3 py-2 text-xs">
          {fmt.format(new Date(a.createdAt))}
          {oldVersion && <span className="ml-1 text-ink-muted">(đề cũ)</span>}
        </td>
        <td className="px-3 py-2 text-right font-mono font-bold tabular">{a.total}/{a.maxScore}</td>
        <td className="px-3 py-2 text-xs">
          {a.essayMax === 0 ? "—" : a.essayPending ? <span className="inline-flex items-center gap-1 font-bold text-amber-700"><Hourglass className="h-3.5 w-3.5" aria-hidden /> Chờ chấm</span> : a.essayPoints === null ? "Không viết" : `${a.essayPoints}/${a.essayMax}`}
        </td>
        <td className="px-3 py-2 text-right">
          <button type="button" className="btn-ghost" onClick={toggle} data-testid={`attempt-open-${a.id}`}>
            <MessageSquare className="h-4 w-4" aria-hidden /> {open ? "Đóng" : "Xem & chấm"}
          </button>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={5} className="bg-slate-50/60 p-3">
            <form onSubmit={save} className="card mb-3 flex flex-col gap-2 p-4">
              {a.essayMax > 0 && (
                <label className="flex flex-col gap-1.5">
                  <span className="label">Điểm tự luận (0–{a.essayMax}, để trống nếu chưa chấm)</span>
                  <input type="number" min={0} max={a.essayMax} className="field w-32" value={points} onChange={(e) => setPoints(e.target.value)} data-testid="essay-points" />
                </label>
              )}
              <label className="flex flex-col gap-1.5">
                <span className="label">Nhận xét cho học sinh</span>
                <textarea className="field min-h-20" maxLength={2000} value={comment} onChange={(e) => setComment(e.target.value)} data-testid="attempt-comment" />
              </label>
              <div className="flex items-center gap-2">
                <button type="submit" className="btn-primary py-2.5" disabled={busy} data-testid="attempt-save">Lưu chấm điểm</button>
                {msg && <span role="status" className={`text-xs font-bold ${msg.ok ? "text-emerald-700" : "text-red-700"}`}>{msg.text}</span>}
              </div>
            </form>
            <ResultView attempt={a} forTeacher />
          </td>
        </tr>
      )}
    </>
  );
}
