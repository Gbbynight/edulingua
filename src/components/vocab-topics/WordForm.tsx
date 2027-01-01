"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Check, Volume2, X } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { markedParts } from "@/lib/grammar";
import { speakEnglish } from "@/lib/speech";
import { POS_VI, type TestKind, type VocabWord, type WriteResult } from "@/lib/vocab-topics";
import { WordPicture } from "./WordPicture";

type Item = { word: VocabWord; kind: TestKind };
type Base = { correct: number; total: number; results: WriteResult[] };

/** Danh sách ô viết từ, dùng cho bước Tự viết và bài kiểm tra cuối chủ đề. Máy chủ chấm. */
export function WordForm<T extends Base>({ items, intro, url, body, summary, actions }: { items: Item[]; intro: string; url: string; body: object; summary: (check: T) => React.ReactNode; actions: (check: T) => React.ReactNode }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [check, setCheck] = useState<T | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const router = useRouter();
  const score = useRef<HTMLDivElement>(null);
  const left = items.filter((i) => !answers[i.word.word]?.trim()).length;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || check) return;
    if (left > 0 && left < items.length && !confirming) { setConfirming(true); return; }
    setConfirming(false);
    setBusy(true);
    setError(null);
    try {
      setCheck(await apiFetch<T>(url, { method: "POST", json: { ...body, answers } }));
      requestAnimationFrame(() => { score.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); });
      router.refresh();
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div ref={score} tabIndex={-1} className="outline-none" aria-live="polite">
        {check ? <div className="card flex flex-col gap-1 p-4" data-testid="vocab-score">{summary(check)}</div> : <p>{intro}</p>}
      </div>
      <ul className="card divide-y divide-ke px-4">
        {items.map(({ word: w, kind }, n) => {
          const r = check?.results.find((x) => x.word === w.word);
          return (
            <li key={w.word} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3" data-testid="vocab-write" data-word={w.word} data-correct={r ? String(r.correct) : undefined}>
              <span className="flex min-w-0 flex-[1_1_14rem] items-center gap-3">
                {kind === "meaning" && <>{w.image && <WordPicture image={w.image} size={40} />}<span className="font-semibold">{w.meaning}<span className="block text-sm font-normal text-ink-muted">{POS_VI[w.pos]}</span></span></>}
                {kind === "gap" && <span><span lang="en" className="font-semibold">{markedParts(w.example).map(([x, on], i) => <span key={i}>{on ? "________" : x}</span>)}</span><span className="block text-sm text-ink-muted">{w.exampleVi}</span></span>}
                {kind === "listen" && <button type="button" className="btn-ghost" aria-label={`Nghe từ câu ${n + 1}`} onClick={() => speakEnglish(w.word)}><Volume2 className="h-5 w-5" aria-hidden /> Nghe từ</button>}{kind === "listen" && <span className="text-sm text-ink-muted">{w.meaning}</span>}
              </span>
              <span className="flex-[1_1_12rem]">
                {r ? (
                  <span className={`flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 ${r.correct ? "bg-success-container text-on-success-container" : "bg-error-container text-on-error-container"}`}>
                    {r.correct ? <Check className="h-5 w-5 shrink-0" aria-label="Đúng" /> : <X className="h-5 w-5 shrink-0" aria-label="Chưa đúng" />}
                    <span>{!r.correct && <>{r.given ? <s lang="en">{r.given}</s> : "Bỏ trống"} → </>}<strong lang="en">{w.word}</strong></span>
                  </span>
                ) : (
                  <input type="text" className="field" lang="en" aria-label={kind === "meaning" ? `Từ tiếng Anh: ${w.meaning}` : `Từ cần viết, câu ${n + 1}`} value={answers[w.word] ?? ""} maxLength={80} disabled={busy} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="next"
                    onKeyDown={(e) => {
                      if (e.key !== "Enter") return;
                      e.preventDefault(); // Enter sang ô tiếp theo, không nộp nhầm khi chưa viết xong
                      const all = [...(e.currentTarget.form?.querySelectorAll<HTMLInputElement>("input") ?? [])];
                      (all[all.indexOf(e.currentTarget) + 1] ?? e.currentTarget).focus();
                    }}
                    onChange={(e) => { setConfirming(false); setAnswers((a) => ({ ...a, [w.word]: e.target.value })); }} />
                )}
              </span>
            </li>
          );
        })}
      </ul>
      {confirming && <p role="alert" className="font-semibold">Em còn {left} từ chưa viết. Viết tiếp, hoặc bấm Nộp luôn (từ bỏ trống tính là sai).</p>}
      {error && <p role="alert" className="font-semibold text-error">{error}</p>}
      <div className="flex flex-wrap gap-3">
        {check ? actions(check) : <button type="submit" className="btn-quest" disabled={busy}>{busy ? "Đang chấm…" : confirming ? "Nộp luôn" : "Nộp bài"}</button>}
      </div>
    </form>
  );
}
