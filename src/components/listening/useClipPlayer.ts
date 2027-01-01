"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type PlayOptions = {
  start?: number; end?: number; rate?: number;
  onTime?: (t: number) => void;
  /** `done` false: máy tự dừng giữa chừng (cuộc gọi, rút tai nghe); `at` là chỗ dừng. */
  onStop?: (done: boolean, at: number) => void;
};

/** Phát cả bài hoặc đúng một câu trong file nghe, đổi được tốc độ mà không méo giọng. Mỗi lúc chỉ phát một thứ. */
export function useClipPlayer(url: string) {
  const el = useRef<HTMLAudioElement | null>(null);
  const run = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [playing, setPlaying] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const stop = useCallback(() => {
    run.current++;
    clearTimeout(timer.current);
    el.current?.pause();
    setPlaying(null);
  }, []);

  useEffect(() => () => {
    run.current++;
    clearTimeout(timer.current);
    el.current?.pause();
  }, []);

  const play = useCallback((id: string, { start = 0, end, rate = 1, onTime, onStop }: PlayOptions = {}) => {
    stop();
    const me = run.current;
    const a = (el.current ??= new Audio());
    if (!a.src || a.error) a.src = url;
    const finish = (done: boolean) => {
      if (me !== run.current) return;
      const at = a.currentTime;
      stop();
      onStop?.(done, at);
    };
    a.onended = () => finish(true);
    // Sự kiện pause của lượt phát trước có thể tới muộn, lúc đó máy đã phát tiếp (a.paused là false) thì bỏ qua
    a.onpause = () => { if (a.paused && !a.ended) finish(false); };
    a.onerror = () => {
      if (me !== run.current) return;
      setFailed(true);
      finish(false);
    };
    a.defaultPlaybackRate = rate;
    a.playbackRate = rate;
    a.currentTime = start;
    // Một số trình duyệt bỏ qua chỗ tua đặt trước khi tải xong phần đầu file
    a.onloadedmetadata = () => { if (me === run.current && Math.abs(a.currentTime - start) > 0.3) a.currentTime = start; };
    setFailed(false);
    setPlaying(id);
    const tick = () => {
      if (me !== run.current) return;
      if (a.readyState < 1) { timer.current = setTimeout(tick, 60); return; }
      onTime?.(a.currentTime);
      if (end !== undefined && a.currentTime >= end) return finish(true);
      const left = end === undefined ? Infinity : ((end - a.currentTime) / rate) * 1000;
      timer.current = setTimeout(tick, Math.min(120, Math.max(10, left)));
    };
    a.play().then(tick, () => {
      if (me !== run.current) return;
      setFailed(true);
      finish(false);
    });
  }, [stop, url]);

  return { playing, failed, play, stop };
}
export type ClipPlayer = ReturnType<typeof useClipPlayer>;
