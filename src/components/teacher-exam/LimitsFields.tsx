"use client";
import { REVEAL_VI, REVEALS, type Mode, type Reveal } from "@/lib/teacher-exam/assign";
import { fromLocalInput } from "@/lib/teacher-exam/time";

export type Limits = { duration: string; attempts: string; opensAt: string; dueAt: string; revealWhen: Reveal; instructions: string };
export const limitsBody = (l: Limits) => ({ durationMinutes: l.duration ? Number(l.duration) : null, maxAttempts: l.attempts ? Number(l.attempts) : null, opensAt: fromLocalInput(l.opensAt), dueAt: fromLocalInput(l.dueAt), revealWhen: l.revealWhen, instructions: l.instructions });

/** Các giới hạn của một lần giao đề: dùng chung khi giao mới và khi đổi thời hạn. */
export function LimitsFields({ value: v, mode, onChange }: { value: Limits; mode: Mode; onChange: (p: Partial<Limits>) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1"><span className="label">Hạn nộp {v.revealWhen === "AFTER_DUE" ? "" : "(có thể để trống)"}</span>
        <input type="datetime-local" className="field" value={v.dueAt} onChange={(e) => onChange({ dueAt: e.target.value })} data-testid="a-due" />
      </label>
      <label className="flex flex-col gap-1"><span className="label">Thời gian làm bài (phút)</span>
        <input type="number" inputMode="numeric" min={1} max={300} className="field" value={v.duration} placeholder="Không giới hạn" onChange={(e) => onChange({ duration: e.target.value })} data-testid="a-duration" />
      </label>
      <label className="flex flex-col gap-1"><span className="label">Số lượt làm</span>
        <select className="field" value={v.attempts} onChange={(e) => onChange({ attempts: e.target.value })} data-testid="a-attempts">
          <option value="">Không giới hạn</option>
          {[...new Set([1, 2, 3, 5, 10, Number(v.attempts || 1)])].sort((a, b) => a - b).map((n) => <option key={n} value={n}>{n} lượt</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1"><span className="label">Học sinh được xem đáp án khi nào?</span>
        <select className="field" value={v.revealWhen} onChange={(e) => onChange({ revealWhen: e.target.value as Reveal })} data-testid="a-reveal">
          {REVEALS.map((r) => <option key={r} value={r}>{r === "AFTER_SUBMIT" && mode === "TEST" ? "Khi đã dùng hết lượt làm" : REVEAL_VI[r]}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1"><span className="label">Giờ mở đề (có thể để trống)</span>
        <input type="datetime-local" className="field" value={v.opensAt} onChange={(e) => onChange({ opensAt: e.target.value })} data-testid="a-opens" />
      </label>
      <label className="flex flex-col gap-1"><span className="label">Lời dặn học sinh (có thể để trống)</span>
        <input className="field" maxLength={1000} value={v.instructions} onChange={(e) => onChange({ instructions: e.target.value })} data-testid="a-note" />
      </label>
    </div>
  );
}
