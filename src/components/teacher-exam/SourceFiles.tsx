"use client";
import { FileAudio, FileImage, FileText, Trash2 } from "lucide-react";
import { ROLE_VI, type FileRole } from "@/lib/teacher-exam/model";
import { familyOfRole, fmtSize } from "@/lib/teacher-exam/uploads";

export type FileItem = { key: string; name: string; size: number; role: FileRole; state?: "waiting" | "sending" | "done" | "error"; progress?: number; error?: string };
const DOC_ROLES: FileRole[] = ["EXAM", "ANSWER", "GUIDE", "SCRIPT"];

/** Danh sách file đã chọn: hệ thống đoán loại, giáo viên đổi được. */
export function SourceFiles({ items, onRole, onRemove, disabled }: { items: FileItem[]; onRole: (key: string, r: FileRole) => void; onRemove: (key: string) => void; disabled?: boolean }) {
  if (!items.length) return null;
  return (
    <ul className="flex flex-col gap-2" data-testid="file-list">
      {items.map((f) => {
        const fam = familyOfRole(f.role);
        const Icon = fam === "audio" ? FileAudio : fam === "image" ? FileImage : FileText;
        return (
          <li key={f.key} className="flex flex-wrap items-center gap-3 rounded-2xl border border-outline-variant bg-white p-3">
            <Icon className="h-6 w-6 shrink-0 text-ngoc-dam" aria-hidden />
            <div className="min-w-40 flex-1">
              <p className="break-all font-bold">{f.name}</p>
              <p className="text-sm text-ink-muted">{fmtSize(f.size)}{f.state === "sending" ? ` • Đang tải ${Math.round((f.progress ?? 0) * 100)}%` : f.state === "done" ? " • Đã tải xong" : ""}</p>
              {f.state === "sending" && <progress className="h-2 w-full" value={f.progress ?? 0} max={1} aria-label={`Đang tải ${f.name}`} />}
              {f.error && <p role="alert" className="text-sm font-bold text-error">{f.error}</p>}
            </div>
            {fam === "doc" ? (
              <select className="field w-auto" aria-label={`Loại của file ${f.name}`} value={f.role} disabled={disabled} onChange={(e) => onRole(f.key, e.target.value as FileRole)}>
                {DOC_ROLES.map((r) => <option key={r} value={r}>{ROLE_VI[r]}</option>)}
              </select>
            ) : (
              <span className="chip bg-surface-container text-sm">{ROLE_VI[f.role]}</span>
            )}
            <button type="button" disabled={disabled} aria-label={`Bỏ file ${f.name}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-muted hover:bg-nen disabled:opacity-40" onClick={() => onRemove(f.key)}><Trash2 className="h-5 w-5" aria-hidden /></button>
          </li>
        );
      })}
    </ul>
  );
}
