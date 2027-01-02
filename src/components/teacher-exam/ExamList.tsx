"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Archive, ArchiveRestore, Copy, FilePlus2, PencilLine, Send, Trash2 } from "lucide-react";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { apiFetch } from "@/lib/client-api";
import { newUploadId } from "@/lib/chunked-upload";
import { SHARE_VI } from "@/lib/teacher-exam/assign";
import { KIND_VI, UNTITLED, type ExamKind } from "@/lib/teacher-exam/model";
import { errorText } from "@/lib/teacher-exam/upload-client";

export type ExamRow = { id: string; title: string; grade: number | null; kind: string; status: string; questionCount: number; issueCount: number; updated: string; assigned: number; share: string | null; shareNote: string | null };
const TABS = [
  { key: "ALL", label: "Tất cả" },
  { key: "DRAFT", label: "Bản nháp" },
  { key: "PENDING", label: "Chờ duyệt" },
  { key: "PUBLISHED", label: "Đã đăng" },
  { key: "ARCHIVED", label: "Đã lưu trữ" },
] as const;
const STATUS_VI: Record<string, { label: string; cls: string }> = {
  DRAFT: { label: "Bản nháp", cls: "bg-slate-100 text-slate-700" },
  ARCHIVED: { label: "Đã lưu trữ", cls: "bg-slate-100 text-slate-700" },
};

export function ExamList({ rows }: { rows: ExamRow[] }) {
  const router = useRouter();
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("ALL");
  const [err, setErr] = useState<string | null>(null);
  const [copying, setCopying] = useState<string | null>(null);
  const keys = useRef(new Map<string, string>());
  const posted = (r: ExamRow) => r.assigned > 0 || r.share === "PUBLISHED";
  // "Đã đăng": đã giao cho lớp hoặc đang ở kho chung. Một đề có thể vừa đã đăng vừa chờ duyệt.
  const inTab = (r: ExamRow, t: string) => (t === "ARCHIVED" || r.status === "ARCHIVED" ? t === r.status : t === "ALL" || (t === "PENDING" ? r.share === "PENDING" : t === "PUBLISHED" ? posted(r) : !posted(r) && r.share !== "PENDING"));
  const list = rows.filter((r) => inTab(r, tab));
  async function act(f: () => Promise<unknown>) {
    setErr(null);
    try {
      await f();
      router.refresh();
    } catch (e) {
      setErr(errorText(e));
    }
  }
  const url = (id: string) => `/api/v1/teacher/exams/${id}`;
  async function copy(id: string) {
    setCopying(id);
    const clientKey = keys.current.get(id) ?? newUploadId();
    keys.current.set(id, clientKey);
    await act(async () => {
      const r = await apiFetch<{ id: string }>("/api/v1/teacher/exams/copy", { method: "POST", json: { clientKey, from: "mine", id } });
      keys.current.delete(id);
      router.push(`/teacher/exams/${r.id}?buoc=2`);
    });
    setCopying(null);
  }
  const btn = "btn-ghost px-3 py-2";
  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label="Lọc đề" className="flex gap-1 overflow-x-auto rounded-2xl bg-surface-container p-1">
        {TABS.map((t) => (
          <button key={t.key} type="button" aria-pressed={tab === t.key} onClick={() => setTab(t.key)} data-testid={`tab-${t.key}`} className={`min-h-11 shrink-0 whitespace-nowrap rounded-xl px-4 text-sm font-bold ${tab === t.key ? "bg-white text-cham shadow-sm" : "text-ink-muted"}`}>
            {t.label} ({rows.filter((r) => inTab(r, t.key)).length})
          </button>
        ))}
      </div>
      {err && <p role="alert" className="rounded-2xl bg-error-container p-3 font-bold text-on-error-container">{err}</p>}
      {list.length === 0 ? (
        <div className="card flex flex-col items-start gap-3 p-6">
          <p className="text-base">{rows.length === 0 ? "Thầy cô chưa có đề nào." : "Không có đề nào trong mục này."}</p>
          {rows.length === 0 && <Link href="/teacher/exams/new" className="btn-quest"><FilePlus2 className="h-5 w-5" aria-hidden /> Đăng đề đầu tiên</Link>}
        </div>
      ) : (
        <ul className="flex flex-col gap-3" data-testid="exam-list">
          {list.map((r) => (
            <li key={r.id} className="card flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
              <div className="min-w-0 flex-1">
                <p className="break-words font-headline text-lg font-bold">{r.status === "ARCHIVED" ? r.title || UNTITLED : <Link href={`/teacher/exams/${r.id}`} className="hover:underline">{r.title || UNTITLED}</Link>}</p>
                <p className="text-sm text-ink-muted">{[r.grade && `Lớp ${r.grade}`, KIND_VI[r.kind as ExamKind] ?? r.kind, `${r.questionCount} câu`, `Sửa lúc ${r.updated}`].filter(Boolean).join(" • ")}</p>
                <p className="mt-1 flex flex-wrap items-center gap-2">
                  {r.status === "ARCHIVED" || (!posted(r) && !r.share) ? <span className={`chip ${STATUS_VI[r.status]?.cls ?? ""}`}>{STATUS_VI[r.status]?.label ?? r.status}</span> : null}
                  {r.assigned > 0 && <span className="chip bg-success-container text-on-success-container">Đã giao {r.assigned} lớp</span>}
                  {r.share && <span className={`chip ${SHARE_VI[r.share]?.cls ?? ""}`}>{SHARE_VI[r.share]?.label}</span>}
                  {r.issueCount > 0 && <span className="chip bg-warning-container text-on-warning-container"><AlertTriangle className="h-3.5 w-3.5" aria-hidden /> {r.issueCount} câu cần sửa</span>}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {r.status !== "ARCHIVED" && <Link href={`/teacher/exams/${r.id}`} className="btn-primary px-4 py-2"><PencilLine className="h-4 w-4" aria-hidden /> Mở đề</Link>}
                {r.status !== "ARCHIVED" && r.questionCount > 0 && <Link href={`/teacher/exams/${r.id}/assign`} className={btn} data-testid="list-assign"><Send className="h-4 w-4" aria-hidden /> Giao cho lớp</Link>}
                <button type="button" className={btn} disabled={copying !== null} onClick={() => void copy(r.id)}><Copy className="h-4 w-4" aria-hidden /> {copying === r.id ? "Đang nhân bản…" : "Nhân bản"}</button>
                {r.status === "ARCHIVED" ? (
                  <>
                    <button type="button" className={btn} onClick={() => void act(() => apiFetch(url(r.id), { method: "PATCH", json: { archived: false } }))}><ArchiveRestore className="h-4 w-4" aria-hidden /> Khôi phục</button>
                    <ConfirmAction question="Xóa hẳn đề và file của đề? Không lấy lại được." confirmLabel="Xóa hẳn" className={`${btn} text-error`} onConfirm={() => act(() => apiFetch(url(r.id), { method: "DELETE" }))} testId="exam-delete"><Trash2 className="h-4 w-4" aria-hidden /> Xóa hẳn</ConfirmAction>
                  </>
                ) : (
                  <ConfirmAction question="Chuyển đề vào mục Đã lưu trữ?" confirmLabel="Lưu trữ" className={btn} onConfirm={() => act(() => apiFetch(url(r.id), { method: "PATCH", json: { archived: true } }))} testId="exam-archive"><Archive className="h-4 w-4" aria-hidden /> Lưu trữ</ConfirmAction>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
