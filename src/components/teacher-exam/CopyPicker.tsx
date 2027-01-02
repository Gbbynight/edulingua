"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Search } from "lucide-react";
import { apiFetch } from "@/lib/client-api";
import { newUploadId } from "@/lib/chunked-upload";
import { fold } from "@/lib/teacher-exam/blocks";
import { errorText } from "@/lib/teacher-exam/upload-client";

export type CopySource = { from: "mine" | "release" | "library"; author?: string; ref: string; title: string; grade: number | null; questionCount: number };

/** Chọn đề để nhân bản: đề của mình hoặc đề đã phát hành trong kho EduLingua. */
export function CopyPicker({ sources }: { sources: CopySource[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [from, setFrom] = useState<CopySource["from"]>(sources.some((s) => s.from === "mine") ? "mine" : "library");
  const [grade, setGrade] = useState("");
  const [limit, setLimit] = useState(20);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const keys = useRef(new Map<string, string>());
  const words = fold(q).split(/\s+/).filter(Boolean);
  const list = sources.filter((s) => s.from === from && (!grade || String(s.grade) === grade) && words.every((w) => fold(`${s.title} ${s.ref}`).includes(w)));
  async function copy(s: CopySource) {
    if (busy) return;
    setBusy(s.ref);
    setErr(null);
    const clientKey = keys.current.get(s.ref) ?? newUploadId();
    keys.current.set(s.ref, clientKey);
    try {
      const r = await apiFetch<{ id: string }>("/api/v1/teacher/exams/copy", { method: "POST", json: s.from !== "library" ? { clientKey, from: s.from, id: s.ref } : { clientKey, from: "library", code: s.ref } });
      router.push(`/teacher/exams/${r.id}?buoc=2`);
    } catch (e) {
      setErr(errorText(e));
      setBusy(null);
    }
  }
  return (
    <section className="flex flex-col gap-4" aria-label="Chọn đề để nhân bản">
      <div className="flex flex-wrap items-end gap-3">
        <div role="group" aria-label="Nguồn đề" className="flex flex-wrap gap-1 rounded-2xl bg-surface-container p-1">
          {(["mine", "release", "library"] as const).map((k) => <button key={k} type="button" aria-pressed={from === k} className={`min-h-11 rounded-xl px-4 text-sm font-bold ${from === k ? "bg-white text-cham shadow-sm" : "text-ink-muted"}`} onClick={() => { setFrom(k); setLimit(20); }} data-testid={`copy-${k}`}>{k === "mine" ? "Đề của tôi" : k === "release" ? "Kho chung giáo viên" : "Kho đề EduLingua"}</button>)}
        </div>
        <label className="relative min-w-56 flex-1"><span className="sr-only">Tìm đề</span><Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-ink-muted" aria-hidden /><input className="field pl-10" value={q} placeholder="Tìm theo tên đề" onChange={(e) => { setQ(e.target.value); setLimit(20); }} /></label>
        <select className="field w-auto" aria-label="Lọc theo khối" value={grade} onChange={(e) => { setGrade(e.target.value); setLimit(20); }}>
          <option value="">Mọi khối</option>
          {[6, 7, 8, 9].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
          {from === "library" && <option value="10">Ôn vào 10</option>}
        </select>
      </div>
      {err && <p role="alert" className="rounded-2xl bg-error-container p-3 font-bold text-on-error-container">{err}</p>}
      {!list.length && <p className="card p-6 text-ink-muted">{from === "mine" ? "Chưa có đề nào phù hợp trong Đề của tôi." : from === "release" ? "Kho chung chưa có đề phù hợp do giáo viên chia sẻ." : "Không tìm thấy đề phù hợp trong kho."}</p>}
      <ul className="flex flex-col gap-2">
        {list.slice(0, limit).map((s) => (
          <li key={s.ref} className="card flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1 basis-56"><p className="break-words font-bold">{s.title}</p><p className="text-sm text-ink-muted">{[s.grade && (s.grade > 9 ? "Ôn vào 10" : `Lớp ${s.grade}`), `${s.questionCount} câu`, s.author].filter(Boolean).join(" • ")}</p></div>
            <button type="button" className="btn-primary" disabled={busy !== null} onClick={() => void copy(s)}><Copy className="h-4 w-4" aria-hidden /> {busy === s.ref ? "Đang nhân bản…" : "Nhân bản"}</button>
          </li>
        ))}
      </ul>
      {list.length > limit && <button type="button" className="btn-ghost self-start" onClick={() => setLimit((n) => n + 20)}>Xem thêm ({list.length - limit} đề)</button>}
    </section>
  );
}
