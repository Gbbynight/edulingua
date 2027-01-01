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
const ORDINALS: Record<string, string> = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth" };
function numberWords(n: number): string {
  if (n < 20) return UNITS[n];
  if (n < 100) return TENS[Math.floor(n / 10) - 2] + (n % 10 ? `-${UNITS[n % 10]}` : "");
  return `${UNITS[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${numberWords(n % 100)}` : ""}`;
}
const ordinal = (n: number) => numberWords(n).replace(/[a-z]+$/, (w) => ORDINALS[w] ?? (w.endsWith("y") ? `${w.slice(0, -1)}ieth` : `${w}th`));
/** Em gõ số (8, 300, 10:30, 20th) thì đổi ra chữ như lời bài nghe; số từ 1000, số lẻ thập phân giữ nguyên. */
export const spellNumbers = (s: string) =>
  s
    .replace(/(?<![\d.,:])(\d{1,2}):([1-5]\d)(?![\d:])/g, (_, h, m) => `${numberWords(Number(h))} ${numberWords(Number(m))}`)
    .replace(/(?<![\d.,:])(\d{1,3})(?:st|nd|rd|th)\b/gi, (_, n) => ordinal(Number(n)))
    .replace(/(?<![\d.,:])\d{1,3}(?![\d:A-Za-z]|[.,]\d)/g, (m) => numberWords(Number(m)));

/** "cafe" cũng đúng như "café". Lời hiện ra vẫn giữ nguyên cách viết trong bài. */
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "");
export function checkClip(sentence: string, given: string): ReturnType<typeof checkDictation> {
  const r = checkDictation(plain(sentence), plain(spellNumbers(given)));
  const shown = sentence.split(/\s+/).filter(Boolean);
  return { ...r, words: r.words.map((w, i) => ({ ...w, text: shown[i] })) };
}

const DAYS = "Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split(" ");
const COMMON = new Set([...DAYS, ...DAYS.map((d) => `${d}s`), ..."I The Mr Mrs Ms Miss Dr Doctor January February March April May June July August September October November December English".split(" ")]);
/** Từ hay đứng đầu câu ngay trước một tên ("Is Clara there?"), không phải một phần của tên. */
const LEADS = new Set("A An And Are Ask At But By Can Could Did Do Does For From Good Has Have Hello Her Hi His How If In Is It It's My No Of Oh On Or Our Poor So Thank That This To Was Well Were What When Where Who Why Will With Would Yes You Your Dear Tell Now Then Is Every Last Next".split(" "));
/** Tên riêng có trong câu: cho em xem trước, vì nghe không thể biết cách viết tên. */
export function namesIn(clips: ListeningClip[], index: number): string[] {
  const names = new Set(clips.flatMap((c) => c.speaker.split(" ")));
  for (const c of clips) for (const m of c.text.matchAll(/(?<=[a-z0-9,;’'] )[A-Z][a-z]+/g)) names.add(m[0]);
  for (const c of COMMON) names.delete(c);
  // "Hillside Evening School" đứng đầu câu: từ viết hoa liền trước một tên cũng thuộc tên đó
  for (const c of clips) for (const m of c.text.matchAll(/\b([A-Z][a-z]+) (?=([A-Z][a-z]+))/g)) if (names.has(m[2]) && !LEADS.has(m[1]) && !COMMON.has(m[1])) names.add(m[1]);
  return [...new Set(clips[index].text.match(/[A-Z][a-z]+/g) ?? [])].filter((w) => names.has(w));
}

/** Từ rút gọn không có trong từ điển: tra từ chính ("haven't" → "have", "I've" → "I"). */
export function lookupWord(shown: string): string {
  const w = shown.replace(/[’]/g, "'");
  const whole: Record<string, string> = { "won't": "will", "can't": "can", "shan't": "shall", "let's": "let", "o'clock": "o'clock" };
  return whole[w.toLowerCase()] ?? w.replace(/n't$/i, "").replace(/'(s|m|re|ve|ll|d)$/i, "");
}

/** Từ viết hoa trong tên gọi nhưng vẫn mang nghĩa thường ("Aunt Jo", "Dad"): không ghi chú là tên riêng. */
const CALLED = new Set("Aunt Uncle Cousin Dad Mum Grandma Grandpa Grandmother Grandfather Lady Sir Some Last".split(" "));
/** Từ thường mà trong bài nghe là tên người; không tra nghĩa "hóa đơn", "đánh dấu", "cứng", "con sếu". */
const PEOPLE = new Set(["Bill", "Mark", "Harding", "Wells", "Crane", "Snowy"]);
/** "sure": nằm trong tên riêng; "maybe": viết hoa chưa chắc do là tên (đầu câu), chỉ coi là tên khi không tra ra nghĩa; "letter": đang đánh vần. */
export type NameKind = "person" | "sure" | "maybe" | "letter";
export function nameKind(clips: ListeningClip[], index: number, position: number, word: string): NameKind | undefined {
  const words = clips[index].text.split(" ");
  if (/^[A-Z]$/.test(word)) return [words[position - 1], words[position + 1]].some((x) => /^[A-HJ-Z][,.]?$/.test(x ?? "")) ? "letter" : undefined;
  if (PEOPLE.has(word)) return "person";
  if (!/^[A-Z][a-z]/.test(word) || CALLED.has(word)) return undefined;
  return position > 0 && namesIn(clips, index).includes(word) && !/[.!?]$/.test(words[position - 1]) ? "sure" : "maybe";
}
