"use client";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, Mic, RotateCcw, Headphones, Info } from "lucide-react";
import { estimateWordTimes, parseStory, wordAt, wordIndexAtChar, type Sentence } from "@/lib/story-text";
import { createProgressQueue, type ProgressQueue, type QueueStatus } from "@/lib/progress-queue";
import { WordPopup } from "./WordPopup";
import { ReadAloudPanel } from "./ReadAloudPanel";

type Props = {
  slug: string;
  /** Tài khoản đang đọc – hàng đợi tiến độ lưu tạm được tách theo tài khoản. */
  userId: string;
  body: string;
  hasAudio: boolean;
  /** Câu đã xem (hiển thị trên màn hình). */
  initialRead: number[];
  /** Câu đã nghe đọc mẫu. */
  initialListened?: number[];
  ai: { configured: boolean; message: string };
};

const RATES = [0.8, 1, 1.2] as const;
const noop = () => () => {};

export function StoryReader({ slug, userId, body, hasAudio, initialRead, initialListened = [], ai }: Props) {
  const story = useMemo(() => parseStory(body), [body]);
  const ttsSupported = useSyncExternalStore(noop, () => "speechSynthesis" in window, () => null);
  const [rate, setRate] = useState<(typeof RATES)[number]>(1);
  const [playing, setPlaying] = useState(false);
  const [word, setWord] = useState(-1);
  const [sentence, setSentence] = useState(-1);
  const [read, setRead] = useState<Set<number>>(() => new Set(initialRead));
  const [listened, setListened] = useState<Set<number>>(() => new Set(initialListened));
  const [sync, setSync] = useState<QueueStatus>({ pending: 0, state: "idle", message: null, notice: null });
  const [popup, setPopup] = useState<{ word: string; index: number; sentence: number; rect: DOMRect } | null>(null);
  const [practice, setPractice] = useState<{ sentence: number; word?: number } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timesRef = useRef<number[]>([]);
  const rafRef = useRef<number>(0);
  const ttsRef = useRef<{ cancelled: boolean; timer?: ReturnType<typeof setInterval> }>({ cancelled: true });

  const sentenceOfWord = useCallback((w: number) => story.sentences.findIndex((s) => w >= s.startWord && w < s.startWord + s.words.length), [story]);

  // Hàng đợi tiến độ: lưu tạm IndexedDB → gửi máy chủ → tự gửi lại khi có mạng (không nuốt lỗi)
  const queueRef = useRef<ProgressQueue | null>(null);
  useEffect(() => {
    const q = createProgressQueue({ userId });
    queueRef.current = q;
    const off = q.subscribe(setSync);
    void q.refreshPending().then(() => q.flush());
    const retry = () => void q.flush();
    window.addEventListener("online", retry);
    const onVisible = () => document.visibilityState === "visible" && retry();
    document.addEventListener("visibilitychange", onVisible);
    const t = setInterval(retry, 30_000);
    return () => {
      off();
      clearInterval(t);
      window.removeEventListener("online", retry);
      document.removeEventListener("visibilitychange", onVisible);
      queueRef.current = null;
    };
  }, [userId]);
  const track = useCallback((i: Parameters<ProgressQueue["enqueue"]>[0]) => void queueRef.current?.enqueue(i), []);

  const readRef = useRef<Set<number>>(new Set(initialRead));
  const listenedRef = useRef<Set<number>>(new Set(initialListened));
  const sentenceRef = useRef(-1);
  /** Câu đã XEM trên màn hình (chỉ là dấu hiệu, không phải bằng chứng đã đọc). */
  const markRead = useCallback(
    (i: number) => {
      if (i < 0 || readRef.current.has(i)) return;
      readRef.current.add(i);
      setRead(new Set(readRef.current));
      track({ slug, kind: "view", sentence: i });
    },
    [slug, track],
  );
  /** Câu đã NGHE đọc mẫu trọn vẹn. */
  const markListened = useCallback(
    (i: number) => {
      if (i < 0 || listenedRef.current.has(i)) return;
      listenedRef.current.add(i);
      setListened(new Set(listenedRef.current));
      track({ slug, kind: "listen", sentence: i });
    },
    [slug, track],
  );
  // Audio giáo viên: chỉ tính "đã nghe" khi phần đã phát của câu ≥ 60% độ dài câu (tua qua không tính)
  const sentenceStartRef = useRef<number | null>(null);
  const sentenceDuration = useCallback(
    (si: number) => {
      const s = story.sentences[si];
      const t = timesRef.current;
      if (!s || !t.length) return 0;
      const start = t[s.startWord] ?? 0;
      const end = t[s.startWord + s.words.length] ?? audioRef.current?.duration ?? start;
      return Math.max(0, end - start);
    },
    [story],
  );
  const finishSentence = useCallback(
    (si: number, at: number) => {
      const from = sentenceStartRef.current;
      if (si >= 0 && from !== null && at - from >= 0.6 * sentenceDuration(si)) markListened(si);
    },
    [markListened, sentenceDuration],
  );

  // ---------- Chế độ 1: file audio của giáo viên (mốc thời gian ước lượng) ----------
  const tick = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    const w = wordAt(timesRef.current, a.currentTime);
    setWord(w);
    const si = w >= 0 ? sentenceOfWord(w) : -1;
    if (si !== sentenceRef.current) {
      if (si > sentenceRef.current) finishSentence(sentenceRef.current, a.currentTime);
      sentenceStartRef.current = si >= 0 ? a.currentTime : null;
    }
    sentenceRef.current = si;
    setSentence(si);
  }, [finishSentence, sentenceOfWord]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.playbackRate = rate;
  }, [rate]);

  // ---------- Chế độ 2: giọng máy của trình duyệt, đọc từng câu ----------
  const stopTts = useCallback(() => {
    ttsRef.current.cancelled = true;
    if (ttsRef.current.timer) clearInterval(ttsRef.current.timer);
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const speakFrom = useCallback(
    (start: number, only = false) => {
      stopTts();
      const synth = window.speechSynthesis;
      const state = { cancelled: false } as { cancelled: boolean; timer?: ReturnType<typeof setInterval> };
      ttsRef.current = state;
      const voice = synth.getVoices().find((v) => v.lang === "en-GB") ?? synth.getVoices().find((v) => v.lang.startsWith("en"));
      const speakOne = (i: number) => {
        if (state.cancelled) return;
        const s: Sentence | undefined = story.sentences[i];
        if (!s || (only && i !== start)) {
          setPlaying(false);
          setWord(-1);
          setSentence(-1);
          return;
        }
        setSentence(i);
        setWord(s.startWord);
        const u = new SpeechSynthesisUtterance(s.text);
        u.lang = "en-GB";
        u.rate = rate;
        if (voice) u.voice = voice;
        let gotBoundary = false;
        // Một số giọng không phát sự kiện boundary → chạy chữ theo ước lượng
        const perWordMs = (s.text.length / s.words.length) * (75 / rate);
        let fallbackWord = s.startWord;
        if (state.timer) clearInterval(state.timer);
        state.timer = setInterval(() => {
          if (gotBoundary || state.cancelled) return;
          fallbackWord = Math.min(fallbackWord + 1, s.startWord + s.words.length - 1);
          setWord(fallbackWord);
        }, perWordMs);
        u.onboundary = (e) => {
          if (e.name && e.name !== "word") return;
          gotBoundary = true;
          setWord(wordIndexAtChar(s, e.charIndex));
        };
        u.onend = () => {
          if (state.timer) clearInterval(state.timer);
          if (state.cancelled) return;
          markListened(i);
          speakOne(i + 1);
        };
        u.onerror = () => {
          if (state.timer) clearInterval(state.timer);
          if (!state.cancelled) setPlaying(false);
        };
        synth.speak(u);
      };
      setPlaying(true);
      speakOne(start);
    },
    [markListened, rate, stopTts, story],
  );

  // Ghi nhận mở truyện + thời gian đọc thực tế (chỉ khi trang đang hiển thị và học sinh có thao tác trong 2 phút gần nhất)
  useEffect(() => {
    track({ slug, kind: "open" });
    let lastInput = Date.now();
    const bump = () => (lastInput = Date.now());
    const evts = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    evts.forEach((e) => window.addEventListener(e, bump, { passive: true }));
    const timer = setInterval(() => {
      // Chỉ tính khi trang hiển thị VÀ (có thao tác trong 2 phút HOẶC đang thật sự phát đọc mẫu).
      // Truyện không có audio: audioRef.current = null → KHÔNG được coi là "đang phát" (lỗi v0.8.4).
      const a = audioRef.current;
      const audioPlaying = a !== null && !a.paused && !a.ended;
      const ttsSpeaking = typeof window.speechSynthesis !== "undefined" && window.speechSynthesis.speaking;
      const active = document.visibilityState === "visible" && (Date.now() - lastInput < 120_000 || audioPlaying || ttsSpeaking);
      if (active) track({ slug, kind: "seconds", seconds: 30 });
    }, 30_000);
    return () => {
      clearInterval(timer);
      evts.forEach((e) => window.removeEventListener(e, bump));
    };
  }, [slug, track]);

  // Đã XEM: câu hiển thị trên màn hình ≥ 2,5 giây – chỉ là dấu hiệu đã xem nội dung, không phải bằng chứng đã đọc
  // (giáo viên xem thêm thời gian đọc thực tế, nghe đọc mẫu, ghi âm, bài tập)
  const articleRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = articleRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const timers = new Map<number, ReturnType<typeof setTimeout>>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = Number((e.target as HTMLElement).dataset.sentence);
          if (e.isIntersecting && e.intersectionRatio >= 0.9) {
            if (!timers.has(i)) timers.set(i, setTimeout(() => markRead(i), 2500));
          } else {
            clearTimeout(timers.get(i));
            timers.delete(i);
          }
        }
      },
      { threshold: [0, 0.9] },
    );
    el.querySelectorAll("[data-sentence]").forEach((n) => io.observe(n));
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [markRead]);

  // “Xem trong truyện”: bài tập gửi sự kiện kèm câu dẫn chứng → cuộn tới và làm nổi bật câu đó
  const [flash, setFlash] = useState<number | null>(null);
  useEffect(() => {
    const norm = (t: string) => t.replace(/[“”"]/g, "").replace(/[‘’']/g, "'").replace(/^…/, "").replace(/\s+/g, " ").trim().toLowerCase();
    const onShow = (ev: Event) => {
      const text = norm((ev as CustomEvent<string>).detail ?? "");
      if (!text) return;
      const head = text.slice(0, 40);
      const hit = story.sentences.find((x) => norm(x.text).includes(head) || text.includes(norm(x.text)));
      if (!hit) return;
      const node = articleRef.current?.querySelector(`[data-sentence="${hit.index}"]`);
      node?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
      setFlash(hit.index);
      setTimeout(() => setFlash(null), 3500);
    };
    window.addEventListener("edulingua:show-evidence", onShow);
    return () => window.removeEventListener("edulingua:show-evidence", onShow);
  }, [story]);

  useEffect(() => () => {
    stopTts();
    cancelAnimationFrame(rafRef.current);
  }, [stopTts]);

  function toggle() {
    if (hasAudio) {
      const a = audioRef.current;
      if (!a) return;
      if (a.paused) void a.play();
      else a.pause();
      return;
    }
    if (playing) {
      stopTts();
      setPlaying(false);
    } else speakFrom(sentence >= 0 ? sentence : 0);
  }

  function playSentence(i: number) {
    if (hasAudio) {
      const a = audioRef.current;
      if (!a || !timesRef.current.length) return;
      a.currentTime = timesRef.current[story.sentences[i].startWord] ?? 0;
      void a.play();
    } else speakFrom(i);
  }

  function restart() {
    if (hasAudio && audioRef.current) {
      audioRef.current.currentTime = 0;
      setWord(-1);
      setSentence(-1);
    } else {
      stopTts();
      setPlaying(false);
      setWord(-1);
      setSentence(-1);
    }
  }

  const canPlay = hasAudio || ttsSupported !== false;
  const pct = Math.round((read.size / story.sentences.length) * 100);
  const syncNote =
    sync.state === "offline" || sync.state === "session" || sync.state === "error"
      ? sync.message
      : sync.pending > 0
        ? `Đang lưu ${sync.pending} mục tiến độ…`
        : null;

  return (
    <div className="flex flex-col gap-4">
      {/* Thanh điều khiển */}
      <div className="sticky top-16 z-20 flex flex-wrap items-center gap-3 rounded-2xl border border-teal-100 bg-white/95 p-3 shadow-sm" data-testid="reader-controls">
        <button type="button" onClick={toggle} disabled={!canPlay} className="btn-primary px-4 py-2 text-sm" data-testid="play-toggle" aria-label={playing ? "Tạm dừng" : "Nghe đọc truyện"}>
          {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          {playing ? "Tạm dừng" : "Nghe đọc"}
        </button>
        <button type="button" onClick={restart} className="btn-ghost px-3 py-2 text-xs" aria-label="Đọc lại từ đầu"><RotateCcw className="h-4 w-4" aria-hidden /></button>
        <div role="group" aria-label="Tốc độ đọc" className="flex overflow-hidden rounded-lg border border-slate-200 text-xs font-bold">
          {RATES.map((r) => (
            <button key={r} type="button" onClick={() => setRate(r)} aria-pressed={rate === r}
              className={`px-2.5 py-1.5 ${rate === r ? "bg-aurora-teal text-white" : "bg-white text-ink-muted hover:bg-slate-50"}`}>
              {r.toFixed(1)}x
            </button>
          ))}
        </div>
        <span className="chip border border-slate-200 bg-slate-50 text-[11px] text-ink-muted" data-testid="voice-source">
          <Headphones className="h-3.5 w-3.5" aria-hidden />
          {hasAudio ? "Audio giọng đọc mẫu • chữ chạy theo ước lượng" : "Giọng máy của trình duyệt"}
        </span>
        <div className="ml-auto flex items-center gap-2 text-xs font-semibold text-ink-muted" data-testid="read-progress">
          <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-aurora-teal" style={{ width: `${pct}%` }} /></div>
          Đã xem {read.size}/{story.sentences.length} câu{listened.size ? ` • đã nghe ${listened.size}` : ""}
        </div>
        {sync.notice && (
          <p role="status" className="w-full text-xs font-semibold text-amber-700" data-testid="progress-notice">{sync.notice}</p>
        )}
        {syncNote && (
          <p role="status" className={`w-full text-xs font-semibold ${sync.state === "idle" || sync.state === "syncing" ? "text-ink-muted" : "text-amber-700"}`} data-testid="progress-sync" data-state={sync.state}>
            {syncNote}
          </p>
        )}
        {hasAudio && (
          <audio
            ref={audioRef}
            src={`/api/v1/stories/${slug}/audio`}
            preload="metadata"
            className="w-full"
            controls
            onLoadedMetadata={(e) => {
              timesRef.current = estimateWordTimes(story.sentences, e.currentTarget.duration || 0);
              e.currentTarget.playbackRate = rate;
            }}
            onPlay={() => {
              setPlaying(true);
              const loop = () => {
                tick();
                if (audioRef.current && !audioRef.current.paused) rafRef.current = requestAnimationFrame(loop);
              };
              rafRef.current = requestAnimationFrame(loop);
            }}
            onPause={() => setPlaying(false)}
            onSeeking={() => (sentenceStartRef.current = null)}
            onSeeked={() => {
              tick();
              if (audioRef.current) sentenceStartRef.current = audioRef.current.currentTime;
            }}
            onEnded={() => {
              setPlaying(false);
              finishSentence(sentenceRef.current, audioRef.current?.duration ?? 0);
              sentenceRef.current = -1;
              setWord(-1);
              setSentence(-1);
            }}
          >
            <track kind="captions" />
          </audio>
        )}
      </div>
      {!canPlay && <p className="text-xs text-error">Trình duyệt này không có giọng đọc. Em vẫn có thể đọc, tra từ và ghi âm.</p>}

      <p className="flex items-start gap-2 text-xs text-ink-muted"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> Chạm vào một từ để tra nghĩa. Bấm biểu tượng micro cuối mỗi câu để luyện đọc và sửa phát âm.</p>

      {/* Nội dung truyện */}
      <article ref={articleRef} id="story-text" className="flex scroll-mt-40 flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 text-lg leading-[2.1] sm:p-8 sm:text-xl" lang="en" data-testid="story-text">
        {story.paragraphs.map((para, pi) => (
          <p key={pi}>
            {para.map((s) => (
              <span key={s.index} data-sentence={s.index} data-flash={flash === s.index ? "true" : undefined} className={`rounded-md transition-colors duration-500 ${flash === s.index ? "bg-amber-100 ring-2 ring-amber-300" : sentence === s.index ? "bg-teal-50" : ""}`}>
                {s.tokens.map((t, ti) =>
                  t.word ? (
                    <button
                      key={ti}
                      type="button"
                      data-word={t.wordIndex}
                      aria-current={word === t.wordIndex ? "true" : undefined}
                      onClick={(e) => setPopup({ word: t.text, index: t.wordIndex, sentence: s.index, rect: e.currentTarget.getBoundingClientRect() })}
                      className={`rounded-sm px-px transition-colors motion-reduce:transition-none ${word === t.wordIndex ? "bg-amber-300 text-slate-950" : "hover:bg-teal-100"}`}
                    >
                      {t.text}
                    </button>
                  ) : (
                    <span key={ti}>{t.text}</span>
                  ),
                )}
                <span className="inline-flex translate-y-[-2px] gap-0.5 align-middle">
                  <button type="button" onClick={() => playSentence(s.index)} disabled={!canPlay} aria-label={`Nghe câu ${s.index + 1}`}
                    className="rounded-full p-1 text-slate-300 hover:bg-teal-50 hover:text-aurora-teal disabled:opacity-30">
                    <Play className="h-3.5 w-3.5" aria-hidden />
                  </button>
                  <button type="button" onClick={() => setPractice({ sentence: s.index })} aria-label={`Luyện đọc câu ${s.index + 1}`} data-testid="practice-sentence"
                    className={`rounded-full p-1 hover:bg-orange-50 hover:text-accent-orange ${read.has(s.index) ? "text-aurora-teal" : "text-slate-300"}`}>
                    <Mic className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </span>{" "}
              </span>
            ))}
          </p>
        ))}
      </article>

      {popup && (
        <WordPopup
          word={popup.word}
          anchor={popup.rect}
          onClose={() => setPopup(null)}
          onPractice={() => {
            setPractice({ sentence: popup.sentence, word: popup.index });
            setPopup(null);
          }}
        />
      )}
      {practice && (
        <ReadAloudPanel
          key={`${practice.sentence}-${practice.word ?? "s"}`}
          slug={slug}
          sentence={story.sentences[practice.sentence]}
          wordIndex={practice.word}
          ai={ai}
          onClose={() => setPractice(null)}
          onPracticeWord={(w) => setPractice({ sentence: practice.sentence, word: w })}
          onRecorded={() => undefined /* bản ghi được tính riêng ở "Đã luyện đọc thành tiếng" (máy chủ) */}
          stopPlayback={() => {
            if (hasAudio) audioRef.current?.pause();
            else {
              stopTts();
              setPlaying(false);
            }
          }}
        />
      )}
    </div>
  );
}
