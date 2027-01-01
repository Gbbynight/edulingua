"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { ArrowRight, Check, Download, Eye, Headphones, Lock, Mic, Square, Volume2, X } from "lucide-react";
import { checkClip, DICTATION_CLIPS, LISTEN_SPEEDS, lookupWord, nameKind, namesIn, pickDictation, type ListeningClip, type NameKind } from "@/lib/listening";
import { RecorderError, startRecording, type RecorderHandle } from "@/lib/recorder";
import { isPass } from "@/lib/vocab-topics";
import { viDate } from "@/components/vocab-topics/due";
import type { ListeningView } from "@/server/services/listening.service";
import { AnswerReview, ListeningTest, type Submitted } from "./ListeningTest";
import { SoundNotes } from "./SoundNotes";
import { useClipPlayer, type ClipPlayer } from "./useClipPlayer";

const WordPopup = dynamic(() => import("@/components/stories/WordPopup").then((m) => m.WordPopup), { ssr: false });
const STEPS = ["Nghe thử", "Nghe kèm lời", "Nghe lại", "Chép, nói theo", "Đổi tốc độ", "Nghe cách ngày"] as const;
type Props = { listHref: string; view: ListeningView; today: string; /** Mở từ lời nhắc nghe lại: vào thẳng bước 6. */ review: boolean; next: { href: string; topic: string } | null };

/** Buổi luyện một bài nghe qua 6 bước. Chỉ bước 1 và lần nghe lại được máy chủ chấm; các bước khác để luyện. */
export function ListeningCoach({ view, today, review, next, listHref }: Props) {
  const player = useClipPlayer(view.audioUrl);
  const [clips, setClips] = useState(view.clips);
  const [schedule, setSchedule] = useState(view.schedule);
  const [step, setStep] = useState(review && view.clips ? 5 : 0);
  const [round, setRound] = useState(0);
  const isDue = (x: ListeningView["schedule"]) => Boolean(x?.due && x.due <= today);
  // Chốt lúc vào bước, để nộp xong vẫn còn bảng kết quả dù lịch đã dời sang ngày khác
  const [dueNow, setDueNow] = useState(() => isDue(view.schedule));
  const [hard, setHard] = useState<ReadonlySet<number>>(new Set());
  const [easy, setEasy] = useState<ReadonlySet<number>>(new Set());
  const [last, setLast] = useState<Submitted | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const go = (i: number, again = false) => {
    if (i === step && !again) return; // chạm nhầm bước đang học thì giữ nguyên phần đang làm
    player.stop();
    setStep(i);
    setDueNow(isDue(schedule));
    setRound((r) => r + 1);
    requestAnimationFrame(() => { top.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); });
  };
  const checked = (s: Submitted) => { setLast(s); setClips(s.check.clips); setSchedule(s.check.schedule); };
  const nextLine = schedule?.due ? <p>Hẹn em nghe lại bài này vào ngày {viDate(schedule.due)}.</p> : schedule ? <p>Em đã nghe lại đủ các lần của bài này.</p> : null;
  return (
    <div className="flex flex-col gap-5" data-testid="listening-coach">
      <ol className="grid grid-cols-3 gap-1.5 sm:grid-cols-6" aria-label="Sáu bước luyện nghe">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button type="button" onClick={() => go(i)} disabled={i > 0 && !clips} aria-current={i === step ? "step" : undefined} className={`flex h-full min-h-14 w-full flex-col items-center justify-center rounded-2xl border-2 px-1 py-1.5 text-center text-xs font-bold leading-tight disabled:cursor-not-allowed disabled:bg-nen disabled:text-ink-muted sm:text-sm ${i === step ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>
              <span className="tabular inline-flex items-center gap-1 font-semibold">{i > 0 && !clips && <Lock className="h-3 w-3" aria-hidden />}Bước {i + 1}</span>{s}
            </button>
          </li>
        ))}
      </ol>
      {!clips && <p className="text-sm text-ink-muted">Em nộp bài ở bước 1 thì các bước sau mới mở, vì từ bước 2 có lời bài nghe.</p>}
      {player.failed && <p role="alert" className="font-semibold text-error">Không phát được bài nghe. Em kiểm tra mạng rồi bấm nghe lại.</p>}
      <div ref={top} tabIndex={-1} className="outline-none">
        {step === 0 && (
          <ListeningTest key={round} view={view} player={player} onChecked={checked}
            summary={(c) => <p>{c.correct === c.total ? "Em nghe tốt lắm. Các bước sau giúp em nghe rõ từng từ." : "Sai cũng không sao, đây mới là nghe thử. Các bước sau giúp em nghe ra chỗ còn sót."}</p>}
            actions={() => <><button type="button" className="btn-quest" onClick={() => go(1)}>Sang bước Nghe kèm lời <ArrowRight className="h-5 w-5" aria-hidden /></button><button type="button" className="btn-ghost min-h-12" onClick={() => go(0, true)}>Làm lại</button></>} />
        )}
        {step === 1 && clips && <WithText clips={clips} player={player} answers={last && <AnswerReview view={view} last={last} />} onDone={() => go(2)} />}
        {step === 2 && clips && <WithoutText key={round} clips={clips} player={player} hard={hard} easy={easy} setMarks={(e, h) => { setEasy(e); setHard(h); }} onDone={() => go(3)} />}
        {step === 3 && clips && <Dictation key={round} clips={clips} player={player} hard={hard} onDone={() => go(4)} />}
        {step === 4 && clips && <Speeds player={player} onDone={() => go(5)} />}
        {step === 5 && clips && (
          dueNow ? (
            <div className="flex flex-col gap-4">
              <p>Hôm nay đến hạn nghe lại. Em nghe và trả lời lại từ đầu, không mở lời bài nghe.</p>
              <ListeningTest key={round} view={view} player={player} onChecked={checked}
                summary={(c) => <>{!isPass(c) && <p>Em xem lại lời bài nghe ở bước 2, rồi chép lại vài câu ở bước 4 nhé.</p>}{nextLine}</>}
                actions={(c) => <>{!isPass(c) && <button type="button" className="btn-quest" onClick={() => go(1)}>Xem lại lời bài nghe</button>}<Link href={listHref} className={isPass(c) ? "btn-quest" : "btn-ghost"}>Về danh sách bài nghe</Link></>} />
            </div>
          ) : (
            <Later listHref={listHref} due={Boolean(schedule?.due)} view={view} player={player} line={nextLine} next={next} />
          )
        )}
      </div>
    </div>
  );
}

function PlayButton({ player, id, label, children, onClick, quest = false }: { player: ClipPlayer; id: string; label?: string; children: React.ReactNode; onClick: () => void; quest?: boolean }) {
  const on = player.playing === id;
  return (
    <button type="button" className={quest ? "btn-quest" : "btn-ghost"} aria-label={label && `${on ? "Dừng" : "Nghe"} ${label}`} onClick={() => (on ? player.stop() : onClick())}>
      {on ? <Square className="h-4 w-4" aria-hidden /> : <Volume2 className="h-5 w-5" aria-hidden />} {on ? "Dừng" : children}
    </button>
  );
}

/** Câu đang phát trong bài, để tô theo giọng đọc. */
const clipAt = (clips: ListeningClip[], t: number) => clips.findLastIndex((c) => c.start <= t + 0.05);

/* ---------- Bước 2 ---------- */
function WithText({ clips, player, answers, onDone }: { clips: ListeningClip[]; player: ClipPlayer; answers: React.ReactNode; onDone: () => void }) {
  const [now, setNow] = useState(-1);
  const [popup, setPopup] = useState<{ word: string; name?: NameKind; rect: DOMRect } | null>(null);
  const turns = clips.flatMap((c, i) => (i === 0 || clips[i - 1].line !== c.line ? [{ line: c.line, speaker: c.speaker, from: i }] : []));
  return (
    <div className="flex flex-col gap-4">
      <p>Vừa nghe vừa nhìn lời. Chạm vào từ để tra nghĩa, bấm loa đầu câu để nghe riêng câu đó. Nghe từ dễ trước, từ khó sau.</p>
      <div className="flex flex-wrap gap-3"><PlayButton quest player={player} id="all" onClick={() => player.play("all", { onTime: (t) => setNow(clipAt(clips, t)), onStop: () => setNow(-1) })}>Nghe cả bài</PlayButton></div>
      {answers}
      <SoundNotes />
      <div className="card flex flex-col gap-4 p-4 sm:p-5" data-testid="listening-text">
        {turns.map((t, n) => (
          <div key={t.line}>
            <p className="text-sm font-bold text-aurora-blue" lang="en">{t.speaker}</p>
            {clips.slice(t.from, turns[n + 1]?.from).map((c, k) => {
              const i = t.from + k, on = player.playing === `c${i}` || (player.playing === "all" && now === i);
              return (
                <div key={i} className={`flex items-start gap-1 rounded-xl ${on ? "bg-[#DDEFEC]" : ""}`} data-testid="listening-line" data-on={on || undefined}>
                  <button type="button" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-ngoc-dam hover:bg-nen" aria-label={`Nghe câu ${i + 1}`} onClick={() => player.play(`c${i}`, { start: c.start, end: c.end })}><Volume2 className="h-5 w-5" aria-hidden /></button>
                  <p lang="en" className="py-2 text-lg leading-relaxed">
                    {c.text.split(" ").map((w, j) => {
                      const word = w.replace(/^\P{L}+|\P{L}+$/gu, "");
                      return <span key={j}>{word ? <button type="button" className="rounded px-0.5 hover:bg-amber-100" onClick={(e) => { player.stop(); setPopup({ word: lookupWord(word), name: nameKind(clips, i, j, lookupWord(word)), rect: e.currentTarget.getBoundingClientRect() }); }}>{w}</button> : w} </span>;
                    })}
                  </p>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <button type="button" className="btn-quest self-start" onClick={onDone}>Sang bước Nghe lại <ArrowRight className="h-5 w-5" aria-hidden /></button>
      {popup && <WordPopup key={`${popup.word} ${popup.name}`} word={popup.word} name={popup.name} anchor={popup.rect} onClose={() => setPopup(null)} />}
    </div>
  );
}

/* ---------- Bước 3 ---------- */
function WithoutText({ clips, player, hard, easy, setMarks, onDone }: { clips: ListeningClip[]; player: ClipPlayer; hard: ReadonlySet<number>; easy: ReadonlySet<number>; setMarks: (easy: ReadonlySet<number>, hard: ReadonlySet<number>) => void; onDone: () => void }) {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const put = (s: ReadonlySet<number>, i: number, on: boolean) => { const n = new Set(s); if (on) n.add(i); else n.delete(i); return n; };
  const mark = (i: number, ok: boolean) => setMarks(put(easy, i, ok), put(hard, i, !ok));
  return (
    <div className="flex flex-col gap-4">
      <p>Nghe cả bài khi không có lời. Sau đó nghe từng câu, tự nói lại câu đó rồi mới mở chữ để đối chiếu. Bước sau em chép tối đa {DICTATION_CLIPS} câu, ưu tiên câu chưa nghe ra.</p>
      <div className="flex flex-wrap items-center gap-3">
        <PlayButton quest player={player} id="all" onClick={() => player.play("all")}>Nghe cả bài</PlayButton>
        <span className="font-semibold tabular" role="status" data-testid="heard-count">Nghe ra {easy.size}, chưa ra {hard.size}, trong {clips.length} câu</span>
      </div>
      <ol className="card divide-y divide-ke px-3 sm:px-5">
        {clips.map((c, i) => (
          <li key={i} className="flex flex-col gap-2 py-3" data-testid="blind-line">
            <div className="flex flex-wrap items-center gap-2">
              <span className="min-w-14 text-sm font-bold text-ink-muted tabular">Câu {i + 1}</span>
              <PlayButton player={player} id={`c${i}`} label={`câu ${i + 1}`} onClick={() => player.play(`c${i}`, { start: c.start, end: c.end })}>Nghe</PlayButton>
              {!open.has(i) && <button type="button" className="btn-ghost" aria-label={`Hiện chữ câu ${i + 1}`} onClick={() => setOpen(put(open, i, true))}><Eye className="h-4 w-4" aria-hidden /> Hiện chữ</button>}
            </div>
            {open.has(i) && (
              <>
                <p lang="en" className="text-lg">{c.text}</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" aria-pressed={hard.has(i)} className={`inline-flex min-h-11 items-center gap-1.5 rounded-2xl border-2 px-3 text-sm font-bold ${hard.has(i) ? "border-error bg-error-container text-on-error-container" : "border-slate-300 bg-white"}`} onClick={() => mark(i, false)}><X className="h-4 w-4" aria-hidden /> Chưa nghe ra</button>
                  <button type="button" aria-pressed={easy.has(i)} className={`inline-flex min-h-11 items-center gap-1.5 rounded-2xl border-2 px-3 text-sm font-bold ${easy.has(i) ? "border-success bg-success-container text-on-success-container" : "border-slate-300 bg-white"}`} onClick={() => mark(i, true)}><Check className="h-4 w-4" aria-hidden /> Nghe ra rồi</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ol>
      <button type="button" className="btn-quest self-start" onClick={onDone}>Sang bước Chép, nói theo <ArrowRight className="h-5 w-5" aria-hidden /></button>
    </div>
  );
}

/* ---------- Bước 4 ---------- */
function Dictation({ clips, player, hard, onDone }: { clips: ListeningClip[]; player: ClipPlayer; hard: ReadonlySet<number>; onDone: () => void }) {
  const [queue] = useState(() => pickDictation(clips, hard));
  const [at, setAt] = useState(0);
  const [text, setText] = useState("");
  const [result, setResult] = useState<ReturnType<typeof checkClip> | null>(null);
  const input = useRef<HTMLTextAreaElement>(null), shown = useRef<HTMLDivElement>(null);
  const i = queue[at], c = clips[i];
  if (!c) return <div className="card flex flex-col items-start gap-3 p-5"><p className="font-headline text-lg font-bold">Em đã chép xong {queue.length} câu.</p><button type="button" className="btn-quest" onClick={onDone}>Sang bước Đổi tốc độ <ArrowRight className="h-5 w-5" aria-hidden /></button></div>;
  const names = namesIn(clips, i);
  const clear = () => { player.stop(); setText(""); setResult(null); requestAnimationFrame(() => input.current?.focus()); };
  const say = (rate: number) => player.play(`d${rate}`, { start: c.start, end: c.end, rate });
  return (
    <form className="flex flex-col gap-4" data-testid="listening-dictation" data-sentence={c.text} onSubmit={(e) => { e.preventDefault(); if (text.trim() && !result) { setResult(checkClip(c.text, text)); requestAnimationFrame(() => shown.current?.focus({ preventScroll: true })); } }}>
      <p>Bước quan trọng nhất: nghe thật kĩ rồi chép lại, nghe bao nhiêu lần cũng được. Số thì viết bằng chữ. Em nói lại câu đó vào micro lúc nào cũng được. <span className="font-semibold">Câu {at + 1}/{queue.length}.</span></p>
      {at === 0 && queue.length < DICTATION_CLIPS && <p className="text-sm text-ink-muted">Bài này ngắn nên chỉ có {queue.length} câu để chép.</p>}
      <div className="card flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap gap-3">
          <PlayButton quest player={player} id="d1" onClick={() => say(1)}>Nghe câu</PlayButton>
          <PlayButton player={player} id="d0.75" onClick={() => say(0.75)}>Nghe chậm</PlayButton>
        </div>
        {names.length > 0 && !result && <p className="text-sm">Tên riêng trong câu: <strong lang="en">{names.join(", ")}</strong></p>}
        {result ? (
          <div ref={shown} tabIndex={-1} className="flex flex-col gap-2 outline-none">
            <p className="font-headline font-bold">{result.correct ? "Em chép đúng cả câu." : result.words.every((w) => w.ok) ? "Em chép thừa từ. Câu đúng là:" : "Từ tô đỏ là từ em thiếu hoặc chép sai:"}</p>
            <p lang="en" className="text-lg">{result.words.map((x, k) => <span key={k}><span className={x.ok ? "" : "rounded bg-error-container px-1 font-bold text-on-error-container"}>{x.text}</span> </span>)}</p>
            {!result.correct && <p>Em viết: <span lang="en">{text}</span></p>}
          </div>
        ) : (
          <>
            <textarea ref={input} rows={2} className="field" lang="en" aria-label="Câu em nghe được" value={text} maxLength={400} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" />
            <button type="submit" className="btn-quest self-start" disabled={!text.trim()}>Kiểm tra</button>
          </>
        )}
      </div>
      <SayAlong key={i} player={player} onListen={() => player.play("say", { start: c.start, end: c.end })} />
      {result && (
        <div className="flex flex-wrap gap-3">
          {!result.correct && <button type="button" className="btn-ghost min-h-12" onClick={clear}>Chép lại</button>}
          <button type="button" className="btn-quest" onClick={() => { clear(); setAt(at + 1); }}>Tiếp</button>
        </div>
      )}
    </form>
  );
}

const MAX_RECORD_MS = 20_000;

/** Nói theo rồi tự nghe lại giọng mình. Bản ghi chỉ nằm trên máy, không gửi lên web và không chấm điểm. */
function SayAlong({ player, onListen }: { player: ClipPlayer; onListen: () => void }) {
  const handle = useRef<RecorderHandle | null>(null);
  const alive = useRef(true);
  const voice = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<"idle" | "starting" | "recording">("idle");
  const [live, setLive] = useState({ seconds: 0, level: 0 });
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { alive.current = true; return () => { alive.current = false; handle.current?.cancel(); }; }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  useEffect(() => {
    if (state !== "recording") return;
    const from = performance.now();
    const t = setInterval(() => setLive({ seconds: Math.floor((performance.now() - from) / 1000), level: Math.min(1, (handle.current?.level() ?? 0) * 2.5) }), 150);
    return () => clearInterval(t);
  }, [state]);

  async function finish() {
    const h = handle.current;
    handle.current = null;
    if (!h) return;
    try {
      const r = await h.stop();
      const empty = r.wav.length <= 44; // chỉ có phần đầu file, dừng quá nhanh nên chưa thu được gì
      if (alive.current && !empty) setUrl(r.url); else URL.revokeObjectURL(r.url);
      if (alive.current && empty) setError("Em dừng nhanh quá nên chưa ghi được tiếng. Em thử lại nhé.");
    } catch {
      if (alive.current) setError("Không ghi được tiếng. Em thử lại nhé.");
    }
    if (alive.current) setState("idle");
  }
  // Không để hai tiếng chồng nhau: bấm nghe câu thì dừng giọng của em, đang ghi thì dừng ghi
  const onPlaying = useEffectEvent(() => { voice.current?.pause(); void finish(); });
  useEffect(() => { if (player.playing) onPlaying(); }, [player.playing]);
  async function record() {
    player.stop();
    voice.current?.pause();
    setError(null);
    setUrl(null);
    setLive({ seconds: 0, level: 0 });
    setState("starting");
    try {
      const h = await startRecording(MAX_RECORD_MS, () => void finish());
      if (!alive.current) return h.cancel();
      player.stop(); // trong lúc chờ mở micro, em có thể đã bấm nghe câu
      handle.current = h;
      setState("recording");
    } catch (e) {
      if (!alive.current) return;
      setError(e instanceof RecorderError ? e.message : "Không bật được micro. Em thử lại nhé.");
      setState("idle");
    }
  }
  return (
    <section aria-label="Nói theo" className="card flex flex-col gap-3 p-4 sm:p-5" data-testid="say-along">
      <p><strong>Nói theo:</strong> nghe câu, rồi bấm micro và nói to giống giọng đọc, chú ý từ nhấn và chỗ nối. Ghi xong, em nghe lại để so với mẫu. Bản ghi chỉ ở trên máy em.</p>
      <div className="flex flex-wrap items-center gap-3">
        {state === "recording" ? (
          <button type="button" className="inline-flex min-h-12 items-center gap-2 rounded-2xl border-2 border-error bg-error-container px-5 font-bold text-on-error-container" onClick={() => void finish()}><Square className="h-4 w-4" aria-hidden /> Dừng ghi</button>
        ) : (
          <button type="button" className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-cham px-5 font-bold text-white disabled:opacity-60" disabled={state === "starting"} onClick={() => void record()}><Mic className="h-5 w-5" aria-hidden /> {state === "starting" ? "Đang bật micro" : url ? "Ghi lại" : "Ghi giọng em"}</button>
        )}
        <button type="button" className="btn-ghost min-h-12" disabled={state !== "idle"} onClick={() => (player.playing === "say" ? player.stop() : onListen())}>{player.playing === "say" ? <Square className="h-4 w-4" aria-hidden /> : <Volume2 className="h-5 w-5" aria-hidden />} {player.playing === "say" ? "Dừng" : "Nghe mẫu"}</button>
      </div>
      {state === "recording" && (
        <div className="flex max-w-sm items-center gap-3" data-testid="mic-live">
          <span className="font-semibold tabular">{live.seconds}/{MAX_RECORD_MS / 1000} giây</span>
          <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200" aria-hidden><span className="block h-full rounded-full bg-error" style={{ width: `${Math.round(live.level * 100)}%` }} /></span>
        </div>
      )}
      <p role="status" className="sr-only">{state === "recording" ? "Đang ghi âm" : url ? "Đã ghi xong" : ""}</p>
      {url && <div className="flex flex-col gap-1"><span className="text-sm font-semibold">Giọng của em</span><audio ref={voice} controls src={url} onPlay={() => player.stop()} className="h-11 w-full max-w-sm" aria-label="Giọng của em" data-testid="my-voice" /></div>}
      {error && <p role="alert" className="text-sm font-semibold text-error">{error}</p>}
    </section>
  );
}

/* ---------- Bước 5 ---------- */
function Speeds({ player, onDone }: { player: ClipPlayer; onDone: () => void }) {
  const [done, setDone] = useState<ReadonlySet<number>>(new Set());
  return (
    <div className="flex flex-col gap-4">
      <p>Nghe cả bài, không mở lời, từ chậm đến tốc độ của bài thi. Mỗi lần nghe, em cố bắt các từ mang nghĩa: ai, làm gì, ở đâu, khi nào, bao nhiêu.</p>
      <ul className="card divide-y divide-ke px-4 sm:px-5">
        {LISTEN_SPEEDS.map((s) => (
          <li key={s.rate} className="flex items-center gap-3 py-3" data-testid="speed-row">
            <span className="w-16 shrink-0 font-headline text-lg font-bold tabular">{s.label}</span>
            <span className="min-w-0 flex-1 text-sm">{s.note}{done.has(s.rate) && <span className="flex items-center gap-1 font-bold text-on-success-container"><Check className="h-4 w-4" aria-hidden /> Đã nghe hết</span>}</span>
            <PlayButton player={player} id={`s${s.rate}`} label={`tốc độ ${s.label}`} onClick={() => player.play(`s${s.rate}`, { rate: s.rate, onStop: (ok) => { if (ok) setDone((d) => new Set(d).add(s.rate)); } })}>Nghe</PlayButton>
          </li>
        ))}
      </ul>
      <button type="button" className="btn-quest self-start" onClick={onDone}>Sang bước Nghe cách ngày <ArrowRight className="h-5 w-5" aria-hidden /></button>
    </div>
  );
}

/* ---------- Bước 6 khi chưa đến hạn ---------- */
function Later({ due, view, player, line, next, listHref }: { listHref: string; due: boolean; view: ListeningView; player: ClipPlayer; line: React.ReactNode; next: Props["next"] }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="card flex flex-col gap-3 p-4 sm:p-5" data-testid="listening-later">
        <div className="font-headline text-lg font-bold">{line}</div>
        <p>{due && "Đến ngày đó, trang Luyện nghe sẽ nhắc em. "}Nghe lại cách ngày nhớ lâu hơn nghe liền nhiều lần trong một buổi.</p>
        <p>Nghe chủ động: mỗi lần nghe, em tự kể lại nội dung chính bằng một, hai câu tiếng Anh. Để tiếng chạy trong lúc làm việc khác thì ít tác dụng.</p>
        <div className="flex flex-wrap gap-3">
          <PlayButton player={player} id="all" onClick={() => player.play("all")}>Nghe cả bài</PlayButton>
          <a href={view.audioUrl} download={`${view.id}.mp3`} className="btn-ghost"><Download className="h-5 w-5" aria-hidden /> Tải về máy để nghe</a>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {next && <Link href={next.href} prefetch={false} className="btn-quest"><Headphones className="h-5 w-5" aria-hidden /> Bài tiếp theo</Link>}
        <Link href={listHref} className="btn-ghost min-h-12">Danh sách bài nghe</Link>
      </div>
    </div>
  );
}
