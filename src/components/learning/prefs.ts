"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DEFAULT_RATE, PLAYBACK_RATES } from "./PlaybackRate";

/**
 * Tùy chọn nghe/đọc CÁ NHÂN (v0.8.9) – lưu trên máy theo TỪNG tài khoản (máy dùng chung ở trường không lẫn tùy chọn).
 * Chỉ là tùy chọn hiển thị, không phải dữ liệu học tập.
 */
export const REPEAT_OPTIONS = [1, 2, 3, 5] as const;
export const GAP_OPTIONS = [0, 1, 2, 3, 5] as const;
export type LearnerPrefs = {
  rate: number;
  /** story: nghe liền cả bài; sentence: nghe từng câu (lặp + nghỉ giữa câu). */
  listenMode: "story" | "sentence";
  repeat: (typeof REPEAT_OPTIONS)[number];
  /** Khoảng nghỉ giữa các câu/lần lặp (giây). */
  gapSec: (typeof GAP_OPTIONS)[number];
  /** Bật/tắt hiệu ứng đổi màu theo giọng đọc. */
  highlight: boolean;
  trMode: "en" | "on-demand" | "bilingual";
};
export const DEFAULT_PREFS: LearnerPrefs = { rate: DEFAULT_RATE, listenMode: "story", repeat: 1, gapSec: 1, highlight: true, trMode: "on-demand" };

/** Đọc & kiểm tra giá trị đã lưu (giá trị lạ → mặc định). Thuần – có unit test. */
export function parsePrefs(raw: string | null): LearnerPrefs {
  let o: Partial<LearnerPrefs> = {};
  try {
    o = raw ? (JSON.parse(raw) as Partial<LearnerPrefs>) : {};
  } catch {
    o = {};
  }
  const pick = <T>(v: unknown, allowed: readonly T[], d: T): T => (allowed.includes(v as T) ? (v as T) : d);
  return {
    rate: pick(o.rate, PLAYBACK_RATES as readonly number[], DEFAULT_PREFS.rate),
    listenMode: pick(o.listenMode, ["story", "sentence"] as const, DEFAULT_PREFS.listenMode),
    repeat: pick(o.repeat, REPEAT_OPTIONS, DEFAULT_PREFS.repeat),
    gapSec: pick(o.gapSec, GAP_OPTIONS, DEFAULT_PREFS.gapSec),
    highlight: typeof o.highlight === "boolean" ? o.highlight : DEFAULT_PREFS.highlight,
    trMode: pick(o.trMode, ["en", "on-demand", "bilingual"] as const, DEFAULT_PREFS.trMode),
  };
}

export const prefsKey = (userId: string) => `edulingua:prefs:${userId}`;

export function useLearnerPrefs(userId: string): [LearnerPrefs, (patch: Partial<LearnerPrefs>) => void] {
  const key = prefsKey(userId);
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
  const prefs = parsePrefs(raw);
  const set = useCallback(
    (patch: Partial<LearnerPrefs>) => {
      let cur: string | null = null;
      try {
        cur = window.localStorage.getItem(key);
      } catch {
        /* bỏ qua */
      }
      const next = { ...parsePrefs(cur), ...patch };
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* trình duyệt chặn lưu trữ */
      }
      window.dispatchEvent(new CustomEvent("edulingua:local", { detail: key }));
    },
    [key],
  );
  return [prefs, set];
}
