import { z } from "zod";
import { isCopied } from "./ai/model";
import { gradeQuestion } from "./grade-preview";
import { checkExam } from "./check-exam";
import { allQuestions, fmtPoints, isChoice, LETTERS, round, totalPoints, type ExamContent, type ExamMeta, type Group, type Passage, type QType, type Question } from "./model";

/** Giao đề, chấm điểm: các quy tắc thuần (không đụng CSDL) để kiểm thử riêng. */
export const MODES = ["PRACTICE", "TEST"] as const;
export type Mode = (typeof MODES)[number];
export const MODE_VI: Record<Mode, string> = { PRACTICE: "Tự luyện", TEST: "Kiểm tra" };
export const REVEALS = ["AFTER_SUBMIT", "AFTER_DUE", "MANUAL"] as const;
export type Reveal = (typeof REVEALS)[number];
export const REVEAL_VI: Record<Reveal, string> = { AFTER_SUBMIT: "Ngay khi học sinh nộp bài", AFTER_DUE: "Sau khi hết hạn nộp", MANUAL: "Khi thầy cô bấm công bố" };
/** Bài kiểm tra: còn lượt làm thì chưa được xem đáp án, nên chữ hiện ra phải nói đúng như vậy. */
export const revealText = (r: Reveal, mode: Mode, limited: boolean) => (r !== "AFTER_SUBMIT" || mode === "PRACTICE" ? REVEAL_VI[r] : limited ? "Khi đã dùng hết lượt làm" : "Khi thu bài hoặc hết hạn nộp");
export const SHARE_VI: Record<string, { label: string; cls: string }> = {
  PENDING: { label: "Chờ duyệt", cls: "bg-warning-container text-on-warning-container" },
  CHANGES: { label: "Cần chỉnh sửa", cls: "bg-warning-container text-on-warning-container" },
  REJECTED: { label: "Không được duyệt", cls: "bg-error-container text-on-error-container" },
  PUBLISHED: { label: "Đã vào kho chung", cls: "bg-success-container text-on-success-container" },
  WITHDRAWN: { label: "Đã thu hồi khỏi kho chung", cls: "bg-slate-100 text-slate-700" },
};
/** Mạng chậm lúc sát giờ: máy chủ vẫn nhận bài trong khoảng này. */
export const GRACE_MS = 30_000;

const when = z.coerce.date().nullable();
const limits = {
  durationMinutes: z.number().int("Thời gian là số phút nguyên").min(1, "Thời gian ít nhất 1 phút").max(300, "Thời gian tối đa 300 phút").nullable(),
  maxAttempts: z.number().int().min(1, "Ít nhất 1 lượt").max(20, "Tối đa 20 lượt").nullable(),
  opensAt: when,
  dueAt: when,
  revealWhen: z.enum(REVEALS),
  instructions: z.string().trim().max(1000, "Lời dặn tối đa 1.000 ký tự").default(""),
};
type Limits = { opensAt: Date | null; dueAt: Date | null; revealWhen: Reveal };
const checkTimes = (v: Limits, ctx: z.RefinementCtx) => {
  if (v.opensAt && v.dueAt && v.dueAt <= v.opensAt) ctx.addIssue({ code: "custom", path: ["dueAt"], message: "Hạn nộp phải sau giờ mở đề." });
  if (v.revealWhen === "AFTER_DUE" && !v.dueAt) ctx.addIssue({ code: "custom", path: ["dueAt"], message: "Hãy chọn hạn nộp, vì đáp án được công bố sau hạn này." });
};
export const assignSchema = z
  .object({ clientKey: z.string().uuid(), classIds: z.array(z.string().uuid()).min(1, "Hãy chọn ít nhất một lớp").max(30), mode: z.enum(MODES), shuffleQuestions: z.boolean().default(false), shuffleOptions: z.boolean().default(false), ...limits })
  .strict()
  .superRefine(checkTimes);
export const assignEditSchema = z.object(limits).strict().superRefine(checkTimes);

/** Những điều phải sửa trước khi học sinh được làm đề. Rỗng = giao được. */
export function releaseBlockers(c: ExamContent, meta: Pick<ExamMeta, "title" | "scale">): string[] {
  const out: string[] = [];
  const qs = allQuestions(c);
  if (!meta.title.trim()) out.push("Đề chưa có tên.");
  if (!qs.length) return [...out, "Đề chưa có câu hỏi nào."];
  const { issues } = checkExam(c, meta.scale);
  const bad = qs.filter((q) => issues.get(q.id)?.some((i) => i.level === "error"));
  if (bad.length) out.push(`${bad.length} câu chưa đủ nội dung hoặc đáp án: câu ${bad.slice(0, 12).map((q) => q.number || "chưa có số").join(", ")}${bad.length > 12 ? "…" : ""}.`);
  const copied = qs.filter(isCopied).length;
  if (copied) out.push(`${copied} câu còn nguyên văn đề tham khảo (câu hỏi hoặc bài đọc, bài nghe). Hãy thay bằng câu mới, hoặc mở câu và bấm “Đã kiểm tra” nếu thầy cô có quyền dùng.`);
  const empty = qs.filter((q) => q.points === null).length;
  if (empty) out.push(`${empty} câu chưa có điểm.`);
  else if (Math.abs(totalPoints(c) - meta.scale) > 0.02) out.push(`Tổng điểm các câu là ${fmtPoints(totalPoints(c))}, chưa bằng thang điểm ${fmtPoints(meta.scale)}.`);
  return out;
}

/** Số phần nghe chưa có file: vẫn giao được (thầy cô có thể tự mở loa ở lớp) nhưng phải báo rõ. */
export const silentGroups = (c: ExamContent) => c.groups.filter((g) => g.part === "LISTENING" && g.questions.length && !g.audioId && !g.audioUrl && !g.questions.some((q) => q.audioId)).length;

// ---------- Đảo câu, đảo phương án ----------

function rng(seed: number, salt: string) {
  let a = seed >>> 0;
  for (let i = 0; i < salt.length; i++) a = Math.imul(a ^ salt.charCodeAt(i), 0x01000193) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffled<T>(list: readonly T[], next: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Chỉ đảo các câu độc lập, cùng dạng. Câu theo đoạn đọc, bảng, hình, bài nghe và bài viết, bài nói giữ nguyên thứ tự. */
export function canShuffleQuestions(g: Group): boolean {
  const type = g.questions[0]?.type;
  if (type === "ESSAY" || type === "SPEAKING" || g.questions.some((q) => q.type !== type)) return false;
  if (g.questions.length < 2 || g.passage.length || g.audioId || g.audioUrl || g.transcript.trim() || g.part === "LISTENING") return false;
  const refers = /(?:câu|questions?|sentences?)\s*(?:trên|dưới|trước|sau|above|below|\d)/i;
  return !g.questions.some((q) => refers.test(q.prompt) || q.audioId);
}
const plain = (s: string) => s.replace(/\*\*/g, "").trim().toLowerCase();
const FIXED = /^(?:true|false|not given|ng|t|f|yes|no|đúng|sai|[a-l]|[ivx]+|\d+)\.?$|\b(?:above|below)\b|^(?:all|none|both|neither|either) (?:of|are|is|a\b|b\b)|\b[a-d]\s*(?:and|or|&|,|\+|và|hoặc)\s*[a-d]\b|^(?:cả|tất cả|không có)\s/i;
/** Phương án nhắc tới nhau ("Both A and B"), theo thứ tự trong câu (tìm lỗi sai) hoặc dùng chung cho cả nhóm thì không đảo. */
export function canShuffleOptions(q: Question, g: Group): boolean {
  if (!isChoice(q.type) || q.options.length < 2) return false;
  const opts = q.options.map(plain);
  if (opts.some((o) => FIXED.test(o))) return false;
  const prompt = plain(q.prompt);
  const labels = new Set([...q.prompt.matchAll(/\(([A-D])\)|(?<![\p{L}])([A-D])[.)]/gu)].map((m) => m[1] ?? m[2]));
  if (labels.size >= 2 || (prompt && opts.every((o) => o && prompt.includes(o)))) return false;
  const sig = opts.join("|");
  return !g.questions.some((x) => x.id !== q.id && x.options.length === opts.length && x.options.map(plain).join("|") === sig);
}

// ---------- Bài của học sinh: KHÔNG có đáp án ----------

export type StudentQuestion = {
  id: string; number: string; type: QType; prompt: string; points: number;
  /** `i` là vị trí gốc, gửi lại máy chủ khi trả lời. */
  options: { i: number; text: string }[];
  imageIds: string[]; hasAudio: boolean; playsUsed: number;
  minWords: number | null; maxWords: number | null; prepSeconds: number | null; speakSeconds: number | null;
};
export type StudentGroup = { id: string; part: Group["part"]; section: string; title: string; instructions: string; passage: Passage[]; hasAudio: boolean; maxPlays: number | null; playsUsed: number; questions: StudentQuestion[] };
type Order = { seed: number; shuffleQuestions: boolean; shuffleOptions: boolean };

/**
 * Chép TỪNG trường được phép. Trường mới thêm vào đề sau này mặc định không tới học sinh,
 * nên không thể lộ đáp án do quên xóa.
 */
export function studentView(c: ExamContent, o: Order, plays: Record<string, number> = {}): StudentGroup[] {
  return c.groups.filter((g) => g.questions.length).map((g) => {
    const order = o.shuffleQuestions && canShuffleQuestions(g) ? shuffled(g.questions, rng(o.seed, g.id)) : g.questions;
    return {
      id: g.id, part: g.part, section: g.section, title: g.title, instructions: g.instructions, passage: g.passage,
      hasAudio: Boolean(g.audioId || g.audioUrl), maxPlays: g.maxPlays, playsUsed: plays[g.id] ?? 0,
      questions: order.map((q, slot) => {
        const options = q.options.map((text, i) => ({ i, text }));
        return {
          id: q.id, number: g.questions[slot].number, type: q.type, prompt: q.prompt, points: q.points ?? 0,
          options: !isChoice(q.type) ? [] : o.shuffleOptions && canShuffleOptions(q, g) ? shuffled(options, rng(o.seed, q.id)) : options,
          imageIds: q.imageIds, hasAudio: Boolean(q.audioId), playsUsed: plays[q.id] ?? 0,
          minWords: q.minWords, maxWords: q.maxWords, prepSeconds: q.prepSeconds, speakSeconds: q.speakSeconds,
        };
      }),
    };
  });
}

// ---------- Trả lời, chấm ----------

export type Given = Record<string, number[] | string>;
export type Mark = { right: boolean | null; points: number };
export type ManualMark = { points: number; comment?: string };

/** Nhận câu trả lời từ trình duyệt: bỏ câu lạ, phương án lạ, cắt độ dài. `null` = xóa câu trả lời. */
export function cleanAnswers(c: ExamContent, input: Record<string, unknown>): Record<string, number[] | string | null> {
  const out: Record<string, number[] | string | null> = {};
  for (const q of allQuestions(c)) {
    if (!Object.hasOwn(input, q.id)) continue;
    const v = input[q.id];
    if (isChoice(q.type)) {
      const picks = Array.isArray(v) ? [...new Set(v)].filter((n): n is number => Number.isInteger(n) && n >= 0 && n < q.options.length).sort((a, b) => a - b) : [];
      out[q.id] = picks.length ? (q.type === "MCQ" ? picks.slice(0, 1) : picks) : null;
    } else if (q.type !== "SPEAKING") {
      out[q.id] = typeof v === "string" && v.trim() ? v.slice(0, q.type === "ESSAY" ? 20_000 : 1000) : null;
    }
  }
  return out;
}
export function mergeAnswers(old: Given, patch: Record<string, number[] | string | null>): Given {
  const out: Given = { ...old };
  for (const [k, v] of Object.entries(patch)) if (v === null) delete out[k];
  else out[k] = v;
  return out;
}

/** Chấm phần máy chấm được; câu tự luận, nói để `right: null` chờ giáo viên. Bài viết, bài nói bỏ trống thì 0 điểm, không cần chấm. */
export function gradeAll(c: ExamContent, given: Given, recorded: ReadonlySet<string> = new Set()): Record<string, Mark> {
  const out: Record<string, Mark> = {};
  for (const q of allQuestions(c)) {
    const blank = q.type === "ESSAY" ? !given[q.id] : q.type === "SPEAKING" ? !recorded.has(q.id) : false;
    const right = blank ? false : gradeQuestion(q, given[q.id]);
    out[q.id] = { right, points: right ? (q.points ?? 0) : 0 };
  }
  return out;
}
export function sumScore(marks: Record<string, Mark>, manual: Record<string, ManualMark>) {
  let score = 0, pending = 0;
  for (const [id, m] of Object.entries(marks)) {
    const hand = Object.hasOwn(manual, id) ? manual[id] : undefined;
    if (hand) score += hand.points;
    else if (m.right === null) pending++;
    else score += m.points;
  }
  return { score: round(score), pending };
}
export const maxScoreOf = (c: ExamContent) => totalPoints(c);
/** Điểm hiển thị: hai chữ số thập phân. */
export const fmtScore = (n: number | null | undefined) => (n === null || n === undefined ? "–" : fmtPoints(Math.round(n * 100) / 100));

// ---------- Khi nào học sinh được xem đáp án ----------

export type RevealRule = { mode: string; revealWhen: string; revealedAt: Date | null; dueAt: Date | null; closedAt: Date | null; maxAttempts: number | null };
/** `used`: số lượt em đã dùng. Bài kiểm tra còn lượt làm thì chưa cho xem, kể cả khi chọn "ngay khi nộp". */
export function answersOpen(a: RevealRule, used: number, now = Date.now()): boolean {
  if (a.revealedAt) return true;
  const over = (a.dueAt !== null && now > a.dueAt.getTime() + GRACE_MS) || a.closedAt !== null;
  if (a.revealWhen === "AFTER_SUBMIT") return a.mode === "PRACTICE" || over || (a.maxAttempts !== null && used >= a.maxAttempts);
  if (a.revealWhen === "AFTER_DUE") return a.dueAt !== null && now > a.dueAt.getTime() + GRACE_MS;
  return false;
}
/** Hạn nộp của một lượt: hết giờ làm bài hoặc hết hạn chung, cái nào đến trước. */
export function deadlineOf(start: Date, minutes: number | null, due: Date | null): Date | null {
  const end = minutes === null ? null : new Date(start.getTime() + minutes * 60_000);
  return end && due ? (end < due ? end : due) : (end ?? due);
}

/** Câu trả lời của học sinh dưới dạng chữ, để giáo viên đọc và xuất Excel. */
export function givenText(q: Question, v: number[] | string | undefined): string {
  if (Array.isArray(v)) return v.map((i) => LETTERS[i]).join(", ");
  return v ?? "";
}
