"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Tốc độ nghe dùng chung (v0.8.8). Mặc định 0.85x – vừa sức học sinh THCS; ghi nhớ lựa chọn trên máy. */
export const PLAYBACK_RATES = [0.5, 0.65, 0.75, 0.85, 1, 1.2] as const;
export const DEFAULT_RATE = 0.85;
const KEY = "edulingua:playback-rate";

/** Giá trị ghi nhớ trên máy (localStorage) – đọc qua useSyncExternalStore, đồng bộ giữa các thành phần/tab. */
function useLocalValue<T>(key: string, parse: (raw: string | null) => T | null, fallback: T): [T, (v: T) => void] {
  const subscribe = useCallback(
    (cb: () => void) => {
      const on = (e: Event) => {
        if (e instanceof StorageEvent ? e.key === key || e.key === null : (e as CustomEvent<string>).detail === key) cb();
      };
      window.addEventListener("storage", on);
      window.addEventListener("edulingua:local", on);
      return () => {
        window.removeEventListener("storage", on);
        window.removeEventListener("edulingua:local", on);
      };
    },
    [key],
  );
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
  const value = parse(raw) ?? fallback;
  const set = useCallback(
    (v: T) => {
      try {
        window.localStorage.setItem(key, String(v));
      } catch {
        /* trình duyệt chặn lưu trữ → chỉ áp dụng trong phiên */
      }
      window.dispatchEvent(new CustomEvent("edulingua:local", { detail: key }));
    },
    [key],
  );
  return [value, set];
}

const parseRate = (raw: string | null) => {
  const v = Number(raw);
  return raw !== null && (PLAYBACK_RATES as readonly number[]).includes(v) ? v : null;
};
export function usePlaybackRate(): [number, (r: number) => void] {
  return useLocalValue(KEY, parseRate, DEFAULT_RATE);
}

export function PlaybackRatePicker({ rate, onChange, disabled }: { rate: number; onChange: (r: number) => void; disabled?: boolean }) {
  return (
    <div role="group" aria-label="Tốc độ đọc" className="flex overflow-hidden rounded-lg border border-slate-200 text-xs font-bold" data-testid="rate-picker">
      {PLAYBACK_RATES.map((r) => (
        <button
          key={r}
          type="button"
          disabled={disabled}
          onClick={() => onChange(r)}
          aria-pressed={rate === r}
          data-rate={r}
          className={`px-2 py-1.5 tabular ${rate === r ? "bg-aurora-teal text-white" : "bg-white text-ink-muted hover:bg-slate-50"}`}
        >
          {r === 1 ? "1.0" : String(r)}x
        </button>
      ))}
    </div>
  );
}

/** Lựa chọn dùng chung ghi nhớ trên máy (chế độ hiển thị bản dịch…). */
export function useStoredChoice<T extends string>(key: string, allowed: readonly T[], initial: T): [T, (v: T) => void] {
  const parse = useCallback((raw: string | null) => (raw && (allowed as readonly string[]).includes(raw) ? (raw as T) : null), [allowed]);
  return useLocalValue<T>(key, parse, initial);
}
