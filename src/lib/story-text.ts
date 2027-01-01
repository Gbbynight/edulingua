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

/**
 * Phiên bản quy tắc tách câu. Mọi dữ liệu gắn theo chỉ số câu (bản dịch, tiến độ, bản ghi, mốc thời gian, gói ngoại tuyến)
 * phụ thuộc vào nó – đổi quy tắc thì tăng số này và chạy `npm run db:remap-sentences` (v0.8.11).
 *  v1: tách sau mọi dấu kết câu.
 *  v2: không tách lời dẫn thoại khỏi lời thoại: `"Reduce, reuse, recycle!" he shouted…`, `"Should we go inside?" Tuan asked…`.
 */
export const SENTENCE_SPLIT_VERSION = 2;

const SPEECH_VERBS = "asked|said|says|shouted|replied|cried|whispered|answered|called|exclaimed|added|explained|laughed|thought|wondered|yelled|screamed|told|continued|agreed|smiled";
// Lời thoại kết thúc bằng ! ? hoặc dấu phẩy… trong ngoặc kép, rồi tới lời dẫn: chữ thường, hoặc Tên + động từ nói.
const QUOTE_END = /[.!?…,]["”’]$/;
const TAG_START = new RegExp(`^(?:[a-z]|[A-Z][a-zÀ-ÿ]+(?:\\s+[A-Z][a-zÀ-ÿ]+)?\\s+(?:${SPEECH_VERBS})\\b)`);

function splitRaw(paragraph: string, mergeTags: boolean): string[] {
  const out: string[] = [];
  let buf = "";
  const parts = paragraph.split(/(?<=[.!?…]["”’)]?)\s+/);
  for (const p of parts) {
    if (mergeTags && out.length && !buf && QUOTE_END.test(out[out.length - 1]) && TAG_START.test(p)) {
      buf = `${out.pop()} ${p}`;
    } else {
      buf = buf ? `${buf} ${p}` : p;
    }
    if (ABBR.test(buf)) continue;
    out.push(buf.trim());
    buf = "";
  }
  if (buf.trim()) out.push(buf.trim());
  return out.filter(Boolean);
}

export function splitSentences(paragraph: string): string[] {
  return splitRaw(paragraph, true);
}

/** Quy tắc tách câu v1 (trước v0.8.11) – CHỈ dùng để chuyển dữ liệu cũ sang chỉ số câu mới. */
export function splitSentencesV1(paragraph: string): string[] {
  return splitRaw(paragraph, false);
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
  // Thử gốc có "e" trước: notes → note (không phải not), hated → hate (không phải hat), caring → care (không phải car)
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3) c.add(w.slice(0, -1));
  if (w.endsWith("es") && w.length > 3) c.add(w.slice(0, -2));
  if (w.endsWith("ied") && w.length > 4) c.add(w.slice(0, -3) + "y");
  if (w.endsWith("ed") && w.length > 4) {
    c.add(w.slice(0, -1));
    c.add(w.slice(0, -2));
    if (/(.)\1ed$/.test(w)) c.add(w.slice(0, -3));
  }
  if (w.endsWith("ing") && w.length > 5) {
    c.add(w.slice(0, -3) + "e");
    c.add(w.slice(0, -3));
    if (/(.)\1ing$/.test(w)) c.add(w.slice(0, -4));
  }
  return [...c];
}

// v0.8.8: đã bỏ "ước lượng mốc thời gian theo độ dài từ" – chữ chạy chỉ dùng mốc thời gian THẬT (src/lib/word-timing.ts).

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
