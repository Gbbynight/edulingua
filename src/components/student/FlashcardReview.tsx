"use client";
import { posLabel } from "@/lib/vocab-import";
import { useState } from "react";
import Link from "next/link";
import { RotateCcw, Check, X, PartyPopper } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { SpeakButton } from "./SpeakButton";

export type Card = { entryId: string; headword: string; partOfSpeech: string; ipaUk: string; ipaUs: string | null; meaningVi: string };

const fmt = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });

export function FlashcardReview({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{ headword: string; remembered: boolean; next: string }[]>([]);
  const card = cards[index];

  async function answer(remembered: boolean) {
    if (!card) return;
    setBusy(true);
    setError(null);
    try {
      const r = await apiFetch<{ nextReviewAt: string }>("/api/v1/notebook/review", { method: "POST", json: { entryId: card.entryId, remembered } });
      setResults((p) => [...p, { headword: card.headword, remembered, next: fmt.format(new Date(r.nextReviewAt)) }]);
      setIndex((i) => i + 1);
      setFlipped(false);
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Không lưu được kết quả, thử lại.");
    } finally {
      setBusy(false);
    }
  }

  if (!card) {
    const ok = results.filter((r) => r.remembered).length;
    return (
      <div className="card flex flex-col items-center gap-4 p-8 text-center" data-testid="review-done">
        <PartyPopper className="h-12 w-12 text-accent-orange" aria-hidden />
        <h2 className="font-headline text-xl font-extrabold">Hoàn thành lượt ôn!</h2>
        <p className="text-sm text-ink-muted">Nhớ {ok}/{results.length} thẻ. Lịch ôn tiếp theo đã được cập nhật.</p>
        <ul className="w-full max-w-sm divide-y divide-slate-100 text-left text-sm">
          {results.map((r) => (
            <li key={r.headword} className="flex justify-between py-2">
              <span className="font-semibold">{r.headword}</span>
              <span className={r.remembered ? "text-success" : "text-error"}>{r.remembered ? "Nhớ" : "Chưa nhớ"} • ôn lại {r.next}</span>
            </li>
          ))}
        </ul>
        <Link href="/student/notebook" className="btn-primary">Về Sổ tay</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-xs font-bold text-ink-muted">
        <span className="font-mono tabular">Thẻ {index + 1}/{cards.length}</span>
        <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-200" aria-hidden>
          <div className="h-full bg-accent-orange" style={{ width: `${(index / cards.length) * 100}%` }} />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="card flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center hover:shadow-md"
        aria-label={flipped ? "Lật lại mặt trước" : "Lật thẻ xem nghĩa"}
        data-testid="flashcard"
      >
        {!flipped ? (
          <>
            <span className="font-headline text-3xl font-extrabold">{card.headword}</span>
            <span className="ipa text-lg text-accent-orange">{card.ipaUk}</span>
            <span className="mt-2 flex items-center gap-1 text-xs text-ink-muted"><RotateCcw className="h-3.5 w-3.5" aria-hidden /> Chạm để lật thẻ</span>
          </>
        ) : (
          <>
            <span className="text-xs italic text-ink-muted">{posLabel(card.partOfSpeech)}</span>
            <span className="font-headline text-2xl font-extrabold" data-testid="flashcard-meaning">{card.meaningVi}</span>
            <span className="text-sm text-ink-muted">{card.headword}{card.ipaUs && <> • <span className="ipa">{card.ipaUs}</span> (US)</>}</span>
          </>
        )}
      </button>
      <div className="flex justify-center gap-1.5">
        <SpeakButton text={card.headword} />
        <SpeakButton text={card.headword} rate={0.7} />
      </div>
      {error && <p role="alert" className="rounded-xl bg-error-container px-3 py-2 text-sm text-on-error-container">{error}</p>}
      <div className="grid grid-cols-2 gap-3">
        <button type="button" disabled={busy || !flipped} onClick={() => answer(false)} className="btn-ghost justify-center border-rose-200 bg-rose-50 py-3 text-sm text-rose-700">
          <X className="h-4 w-4" aria-hidden /> Chưa nhớ
        </button>
        <button type="button" disabled={busy || !flipped} onClick={() => answer(true)} className="btn-ghost justify-center border-emerald-200 bg-emerald-50 py-3 text-sm text-accent-green">
          <Check className="h-4 w-4" aria-hidden /> Nhớ rồi
        </button>
      </div>
      {!flipped && <p className="text-center text-xs text-ink-muted">Hãy tự nhớ nghĩa, rồi lật thẻ để kiểm tra trước khi chấm.</p>}
    </div>
  );
}
