/**
 * Tạo AUDIO THẬT có mốc thời gian chuẩn để kiểm thử đồng bộ chữ chạy (v0.8.8).
 *  - Giọng espeak-ng đọc TỪNG TỪ của văn bản; ghép lại với khoảng nghỉ như người đọc (sau từ, dấu phẩy, cuối câu).
 *  - Mốc chuẩn của mỗi từ = nơi âm thanh thật sự bắt đầu/kết thúc (đo năng lượng tín hiệu), không phải ước lượng.
 *  - Xuất MP3 (định dạng giáo viên thường tải lên) + JSON mốc chuẩn.
 * Chạy: npx tsx scripts/make-sync-fixture.ts  (cần espeak-ng, ffmpeg). Kết quả đã được lưu sẵn trong e2e/fixtures.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseStory } from "../src/lib/story-text";

export const SYNC_BODY = `Mr. Bao lit the old lamp at 7 o'clock. Della, Jim and Khoa waited; the wind was strong!

In 1999, twenty-five ships passed safely. "Look," said Mai, "it works again."

Everyone cheered. The light shone over the dark sea.`;

const RATE = 22050;
function readWav(file: string): Int16Array {
  const b = readFileSync(file);
  let p = 12;
  while (p < b.length) {
    const id = b.toString("ascii", p, p + 4);
    const size = b.readUInt32LE(p + 4);
    if (id === "data") return new Int16Array(b.buffer.slice(b.byteOffset + p + 8, b.byteOffset + p + 8 + size));
    p += 8 + size;
  }
  throw new Error("WAV không có dữ liệu");
}
function writeWav(file: string, s: Int16Array) {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + s.length * 2, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(RATE, 24);
  h.writeUInt32LE(RATE * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(s.length * 2, 40);
  writeFileSync(file, Buffer.concat([h, Buffer.from(s.buffer)]));
}
/** Vị trí mẫu đầu/cuối có năng lượng (cửa sổ 5 ms vượt ngưỡng). */
function speechBounds(s: Int16Array): [number, number] {
  const win = Math.round(RATE * 0.005);
  const loud = (i: number) => {
    let e = 0;
    for (let k = i; k < Math.min(s.length, i + win); k++) e += s[k] * s[k];
    return Math.sqrt(e / win) > 400;
  };
  let a = 0;
  while (a < s.length && !loud(a)) a += win;
  let b = s.length - win;
  while (b > a && !loud(b)) b -= win;
  return [a, Math.min(s.length, b + win)];
}

function main() {
  const dir = mkdtempSync(path.join(tmpdir(), "sync-"));
  const story = parseStory(SYNC_BODY);
  const parts: Int16Array[] = [];
  const words: { text: string; startMs: number; endMs: number }[] = [];
  let at = Math.round(RATE * 0.4); // 0,4 giây im lặng đầu bài
  parts.push(new Int16Array(at));
  for (const s of story.sentences) {
    s.tokens.forEach((t, ti) => {
      if (!t.word) return;
      const f = path.join(dir, `w${t.wordIndex}.wav`);
      execFileSync("espeak-ng", ["-v", "en-us", "-s", "230", "-w", f, t.text]);
      const raw = readWav(f);
      const [a, b] = speechBounds(raw);
      const clip = raw.slice(a, b);
      words.push({ text: t.text, startMs: Math.round((at / RATE) * 1000), endMs: Math.round(((at + clip.length) / RATE) * 1000) });
      parts.push(clip);
      at += clip.length;
      const next = s.tokens[ti + 1]?.text ?? "";
      const isLast = !s.tokens.slice(ti + 1).some((x) => x.word);
      const gap = isLast ? 0.55 : /[,;:]/.test(next) ? 0.28 : 0.07;
      const g = new Int16Array(Math.round(RATE * gap));
      parts.push(g);
      at += g.length;
    });
  }
  parts.push(new Int16Array(Math.round(RATE * 0.5)));
  const all = new Int16Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    all.set(p, o);
    o += p.length;
  }
  const wav = path.join(dir, "story.wav");
  writeWav(wav, all);
  const out = path.resolve("e2e/fixtures");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wav, "-codec:a", "libmp3lame", "-b:a", "64k", path.join(out, "sync-story.mp3")]);
  writeFileSync(path.join(out, "sync-truth.json"), JSON.stringify({ body: SYNC_BODY, durationMs: Math.round((all.length / RATE) * 1000), words }, null, 1));
  console.log(`Đã tạo ${words.length} từ, ${(all.length / RATE).toFixed(1)} giây → e2e/fixtures/sync-story.mp3, sync-truth.json`);
}
main();
