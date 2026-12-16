"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { stateAt, timeline, type Timeline, type WordTimings } from "@/lib/word-timing";

/**
 * KARAOKE DÙNG CHUNG (truyện, bài nghe, hội thoại, luyện nói) – v0.8.8.
 *
 * Văn bản đánh dấu: mỗi từ có `data-word="<chỉ số>"`, mỗi câu `data-sentence="<chỉ số>"`, vùng chứa có class `karaoke`.
 * Trạng thái ghi thẳng vào DOM bằng thuộc tính (`data-k="done|current"`, `data-k-active`) thay vì render lại React
 * mỗi lần đổi từ → mượt trên máy cấu hình thấp; màu do CSS (globals.css, mục .karaoke) đảm nhận,
 * không đổi kích thước chữ → không xô lệch bố cục.
 */
export type KaraokeState = { current: number; passed: number; sentence: number };

export class KaraokeDom {
  private words: (HTMLElement | undefined)[] = [];
  private sentences: (HTMLElement | undefined)[] = [];
  private state: KaraokeState = { current: -1, passed: -1, sentence: -1 };

  constructor(root: HTMLElement, private onSentence?: (i: number) => void) {
    root.querySelectorAll<HTMLElement>("[data-word]").forEach((el) => (this.words[Number(el.dataset.word)] = el));
    root.querySelectorAll<HTMLElement>("[data-sentence]").forEach((el) => (this.sentences[Number(el.dataset.sentence)] = el));
  }

  get value() {
    return this.state;
  }

  set(next: KaraokeState) {
    const prev = this.state;
    if (prev.current === next.current && prev.passed === next.passed && prev.sentence === next.sentence) return;
    // Từ đã đọc: (−∞, passed) – chỉ cập nhật đoạn thay đổi (tua tới/lùi)
    if (next.passed !== prev.passed) {
      const lo = Math.min(prev.passed, next.passed);
      const hi = Math.max(prev.passed, next.passed);
      for (let i = Math.max(0, lo); i <= hi; i++) {
        const el = this.words[i];
        if (!el) continue;
        if (i < next.passed || (i === next.passed && next.current !== i)) el.dataset.k = "done";
        else delete el.dataset.k;
      }
    }
    if (prev.current >= 0 && prev.current !== next.current) {
      const el = this.words[prev.current];
      if (el) {
        if (prev.current <= next.passed) el.dataset.k = "done";
        else delete el.dataset.k;
      }
    }
    if (next.current >= 0) {
      const el = this.words[next.current];
      if (el) el.dataset.k = "current";
    } else if (next.passed >= 0) {
      const el = this.words[next.passed];
      if (el) el.dataset.k = "done";
    }
    if (prev.sentence !== next.sentence) {
      if (prev.sentence >= 0) delete this.sentences[prev.sentence]?.dataset.kActive;
      if (next.sentence >= 0) {
        const el = this.sentences[next.sentence];
        if (el) el.dataset.kActive = "true";
        this.onSentence?.(next.sentence);
      }
    }
    this.state = next;
  }

  reset() {
    this.set({ current: -1, passed: -1, sentence: -1 });
    this.words.forEach((el) => el && delete el.dataset.k);
  }
}

/** Cuộn câu đang đọc vào giữa màn hình nếu nó đã ra ngoài vùng nhìn thấy (trừ thanh điều khiển dính phía trên). */
export function keepInView(el: Element | null | undefined, topOffset = 140) {
  if (!el || typeof window === "undefined") return;
  const r = el.getBoundingClientRect();
  if (r.top >= topOffset && r.bottom <= window.innerHeight - 24) return;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
}

/**
 * Đồng bộ theo audio: mỗi khung hình đọc `audio.currentTime` (thời gian của audio – tự đúng khi tạm dừng,
 * tua, phát lại, đổi tốc độ) → tra mốc thời gian đã lưu → cập nhật DOM. Không dùng `timeupdate` (chỉ ~4 lần/giây).
 */
export function useAudioKaraoke(opts: {
  audio: React.RefObject<HTMLAudioElement | null>;
  root: React.RefObject<HTMLElement | null>;
  timings: WordTimings | null;
  /** Gọi mỗi khung hình (ms của audio) – vd. dừng ở cuối câu khi nghe từng câu. */
  onFrame?: (tMs: number) => void;
  onSentence?: (i: number) => void;
}) {
  const { audio, root, timings } = opts;
  const domRef = useRef<KaraokeDom | null>(null);
  const tlRef = useRef<Timeline | null>(null);
  const frameRef = useRef(opts.onFrame);
  const sentRef = useRef(opts.onSentence);
  useLayoutEffect(() => {
    frameRef.current = opts.onFrame;
    sentRef.current = opts.onSentence;
  });

  useEffect(() => {
    const a = audio.current;
    const r = root.current;
    if (!a || !r || !timings) return;
    tlRef.current = timeline(timings);
    const dom = new KaraokeDom(r, (i) => sentRef.current?.(i));
    domRef.current = dom;
    let raf = 0;
    const update = () => {
      const t = a.currentTime * 1000;
      dom.set(stateAt(tlRef.current!, t, timings.granularity));
      frameRef.current?.(t);
    };
    const loop = () => {
      update();
      if (!a.paused && !a.ended) raf = requestAnimationFrame(loop);
    };
    const onPlay = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    const onStop = () => {
      cancelAnimationFrame(raf);
      update();
    };
    a.addEventListener("play", onPlay);
    a.addEventListener("playing", onPlay);
    a.addEventListener("pause", onStop);
    a.addEventListener("seeked", onStop);
    a.addEventListener("ended", onStop);
    if (!a.paused) onPlay();
    return () => {
      cancelAnimationFrame(raf);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("playing", onPlay);
      a.removeEventListener("pause", onStop);
      a.removeEventListener("seeked", onStop);
      a.removeEventListener("ended", onStop);
      dom.reset();
      domRef.current = null;
    };
  }, [audio, root, timings]);

  return domRef;
}
