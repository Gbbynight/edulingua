"use client";
import { useState } from "react";
import { Snail, Volume2 } from "lucide-react";
import { playClip } from "./audio";

/** Nút nghe một từ hoặc một câu bằng file nghe của bài. */
export function ClipButton({ src, text, slow = false, children, className }: { src: string; text: string; slow?: boolean; children?: React.ReactNode; className?: string }) {
  const [state, setState] = useState<"idle" | "playing" | "failed">("idle");
  const Icon = slow ? Snail : Volume2;
  return (
    <button
      type="button"
      onClick={() => { let bad = false; setState("playing"); playClip(src, text, { slow, onEnd: () => setState(bad ? "failed" : "idle"), onError: () => { bad = true; setState("failed"); } }); }}
      aria-label={`${slow ? "Nghe chậm" : "Nghe"}: ${text}${state === "failed" ? " (chưa phát được, bấm để thử lại)" : ""}`}
      title={state === "failed" ? "Chưa phát được, bấm để thử lại" : undefined}
      data-testid="clip"
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border px-2.5 ${state === "playing" ? "border-hoi-press bg-orange-50" : state === "failed" ? "border-error bg-error-container" : "border-slate-300 bg-white hover:border-hoi-press"} ${className ?? ""}`}
    >
      <Icon className="h-4 w-4 shrink-0 text-hoi-press" aria-hidden />
      {children}
    </button>
  );
}
