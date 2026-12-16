/**
 * ĐỒNG BỘ TỪNG TỪ VỚI GIỌNG ĐỌC (v0.8.8) – thuật toán thuần, dùng chung cho truyện, bài nghe, hội thoại, luyện nói.
 *
 * Nguồn mốc thời gian THẬT (không ước lượng):
 *  - Azure TTS: sự kiện WordBoundary (thời điểm bắt đầu + độ dài của từng từ giọng máy đọc);
 *  - Audio giáo viên tải lên: nhận dạng giọng nói có mốc thời gian từng từ, rồi CĂN (forced alignment)
 *    với văn bản truyện bằng quy hoạch động (Needleman–Wunsch) – xem alignWords().
 * Từ không căn được → null (KHÔNG nội suy để giả độ chính xác). Tỉ lệ từ căn được thấp → chỉ dùng mốc theo câu.
 */

export type TimedToken = { text: string; startMs: number; endMs: number };
export type WordSpan = { startMs: number; endMs: number } | null;
export type SentenceSpan = { startMs: number; endMs: number } | null;
export type Granularity = "word" | "sentence";
export type WordTimings = {
  granularity: Granularity;
  /** Theo chỉ số từ toàn truyện (Sentence.startWord + i). */
  words: WordSpan[];
  sentences: SentenceSpan[];
  /** Tỉ lệ từ có mốc thời gian thật (0–1). */
  coverage: number;
};

/** Dưới mức này coi như không đủ tin cậy để tô từng từ → chỉ tô theo câu. */
export const MIN_WORD_COVERAGE = 0.85;

// ---------------- Chuẩn hóa từ ----------------
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function under100(n: number): string[] {
  if (n < 20) return [ONES[n]];
  return n % 10 ? [TENS[Math.floor(n / 10)], ONES[n % 10]] : [TENS[Math.floor(n / 10)]];
}
function under1000(n: number): string[] {
  if (n < 100) return under100(n);
  const rest = n % 100;
  return [ONES[Math.floor(n / 100)], "hundred", ...(rest ? under100(rest) : [])];
}
/** Số → các từ đọc (năm 1100–1999, 2010–2099 đọc theo kiểu năm: "nineteen ninety nine"). */
export function numberWords(s: string): string[] {
  const n = Number(s);
  if (!Number.isInteger(n) || n < 0 || n > 999_999 || s.length > 7) return [s];
  if (s.length === 4 && ((n >= 1100 && n <= 1999) || (n >= 2010 && n <= 2099))) {
    const hi = Math.floor(n / 100);
    const lo = n % 100;
    return [...under100(hi), ...(lo === 0 ? ["hundred"] : lo < 10 ? ["oh", ONES[lo]] : under100(lo))];
  }
  if (n < 1000) return under1000(n);
  const th = Math.floor(n / 1000);
  const rest = n % 1000;
  return [...under1000(th), "thousand", ...(rest ? under1000(rest) : [])];
}
const ABBR: Record<string, string[]> = { mr: ["mister"], mrs: ["missus"], ms: ["miz"], dr: ["doctor"], st: ["saint"], mt: ["mount"] };

/** Một từ trong truyện → các "âm tiết từ" chuẩn hóa mà máy nhận dạng có thể trả về. */
export function normalizeWord(w: string): string[] {
  const base = w.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9'\-À-ÿ]/g, "");
  const out: string[] = [];
  for (const part of base.split("-").filter(Boolean)) {
    if (/^\d+$/.test(part)) out.push(...numberWords(part));
    else if (ABBR[part]) out.push(...ABBR[part]);
    else out.push(part.replace(/'/g, ""));
  }
  return out.length ? out : [base];
}

function similarity(a: string, b: string): number {
  if (a === b) return 1;
  const m = a.length;
  const n = b.length;
  if (!m || !n) return 0;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return 1 - prev[n] / Math.max(m, n);
}

// ---------------- Căn chỉnh (forced alignment theo văn bản) ----------------
/**
 * Căn các từ có mốc thời gian (từ máy nhận dạng / WordBoundary) với danh sách từ của truyện.
 * Trả về mốc của từng từ truyện; từ không khớp → null.
 */
export function alignWords(storyWords: string[], timed: TimedToken[]): WordSpan[] {
  // Trải phẳng: mỗi từ truyện có thể thành nhiều "đơn vị" (số, viết tắt, từ ghép gạch nối)
  const units: { word: number; text: string }[] = [];
  storyWords.forEach((w, wi) => normalizeWord(w).forEach((t) => units.push({ word: wi, text: t })));
  const rec: { text: string; startMs: number; endMs: number }[] = [];
  for (const t of timed) for (const p of normalizeWord(t.text)) if (p) rec.push({ text: p, startMs: t.startMs, endMs: t.endMs });

  const n = units.length;
  const m = rec.length;
  const GAP = -1;
  const score = (a: string, b: string) => {
    const s = similarity(a, b);
    return s === 1 ? 2 : s >= 0.7 ? 1 : -1;
  };
  // Ma trận điểm (Float32 để đủ cho truyện vài nghìn từ)
  const W = m + 1;
  const dp = new Float32Array((n + 1) * W);
  const bt = new Uint8Array((n + 1) * W); // 0 chéo, 1 lên (bỏ đơn vị truyện), 2 trái (bỏ từ nhận dạng)
  for (let i = 1; i <= n; i++) {
    dp[i * W] = i * GAP;
    bt[i * W] = 1;
  }
  for (let j = 1; j <= m; j++) {
    dp[j] = j * GAP;
    bt[j] = 2;
  }
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const d = dp[(i - 1) * W + j - 1] + score(units[i - 1].text, rec[j - 1].text);
      const u = dp[(i - 1) * W + j] + GAP;
      const l = dp[i * W + j - 1] + GAP;
      if (d >= u && d >= l) {
        dp[i * W + j] = d;
        bt[i * W + j] = 0;
      } else if (u >= l) {
        dp[i * W + j] = u;
        bt[i * W + j] = 1;
      } else {
        dp[i * W + j] = l;
        bt[i * W + j] = 2;
      }
    }
  }
  const spans: WordSpan[] = storyWords.map(() => null);
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    const b = i > 0 && j > 0 ? bt[i * W + j] : i > 0 ? 1 : 2;
    if (b === 0) {
      const u = units[i - 1];
      const r = rec[j - 1];
      if (similarity(u.text, r.text) >= 0.7) {
        const cur = spans[u.word];
        spans[u.word] = cur ? { startMs: Math.min(cur.startMs, r.startMs), endMs: Math.max(cur.endMs, r.endMs) } : { startMs: r.startMs, endMs: r.endMs };
      }
      i--;
      j--;
    } else if (b === 1) i--;
    else j--;
  }
  return spans;
}

/** Từ mốc từng từ → mốc từng câu + mức độ tô sáng an toàn. */
export function buildTimings(sentences: { startWord: number; words: string[] }[], words: WordSpan[]): WordTimings {
  const known = words.filter(Boolean).length;
  const coverage = words.length ? known / words.length : 0;
  const sents: SentenceSpan[] = sentences.map((s) => {
    let a = Infinity;
    let b = -Infinity;
    for (let k = s.startWord; k < s.startWord + s.words.length; k++) {
      const w = words[k];
      if (w) {
        a = Math.min(a, w.startMs);
        b = Math.max(b, w.endMs);
      }
    }
    return Number.isFinite(a) ? { startMs: a, endMs: b } : null;
  });
  return { granularity: coverage >= MIN_WORD_COVERAGE ? "word" : "sentence", words, sentences: sents, coverage: Math.round(coverage * 1000) / 1000 };
}

// ---------------- Tra cứu khi phát ----------------
export type Timeline = { word: number[]; start: number[]; end: number[]; sStart: number[]; sEnd: number[]; sIdx: number[] };
export function timeline(t: WordTimings): Timeline {
  const ws = t.words
    .map((w, i) => (w ? { i, ...w } : null))
    .filter((x): x is { i: number; startMs: number; endMs: number } => x !== null)
    .sort((a, b) => a.startMs - b.startMs || a.i - b.i);
  const ss = t.sentences
    .map((s, i) => (s ? { i, ...s } : null))
    .filter((x): x is { i: number; startMs: number; endMs: number } => x !== null)
    .sort((a, b) => a.startMs - b.startMs);
  return {
    word: ws.map((w) => w.i), start: ws.map((w) => w.startMs), end: ws.map((w) => w.endMs),
    sIdx: ss.map((s) => s.i), sStart: ss.map((s) => s.startMs), sEnd: ss.map((s) => s.endMs),
  };
}
function lastLE(arr: number[], v: number): number {
  let lo = 0;
  let hi = arr.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] <= v) {
      ans = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return ans;
}
/**
 * Trạng thái tại thời điểm t (mili giây của audio – KHÔNG phụ thuộc tốc độ phát).
 * current: từ đang đọc (-1 khi đang nghỉ giữa các từ/câu); passed: chỉ số từ cuối cùng đã bắt đầu đọc.
 */
export function stateAt(tl: Timeline, tMs: number, granularity: Granularity): { current: number; passed: number; sentence: number } {
  const si = lastLE(tl.sStart, tMs);
  // Câu đang đọc: trong [đầu câu, đầu câu kế) – khoảng nghỉ sau câu vẫn giữ câu vừa đọc
  const sentence = si >= 0 ? tl.sIdx[si] : -1;
  if (granularity === "sentence") return { current: -1, passed: -1, sentence };
  const k = lastLE(tl.start, tMs);
  if (k < 0) return { current: -1, passed: -1, sentence };
  const passed = tl.word[k];
  const current = tMs <= tl.end[k] + 60 ? passed : -1;
  return { current, passed, sentence };
}

/** Thống kê sai lệch (ms) giữa mốc đo được và mốc chuẩn – dùng trong kiểm thử. */
export function errorStats(measured: number[], reference: number[]) {
  const d = measured.map((v, i) => Math.abs(v - reference[i])).sort((a, b) => a - b);
  const q = (p: number) => (d.length ? d[Math.min(d.length - 1, Math.ceil(p * d.length) - 1)] : NaN);
  return { n: d.length, median: q(0.5), p95: q(0.95), max: d[d.length - 1] ?? NaN };
}
