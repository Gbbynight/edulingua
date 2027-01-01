import { checkDictation } from "./vocab-topics";

/** Luyện nghe 6 bước (v0.20.0): kiểu dữ liệu và hàm thuần. Mốc thời gian ở content/listening. */
export type ListeningClip = { /** Lượt nói thứ mấy trong lời bài nghe. */ line: number; speaker: string; text: string; start: number; end: number };
/** Một câu trong timings.json: [lượt nói, lời, bắt đầu, kết thúc]. */
export type ClipRow = [number, string, number, number];

/** Nghe lại cách ngày: mỗi lần đạt thì giãn thêm. */
export const LISTEN_REVIEW_DAYS = [2, 4, 7] as const;
export const LISTEN_PLAYS = 2;
export const LISTEN_SPEEDS = [
  { rate: 0.75, label: "0,75x", note: "Chậm, nghe rõ từng từ" },
  { rate: 0.9, label: "0,9x", note: "Hơi chậm" },
  { rate: 1, label: "1x", note: "Tốc độ của bài thi" },
  { rate: 1.25, label: "1,25x", note: "Nhanh, khi 1x đã nghe rõ" },
  { rate: 1.5, label: "1,5x", note: "Rất nhanh, dành cho em khá giỏi" },
] as const;

/** "/audio/hsg9/HSG9-BD07-1.mp3" → "HSG9-BD07-1": mã bài nghe, dùng trên địa chỉ trang và nhật ký học tập. */
export const clipKey = (audioUrl: string | null) => audioUrl?.match(/\/([A-Za-z0-9-]+)\.mp3$/)?.[1] ?? null;

/**
 * Ghép mốc thời gian với lời bài nghe đang có trong đề. Lời trong đề đã sửa mà file mốc chưa làm lại thì trả null
 * (không mở chế độ này cho bài đó, để không phát lệch câu).
 */
export function buildClips(transcript: string | null, rows: ClipRow[] | undefined): ListeningClip[] | null {
  if (!transcript || !rows?.length) return null;
  const turns = transcript.split("\n").map((l) => l.match(/^([^:]{1,40}): (.+)$/));
  const said = new Map<number, string[]>();
  for (const [line, text] of rows) said.set(line, [...(said.get(line) ?? []), text]);
  if (said.size !== turns.length || turns.some((t, i) => !t || said.get(i)?.join(" ") !== t[2].trim())) return null;
  return rows.map(([line, text, start, end]) => ({ line, speaker: turns[line]![1], text, start, end }));
}

/** "Em sẽ nghe Sam nói chuyện với bạn cũ. Chọn phương án…" → "Sam nói chuyện với bạn cũ". */
export function listeningTopic(instructions: string): string {
  const t = instructions.replace(/^Em sẽ nghe\s+/i, "").split(/\.\s/)[0].replace(/\.$/, "").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export const listenRef = (id: string, correct: number, total: number) => `${id}:${correct}/${total}`;
export function parseListenRef(ref: string | null) {
  const m = ref?.match(/^([A-Za-z0-9-]+):(\d+)\/(\d+)$/);
  return m && Number(m[3]) > 0 ? { id: m[1], correct: Number(m[2]), total: Number(m[3]) } : null;
}

/* ---------- Bước 4: chép chính tả ---------- */
export const DICTATION_CLIPS = 5;
const words = (t: string) => t.split(/\s+/).length;
/** Câu đánh vần từng chữ cái hoặc có chữ số thì không dùng để chép. */
const writable = (t: string) => !/\d/.test(t) && !/\b[A-Z], [A-Z]\b/.test(t);

/** Câu em chưa nghe ra được chọn trước; thiếu thì lấy thêm câu vừa sức (4 đến 12 từ) rải đều cả bài. Trả số thứ tự câu. */
export function pickDictation(clips: ListeningClip[], hard: ReadonlySet<number>): number[] {
  const ok = clips.map((_, i) => i).filter((i) => writable(clips[i].text));
  const chosen = ok.filter((i) => hard.has(i) && words(clips[i].text) <= 20).slice(0, DICTATION_CLIPS);
  const rest = ok.filter((i) => !chosen.includes(i) && !hard.has(i) && words(clips[i].text) >= 4 && words(clips[i].text) <= 12);
  const need = Math.min(DICTATION_CLIPS - chosen.length, rest.length);
  for (let k = 0; k < need; k++) chosen.push(rest[Math.floor(((k + 0.5) * rest.length) / need)]);
  return chosen.sort((a, b) => a - b);
}

const UNITS = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
/** Em gõ số (8, 30) thì đổi ra chữ như lời bài nghe; từ 100 trở lên giữ nguyên. */
export const spellNumbers = (s: string) =>
  s.replace(/(?<![\d.,:])\d{1,2}(?![\d:]|[.,]\d)/g, (m) => {
    const n = Number(m);
    return n < 20 ? UNITS[n] : TENS[Math.floor(n / 10) - 2] + (n % 10 ? `-${UNITS[n % 10]}` : "");
  });
export const checkClip = (sentence: string, given: string) => checkDictation(sentence, spellNumbers(given));

const COMMON = new Set("I Mr Mrs Ms Miss Dr Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December English".split(" "));
/** Tên riêng có trong câu: cho em xem trước, vì nghe không thể biết cách viết tên. */
export function namesIn(clips: ListeningClip[], index: number): string[] {
  const names = new Set(clips.flatMap((c) => c.speaker.split(" ")));
  for (const c of clips) for (const m of c.text.matchAll(/(?<=[a-z0-9,;’'] )[A-Z][a-z]+/g)) names.add(m[0]);
  return [...new Set(clips[index].text.match(/[A-Z][a-z]+/g) ?? [])].filter((w) => names.has(w) && !COMMON.has(w));
}

/** Từ rút gọn không có trong từ điển: tra từ chính ("haven't" → "have", "I've" → "I"). */
export function lookupWord(shown: string): string {
  const w = shown.replace(/[’]/g, "'");
  const whole: Record<string, string> = { "won't": "will", "can't": "can", "shan't": "shall", "let's": "let", "o'clock": "o'clock" };
  return whole[w.toLowerCase()] ?? w.replace(/n't$/i, "").replace(/'(s|m|re|ve|ll|d)$/i, "");
}
