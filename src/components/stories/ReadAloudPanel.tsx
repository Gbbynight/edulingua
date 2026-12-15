"use client";
import { useEffect, useRef, useState } from "react";
import { X, Mic, Square, Loader2, RefreshCw, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { Sentence } from "@/lib/story-text";
import { phonemeLevel, phonemeTip, wordLevel, type PronunciationResult, type WordResult } from "@/lib/pronunciation";
import { RecorderError, startRecording, type RecorderHandle } from "@/lib/recorder";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { SpeakButton } from "@/components/student/SpeakButton";

type RecordingDto = {
  id: string;
  status: "PENDING_AI" | "ASSESSED" | "FAILED";
  assessment: PronunciationResult | null;
  errorMessage: string | null;
  durationMs: number | null;
};

type Props = {
  slug: string;
  sentence: Sentence;
  wordIndex?: number;
  ai: { configured: boolean; message: string };
  onClose: () => void;
  onPracticeWord: (globalWordIndex: number) => void;
  onRecorded: () => void;
  stopPlayback: () => void;
};

const LEVEL_CLS = {
  good: "text-emerald-600",
  fair: "text-amber-600",
  poor: "text-red-600",
  missing: "text-slate-400 line-through",
} as const;

export function ReadAloudPanel({ slug, sentence, wordIndex, ai: initialAi, onClose, onPracticeWord, onRecorded, stopPlayback }: Props) {
  const isWord = wordIndex !== undefined;
  const target = isWord ? sentence.words[wordIndex - sentence.startWord] : sentence.text;
  const [phase, setPhase] = useState<"idle" | "recording" | "uploading">("idle");
  const [error, setError] = useState<string | null>(null);
  const [rec, setRec] = useState<RecordingDto | null>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null);
  const [ai, setAi] = useState(initialAi);
  const [elapsed, setElapsed] = useState(0);
  const [level, setLevel] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [retrying, setRetrying] = useState(false);
  const handle = useRef<RecorderHandle | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(
    () => () => {
      handle.current?.cancel();
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && phase === "idle" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, phase]);

  async function begin() {
    setError(null);
    setPicked(null);
    stopPlayback();
    try {
      handle.current = await startRecording(isWord ? 8_000 : 60_000, () => void finish());
      const t0 = Date.now();
      setElapsed(0);
      timer.current = setInterval(() => {
        setElapsed(Date.now() - t0);
        setLevel(handle.current?.level() ?? 0);
      }, 100);
      setPhase("recording");
    } catch (e) {
      setError(e instanceof RecorderError ? e.message : "Không bật được micro.");
    }
  }

  async function finish() {
    const h = handle.current;
    if (!h) return;
    handle.current = null;
    if (timer.current) clearInterval(timer.current);
    setPhase("uploading");
    try {
      const r = await h.stop();
      setLocalUrl(r.url);
      const form = new FormData();
      form.append("audio", new Blob([r.wav as BlobPart], { type: "audio/wav" }), "reading.wav");
      form.append("sentenceIndex", String(sentence.index));
      if (isWord) form.append("wordIndex", String(wordIndex));
      const res = await apiFetch<{ recording: RecordingDto; ai: { configured: boolean; message: string } }>(`/api/v1/stories/${slug}/recordings`, { method: "POST", body: form });
      setRec(res.recording);
      setAi(res.ai);
      onRecorded();
    } catch (e) {
      setError(e instanceof ClientApiError || e instanceof RecorderError ? e.message : "Không gửi được bản ghi. Em thử lại nhé.");
    } finally {
      setPhase("idle");
    }
  }

  async function retry() {
    if (!rec) return;
    setRetrying(true);
    setError(null);
    try {
      const res = await apiFetch<{ recording: RecordingDto }>(`/api/v1/recordings/${rec.id}/assess`, { method: "POST" });
      setRec(res.recording);
    } catch (e) {
      setError(e instanceof ClientApiError ? e.message : "Chưa chấm được.");
    } finally {
      setRetrying(false);
    }
  }

  const result = rec?.status === "ASSESSED" ? rec.assessment : null;
  // Ghép kết quả từng từ (bỏ từ đọc thừa) với các từ trong câu
  const aligned: (WordResult | null)[] = (() => {
    if (!result) return [];
    const words = result.words.filter((w) => w.errorType !== "Insertion");
    return (isWord ? [target] : sentence.words).map((_, i) => words[i] ?? null);
  })();
  const pickedWord = picked !== null ? aligned[picked] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="ra-title" data-testid="read-aloud">
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col gap-4 overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-accent-orange">{isWord ? "Luyện phát âm từ" : `Luyện đọc câu ${sentence.index + 1}`}</p>
            <h2 id="ra-title" className="sr-only">Luyện đọc thành tiếng</h2>
          </div>
          <button type="button" onClick={onClose} disabled={phase !== "idle"} aria-label="Đóng" className="rounded-lg p-1 hover:bg-slate-100 disabled:opacity-40"><X className="h-5 w-5" /></button>
        </div>

        {/* Câu/từ mục tiêu – tô màu theo kết quả chấm */}
        <p className={`font-headline font-extrabold leading-relaxed ${isWord ? "text-center text-4xl" : "text-xl sm:text-2xl"}`} lang="en" data-testid="ra-target">
          {result
            ? (isWord ? [target] : sentence.words).map((w, i) => {
                const a = aligned[i];
                const lv = a ? wordLevel(a) : "missing";
                return (
                  <button key={i} type="button" onClick={() => setPicked(i)} data-level={lv}
                    className={`mr-1.5 rounded px-0.5 underline-offset-4 hover:underline ${LEVEL_CLS[lv]} ${picked === i ? "bg-slate-100" : ""}`}>
                    {w}
                  </button>
                );
              })
            : target}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-semibold text-ink-muted">Nghe mẫu:</span>
          <SpeakButton text={target} />
          <SpeakButton text={target} rate={0.7} />
        </div>

        {/* Nút ghi âm */}
        <div className="flex flex-col items-center gap-2">
          {phase === "recording" ? (
            <button type="button" onClick={() => void finish()} className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500 text-white shadow-lg ring-8 ring-red-100" aria-label="Dừng ghi âm" data-testid="stop-record"
              style={{ boxShadow: `0 0 0 ${8 + Math.round(level * 24)}px rgb(254 202 202 / 0.7)` }}>
              <Square className="h-8 w-8" aria-hidden />
            </button>
          ) : (
            <button type="button" onClick={() => void begin()} disabled={phase === "uploading"} className="flex h-20 w-20 items-center justify-center rounded-full bg-aurora-blue text-white shadow-lg hover:brightness-110 disabled:opacity-60" aria-label="Chạm để nói" data-testid="start-record">
              {phase === "uploading" ? <Loader2 className="h-8 w-8 animate-spin motion-reduce:animate-none" aria-hidden /> : <Mic className="h-8 w-8" aria-hidden />}
            </button>
          )}
          <p className="text-sm font-semibold text-ink-muted" role="status">
            {phase === "recording" ? `Đang ghi… ${(elapsed / 1000).toFixed(1)} giây – đọc xong bấm Dừng` : phase === "uploading" ? "Đang gửi bản ghi…" : rec ? "Chạm để nói lại" : "Chạm để nói"}
          </p>
        </div>

        {error && <p className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-error" role="alert"><AlertTriangle className="h-4 w-4 shrink-0" aria-hidden /> {error}</p>}

        {localUrl && (
          <div className="flex flex-col gap-1">
            <p className="text-xs font-bold text-ink-muted">Bản ghi của em – nghe lại và so với giọng mẫu:</p>
            <audio src={localUrl} controls className="w-full" data-testid="my-recording"><track kind="captions" /></audio>
          </div>
        )}

        {/* Trạng thái chấm */}
        {rec && rec.status !== "ASSESSED" && (
          <div className="flex flex-col gap-2 rounded-2xl border border-amber-200 bg-warning-container p-4 text-sm text-on-warning-container" data-testid="ai-status">
            <p className="flex items-center gap-2 font-bold"><AlertTriangle className="h-4 w-4" aria-hidden /> {rec.status === "FAILED" ? rec.errorMessage : `Chưa có điểm phát âm: ${ai.message}`}</p>
            <p className="text-xs">Bản ghi đã được lưu an toàn (mã hóa). Hệ thống không tự tạo điểm khi chưa có dịch vụ chấm thật. {ai.configured ? "Bấm “Chấm lại” để thử lại." : "Khi nhà trường cấu hình dịch vụ, em bấm “Chấm lại” để nhận nhận xét."}</p>
            {ai.configured && (
              <button type="button" onClick={() => void retry()} disabled={retrying} className="btn-ghost self-start px-3 py-1.5 text-xs"><RefreshCw className="h-3.5 w-3.5" aria-hidden /> {retrying ? "Đang chấm…" : "Chấm lại"}</button>
            )}
          </div>
        )}

        {result && (
          <div className="flex flex-col gap-3" data-testid="ra-result">
            <div className="flex items-center gap-4">
              <div className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-4 font-mono ${result.overall.pron >= 80 ? "border-emerald-400 text-emerald-600" : result.overall.pron >= 60 ? "border-amber-400 text-amber-600" : "border-red-400 text-red-600"}`}>
                <span className="text-2xl font-bold">{result.overall.pron}%</span>
              </div>
              <ul className="grid flex-1 grid-cols-3 gap-2 text-center text-xs">
                {[["Chính xác", result.overall.accuracy], ["Trôi chảy", result.overall.fluency], ["Đầy đủ", result.overall.completeness]].map(([k, v]) => (
                  <li key={k} className="rounded-xl bg-slate-50 p-2"><p className="font-mono text-lg font-bold">{v}</p><p className="text-ink-muted">{k}</p></li>
                ))}
              </ul>
            </div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
              <span className="text-emerald-600">● Tốt</span><span className="text-amber-600">● Khá</span><span className="text-red-600">● Cần sửa</span><span className="text-slate-400">● Bỏ sót</span>
              <span>— chạm vào từ để xem từng âm</span>
            </p>
            {pickedWord && picked !== null && (
              <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-3" data-testid="phoneme-table">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-headline text-lg font-extrabold" lang="en">{isWord ? target : sentence.words[picked]} <span className="text-sm font-semibold text-ink-muted">{pickedWord.accuracy}%</span></p>
                  <div className="flex gap-1.5">
                    <SpeakButton text={isWord ? target : sentence.words[picked]} />
                    <SpeakButton text={isWord ? target : sentence.words[picked]} rate={0.7} />
                    {!isWord && (
                      <button type="button" onClick={() => onPracticeWord(sentence.startWord + picked)} className="inline-flex h-8 items-center gap-1 rounded-lg bg-orange-50 px-2 text-[11px] font-bold text-accent-orange">
                        <Mic className="h-3.5 w-3.5" aria-hidden /> Luyện riêng từ này
                      </button>
                    )}
                  </div>
                </div>
                {pickedWord.phonemes.length ? (
                  <table className="w-full text-left text-sm">
                    <thead className="text-xs text-ink-muted"><tr><th className="py-1">Âm</th><th>Chính xác</th><th>Cách sửa</th></tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {pickedWord.phonemes.map((p, i) => {
                        const lv = phonemeLevel(p.accuracy);
                        return (
                          <tr key={i}>
                            <td className="ipa py-1.5 text-lg">/{p.phoneme}/</td>
                            <td className={`font-mono font-bold ${LEVEL_CLS[lv]}`}>{p.accuracy}%</td>
                            <td className="text-xs text-ink-muted">{lv === "good" ? <span className="inline-flex items-center gap-1 text-emerald-600"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Tốt</span> : (phonemeTip(p.phoneme) ?? "Nghe mẫu chậm và bắt chước khẩu hình.")}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-xs text-ink-muted">{pickedWord.errorType === "Omission" ? "Em đã bỏ sót từ này." : "Không có chi tiết từng âm."}</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
