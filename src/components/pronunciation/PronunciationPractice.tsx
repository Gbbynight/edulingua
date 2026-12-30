"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, Square, Loader2, RefreshCw, AlertTriangle, Trash2, History, TrendingUp, Play } from "lucide-react";
import { compareAttempts, type PronunciationResult } from "@/lib/pronunciation";
import { RecorderError, startRecording, type RecorderHandle } from "@/lib/recorder";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { SpeakButton } from "@/components/student/SpeakButton";
import { PronunciationResultView, ScoreRing } from "./PronunciationResultView";
import { ConfirmAction } from "@/components/ui/ConfirmAction";

/**
 * “Chạm để Nói” – thành phần dùng chung (Từ điển, Sổ tay, tra từ trong truyện, luyện đọc câu).
 * Điểm chỉ hiển thị khi dịch vụ chấm thật trả kết quả; không có dịch vụ → báo rõ, không tạo điểm.
 */
export type RecordingDto = {
  id: string;
  status: "PENDING_AI" | "ASSESSED" | "FAILED";
  assessment: PronunciationResult | null;
  errorMessage: string | null;
  durationMs: number | null;
  accent?: string;
  createdAt?: string;
};
export type AiStatus = { configured: boolean; message: string };
export type PracticeEndpoints = {
  record: string;
  extraFields?: Record<string, string>;
  history?: string;
  retry: (id: string) => string;
  audio: (id: string) => string;
  remove?: (id: string) => string;
};

type Props = {
  target: string;
  words?: string[];
  ipaUk?: string | null;
  ipaUs?: string | null;
  /** Giọng chọn sẵn; bỏ trống = theo phiên âm hiện có. */
  defaultAccent?: Accent;
  ai: AiStatus;
  endpoints: PracticeEndpoints;
  onRecorded?: () => void;
  onPracticeWord?: (i: number) => void;
  onBeforeRecord?: () => void;
  maxMs?: number;
};

type Accent = "en-GB" | "en-US";

export function PronunciationPractice({ target, words, ipaUk, ipaUs, defaultAccent, ai: initialAi, endpoints, onRecorded, onPracticeWord, onBeforeRecord, maxMs }: Props) {
  const isWord = !words || words.length <= 1;
  const targetWords = words && words.length ? words : [target];
  const [accent, setAccent] = useState<Accent>(defaultAccent ?? (ipaUs || !ipaUk ? "en-US" : "en-GB"));
  const [phase, setPhase] = useState<"idle" | "recording" | "uploading">("idle");
  const [error, setError] = useState<string | null>(null);
  const [rec, setRec] = useState<RecordingDto | null>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null);
  const [ai, setAi] = useState(initialAi);
  const [elapsed, setElapsed] = useState(0);
  const [level, setLevel] = useState(0);
  const [retrying, setRetrying] = useState(false);
  const [history, setHistory] = useState<RecordingDto[] | null>(null);
  const handle = useRef<RecorderHandle | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadHistory = useCallback(async () => {
    if (!endpoints.history) return;
    try {
      const r = await apiFetch<{ history: RecordingDto[]; ai: AiStatus }>(endpoints.history);
      setHistory(r.history);
      setAi(r.ai);
    } catch {
      setHistory([]);
    }
  }, [endpoints.history]);

  useEffect(() => {
    // Tải lịch sử khi mở (dữ liệu từ máy chủ, không phải tính trong lúc render)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadHistory();
  }, [loadHistory]);

  useEffect(
    () => () => {
      handle.current?.cancel();
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  async function begin() {
    setError(null);
    onBeforeRecord?.();
    try {
      handle.current = await startRecording(maxMs ?? (isWord ? 8_000 : 30_000), () => void finish());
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
      form.append("audio", new Blob([r.wav as BlobPart], { type: "audio/wav" }), "speech.wav");
      form.append("accent", accent);
      for (const [k, v] of Object.entries(endpoints.extraFields ?? {})) form.append(k, v);
      const res = await apiFetch<{ recording: RecordingDto; ai: AiStatus }>(endpoints.record, { method: "POST", body: form });
      setRec(res.recording);
      setAi(res.ai);
      onRecorded?.();
      void loadHistory();
    } catch (e) {
      setError(e instanceof ClientApiError || e instanceof RecorderError ? e.message : "Không gửi được bản ghi. Em thử lại nhé.");
    } finally {
      setPhase("idle");
    }
  }

  async function retry(id: string) {
    setRetrying(true);
    setError(null);
    try {
      const res = await apiFetch<{ recording: RecordingDto }>(endpoints.retry(id), { method: "POST" });
      if (rec?.id === id) setRec(res.recording);
      void loadHistory();
    } catch (e) {
      setError(e instanceof ClientApiError ? e.message : "Chưa chấm được.");
    } finally {
      setRetrying(false);
    }
  }

  async function remove(id: string) {
    if (!endpoints.remove) return;
    try {
      await apiFetch(endpoints.remove(id), { method: "DELETE" });
      if (rec?.id === id) {
        setRec(null);
        setLocalUrl(null);
      }
      void loadHistory();
    } catch (e) {
      setError(e instanceof ClientApiError ? e.message : "Không xóa được.");
    }
  }

  const result = rec?.status === "ASSESSED" ? rec.assessment : null;
  const scored = (history ?? []).filter((h) => h.status === "ASSESSED" && h.assessment).map((h) => ({ pron: h.assessment!.overall.pron, at: String(h.createdAt) }));
  const cmp = compareAttempts(scored);
  const ipa = accent === "en-US" ? ipaUs ?? ipaUk : ipaUk;

  return (
    <div className="flex flex-col gap-4" data-testid="pron-practice">
      {/* Đích luyện + IPA + giọng */}
      <div className="flex flex-col items-center gap-2 text-center">
        <p className={`font-headline font-extrabold leading-relaxed ${isWord ? "text-4xl" : "text-xl sm:text-2xl"}`} lang="en" data-testid="ra-target">{target}</p>
        {ipa && <p className="ipa text-lg text-accent-orange" data-testid="practice-ipa">{ipa}{accent === "en-US" && !ipaUs && ipaUk ? <span className="ml-1 font-sans text-[10px] text-ink-muted">(IPA chung)</span> : null}</p>}
        <div role="group" aria-label="Chọn giọng" className="flex overflow-hidden rounded-lg border border-slate-200 text-xs font-bold">
          {(["en-GB", "en-US"] as const).map((a) => (
            <button key={a} type="button" onClick={() => setAccent(a)} aria-pressed={accent === a} disabled={phase !== "idle"}
              className={`px-3 py-1.5 ${accent === a ? "bg-aurora-blue text-white" : "bg-white text-ink-muted hover:bg-slate-50"}`}>
              {a === "en-GB" ? "Anh – Anh" : "Anh – Mỹ"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-ink-muted">Nghe mẫu:</span>
          <SpeakButton text={target} accent={accent} />
          <SpeakButton text={target} accent={accent} rate={0.7} />
        </div>
      </div>

      {/* Nút ghi âm */}
      <div className="flex flex-col items-center gap-2">
        {phase === "recording" ? (
          <button type="button" onClick={() => void finish()} className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500 text-white shadow-lg" aria-label="Dừng ghi âm" data-testid="stop-record"
            style={{ boxShadow: `0 0 0 ${8 + Math.round(level * 24)}px rgb(254 202 202 / 0.7)` }}>
            <Square className="h-8 w-8" aria-hidden />
          </button>
        ) : (
          <button type="button" onClick={() => void begin()} disabled={phase === "uploading"} className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-aurora-blue to-indigo-500 text-white shadow-lg shadow-blue-200 transition hover:scale-105 disabled:opacity-60 motion-reduce:transition-none" aria-label="Chạm để nói" data-testid="start-record">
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

      {rec && rec.status !== "ASSESSED" && (
        <div className="flex flex-col gap-2 rounded-2xl border border-amber-200 bg-warning-container p-4 text-sm text-on-warning-container" data-testid="ai-status">
          <p className="flex items-center gap-2 font-bold"><AlertTriangle className="h-4 w-4 shrink-0" aria-hidden /> {rec.errorMessage ?? `Chưa có điểm phát âm: ${ai.message}`}</p>
          <p className="text-xs">Bản ghi đã được lưu an toàn (mã hóa). Hệ thống không tự tạo điểm khi chưa có kết quả chấm thật. {ai.configured ? "Bấm “Chấm lại” để thử lại." : "Khi nhà trường cấu hình dịch vụ, em bấm “Chấm lại” để nhận nhận xét."}</p>
          {ai.configured && (
            <button type="button" onClick={() => void retry(rec.id)} disabled={retrying} className="btn-ghost self-start px-3 py-1.5 text-xs"><RefreshCw className="h-3.5 w-3.5" aria-hidden /> {retrying ? "Đang chấm…" : "Chấm lại"}</button>
          )}
        </div>
      )}

      {result && <PronunciationResultView result={result} words={targetWords} accent={accent} onPracticeWord={onPracticeWord} />}

      {/* Lịch sử luyện & so sánh */}
      {endpoints.history && history && history.length > 0 && (
        <section className="flex flex-col gap-2 border-t border-slate-100 pt-3" data-testid="practice-history">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold"><History className="h-4 w-4" aria-hidden /> Lịch sử luyện ({history.length} lần)</h3>
          {cmp ? (
            <p className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted" data-testid="history-compare">
              <TrendingUp className="h-3.5 w-3.5 text-aurora-teal" aria-hidden />
              Lần đầu {cmp.first}% → gần nhất {cmp.latest}% ({cmp.change >= 0 ? "+" : ""}{cmp.change}) • cao nhất {cmp.best}% • {cmp.count} lần có điểm
            </p>
          ) : (
            <p className="text-xs text-ink-muted">Chưa có lần nào được chấm điểm – chưa so sánh được.</p>
          )}
          <ul className="flex flex-col gap-1.5">
            {history.slice(0, 8).map((h) => (
              <li key={h.id} className="flex items-center gap-2 rounded-xl bg-slate-50 px-2 py-1.5 text-xs">
                {h.status === "ASSESSED" && h.assessment ? <ScoreRing value={h.assessment.overall.pron} size="sm" /> : <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] border-slate-200 text-[10px] text-ink-muted">{h.status === "FAILED" ? "lỗi" : "chờ"}</span>}
                <span className="flex-1 text-ink-muted">{h.createdAt ? new Date(h.createdAt).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" }) : ""} • {h.accent === "en-GB" ? "Anh–Anh" : "Anh–Mỹ"}</span>
                <button type="button" onClick={() => void new Audio(endpoints.audio(h.id)).play()} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white" aria-label="Nghe lại bản ghi này"><Play className="h-4 w-4" aria-hidden /></button>
                {h.status !== "ASSESSED" && ai.configured && <button type="button" onClick={() => void retry(h.id)} disabled={retrying} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white" aria-label="Chấm lại bản ghi này"><RefreshCw className="h-4 w-4" aria-hidden /></button>}
                {endpoints.remove && <ConfirmAction question="Xóa bản ghi?" confirmLabel="Xóa" onConfirm={() => remove(h.id)} className="grid h-11 w-11 place-items-center rounded-lg text-error hover:bg-white" ariaLabel="Xóa bản ghi này"><Trash2 className="h-4 w-4" aria-hidden /></ConfirmAction>}
              </li>
            ))}
          </ul>
        </section>
      )}
      {!endpoints.history && rec && endpoints.remove && (
        <ConfirmAction question="Xóa bản ghi này? Không khôi phục được." confirmLabel="Xóa" onConfirm={() => remove(rec.id)} className="inline-flex min-h-11 items-center self-start text-sm font-semibold text-error hover:underline" testId="delete-recording">
          <Trash2 className="mr-1 inline h-4 w-4" aria-hidden /> Xóa bản ghi này
        </ConfirmAction>
      )}
    </div>
  );
}
