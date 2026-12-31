"use client";
import { useRef, useState } from "react";
import { Headphones, Pause, Play, RotateCcw, SkipBack } from "lucide-react";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Bài nghe khi trình chiếu: giáo viên phát, tạm dừng, nghe lại tùy ý, không tính lượt (khác với bài thi của học sinh). */
export function PresenterAudio({ src, large }: { src: string; large: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [failed, setFailed] = useState(false);

  // Chỉ báo lỗi khi giáo viên đã bấm phát, không báo khi trang mới tải sẵn thông tin file
  const started = useRef(false);

  const play = async (from?: number) => {
    const el = audio.current!;
    started.current = true;
    setFailed(false);
    if (el.error) {
      // Tải lại file sau khi mạng hỏng, rồi nghe tiếp từ chỗ dừng
      const at = from ?? (el.currentTime || time);
      el.load();
      el.currentTime = at;
    }
    try {
      await el.play();
    } catch (e) {
      // Bấm tạm dừng khi file đang tải thì trình duyệt báo AbortError, không phải lỗi
      if (!(e instanceof DOMException && e.name === "AbortError")) setFailed(true);
    }
  };
  const jump = (to: number) => {
    const el = audio.current!;
    el.currentTime = Math.max(0, to);
    setTime(el.currentTime);
  };

  return (
    <div className={`mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-nen p-3 ${large ? "text-xl" : "text-base"}`} data-testid="present-audio">
      <Headphones className="h-6 w-6 text-ngoc-dam" aria-hidden />
      <button type="button" onClick={() => (playing ? audio.current!.pause() : void play())} className="btn-primary min-h-12" data-testid="present-audio-toggle">
        {playing ? <Pause className="h-5 w-5" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />} {playing ? "Tạm dừng" : time > 0 ? "Nghe tiếp" : "Phát bài nghe"}
      </button>
      <button type="button" onClick={() => jump(audio.current!.currentTime - 10)} disabled={time === 0} className="btn-ghost min-h-12" data-testid="present-audio-back">
        <SkipBack className="h-5 w-5" aria-hidden /> Lùi 10 giây
      </button>
      <button type="button" onClick={() => { jump(0); void play(0); }} disabled={time === 0} className="btn-ghost min-h-12" data-testid="present-audio-restart">
        <RotateCcw className="h-5 w-5" aria-hidden /> Nghe từ đầu
      </button>
      <span className="font-bold tabular-nums" data-testid="present-audio-time">{clock(time)}{length > 0 && ` / ${clock(length)}`}</span>
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        className="hidden"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); jump(0); }}
        onTimeUpdate={(e) => {
          setTime(e.currentTarget.currentTime);
          // Trình duyệt có thể đọc xong độ dài trước khi trang gắn sự kiện, nên lấy lại khi phát
          if (Number.isFinite(e.currentTarget.duration)) setLength(e.currentTarget.duration);
        }}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        onError={() => { setPlaying(false); if (started.current) setFailed(true); }}
      />
      {failed && <p role="alert" className="w-full text-sm font-semibold text-error">Không phát được bài nghe. Thầy/cô kiểm tra mạng rồi bấm phát lại.</p>}
    </div>
  );
}
