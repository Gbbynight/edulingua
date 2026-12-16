import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { Page } from "@playwright/test";
import { q } from "./db";
import { parseStory } from "../src/lib/story-text";
import { buildTimings } from "../src/lib/word-timing";

/**
 * Truyện kiểm thử đồng bộ chữ chạy với AUDIO THẬT (e2e/fixtures/sync-story.mp3, tạo bởi scripts/make-sync-fixture.ts):
 * mốc chuẩn của từng từ = nơi âm thanh thật bắt đầu trong file. Đây là “mốc chuẩn để đối chiếu” theo yêu cầu kiểm thử.
 */
export const SYNC_SLUG = "sync-test-lighthouse";
export type Truth = { body: string; durationMs: number; words: { text: string; startMs: number; endMs: number }[] };

export async function seedSyncStory(): Promise<Truth> {
  const truth = JSON.parse(await readFile(path.resolve("e2e/fixtures/sync-truth.json"), "utf8")) as Truth;
  const dir = path.resolve("storage/e2e/story-audio");
  await mkdir(dir, { recursive: true });
  await copyFile(path.resolve("e2e/fixtures/sync-story.mp3"), path.join(dir, "sync-test.mp3"));
  await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
  const [s] = await q<{ id: string }>(
    `insert into stories (slug, title, title_vi, reading_level, cefr_range, target_words, summary_vi, status, body, audio_path, audio_mime, source, rights_confirmed)
     values ($1, 'The Lighthouse Light', 'Ánh đèn hải đăng', 1, 'A2', '40', 'Truyện kiểm thử đồng bộ.', 'PUBLISHED', $2, 'story-audio/sync-test.mp3', 'audio/mpeg', 'Kiểm thử', true) returning id`,
    [SYNC_SLUG, truth.body],
  );
  const parsed = parseStory(truth.body);
  const t = buildTimings(parsed.sentences, truth.words.map((w) => ({ startMs: w.startMs, endMs: w.endMs })));
  const hash = createHash("sha256").update(truth.body.replace(/\r\n/g, "\n").trim()).digest("hex");
  await q(
    `insert into story_audio_timings (story_id, audio_path, source, status, granularity, coverage, body_hash, words, sentences)
     values ($1, 'story-audio/sync-test.mp3', 'azure-align', 'READY', $2, $3, $4, $5, $6)`,
    [s.id, t.granularity, t.coverage, hash, JSON.stringify(t.words), JSON.stringify(t.sentences)],
  );
  return truth;
}

/** Gắn bộ đo: nghe tín hiệu audio THẬT đang phát (WebAudio) để lấy thời điểm âm thanh mỗi từ bắt đầu, và ghi thời điểm từ chuyển sang “đang đọc”. */
export async function installMeter(page: Page) {
  await page.evaluate(() => {
    const a = document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!;
    type Meter = { onsets: { wall: number; media: number }[]; hl: Record<number, number>; reset(): void };
    const w = window as unknown as { __meter?: Meter };
    if (w.__meter) return;
    const ctx = new AudioContext();
    const src = ctx.createMediaElementSource(a);
    const an = ctx.createAnalyser();
    an.fftSize = 2048;
    src.connect(an);
    an.connect(ctx.destination);
    const buf = new Float32Array(an.fftSize);
    const meter: Meter = { onsets: [], hl: {}, reset() { this.onsets = []; this.hl = {}; } };
    w.__meter = meter;
    // Xét TỪNG MẪU mới (cửa sổ các khung hình chồng nhau): khởi đầu âm thanh = mẫu vượt ngưỡng sau ≥ 30 ms im lặng
    let lastLoud = -Infinity;
    let processedUntil = -Infinity;
    const loop = () => {
      an.getFloatTimeDomainData(buf);
      const now = performance.now();
      const dt = 1000 / ctx.sampleRate;
      for (let i = 0; i < buf.length; i++) {
        const at = now - (buf.length - i) * dt;
        if (at <= processedUntil) continue;
        if (Math.abs(buf[i]) > 0.04) {
          if (at - lastLoud >= 30 && !a.paused) meter.onsets.push({ wall: at, media: a.currentTime * 1000 - (now - at) * a.playbackRate });
          lastLoud = at;
        }
      }
      processedUntil = now;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    new MutationObserver((ms) => {
      const t = performance.now();
      for (const m of ms) {
        const el = m.target as HTMLElement;
        if (el.dataset.k === "current") {
          const i = Number(el.dataset.word);
          if (!(i in meter.hl)) meter.hl[i] = t;
        }
      }
    }).observe(document.querySelector("[data-testid=story-text]")!, { attributes: true, attributeFilter: ["data-k"], subtree: true });
  });
}

/** Sai lệch (ms, đồng hồ thực) giữa lúc từ đổi màu và lúc âm thanh từ đó thật sự vang lên. Dương = chữ chậm hơn tiếng. */
export async function measure(page: Page, truth: Truth) {
  const data = await page.evaluate(() => (window as unknown as { __meter: { onsets: { wall: number; media: number }[]; hl: Record<number, number> } }).__meter);
  const errs: number[] = [];
  const onsetVsTruth: number[] = [];
  let missingHighlight = 0;
  let missingOnset = 0;
  truth.words.forEach((w, i) => {
    // Gán khởi đầu âm thanh đo được cho từ có mốc chuẩn gần nhất (cửa sổ ±250 ms thời gian audio)
    let best: { wall: number; media: number } | null = null;
    for (const o of data.onsets) if (Math.abs(o.media - w.startMs) < 250 && (!best || Math.abs(o.media - w.startMs) < Math.abs(best.media - w.startMs))) best = o;
    if (!best) return void missingOnset++;
    onsetVsTruth.push(best.media - w.startMs);
    const h = data.hl[i];
    if (h === undefined) return void missingHighlight++;
    errs.push(h - best.wall);
  });
  const abs = errs.map(Math.abs).sort((a, b) => a - b);
  const q = (p: number) => abs[Math.min(abs.length - 1, Math.ceil(p * abs.length) - 1)];
  const signed = [...errs].sort((a, b) => a - b);
  return {
    words: truth.words.length,
    measured: errs.length,
    missingHighlight,
    missingOnset,
    medianAbsMs: Math.round(q(0.5)),
    p95AbsMs: Math.round(q(0.95)),
    maxAbsMs: Math.round(abs[abs.length - 1]),
    medianSignedMs: Math.round(signed[Math.floor(signed.length / 2)]),
    within200: Math.round((abs.filter((x) => x <= 200).length / abs.length) * 1000) / 10,
    onsetVsTruthMedianMs: Math.round([...onsetVsTruth].sort((a, b) => a - b)[Math.floor(onsetVsTruth.length / 2)]),
  };
}
