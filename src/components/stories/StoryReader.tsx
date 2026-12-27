"use client";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, Mic, RotateCcw, Headphones, Info, Languages, AudioLines, Repeat, SlidersHorizontal } from "lucide-react";
import { parseStory, wordIndexAtChar } from "@/lib/story-text";
import type { WordTimings } from "@/lib/word-timing";
import { createProgressQueue, type ProgressQueue, type QueueStatus } from "@/lib/progress-queue";
import { KaraokeDom, keepInView, useAudioKaraoke } from "@/components/learning/karaoke";
import { PlaybackRatePicker } from "@/components/learning/PlaybackRate";
import { GAP_OPTIONS, REPEAT_OPTIONS, useLearnerPrefs } from "@/components/learning/prefs";
import dynamic from "next/dynamic";
import { audioUrl, getPack, isOutdated, savePack } from "@/lib/offline-packs";
import { SENTENCE_SPLIT_VERSION } from "@/lib/story-text";

/*
 * v0.8.11 – mạng yếu: các bảng chỉ mở khi học sinh bấm (tra từ, luyện đọc, đọc nhại, ghi âm) được tải RIÊNG, sau khi trang
 * đã dùng được. Ngay khi trang tải xong, máy tải sẵn chúng ở chế độ nền (preloadPanels) → bộ đệm ứng dụng giữ lại để học khi mất mạng.
 */
const loadShadowing = () => import("@/components/learning/ShadowingPlayer").then((m) => m.ShadowingPlayer);
const loadPractice = () => import("@/components/pronunciation/PronunciationPractice").then((m) => m.PronunciationPractice);
const loadPopup = () => import("./WordPopup").then((m) => m.WordPopup);
const loadReadAloud = () => import("./ReadAloudPanel").then((m) => m.ReadAloudPanel);
const ShadowingPlayer = dynamic(loadShadowing, { ssr: false });
const PronunciationPractice = dynamic(loadPractice, { ssr: false });
const WordPopup = dynamic(loadPopup, { ssr: false });
const ReadAloudPanel = dynamic(loadReadAloud, { ssr: false });
function preloadPanels() {
  const run = () => void Promise.all([loadShadowing(), loadPractice(), loadPopup(), loadReadAloud()]).catch(() => undefined);
  const idle = (cb: () => void) => ("requestIdleCallback" in window ? window.requestIdleCallback(cb, { timeout: 3000 }) : setTimeout(cb, 1500));
  if (document.readyState === "complete") idle(run);
  else window.addEventListener("load", () => idle(run), { once: true });
}

export type ReaderSync = { mode: "word" | "sentence" | "none"; timings: WordTimings | null; source: string | null; note: string | null };
export type ReaderTranslation = { index: number; textVi: string; status: "DRAFT" | "APPROVED" };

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
  /** Mốc thời gian từng từ đã lưu cho audio (v0.8.8). */
  sync?: ReaderSync;
  translations?: ReaderTranslation[];
  /** Đọc ngoại tuyến từ học liệu đã tải (PWA): ẩn ghi âm/luyện nói (cần mạng). */
  offline?: boolean;
  /** Không có tài khoản để ghi tiến độ (đọc ngoại tuyến khi chưa đăng nhập trên máy này). */
  noTracking?: boolean;
  /** Mã phiên bản audio (đường dẫn audio có ?v=…) – không bao giờ phát nhầm audio cũ với mốc chữ chạy mới. */
  audioVersion?: string | null;
  /** Mã phiên bản nội dung (trực tuyến) – so với bản đã tải trên máy để nhắc cập nhật. */
  contentVersion?: string | null;
};

const noop = () => () => {};
const EMPTY_SYNC: ReaderSync = { mode: "none", timings: null, source: null, note: null };
type Seg = { resolve: (r: "ended" | "stopped") => void } | null;

export function StoryReader({ slug, userId, body, hasAudio, initialRead, initialListened = [], ai, sync = EMPTY_SYNC, translations = [], offline = false, noTracking = false, audioVersion = null, contentVersion = null }: Props) {
  const story = useMemo(() => parseStory(body), [body]);
  const ttsSupported = useSyncExternalStore(noop, () => "speechSynthesis" in window, () => null);
  // Tùy chọn cá nhân (tốc độ, chế độ nghe, lặp, nghỉ, tô màu, bản dịch) – ghi nhớ theo tài khoản trên máy
  const [prefs, setPrefs] = useLearnerPrefs(userId);
  const { rate, trMode } = prefs;
  const setRate = (r: number) => setPrefs({ rate: r });
  const setTrMode = (m: typeof trMode) => setPrefs({ trMode: m });
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [seqInfo, setSeqInfo] = useState<string | null>(null);
  const [openTr, setOpenTr] = useState<Set<number>>(() => new Set());
  const [playing, setPlaying] = useState(false);
  const [noBoundary, setNoBoundary] = useState(false);
  const [read, setRead] = useState<Set<number>>(() => new Set(initialRead));
  const [listened, setListened] = useState<Set<number>>(() => new Set(initialListened));
  const [syncStatus, setSyncStatus] = useState<QueueStatus>({ pending: 0, state: "idle", message: null, notice: null });
  const [popup, setPopup] = useState<{ word: string; index: number; sentence: number; rect: DOMRect } | null>(null);
  const [practice, setPractice] = useState<{ sentence: number; word?: number } | null>(null);
  const [shadow, setShadow] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);
  const ttsRef = useRef<{ cancelled: boolean }>({ cancelled: true });
  const segRef = useRef<Seg>(null);
  const stopAtRef = useRef<number | null>(null);
  const currentSentenceRef = useRef(-1);
  const rateRef = useRef(rate);
  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);
  useEffect(() => {
    if (!offline) preloadPanels();
  }, [offline]);

  const trByIndex = useMemo(() => new Map(translations.map((t) => [t.index, t])), [translations]);
  const timed = hasAudio && sync.timings ? sync.timings : null;
  const audioUntimed = hasAudio && !timed;

  // ---------- Truyện đã tải về máy có bản mới hơn trên máy chủ? → nhắc cập nhật ----------
  const [outdated, setOutdated] = useState<"no" | "yes" | "updating" | "done" | "error">("no");
  useEffect(() => {
    if (offline || !contentVersion) return;
    let alive = true;
    void getPack(slug).then((p) => alive && isOutdated(p, contentVersion) && setOutdated("yes"));
    return () => {
      alive = false;
    };
  }, [slug, contentVersion, offline]);
  const updatePack = async () => {
    setOutdated("updating");
    try {
      await savePack(slug);
      setOutdated("done");
    } catch {
      setOutdated("error");
    }
  };

  // ---------- Hàng đợi tiến độ: lưu tạm IndexedDB → gửi máy chủ → tự gửi lại khi có mạng ----------
  const queueRef = useRef<ProgressQueue | null>(null);
  useEffect(() => {
    const q = createProgressQueue({ userId });
    queueRef.current = q;
    const off = q.subscribe(setSyncStatus);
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
  const track = useCallback((i: Parameters<ProgressQueue["enqueue"]>[0]) => (noTracking ? undefined : void queueRef.current?.enqueue(i)), [noTracking]);

  const readRef = useRef<Set<number>>(new Set(initialRead));
  const listenedRef = useRef<Set<number>>(new Set(initialListened));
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

  const onSentence = useCallback((i: number) => {
    currentSentenceRef.current = i;
    keepInView(articleRef.current?.querySelector(`[data-sentence="${i}"]`));
  }, []);

  const finishSegment = useCallback((r: "ended" | "stopped") => {
    const s = segRef.current;
    segRef.current = null;
    stopAtRef.current = null;
    s?.resolve(r);
  }, []);

  // ---------- Chế độ 1: audio có mốc thời gian THẬT → karaoke theo audio.currentTime ----------
  // "Đã nghe" một câu: phần thực sự phát trong khoảng thời gian của câu ≥ 60% (tua qua không tính)
  const playedRef = useRef<Map<number, number>>(new Map());
  const lastFrameRef = useRef<number | null>(null);
  const onFrame = useCallback(
    (tMs: number) => {
      const a = audioRef.current;
      const last = lastFrameRef.current;
      lastFrameRef.current = a && !a.paused ? tMs : null;
      if (timed && last !== null && tMs > last && tMs - last < 300) {
        const si = currentSentenceRef.current;
        const span = si >= 0 ? timed.sentences[si] : null;
        if (span && tMs >= span.startMs && tMs <= span.endMs + 300) {
          const v = (playedRef.current.get(si) ?? 0) + (tMs - last);
          playedRef.current.set(si, v);
          if (v >= 0.6 * (span.endMs - span.startMs)) markListened(si);
        }
      }
      // Nghe từng câu: dừng ở cuối câu
      if (stopAtRef.current !== null && tMs >= stopAtRef.current && a && !a.paused) {
        a.pause();
        finishSegment("ended");
      }
    },
    [finishSegment, markListened, timed],
  );
  useAudioKaraoke({ audio: audioRef, root: articleRef, timings: timed, onFrame, onSentence });

  // ---------- Chế độ 2: audio CHƯA có mốc → phát bình thường, không tô sáng; nghe hết ≥ 90% mới tính đã nghe ----------
  const untimedPlayedRef = useRef({ last: 0, total: 0 });
  const onUntimedTime = useCallback(() => {
    const a = audioRef.current;
    if (!a || !audioUntimed) return;
    const st = untimedPlayedRef.current;
    const d = a.currentTime - st.last;
    if (d > 0 && d < 1.5 && !a.seeking) st.total += d;
    st.last = a.currentTime;
    if (a.duration && st.total >= 0.9 * a.duration) story.sentences.forEach((s) => markListened(s.index));
  }, [audioUntimed, markListened, story]);

  useEffect(() => {
    const a = audioRef.current;
    if (a) a.playbackRate = rate;
  }, [rate]);

  // ---------- Chế độ 3: giọng máy của thiết bị – tô từng từ CHỈ theo sự kiện boundary thật ----------
  const ttsDomRef = useRef<KaraokeDom | null>(null);
  useEffect(() => {
    if (hasAudio || !articleRef.current) return;
    const dom = new KaraokeDom(articleRef.current, onSentence);
    ttsDomRef.current = dom;
    return () => {
      dom.reset();
      ttsDomRef.current = null;
    };
  }, [hasAudio, onSentence]);
  const ttsDomFor = useCallback(() => {
    // Audio chưa có mốc: "Nghe câu" dùng giọng máy → cần bộ tô sáng riêng cho lần đó
    if (!ttsDomRef.current && articleRef.current) ttsDomRef.current = new KaraokeDom(articleRef.current, onSentence);
    return ttsDomRef.current;
  }, [onSentence]);

  const stopTts = useCallback(() => {
    ttsRef.current.cancelled = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const pickVoice = useCallback(() => {
    const vs = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
    // Giọng cài sẵn trên máy (localService) thường báo vị trí từng từ; giọng mạng thường không
    return vs.find((v) => v.localService && /en[-_]GB/i.test(v.lang)) ?? vs.find((v) => v.localService) ?? vs.find((v) => /en[-_]GB/i.test(v.lang)) ?? vs[0];
  }, []);

  /** Đọc bằng giọng máy từ câu `start`; only = chỉ đọc 1 câu. Trả về khi đọc xong / bị dừng. */
  const speakFrom = useCallback(
    (start: number, only = false): Promise<"ended" | "stopped"> =>
      new Promise((resolve) => {
        stopTts();
        const synth = window.speechSynthesis;
        const state = { cancelled: false };
        ttsRef.current = state;
        const voice = pickVoice();
        const dom = ttsDomFor();
        const speakOne = (i: number) => {
          if (state.cancelled) return resolve("stopped");
          const s = story.sentences[i];
          if (!s || (only && i !== start)) {
            setPlaying(false);
            return resolve("ended");
          }
          dom?.set({ current: -1, passed: s.startWord - 1, sentence: i });
          const u = new SpeechSynthesisUtterance(s.text);
          u.lang = voice?.lang ?? "en-GB";
          u.rate = rateRef.current;
          if (voice) u.voice = voice;
          let gotBoundary = false;
          u.onboundary = (e) => {
            if (state.cancelled || (e.name && e.name !== "word")) return;
            gotBoundary = true;
            const w = wordIndexAtChar(s, e.charIndex);
            dom?.set({ current: w, passed: w, sentence: i });
          };
          u.onend = () => {
            if (state.cancelled) return resolve("stopped");
            if (!gotBoundary) setNoBoundary(true); // thiết bị không báo vị trí từ → chỉ tô theo câu (không ước lượng)
            dom?.set({ current: -1, passed: s.startWord + s.words.length - 1, sentence: i });
            markListened(i);
            speakOne(i + 1);
          };
          u.onerror = () => {
            if (!state.cancelled) setPlaying(false);
            resolve("stopped");
          };
          synth.speak(u);
        };
        setPlaying(true);
        speakOne(start);
      }),
    [markListened, pickVoice, stopTts, story, ttsDomFor],
  );

  // ---------- Chế độ "nghe từng câu": lặp N lần, nghỉ giữa câu theo lựa chọn của học sinh ----------
  const seqRef = useRef(0);
  const [seqRunning, setSeqRunning] = useState(false);
  const prefsRef = useRef(prefs);
  useEffect(() => {
    prefsRef.current = prefs;
  });

  /** Dừng mọi thứ đang phát (audio, giọng máy, đoạn câu đang nghe, chuỗi nghe từng câu). */
  const stopAll = useCallback(() => {
    seqRef.current++;
    setSeqRunning(false);
    setSeqInfo(null);
    if (audioRef.current && !audioRef.current.paused) audioRef.current.pause();
    stopTts();
    setPlaying(false);
    finishSegment("stopped");
  }, [finishSegment, stopTts]);

  /** Nghe một câu (dùng cho nút “Nghe câu” và luyện đọc nhại). */
  const playSentence = useCallback(
    (i: number): Promise<"ended" | "stopped"> => {
      finishSegment("stopped");
      const span = timed?.sentences[i];
      const a = audioRef.current;
      if (a && span) {
        stopTts();
        return new Promise((resolve) => {
          segRef.current = { resolve };
          stopAtRef.current = span.endMs + 150;
          a.currentTime = Math.max(0, span.startMs - 80) / 1000;
          void a.play().catch(() => finishSegment("stopped"));
        });
      }
      if (a && !a.paused) a.pause();
      if (ttsSupported === false) return Promise.resolve("stopped");
      return speakFrom(i, true);
    },
    [finishSegment, speakFrom, stopTts, timed, ttsSupported],
  );

  const runSentenceMode = useCallback(
    async (start: number) => {
      const run = ++seqRef.current;
      const alive = () => run === seqRef.current;
      setSeqRunning(true);
      const total = story.sentences.length;
      try {
        for (let i = start; i < total; i++) {
          for (let k = 1; ; k++) {
            const { repeat, gapSec } = prefsRef.current; // đổi lựa chọn giữa chừng → áp dụng ngay
            if (k > repeat) break;
            setSeqInfo(`Câu ${i + 1}/${total} • lần ${k}/${repeat}`);
            const r = await playSentence(i);
            if (!alive() || r === "stopped") return;
            const gap = Math.max(gapSec * 1000, k < repeat ? 400 : 0);
            if (gap && i < total - 1 + (k < repeat ? 1 : 0)) {
              setSeqInfo(`Câu ${i + 1}/${total} • nghỉ ${gapSec} giây`);
              await new Promise((res) => setTimeout(res, gap));
              if (!alive()) return;
            }
          }
        }
      } finally {
        if (alive()) {
          setSeqRunning(false);
          setSeqInfo(null);
        }
      }
    },
    [playSentence, story],
  );

  // Đổi tốc độ khi giọng máy đang đọc → đọc lại câu hiện tại với tốc độ mới
  const prevRate = useRef(rate);
  useEffect(() => {
    if (prevRate.current === rate) return;
    prevRate.current = rate;
    if (!hasAudio && playing && shadow === null && !seqRunning) void speakFrom(Math.max(0, currentSentenceRef.current));
  }, [rate, hasAudio, playing, shadow, seqRunning, speakFrom]);

  // ---------- Ghi nhận mở truyện + thời gian đọc thực tế ----------
  useEffect(() => {
    track({ slug, kind: "open" });
    let lastInput = Date.now();
    const bump = () => (lastInput = Date.now());
    const evts = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    evts.forEach((e) => window.addEventListener(e, bump, { passive: true }));
    const timer = setInterval(() => {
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

  // Đã XEM: câu hiển thị trên màn hình ≥ 2,5 giây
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

  // “Xem trong truyện” từ bài tập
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

  useEffect(() => () => stopTts(), [stopTts]);

  function toggle() {
    if (prefs.listenMode === "sentence") {
      if (seqRunning) stopAll();
      else void runSentenceMode(Math.max(0, currentSentenceRef.current));
      return;
    }
    if (hasAudio) {
      const a = audioRef.current;
      if (!a) return;
      finishSegment("stopped"); // phát liên tục (không dừng ở cuối câu)
      if (a.paused) void a.play();
      else a.pause();
      return;
    }
    if (playing) {
      stopTts(); // Tạm dừng giọng máy: tiếp tục sẽ đọc lại từ đầu câu đang đọc
      setPlaying(false);
    } else void speakFrom(Math.max(0, currentSentenceRef.current));
  }

  /** Nghe lại câu đang/vừa đọc (1 lần). */
  function replaySentence() {
    const i = Math.max(0, currentSentenceRef.current);
    stopAll();
    void playSentence(i);
  }

  function restart() {
    stopAll();
    currentSentenceRef.current = -1;
    if (hasAudio && audioRef.current) audioRef.current.currentTime = 0;
    ttsDomRef.current?.reset();
  }

  // Chưa tải xong mã điều khiển (mạng yếu): khóa nút để không có lần bấm "mất tác dụng"
  const ready = ttsSupported !== null;
  const canPlay = ready && (hasAudio || ttsSupported !== false);
  const busyPlaying = playing || seqRunning;
  const pct = Math.round((read.size / story.sentences.length) * 100);
  const syncNote =
    syncStatus.state === "offline" || syncStatus.state === "session" || syncStatus.state === "error"
      ? syncStatus.message
      : syncStatus.pending > 0
        ? `Đang lưu ${syncStatus.pending} mục tiến độ…`
        : null;

  // Chế độ đồng bộ đang dùng – nói rõ giới hạn, không giả lập độ chính xác từng từ
  const mode = timed ? (timed.granularity === "word" ? "word" : "sentence") : audioUntimed ? "none" : noBoundary ? "sentence" : "device";
  const modeLabel =
    mode === "word"
      ? `Chữ chạy theo từng từ (mốc thời gian thật${sync.source === "azure-tts" ? " – Azure TTS" : " – căn theo audio"})`
      : mode === "sentence"
        ? hasAudio
          ? "Tô sáng theo câu"
          : "Giọng máy • tô sáng theo câu"
        : mode === "none"
          ? "Audio giọng đọc • chưa tô sáng theo lời đọc"
          : "Giọng máy của thiết bị • chữ chạy theo vị trí từ giọng máy báo";
  const modeNote =
    mode === "sentence" && !hasAudio
      ? "Giọng máy trên thiết bị này không báo vị trí từng từ, nên chỉ tô sáng theo câu."
      : mode === "sentence"
        ? sync.note ?? "Chưa có mốc thời gian từng từ cho audio này – tô sáng theo câu."
        : mode === "none"
          ? `${sync.note ?? "Audio chưa được căn mốc thời gian."} Chưa tô sáng theo lời đọc; nút “Nghe câu” dùng giọng máy của thiết bị.`
          : null;
  const hasTr = translations.length > 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Thanh điều khiển: gọn trên điện thoại (tùy chọn nằm trong “Tùy chọn”), đầy đủ trên máy tính */}
      <div className="sticky top-14 z-20 flex flex-col gap-2 rounded-2xl border border-teal-100 bg-white/95 p-2.5 shadow-sm sm:top-16 sm:p-3" data-testid="reader-controls" data-ready={ready ? "true" : "false"}>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={toggle} disabled={!canPlay} className="btn-primary min-h-11 px-4 py-2 text-sm" data-testid="play-toggle" aria-label={busyPlaying ? "Tạm dừng" : "Nghe đọc truyện"}>
            {busyPlaying ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
            {busyPlaying ? "Tạm dừng" : prefs.listenMode === "sentence" ? "Nghe từng câu" : "Nghe đọc"}
          </button>
          <button type="button" onClick={replaySentence} disabled={!canPlay} className="btn-ghost min-h-11 px-3 py-2 text-xs" data-testid="replay-sentence" aria-label="Nghe lại câu">
            <Repeat className="h-4 w-4" aria-hidden /> <span className="hidden min-[380px]:inline">Nghe lại câu</span>
          </button>
          <button type="button" onClick={restart} disabled={!ready} className="btn-ghost min-h-11 px-3 py-2 text-xs" aria-label="Đọc lại từ đầu" data-testid="restart"><RotateCcw className="h-4 w-4" aria-hidden /></button>
          <button type="button" onClick={() => setOptionsOpen((o) => !o)} disabled={!ready} aria-expanded={optionsOpen} aria-controls="reader-options" className="btn-ghost min-h-11 px-3 py-2 text-xs sm:hidden" data-testid="options-toggle">
            <SlidersHorizontal className="h-4 w-4" aria-hidden /> Tùy chọn
          </button>
          {seqInfo && <span role="status" className="text-xs font-semibold text-aurora-teal" data-testid="seq-info">{seqInfo}</span>}
          <div className="ml-auto flex items-center gap-2 text-xs font-semibold text-ink-muted" data-testid="read-progress">
            <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-100 sm:w-24"><div className="h-full bg-aurora-teal" style={{ width: `${pct}%` }} /></div>
            Đã xem {read.size}/{story.sentences.length} câu{listened.size ? ` • đã nghe ${listened.size}` : ""}
          </div>
        </div>
        <div id="reader-options" className={`${optionsOpen ? "flex" : "hidden"} flex-col gap-2 border-t border-slate-100 pt-2 text-xs sm:flex sm:flex-row sm:flex-wrap sm:items-center`} data-testid="reader-options">
          <div role="group" aria-label="Chế độ nghe" className="flex overflow-hidden rounded-lg border border-slate-200 font-bold">
            {([["story", "Toàn bài"], ["sentence", "Từng câu"]] as const).map(([m, label]) => (
              <button key={m} type="button" aria-pressed={prefs.listenMode === m} data-testid={`listen-${m}`} onClick={() => { stopAll(); setPrefs({ listenMode: m }); }}
                className={`min-h-9 px-3 py-1.5 ${prefs.listenMode === m ? "bg-aurora-teal text-white" : "bg-white text-ink-muted"}`}>{label}</button>
            ))}
          </div>
          {prefs.listenMode === "sentence" && (
            <>
              <label className="flex items-center gap-1.5 font-semibold text-ink-muted">Lặp lại
                <select value={prefs.repeat} onChange={(e) => setPrefs({ repeat: Number(e.target.value) as typeof prefs.repeat })} className="min-h-9 rounded-lg border border-slate-200 bg-white px-2 py-1 text-ink" data-testid="repeat-select">
                  {REPEAT_OPTIONS.map((n) => <option key={n} value={n}>{n} lần</option>)}
                </select>
              </label>
              <label className="flex items-center gap-1.5 font-semibold text-ink-muted">Nghỉ giữa câu
                <select value={prefs.gapSec} onChange={(e) => setPrefs({ gapSec: Number(e.target.value) as typeof prefs.gapSec })} className="min-h-9 rounded-lg border border-slate-200 bg-white px-2 py-1 text-ink" data-testid="gap-select">
                  {GAP_OPTIONS.map((n) => <option key={n} value={n}>{n === 0 ? "Không nghỉ" : `${n} giây`}</option>)}
                </select>
              </label>
            </>
          )}
          <div className="flex items-center gap-1.5"><span className="font-semibold text-ink-muted">Tốc độ</span><PlaybackRatePicker rate={rate} onChange={setRate} /></div>
          <label className="flex min-h-9 items-center gap-1.5 font-semibold text-ink-muted">
            <input type="checkbox" checked={prefs.highlight} onChange={(e) => setPrefs({ highlight: e.target.checked })} data-testid="highlight-toggle" /> Đổi màu chữ theo giọng đọc
          </label>
          <button type="button" onClick={() => { stopAll(); setShadow(Math.max(0, currentSentenceRef.current)); }} disabled={!canPlay} className="btn-ghost min-h-9 self-start px-3 py-1.5 text-xs" data-testid="start-shadowing">
            <AudioLines className="h-4 w-4" aria-hidden /> Luyện đọc nhại
          </button>
          <span className="chip border border-slate-200 bg-slate-50 text-[11px] text-ink-muted" data-testid="sync-mode" data-mode={mode}>
            <Headphones className="h-3.5 w-3.5" aria-hidden /> {modeLabel}
          </span>
        </div>
        {modeNote && <p className="text-xs text-amber-700" data-testid="sync-note">{modeNote}</p>}
        {syncStatus.notice && <p role="status" className="text-xs font-semibold text-amber-700" data-testid="progress-notice">{syncStatus.notice}</p>}
        {syncNote && (
          <p role="status" className={`text-xs font-semibold ${syncStatus.state === "idle" || syncStatus.state === "syncing" ? "text-ink-muted" : "text-amber-700"}`} data-testid="progress-sync" data-state={syncStatus.state}>
            {syncNote}
          </p>
        )}
        {hasAudio && (
          <audio
            ref={audioRef}
            src={audioUrl(slug, audioVersion)}
            preload="metadata"
            className="h-10 w-full"
            controls
            data-testid="story-audio"
            onLoadedMetadata={(e) => (e.currentTarget.playbackRate = rateRef.current)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onSeeking={() => (lastFrameRef.current = null)}
            onTimeUpdate={onUntimedTime}
            onEnded={() => {
              setPlaying(false);
              finishSegment("ended");
            }}
          >
            <track kind="captions" />
          </audio>
        )}
      </div>
      {ready && !canPlay && <p className="text-xs text-error">Trình duyệt này không có giọng đọc. Em vẫn có thể đọc, tra từ và ghi âm.</p>}
      {outdated !== "no" && (
        <p role="status" className="flex flex-wrap items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900" data-testid="pack-outdated" data-state={outdated}>
          {outdated === "done"
            ? "Đã cập nhật bản trên máy – học ngoại tuyến sẽ dùng giọng đọc và nội dung mới."
            : outdated === "error"
              ? "Chưa cập nhật được bản trên máy – thử lại khi mạng ổn định."
              : "Truyện này đã tải về máy nhưng giáo viên vừa cập nhật (giọng đọc, chữ chạy hoặc bản dịch). Bản trên máy đã cũ."}
          {(outdated === "yes" || outdated === "error") && (
            <button type="button" onClick={() => void updatePack()} className="btn-ghost min-h-9 px-3 py-1 text-xs" data-testid="update-pack-inline">Cập nhật bản trên máy</button>
          )}
          {outdated === "updating" && <span>Đang cập nhật…</span>}
        </p>
      )}
      {offline && <p className="rounded-xl bg-sky-50 px-3 py-2 text-xs text-sky-900" data-testid="offline-reader-note">Đang đọc học liệu đã tải về máy. Tiến độ được lưu trên máy và tự gửi khi có mạng. Ghi âm và bài tập cần có mạng.</p>}

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <p className="flex flex-1 items-start gap-2 text-ink-muted"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> Chạm vào một từ để tra nghĩa. Cuối mỗi câu: nghe câu{offline ? "" : ", luyện nói"}{hasTr ? ", dịch tiếng Việt" : ""}.</p>
        {hasTr ? (
          <div role="group" aria-label="Hiển thị bản dịch" className="flex flex-wrap overflow-hidden rounded-lg border border-slate-200 font-bold">
            {([["en", "Chỉ tiếng Anh"], ["on-demand", "Dịch từng câu"], ["bilingual", "Song ngữ"]] as const).map(([m, label]) => (
              <button key={m} type="button" onClick={() => setTrMode(m)} aria-pressed={trMode === m} data-testid={`tr-mode-${m}`}
                className={`min-h-9 px-2.5 py-1.5 ${trMode === m ? "bg-aurora-teal text-white" : "bg-white text-ink-muted hover:bg-slate-50"}`}>
                {label}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-ink-muted" data-testid="no-translation">Truyện chưa có bản dịch tiếng Việt đã duyệt.</span>
        )}
      </div>

      {/* Nội dung truyện */}
      <article ref={articleRef} id="story-text" className={`${prefs.highlight ? "karaoke" : "karaoke-off"} flex scroll-mt-40 flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 text-lg leading-[2.1] sm:p-8 sm:text-xl`} lang="en" data-testid="story-text" data-highlight={prefs.highlight ? "on" : "off"}>
        {story.paragraphs.map((para, pi) => (
          <p key={pi}>
            {para.map((s) => {
              const tr = trByIndex.get(s.index);
              const showTr = Boolean(tr) && (trMode === "bilingual" || (trMode === "on-demand" && openTr.has(s.index)));
              return (
                <span key={s.index} data-sentence={s.index} data-flash={flash === s.index ? "true" : undefined} className={`rounded-md ${flash === s.index ? "bg-amber-100 ring-2 ring-amber-300" : ""}`}>
                  {s.tokens.map((t, ti) =>
                    t.word ? (
                      <button key={ti} type="button" data-word={t.wordIndex}
                        onClick={(e) => setPopup({ word: t.text, index: t.wordIndex, sentence: s.index, rect: e.currentTarget.getBoundingClientRect() })}
                        className="rounded-sm px-px hover:bg-teal-100">
                        {t.text}
                      </button>
                    ) : (
                      <span key={ti}>{t.text}</span>
                    ),
                  )}
                  <span className="inline-flex translate-y-[-2px] gap-0.5 align-middle">
                    <button type="button" onClick={() => void playSentence(s.index)} disabled={!canPlay} aria-label={`Nghe câu ${s.index + 1}`} data-testid="play-sentence"
                      className="grid h-6 w-6 place-items-center rounded-full text-slate-400 hover:bg-teal-50 hover:text-aurora-teal disabled:opacity-30">
                      <Play className="h-3.5 w-3.5" aria-hidden />
                    </button>
                    {!offline && <button type="button" onClick={() => setPractice({ sentence: s.index })} aria-label={`Luyện nói câu ${s.index + 1}`} data-testid="practice-sentence"
                      className={`grid h-6 w-6 place-items-center rounded-full hover:bg-orange-50 hover:text-accent-orange ${read.has(s.index) ? "text-aurora-teal" : "text-slate-400"}`}>
                      <Mic className="h-3.5 w-3.5" aria-hidden />
                    </button>}
                    {tr && trMode === "on-demand" && (
                      <button type="button" aria-label={`Dịch câu ${s.index + 1}`} aria-expanded={openTr.has(s.index)} data-testid="translate-sentence"
                        onClick={() => setOpenTr((o) => { const n = new Set(o); if (n.has(s.index)) n.delete(s.index); else n.add(s.index); return n; })}
                        className={`rounded-full p-1 hover:bg-violet-50 hover:text-aurora-violet ${openTr.has(s.index) ? "text-aurora-violet" : "text-slate-400"}`}>
                        <Languages className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    )}
                  </span>{" "}
                  {showTr && tr && (
                    <span className="mb-2 mt-0.5 block rounded-lg bg-violet-50/70 px-3 py-1 text-base leading-relaxed text-slate-700" lang="vi" data-testid="translation" data-for={s.index}>
                      {tr.textVi}
                      {tr.status !== "APPROVED" && <span className="ml-2 text-[11px] font-semibold text-ink-muted">(bản dịch tham khảo – chưa được giáo viên duyệt)</span>}
                    </span>
                  )}
                </span>
              );
            })}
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
          stopPlayback={stopAll}
        />
      )}
      {shadow !== null && (
        <ShadowingPlayer
          items={story.sentences.map((s) => ({ index: s.index, text: s.text }))}
          start={shadow}
          play={playSentence}
          stop={stopAll}
          note={mode === "none" ? "Audio truyện chưa có mốc thời gian – câu mẫu được đọc bằng giọng máy của thiết bị." : null}
          defaultRepeats={Math.max(2, prefs.repeat)}
          onSentenceChange={(i) => keepInView(articleRef.current?.querySelector(`[data-sentence="${i}"]`))}
          onClose={() => setShadow(null)}
          practice={(i) => {
            if (offline) return <p className="rounded-xl bg-sky-50 px-3 py-2 text-xs text-sky-900">Em đọc theo thành tiếng nhé. Ghi âm và chấm phát âm cần có mạng.</p>;
            const s = story.sentences[i];
            return (
              <PronunciationPractice
                key={i}
                target={s.text}
                words={s.words}
                ai={ai}
                endpoints={{
                  record: `/api/v1/stories/${slug}/recordings`,
                  extraFields: { sentenceIndex: String(i), split: String(SENTENCE_SPLIT_VERSION) },
                  retry: (id) => `/api/v1/recordings/${id}/assess`,
                  audio: (id) => `/api/v1/recordings/${id}/audio`,
                  remove: (id) => `/api/v1/recordings/${id}`,
                }}
                onBeforeRecord={stopAll}
              />
            );
          }}
        />
      )}
    </div>
  );
}
