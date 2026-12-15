/**
 * Tách nội dung truyện thành đoạn → câu → từ để hiển thị "chữ chạy theo lời đọc",
 * tra từ khi chạm và luyện đọc từng câu. Thuật toán thuần, có unit test.
 */
export type Token = { text: string; word: boolean; wordIndex: number }; // wordIndex = -1 nếu là dấu câu/khoảng trắng
export type Sentence = { index: number; paragraph: number; text: string; tokens: Token[]; words: string[]; startWord: number };
export type ParsedStory = { paragraphs: Sentence[][]; sentences: Sentence[]; wordCount: number };

const WORD_RE = /[A-Za-zÀ-ÿ0-9]+(?:['’][A-Za-z]+)*(?:-[A-Za-z0-9]+)*/g;
// Không tách câu sau các từ viết tắt thường gặp
const ABBR = /\b(Mr|Mrs|Ms|Dr|St|Mt|e\.g|i\.e|etc)\.$/i;

export function splitSentences(paragraph: string): string[] {
  const out: string[] = [];
  let buf = "";
  const parts = paragraph.split(/(?<=[.!?…]["”’)]?)\s+/);
  for (const p of parts) {
    buf = buf ? `${buf} ${p}` : p;
    if (ABBR.test(buf)) continue;
    out.push(buf.trim());
    buf = "";
  }
  if (buf.trim()) out.push(buf.trim());
  return out.filter(Boolean);
}

export function tokenize(sentence: string, firstWordIndex = 0): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  let wi = firstWordIndex;
  for (const m of sentence.matchAll(WORD_RE)) {
    const start = m.index ?? 0;
    if (start > last) tokens.push({ text: sentence.slice(last, start), word: false, wordIndex: -1 });
    tokens.push({ text: m[0], word: true, wordIndex: wi++ });
    last = start + m[0].length;
  }
  if (last < sentence.length) tokens.push({ text: sentence.slice(last), word: false, wordIndex: -1 });
  return tokens;
}

export function parseStory(body: string): ParsedStory {
  const paragraphs: Sentence[][] = [];
  const sentences: Sentence[] = [];
  let wordCount = 0;
  const paras = body.replace(/\r\n/g, "\n").split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
  paras.forEach((p, pi) => {
    const list: Sentence[] = [];
    for (const text of splitSentences(p)) {
      const tokens = tokenize(text, wordCount);
      const words = tokens.filter((t) => t.word).map((t) => t.text);
      if (!words.length) continue;
      const s: Sentence = { index: sentences.length, paragraph: pi, text, tokens, words, startWord: wordCount };
      wordCount += words.length;
      list.push(s);
      sentences.push(s);
    }
    if (list.length) paragraphs.push(list);
  });
  return { paragraphs, sentences, wordCount };
}

/** Chuẩn hóa một từ để tra từ điển: chữ thường, bỏ 's, kèm các dạng gốc có thể có. */
export function lookupCandidates(word: string): string[] {
  const w = word.toLowerCase().replace(/[’]/g, "'").replace(/'s$/, "");
  const c = new Set<string>([w]);
  if (w.endsWith("ies") && w.length > 4) c.add(w.slice(0, -3) + "y");
  if (w.endsWith("es") && w.length > 3) c.add(w.slice(0, -2));
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3) c.add(w.slice(0, -1));
  if (w.endsWith("ied") && w.length > 4) c.add(w.slice(0, -3) + "y");
  if (w.endsWith("ed") && w.length > 4) {
    c.add(w.slice(0, -2));
    c.add(w.slice(0, -1));
    if (/(.)\1ed$/.test(w)) c.add(w.slice(0, -3));
  }
  if (w.endsWith("ing") && w.length > 5) {
    c.add(w.slice(0, -3));
    c.add(w.slice(0, -3) + "e");
    if (/(.)\1ing$/.test(w)) c.add(w.slice(0, -4));
  }
  return [...c];
}

/**
 * Ước lượng thời điểm bắt đầu (giây) của từng từ khi chỉ có file audio mà không
 * có mốc thời gian: chia theo độ dài từ, cộng thêm khoảng nghỉ ở dấu câu.
 * Đây là ƯỚC LƯỢNG – giao diện phải ghi rõ cho người dùng.
 */
export function estimateWordTimes(sentences: Sentence[], durationSec: number): number[] {
  const weights: number[] = [];
  for (const s of sentences) {
    s.tokens.forEach((t, i) => {
      if (!t.word) return;
      let w = Math.max(2, t.text.length) + 1.5;
      const next = s.tokens[i + 1];
      if (next && !next.word && /[,;:]/.test(next.text)) w += 3;
      weights.push(w);
    });
    if (weights.length) weights[weights.length - 1] += 6; // nghỉ cuối câu
  }
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  const times: number[] = [];
  let acc = 0;
  for (const w of weights) {
    times.push((acc / total) * durationSec);
    acc += w;
  }
  return times;
}

/** Tìm chỉ số từ đang đọc tại thời điểm t (tìm nhị phân). */
export function wordAt(times: number[], t: number): number {
  if (!times.length || t < times[0]) return -1;
  let lo = 0;
  let hi = times.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (times[mid] <= t) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

/** Map vị trí ký tự (sự kiện boundary của giọng máy) → chỉ số từ trong câu. */
export function wordIndexAtChar(sentence: Sentence, charIndex: number): number {
  let pos = 0;
  let passedTarget = false;
  for (const t of sentence.tokens) {
    const end = pos + t.text.length;
    if (charIndex < end) passedTarget = true;
    if (passedTarget && t.word) return t.wordIndex;
    pos = end;
  }
  return sentence.startWord + sentence.words.length - 1;
}
