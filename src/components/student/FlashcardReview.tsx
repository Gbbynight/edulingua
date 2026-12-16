"use client";
import { posLabel } from "@/lib/vocab-import";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RotateCcw, Check, X, PartyPopper, Loader2, CloudOff } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { createProgressQueue, REVIEW_URL, type ProgressQueue, type QueueStatus } from "@/lib/progress-queue";
import { SpeakButton } from "./SpeakButton";

export type Card = { entryId: string; headword: string; partOfSpeech: string; ipaUk: string; ipaUs: string | null; meaningVi: string };

const fmt = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });

type Result = { headword: string; remembered: boolean; next: string | null };

/**
 * Ôn flashcard (v0.8.7):
 * - Đang lưu kết quả: khóa lật thẻ và hai nút chấm (khóa đồng bộ bằng ref – bấm nhanh 2 lần chỉ gửi 1 lần), hiện “Đang lưu…”.
 * - Lưu xong mới chuyển sang thẻ tiếp theo, luôn ở mặt trước.
 * - Mất mạng: kết quả được lưu tạm trên máy (hàng đợi theo tài khoản) và tự gửi khi có mạng; vẫn chuyển thẻ để học tiếp.
 */
export function FlashcardReview({ cards, userId }: { cards: Card[]; userId: string }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [sync, setSync] = useState<QueueStatus>({ pending: 0, state: "idle", message: null, notice: null });
  const queueRef = useRef<ProgressQueue | null>(null);
  const card = cards[index];

  useEffect(() => {
    const q = createProgressQueue({ userId });
    queueRef.current = q;
    const off = q.subscribe(setSync);
    void q.refreshPending().then(() => q.flush());
    const retry = () => void q.flush();
    window.addEventListener("online", retry);
    const t = setInterval(retry, 30_000);
    return () => {
      off();
      clearInterval(t);
      window.removeEventListener("online", retry);
      queueRef.current = null;
    };
  }, [userId]);

  const advance = useCallback((r: Result) => {
    setResults((p) => [...p, r]);
    setFlipped(false);
    setIndex((i) => i + 1);
  }, []);

  async function answer(remembered: boolean) {
    if (!card || busyRef.current || !flipped) return;
    busyRef.current = true;
    setBusy(true);
    setError(null);
    const reviewedAt = Date.now();
    try {
      const r = await apiFetch<{ nextReviewAt: string }>(REVIEW_URL, {
        method: "POST",
        json: { entryId: card.entryId, remembered, reviewedAt: new Date(reviewedAt).toISOString(), userId },
      });
      advance({ headword: card.headword, remembered, next: fmt.format(new Date(r.nextReviewAt)) });
    } catch (err) {
      if (err instanceof ClientApiError && err.status === 0 && queueRef.current) {
        // Mất mạng: lưu tạm kết quả (đúng thời điểm bấm) và học tiếp
        await queueRef.current.enqueue({ slug: "notebook", kind: "review", entryId: card.entryId, remembered });
        advance({ headword: card.headword, remembered, next: null });
      } else {
        setError(err instanceof ClientApiError ? err.message : "Không lưu được kết quả, thử lại.");
      }
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  const offlineNote =
    sync.pending > 0
      ? sync.state === "offline"
        ? `Mất kết nối – ${sync.pending} kết quả ôn được lưu tạm trên máy, sẽ tự gửi khi có mạng.`
        : sync.message ?? `Đang gửi ${sync.pending} kết quả ôn đã lưu tạm…`
      : null;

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
              <span className={r.remembered ? "text-success" : "text-error"}>{r.remembered ? "Nhớ" : "Chưa nhớ"} • {r.next ? `ôn lại ${r.next}` : "chờ đồng bộ"}</span>
            </li>
          ))}
        </ul>
        {offlineNote && <p role="status" className="flex items-center gap-1.5 text-xs font-semibold text-amber-700" data-testid="review-sync"><CloudOff className="h-3.5 w-3.5" aria-hidden /> {offlineNote}</p>}
        <Link href="/student/notebook" className="btn-primary">Về Sổ tay</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-xs font-bold text-ink-muted">
        <span className="font-mono tabular" data-testid="flashcard-counter">Thẻ {index + 1}/{cards.length}</span>
        <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-200" aria-hidden>
          <div className="h-full bg-accent-orange" style={{ width: `${(index / cards.length) * 100}%` }} />
        </div>
      </div>
      <button
        key={card.entryId}
        type="button"
        disabled={busy}
        onClick={() => {
          if (!busyRef.current) setFlipped((f) => !f);
        }}
        className="card flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center hover:shadow-md disabled:cursor-wait disabled:opacity-70"
        aria-label={flipped ? "Lật lại mặt trước" : "Lật thẻ xem nghĩa"}
        aria-busy={busy}
        data-testid="flashcard"
        data-entry={card.entryId}
        data-flipped={flipped ? "true" : "false"}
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
      {busy && (
        <p role="status" aria-live="polite" className="flex items-center justify-center gap-1.5 text-xs font-semibold text-ink-muted" data-testid="flashcard-saving">
          <Loader2 className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" aria-hidden /> Đang lưu kết quả…
        </p>
      )}
      {offlineNote && <p role="status" className="flex items-center gap-1.5 text-xs font-semibold text-amber-700" data-testid="review-sync"><CloudOff className="h-3.5 w-3.5" aria-hidden /> {offlineNote}</p>}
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
