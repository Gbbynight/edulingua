import { BLANK, fold, MARK, Rich, tidy, type Block } from "./blocks";
import { answerSlots, findOptions, QUESTION_RE, toLines, type Line } from "./lines";
import { EXPLAIN_RE, inlineAnswer, isAnswerHeading, isBlankOnly, pickCode } from "./parse-answers";
import { newId, type Part, type QType } from "./model";

/**
 * Nhận diện đề: tách phần, nhóm, câu hỏi, phương án, đoạn văn dùng chung.
 * Chỉ dùng quy tắc (không gọi AI). Điều gì chưa chắc thì ghi vào `notes` để giáo viên kiểm tra, không đoán im lặng.
 */
export type RawOption = { text: Rich; label: Rich; starred: boolean };
export type RawQuestion = {
  id: string;
  number: number;
  lines: Rich[];
  options: RawOption[];
  explanation: string;
  inlineAnswer: string | null;
  images: string[];
  notes: string[];
  src: [number, number];
  type: QType;
  /** Câu nằm trong chỗ trống của đoạn văn, ví dụ (16). */
  inPassage: boolean;
};
export type RawBody = { kind: "text"; rich: Rich; boxed: boolean } | { kind: "table"; rows: Rich[][] } | { kind: "image"; id: string };
export type RawGroup = {
  id: string;
  part: Part;
  section: string;
  title: string;
  instructions: string[];
  body: RawBody[];
  questions: RawQuestion[];
  /** Danh sách phương án dùng chung (nối, chọn tiêu đề). */
  shared: RawOption[];
  pointsEach: number | null;
  pointsTotal: number | null;
  /** Nhóm tự sinh khi gặp đoạn văn không có tiêu đề. */
  soft: boolean;
  src: [number, number];
};
export type RawExam = {
  groups: RawGroup[];
  header: string[];
  /** Phần đáp án và lời bài nghe nằm cuối file (nếu có). */
  answerBlocks: Block[];
  scriptBlocks: Block[];
  tests: string[];
  notes: string[];
};

const SECTION_RE = /^(?:SECTION|PHẦN|PHÂN|PART)\s*\.?\s*(?:[IVXLC]+|\d+|[A-H]|MỘT|HAI|BA|BỐN)\b\s*[.:)\-–—]?\s*/i;
const PART_RE = /^(?:PART|BÀI(?:\s*TẬP)?|EXERCISE|EX|TASK|ACTIVITY)\s*\.?\s*(?:\d+|[IVX]+|[A-H])\b\s*[.:)\-–—]?\s*/i;
const ROMAN_RE = /^(?:[IVX]{1,5}|[A-H])\s*[.:)/\-–]\s*(?=\S)/;
const NUMBERED_TASK_RE = /^\d{1,2}\s*[.:)]\s*(?=\S)/;
const TEST_RE = /^(?:ENGLISH\s+|PRACTICE\s+)?(?:TEST|ĐỀ(?:\s+(?:THI|KIỂM TRA|ÔN|LUYỆN)(?:\s+\p{L}+){0,4})?)(?:\s*(?:SỐ|NO\.?|NUMBER))?\s*[:.]?\s*(\d{1,3})\s*[.:]?\s*$/iu;
const SKILL_WORD = /\b(listening|phonetics?|pronunciation|lexico|lexical|vocabulary|grammar|use of english|language|reading|writing|writitng|speaking|stress)\b|nghe hiểu|nghe hieu|đọc hiểu|ngữ âm|ngữ pháp|từ vựng|phần viết|phần nghe|phần đọc|phần nói|phát âm|trọng âm/i;
const VERB_EN =
  "choose|circle|pick|read|listen|complete|fill|give|supply|use|write|rewrite|re-write|put|mark|find|identify|correct|rearrange|re-arrange|reorder|make|match|decide|you will hear|you are going to|you will listen|finish|each of the following|there (?:is|are) (?:a |an |one |some |\\d+ )?(?:mistakes?|errors?)|look at|answer the|answer these|build|combine|change|indicate|select|talk|describe|underline|arrange|do as|turn the|what do you say|in each|for (?:each|questions?|the following)|which (?:word|of the)|odd one|the (?:passage|text|following|sentences?) (?:below |above )?(?:has|have|contains?|below)|tick|cross out|questions?\\s+(?:from\\s+)?\\d+\\s*(?:[-–]|to)\\s*\\d+|translate|join|connect|discuss|imagine|some of";
const VERB_VI = "chọn|cho (?:dạng|biết|đúng|thì)|sử dụng|dùng|điền|đặt câu|viết|tìm|sắp xếp|đọc|nghe|hoàn thành|khoanh|nối|dựa|em hãy|hãy|chia|ghép|chuyển|trả lời|đánh dấu|gạch|xác định|dịch|nói|kể|sửa";
const INSTRUCTION_RE = new RegExp(`^(?:[•*\\-–➢✓]\\s*)?(?:(?:${VERB_EN})\\b|(?:${VERB_VI})(?=\\s))`, "i");
const SCRIPT_RE = /^\W*(?:audio\s*scrip\w*|tape\s*scrip\w*|transcrip\w*|listening\s*scrip\w*|lời\s*(?:bài\s*)?nghe|kịch\s*bản\s*nghe)\b/i;
const END_RE = /^[\s\-–—_=*.]*(?:the\s+end|hết|end of (?:the )?test|good luck)[\s\-–—_=*.!]*$/i;
const PROCTOR_RE = /^(?:\W*)(?:cán bộ coi thi|giám thị|thí sinh không được|họ (?:và|,) tên (?:thí sinh|học sinh)|số báo danh|ghi chú:|your answers?\b|answers?\s*:?\s*$|trang\s*\d+)/i;
const TF_RE = /\btrue\b.{0,40}\bfalse\b|\bT\s*\/\s*F\b|\(T\).{0,30}\(F\)|đúng\s*(?:\(Đ\))?\s*(?:hay|hoặc|và|\/|,|-)\s*(?:là\s*)?(?:sai|\(?S\b)|\byes\b.{0,20}\bno\b.{0,20}not given/i;
const NG_RE = /not given|\bNG\b|not mentioned|doesn[’']t say|không (?:có|được) (?:thông tin|nhắc)/i;
export const ERROR_RE = /mistake|error|incorrect|not correct|needs? (?:to be )?correct|lỗi sai|sửa lỗi|tìm lỗi|phần sai/i;
const ESSAY_RE = /\b(?:essay|paragraphs?|composition|letter|e-?mail|article|story|short passage)\b|đoạn văn|bài văn|bài luận|bức thư|lá thư/i;
const NOT_ESSAY_RE = /rewrite|sentence|blank|gap|choose|read the|missing|complete the (?:following )?(?:passage|paragraph|letter|email|story)|fill|put the|viết lại|hoàn thành|điền|đọc đoạn|\bfind\b|mistake|\btìm\b|lỗi/i;
const MULTI_RE = /(?:choose|select|tick|pick)\s+(?:the\s+)?(?:two|three|2|3)\b|(?:two|three|2|3) (?:correct |right )?(?:answers|options|letters)|chọn (?:hai|ba|2|3|nhiều) (?:đáp án|phương án)|nhiều đáp án/i;

export function skillOf(text: string): Part | null {
  const t = text.toLowerCase();
  if (/listen|you will hear|recording|nghe hiểu|phần nghe|bài nghe|^nghe\s|\shear\s/.test(t)) return "LISTENING";
  if (/speaking|phần nói|interview|talk about|\btell (?:a|the) story|nói về|luyện nói/.test(t)) return "SPEAKING";
  if (/writi?i?t?ng|rewrite|re-write|essay|paragraph about|same (?:meaning|as)|means? (?:exactly )?the same|similar meaning|viết lại|phần viết|viết (?:một|đoạn|bài)|rearrange|sắp xếp (?:lại )?(?:các )?từ|sentence (?:building|transformation)|words? given (?:into|to make)|make (?:complete |meaningful |up )?sentences?/.test(t)) return "WRITING";
  if (/reading|passage|đọc|read the (?:following )?(?:text|letter|email|article|paragraph|advert)|\btext\b/.test(t)) return "READING";
  if (/phonetic|pronunciation|pronounced|stress|lexico|lexical|vocabulary|grammar|use of english|language|phát âm|ngữ âm|trọng âm|ngữ pháp|từ vựng|preposition|giới từ|correct form|verb|synonym|antonym|closest|opposite|từ loại/.test(t)) return "LANGUAGE";
  return null;
}

const num = (s: string) => Number(s.replace(",", "."));
/** "(3.0 points - 0.15/ each)", "(2 điểm)", "mỗi câu 0,2 điểm". */
export function pointsIn(text: string): { each: number | null; total: number | null } {
  const each =
    /(\d+(?:[.,]\d+)?)\s*(?:đ|điểm|pts?|points?|marks?)?\s*\/\s*(?:\d\s*)?(?:each|câu|question|sentence|item|correct)/i.exec(text) ??
    /(?:mỗi|each|one)\s+(?:câu|ý|correct|question|sentence|item)?\s*(?:đúng|trả lời đúng|answer|carries|is worth|gets|scores|được|=|:)*\s*(\d+(?:[.,]\d+)?)\s*(?:đ|điểm|pts?|points?|marks?)/i.exec(text) ??
    /(\d+(?:[.,]\d+)?)\s*(?:đ|điểm|pts?|points?|marks?)\s*(?:each|cho mỗi câu|mỗi câu)/i.exec(text);
  const rest = each ? text.replace(each[0], " ") : text;
  const total = /(?<![\d.,])(\d+(?:[.,]\d+)?)\s*(?:đ|điểm|pts?|points?|marks?|ms)(?![\p{L}])/iu.exec(rest);
  const ok = (m: RegExpExecArray | null) => (m && num(m[1]) > 0 && num(m[1]) <= 100 ? num(m[1]) : null);
  return { each: ok(each), total: ok(total) };
}

type Heading = { level: "section" | "part"; label: string; rest: string };

function headingOf(t: string, rich: Rich): Heading | null {
  if (t.length > 400) return null;
  const caps = (s: string) => s.length >= 3 && s === s.toUpperCase() && /\p{L}{3}/u.test(s);
  const bold = rich.share(MARK.bold) >= 0.8;
  const sec = SECTION_RE.exec(t);
  if (sec && (!/^part/i.test(t) || (SKILL_WORD.test(t.slice(sec[0].length, sec[0].length + 40)) && caps(t.slice(0, 12).replace(/\d/g, ""))))) {
    return { level: "section", label: t, rest: "" };
  }
  const part = PART_RE.exec(t);
  if (part) return { level: "part", label: part[0], rest: t.slice(part[0].length) };
  const roman = ROMAN_RE.exec(t);
  // "A. writing  B. wrote …" là dòng phương án
  if (roman && findOptions(t, 0).length >= 2) return null;
  if (roman) {
    const rest = t.slice(roman[0].length);
    const bare = rest.replace(/\(.*$|[.:].*$/, "").trim();
    if (SKILL_WORD.test(bare) && (caps(bare) || bare.split(/\s+/).length <= 4)) return { level: "section", label: t, rest: "" };
    if (INSTRUCTION_RE.test(rest) && rest.length >= 12) return { level: "part", label: roman[0], rest };
  }
  // "1. Choose the best answer …" in đậm, kết thúc như lời dẫn: là tên bài chứ không phải câu hỏi
  const task = NUMBERED_TASK_RE.exec(t);
  if (task && bold && INSTRUCTION_RE.test(t.slice(task[0].length)) && t.length >= 30 && !t.includes(BLANK)) return { level: "part", label: task[0], rest: t.slice(task[0].length) };
  const bare = t.replace(/\(.*$|[:.].*$/, "").trim();
  if (bare.length <= 60 && SKILL_WORD.test(bare) && caps(bare) && bare.split(/\s+/).length <= 7) return { level: "section", label: t, rest: "" };
  return null;
}

const RANGE_RE = /^\s*(?:\(?\s*(?:questions?|câu|q)\s*(?:from\s*|hỏi\s*|từ\s*)?\d+\s*(?:[-–—]|to|đến)\s*(?:câu\s*)?\d+\s*\)?|for questions? \d+\s*(?:[-–]|to)\s*\d+,?)\s*[.:\-–]?\s*/i;
const POINTS_NOTE_RE = /\s*\((?=[^()]*(?:points?|pts?|điểm|đ\b|marks?|ms\b|each))[^()]*\)?\s*[.:]?\s*/gi;

export function parseExam(blocks: readonly Block[], opts: { test?: number } = {}): RawExam {
  const exam: RawExam = { groups: [], header: [], answerBlocks: [], scriptBlocks: [], tests: [], notes: [] };
  let lines = toLines(blocks);

  // File gom nhiều đề ("TEST 01", "TEST 02"…): mỗi lần đọc một đề
  const starts = lines.flatMap((l, i) => (l.kind === "text" && TEST_RE.test(l.rich.text.trim()) ? [{ i, name: tidy(l.rich.text) }] : []));
  const distinct = starts.filter((s, k) => starts.findIndex((x) => fold(x.name) === fold(s.name)) === k);
  const hasQuestions = (a: number, b: number) => lines.slice(a, b).filter((l) => l.kind !== "image" && (l.kind !== "text" || QUESTION_RE.test(l.rich.text.trim()))).length >= 3;
  if (distinct.length >= 2 && distinct.every((s, k) => hasQuestions(s.i, distinct[k + 1]?.i ?? lines.length))) {
    exam.tests = distinct.map((s) => s.name);
    const at = Math.min(Math.max(0, opts.test ?? 0), distinct.length - 1);
    // Đáp án của mọi đề đặt chung ở cuối file: giữ lại cho đề đang đọc (phần của đề nào do pickCode chọn)
    let asked = 0;
    const end = lines.findIndex((l, i) => i > distinct[distinct.length - 1].i && l.kind === "text" && (QUESTION_RE.test(l.rich.text.trim()) ? (asked++, false) : asked >= 3 && isAnswerHeading(l.rich.text)));
    if (end >= 0 && at < distinct.length - 1) {
      const tail = blocks.slice(lines[end].src);
      if (pickCode(tail, null).codes.length >= 2) exam.answerBlocks.push(...tail);
    }
    lines = lines.slice(distinct[at].i, distinct[at + 1]?.i ?? lines.length);
  }

  const p = new Parser(exam, blocks);
  for (let i = 0; i < lines.length; i++) {
    const ahead = lines.slice(i + 1, i + 9).filter((l) => l.kind !== "text" || l.rich.text.trim());
    if (p.feed(lines[i], ahead)) break;
  }
  p.finish(lines[lines.length - 1]?.src ?? 0);
  return exam;
}

class Parser {
  private section = "";
  private sectionSkill: Part | null = null;
  private sectionPoints: { each: number | null; total: number | null; groups: RawGroup[] } = { each: null, total: null, groups: [] };
  private sectionStats: (typeof this.sectionPoints)[] = [];
  private g: RawGroup | null = null;
  private q: RawQuestion | null = null;
  private slots: number[] = [];
  private seenQuestion = false;
  private explaining = false;
  /** Phương án C đứng cùng hàng với A (xếp theo cột), chờ B ở hàng sau. */
  private waiting: { q: RawQuestion; option: RawOption } | null = null;
  /** Dòng ngay dưới dòng đang đọc. */
  private below = "";
  private mode: "exam" | "script" = "exam";

  constructor(
    private exam: RawExam,
    private blocks: readonly Block[],
  ) {}

  private open(src: number, over: Partial<RawGroup> = {}): RawGroup {
    this.close(src);
    this.g = { id: newId("g"), part: this.sectionSkill ?? "LANGUAGE", section: this.section, title: "", instructions: [], body: [], questions: [], shared: [], pointsEach: null, pointsTotal: null, soft: false, src: [src, src], ...over };
    return this.g;
  }

  /** Trả về true khi phần còn lại là đáp án (dừng đọc đề). */
  feed(l: Line, ahead: readonly Line[] = []): boolean {
    const next = ahead[0];
    this.below = next?.kind === "text" ? next.rich.text.trim() : "";
    if (l.kind !== "text") {
      if (this.mode === "script") this.pushScript(l.src);
      else this.object(l);
      return false;
    }
    const rich = l.rich.trim();
    const t = tidy(rich.text);
    if (!t) return false;

    if (this.seenQuestion && isAnswerHeading(t, this.listFollows(ahead))) {
      this.exam.answerBlocks.push(...this.blocks.slice(l.src));
      return true;
    }
    if (this.q && this.mode === "exam") {
      const direct = inlineAnswer(t);
      if (direct) {
        if (this.q.inlineAnswer && this.q.inlineAnswer !== direct) this.q.notes.push(`Dưới câu này ghi hai đáp án khác nhau: “${this.q.inlineAnswer.slice(0, 40)}” và “${direct.slice(0, 40)}”.`);
        this.q.inlineAnswer = direct;
        this.q.src[1] = l.src;
        this.explaining = false;
        return false;
      }
    }
    if (SCRIPT_RE.test(t) && t.length <= 60) {
      this.mode = "script";
      this.q = null;
      return false;
    }
    if (this.mode === "script") {
      // Lời bài nghe đặt giữa đề: kết thúc khi gặp mục lớn khác
      const h = headingOf(t, rich);
      if (h?.level !== "section" || skillOf(h.label) === "LISTENING") {
        this.pushScript(l.src);
        return false;
      }
      this.mode = "exam";
    }
    if (END_RE.test(t) || /^[-_=*.\s]{3,}$/.test(t)) return false;
    if (PROCTOR_RE.test(t) && (!this.g || this.seenQuestion) && t.length < 120) {
      if (!this.g) this.exam.header.push(t);
      return false;
    }

    // Đang đọc dở các phương án: "D. discuss…" là phương án D, không phải mục D
    let h = headingOf(t, rich);
    if (h?.level === "section" && this.q && this.isOption(t, rich, this.q, next)) h = null;
    if (this.q && this.q.options.length < 8 && h?.level !== "section" && /^\*?[A-H]/i.test(t) && this.optionsOn(rich, this.q, l.src)) return false;
    if (h?.level === "section") {
      this.close(l.src);
      this.section = tidy(h.label.replace(POINTS_NOTE_RE, " ")).slice(0, 200);
      this.sectionSkill = skillOf(h.label);
      const pts = pointsIn(h.label);
      this.sectionPoints = { ...pts, groups: [] };
      this.sectionStats.push(this.sectionPoints);
      return false;
    }
    if (h) {
      const g = this.open(l.src);
      const pts = pointsIn(t);
      g.pointsEach = pts.each;
      g.pointsTotal = pts.total;
      g.title = tidy(h.label.replace(/[.:)/\-–\s]+$/, ""));
      const rest = tidy(h.rest.replace(POINTS_NOTE_RE, " ").replace(RANGE_RE, ""));
      if (rest) g.instructions.push(rest);
      this.setSkill(g, t);
      return false;
    }

    const qm = QUESTION_RE.exec(rich.text);
    const slots = answerSlots(rich.text);
    if (slots && !(slots.length === 1)) {
      if (this.g) this.slots.push(...slots);
      return false;
    }
    if (!qm && INSTRUCTION_RE.test(t) && t.length >= 25 && !(this.q && findOptions(rich.text, this.q.options.length).length)) {
      if (!this.g || this.g.questions.length) this.open(l.src);
      const g = this.g!;
      const pts = pointsIn(t);
      g.pointsEach ??= pts.each;
      g.pointsTotal ??= pts.total;
      // Lời dẫn đứng sau đoạn văn vẫn là lời dẫn; bỏ phần ghi điểm
      g.instructions.push(tidy(t.replace(POINTS_NOTE_RE, " ").replace(RANGE_RE, (m) => (m.trim().length === t.length ? "" : m))));
      this.setSkill(g, g.instructions.join(" "));
      return false;
    }
    if (qm && this.question(rich, qm, l.src)) return false;
    if (this.q && this.optionsOn(rich, this.q, l.src)) return false;
    if (!this.g) {
      this.exam.header.push(t);
      return false;
    }
    this.continuation(rich, t, l, next);
    return false;
  }

  /** Trong vài dòng tới có danh sách đánh số lại từ đầu hoặc bảng đáp án. */
  private listFollows(ahead: readonly Line[]): boolean {
    const top = this.q?.number ?? this.exam.groups.at(-1)?.questions.at(-1)?.number ?? 0;
    return ahead.slice(0, 3).some((l) => {
      if (l.kind !== "text") return l.kind === "table" && Boolean(l.answers);
      const m = QUESTION_RE.exec(l.rich.text.trim());
      return m !== null && Number(m[1] ?? m[2]) <= top;
    });
  }

  /** "A. reading", "D. Speaking" là phương án của câu đang đọc hay tên một mục lớn? */
  private isOption(t: string, rich: Rich, q: RawQuestion, next?: Line): boolean {
    const m = /^\*?\(?([A-Ha-h])\s?[.)]\s*(.*)$/.exec(t);
    const k = q.options.length;
    if (!m || m[1].toUpperCase().charCodeAt(0) - 65 !== k) return false;
    if (!k) return next?.kind === "text" && /^\*?\(?B\s?[.)]/i.test(next.rich.text.trim());
    const look = (r: Rich) => `${r.text === r.text.toUpperCase() && /\p{L}{3}/u.test(r.text)}${r.share(MARK.bold) >= 0.8}`;
    if (q.options.every((o) => look(o.text) !== look(rich.slice(rich.text.indexOf(m[2])))) && /[A-Z]{3}/.test(m[2])) return false;
    // Các câu trước trong nhóm đều có đúng chừng này phương án: câu này đã đủ
    const before = this.g!.questions.filter((x) => x !== q && x.options.length);
    return !(before.length && before.every((x) => x.options.length === k));
  }

  private pushScript(src: number) {
    const b = this.blocks[src];
    if (this.exam.scriptBlocks[this.exam.scriptBlocks.length - 1] !== b) this.exam.scriptBlocks.push(b);
  }

  private setSkill(g: RawGroup, text: string) {
    const own = skillOf(text);
    g.part = this.sectionSkill ?? own ?? g.part;
    // "PART I. PHONETICS" là LANGUAGE nhưng lời dẫn "Listen…" rõ ràng hơn tên mục
    if (own === "LISTENING" || (own === "SPEAKING" && !this.sectionSkill)) g.part = own;
  }

  private question(rich: Rich, m: RegExpExecArray, src: number): boolean {
    const n = Number(m[1] ?? m[2]);
    if (!n) return false;
    // "(16) ____ …" mở đầu một dòng của đoạn văn hay biểu mẫu, không phải câu hỏi
    if (/^\(\d+\)\s*______/.test(rich.text) && !this.g?.questions.length) return false;
    const prev = this.q?.number ?? 0;
    // "1990: …" hay "12.5 %" đã bị loại bởi biểu thức; số nhảy quá xa trong đoạn văn thì coi là chữ thường
    if (this.g && !this.g.questions.length && this.g.body.length && !m[1] && n > 250) return false;
    if (this.q && n - prev > 60) return false;
    if (!this.g) this.open(src, { soft: true });
    // Đánh số lại từ 1 mà không có tiêu đề mới: tách thành nhóm riêng để không trùng số
    if (n === 1 && prev >= 3 && this.g!.questions.some((x) => x.number === 1)) {
      const old = this.g!;
      this.open(src, { part: old.part, instructions: [...old.instructions] });
    }
    this.explaining = false;
    this.seenQuestion = true;
    const g = this.g!;
    const q: RawQuestion = { id: newId("q"), number: n, lines: [], options: [], explanation: "", inlineAnswer: null, images: [], notes: [], src: [src, src], type: "TEXT", inPassage: false };
    // Nhóm tự sinh chỉ có một dòng ngắn rồi câu kế tiếp: dòng đó thuộc câu trước
    if (g.soft && !g.questions.length && this.exam.groups.length) {
      const last = this.exam.groups[this.exam.groups.length - 1];
      const lastQ = last.questions[last.questions.length - 1];
      const text = g.body.map((b) => (b.kind === "text" ? b.rich.text : "")).join("\n").trim();
      if (lastQ && !g.instructions.length && g.body.every((b) => b.kind === "text") && text.length < 200 && n === lastQ.number + 1 && last.section === g.section) {
        if (text) {
          lastQ.explanation = tidy(`${lastQ.explanation}\n${text}`);
          lastQ.notes.push("Có dòng chữ sau các phương án được đưa vào phần giải thích. Hãy xem lại.");
        }
        this.exam.groups.pop();
        this.g = last;
      }
    }
    this.g!.questions.push(q);
    this.q = q;
    const rest = rich.slice(m[0].length).trim();
    if (this.byColumn(rest, q)) return true;
    let opts = rest.text ? findOptions(rest.text, 0) : [];
    if (opts.length < 2) {
      // "58. systems  B. sounds  C. languages": người soạn gõ sót chữ A hoặc dấu chấm sau A
      const fromB = findOptions(rest.text, 1);
      const lead = fromB.length >= 2 ? rest.text.slice(0, fromB[0].from).trim() : "";
      if (lead && lead.length <= 40 && !lead.includes(BLANK)) {
        const a = /^A\s+/.exec(rest.text)?.[0].length ?? 0;
        opts = [{ letter: 0, from: 0, to: a, starred: false }, ...fromB];
        q.notes.push("Phương án A trong file gõ thiếu chữ “A.”. Hãy xem lại.");
      }
    }
    if (opts.length >= 2 || (opts.length === 1 && opts[0].from === 0 && rest.text.length > 2)) this.addOptions(rest, opts, q);
    else if (rest.text) q.lines.push(rest);
    return true;
  }

  private addOptions(rich: Rich, opts: ReturnType<typeof findOptions>, q: RawQuestion) {
    const before = rich.slice(0, opts[0].from).trim();
    if (before.text) q.lines.push(before);
    opts.forEach((o, i) => {
      q.options.push({ label: rich.slice(o.from, o.to).trim(), text: rich.slice(o.to, opts[i + 1]?.from ?? rich.length).trim(), starred: o.starred });
    });
  }

  /** Phương án xếp theo cột: hàng trên "A. … C. …", hàng dưới "B. … D. …". */
  private byColumn(rich: Rich, q: RawQuestion): boolean {
    const hold = this.waiting?.q === q ? this.waiting : null;
    const [x, y] = hold ? ["B", "D"] : ["A", "C"];
    if (!hold && q.options.length) return false;
    const m = new RegExp(`^\\*?\\(?${x}\\s?[.)]\\s*(?=\\S)`, "i").exec(rich.text);
    const second = m && new RegExp(`\\s\\*?\\(?${y}\\s?[.)]\\s*(?=\\S)`, "i").exec(rich.text.slice(m[0].length));
    const option = (from: number, mid: number, to: number): RawOption => ({ label: rich.slice(from, mid).trim(), text: rich.slice(mid, to).trim(), starred: rich.text[from] === "*" });
    if (!hold) {
      const between = m && second ? rich.text.slice(m[0].length, m[0].length + second.index) : "";
      if (!m || !second || /\s\*?\(?B\s?[.)]/i.test(between)) return false;
      const after = rich.text.slice(m[0].length + second.index + second[0].length);
      // "vitamin C." hay "Washington D. C." nằm trong phương án A: hàng dưới phải là "B. … D. …" mới là xếp theo cột
      const columns = /^\*?\(?B\s?[.)]/i.test(this.below) && (/\s\(?D\s?[.)]\s*\S/i.test(this.below) || /(?:\t| {2,})$/.test(`${between}${second[0][0]}`));
      if (!columns || /\s\(?B\s?[.)]/i.test(after)) return false;
      const at = m[0].length + second.index;
      q.options.push(option(0, m[0].length, at));
      this.waiting = { q, option: option(at + 1, at + second[0].length, rich.length) };
      return true;
    }
    this.waiting = null;
    if (!m) {
      q.options.push(hold.option);
      q.notes.push("Các phương án trong file xếp không theo thứ tự A, B, C, D. Hãy xem lại bản gốc.");
      return false;
    }
    const at = second ? m[0].length + second.index : rich.length;
    q.options.push(option(0, m[0].length, at), hold.option);
    if (second) q.options.push(option(at + 1, at + second[0].length, rich.length));
    return true;
  }

  private optionsOn(rich: Rich, q: RawQuestion, src: number): boolean {
    if (this.byColumn(rich, q)) {
      q.src[1] = src;
      return true;
    }
    const opts = findOptions(rich.text, q.options.length);
    if (!opts.length || opts[0].from !== 0 || opts[0].letter !== q.options.length) return false;
    // Dòng "A  B  C  D" dưới câu tìm lỗi sai: nhãn của các phần gạch chân
    this.addOptions(rich, opts, q);
    q.src[1] = src;
    return true;
  }

  private continuation(rich: Rich, t: string, l: Extract<Line, { kind: "text" }>, next?: Line) {
    const g = this.g!;
    const q = this.q;
    if (!q || q !== g.questions[g.questions.length - 1]) {
      // Trước câu đầu tiên của nhóm: danh sách phương án dùng chung hoặc đoạn văn
      const opts = findOptions(rich.text, g.shared.length);
      if (opts.length && opts[0].from === 0 && (opts.length >= 2 || g.shared.length || /^[A-L]\s*[.)]/.test(t))) {
        opts.forEach((o, i) => g.shared.push({ label: rich.slice(o.from, o.to).trim(), text: rich.slice(o.to, opts[i + 1]?.from ?? rich.length).trim(), starred: o.starred }));
        // tiêu đề đoạn dài (bài nối tiêu đề) vẫn cần hiện trong bài đọc
        if (t.length > 160) g.body.push({ kind: "text", rich, boxed: false });
        return;
      }
      // Lời dẫn bị ngắt xuống dòng
      if (!g.body.length && g.instructions.length && /^[a-z(]/.test(t) && !/[.!?:]$/.test(g.instructions[g.instructions.length - 1]) && t.length < 200) {
        g.instructions[g.instructions.length - 1] += ` ${t}`;
        return;
      }
      g.body.push({ kind: "text", rich, boxed: Boolean(l.boxed) });
      return;
    }
    if (EXPLAIN_RE.test(t) || this.explaining) {
      this.explaining = true;
      q.explanation = tidy(`${q.explanation}\n${t.replace(EXPLAIN_RE, "")}`);
      q.src[1] = l.src;
      return;
    }
    if (isBlankOnly(t.replace(/^[•\-–→*➢+=>]+/, ""))) {
      if (/^[•→➢]/.test(t) && !q.options.length && q.lines.length === 1) q.lines.push(rich);
      q.src[1] = l.src;
      return;
    }
    const letters = t.replace(/[^\p{L}]/gu, "");
    if (/^ABCD?E?$/.test(letters) && t.length < 60) {
      // nhãn A B C D đặt dưới các phần gạch chân
      q.src[1] = l.src;
      return;
    }
    const complete = q.options.length >= 2;
    const bullet = /^[•\-–→➢+=*]/.test(t);
    const shortTask = g.questions.every((x) => x.lines.reduce((s, r) => s + r.length, 0) < 400);
    if (complete || (!bullet && t.length > 260 && shortTask) || (l.boxed && !bullet)) {
      const carryOn = complete && q.options.length && !/[.?!:]$/.test(q.options[q.options.length - 1].text.text) && /^[a-z]/.test(t) && t.length < 120;
      if (carryOn) {
        const last = q.options[q.options.length - 1];
        last.text = Rich.join([last.text, rich], " ");
        q.src[1] = l.src;
        return;
      }
      const s = this.open(l.src, { soft: true, part: g.part });
      s.body.push({ kind: "text", rich, boxed: Boolean(l.boxed) });
      if (next?.kind === "text" && !this.sectionSkill) this.setSkill(s, s.part === "LANGUAGE" && t.length > 260 ? "reading passage" : "");
      return;
    }
    q.lines.push(rich);
    q.src[1] = l.src;
  }

  private object(l: Exclude<Line, { kind: "text" }>) {
    if (l.kind === "table" && l.answers) {
      this.exam.answerBlocks.push(this.blocks[l.src]);
      return;
    }
    if (l.kind === "image") {
      if (!this.g) {
        // Hình trước phần đầu tiên (logo…) giữ lại ở nhóm đầu
        this.open(l.src, { soft: true });
      }
      if (this.q) {
        this.q.images.push(l.id);
        if (this.g!.questions.length > 1) this.q.notes.push("Hình nằm gần câu này. Hãy kiểm tra hình thuộc đúng câu.");
      } else this.g!.body.push({ kind: "image", id: l.id });
      return;
    }
    if (l.kind === "match") {
      if (!this.g || this.g.questions.length) this.open(l.src, { soft: !this.g });
      for (const left of l.left) {
        const m = QUESTION_RE.exec(left.text)!;
        this.question(left, m, l.src);
      }
      this.q = null;
      for (const r of l.right) {
        const m = /^([A-L])\s*[.)]\s*/i.exec(r.text)!;
        this.g!.shared.push({ label: r.slice(0, m[0].length), text: r.slice(m[0].length).trim(), starred: false });
      }
      return;
    }
    const text = l.rows.flat().map((c) => c.text).join(" ");
    const nums = [...text.matchAll(/\(?(\d{1,3})\)?\s*[.:)]?/g)].map((m) => Number(m[1]));
    if (isBlankOnly(text.replace(/\(?\d{1,3}\)?\s*[.:)]?/g, ""))) {
      if (this.g && nums.length) this.slots.push(...nums);
      return;
    }
    if (!this.g) {
      // Bảng tiêu đề của đề: tên trường, kỳ thi, thời gian
      if (!/\(\d{1,3}\)/.test(text)) {
        this.exam.header.push(...l.rows.flat().flatMap((c) => c.text.split("\n")).map(tidy).filter(Boolean));
        return;
      }
      this.open(l.src, { soft: true });
    } else if (this.g.questions.length) this.open(l.src, { soft: true, part: this.g.part });
    this.g!.body.push({ kind: "table", rows: l.rows });
  }

  private close(src: number) {
    if (this.waiting) {
      this.waiting.q.options.push(this.waiting.option);
      this.waiting.q.notes.push("Các phương án trong file xếp không theo thứ tự A, B, C, D. Hãy xem lại bản gốc.");
      this.waiting = null;
    }
    const g = this.g;
    if (!g) return;
    this.g = null;
    this.q = null;
    this.explaining = false;
    g.src[1] = Math.max(g.src[0], src - 1);
    const slots = this.slots;
    this.slots = [];
    resolveGroup(g, slots);
    if (!g.questions.length && !g.body.length && !g.instructions.length && !g.title) return;
    if (g.questions.length) this.seenQuestion = true;
    this.exam.groups.push(g);
    this.sectionPoints.groups.push(g);
  }

  finish(src: number) {
    this.close(src + 1);
    const ex = this.exam;
    // Nhóm chỉ có lời dẫn hoặc đoạn văn: gộp vào nhóm câu hỏi ngay sau, không bỏ nội dung
    for (let i = 0; i < ex.groups.length; i++) {
      const g = ex.groups[i];
      if (g.questions.length) continue;
      const nx = ex.groups[i + 1];
      if (nx && nx.section === g.section && !(g.title && nx.title)) {
        const title = g.title && !nx.title ? g.title : "";
        nx.title = nx.title || title;
        nx.instructions.unshift(...(g.title && nx.title !== g.title ? [`${g.title}. ${g.instructions[0] ?? ""}`.trim(), ...g.instructions.slice(1)] : g.instructions));
        nx.body.unshift(...g.body);
        nx.shared = nx.shared.length ? nx.shared : g.shared;
        nx.pointsTotal ??= g.pointsTotal;
        nx.pointsEach ??= g.pointsEach;
        nx.src[0] = g.src[0];
        if (!this.sectionSkill && g.part !== "LANGUAGE") nx.part = g.part;
        resolveGroup(nx, []);
        ex.groups.splice(i, 1);
        i--;
      } else ex.notes.push(`Phần “${tidy(g.title || g.section || g.instructions[0] || "không có tên").slice(0, 80)}” có chữ nhưng không tách được câu hỏi nào. Nội dung vẫn được giữ trong phần đó.`);
    }
    this.sectionStats.push(this.sectionPoints);
    for (const s of new Set(this.sectionStats)) sharePoints(s);
  }
}

/** Điểm từng câu: ưu tiên "0,2/câu"; không có thì chia đều tổng điểm của phần hoặc của mục. */
function sharePoints(s: { each: number | null; total: number | null; groups: RawGroup[] }) {
  for (const g of s.groups) if (g.pointsEach === null && g.pointsTotal !== null && g.questions.length) g.pointsEach = g.pointsTotal / g.questions.length;
  const left = s.groups.filter((g) => g.pointsEach === null && g.questions.length);
  if (!left.length) return;
  if (s.each !== null) left.forEach((g) => (g.pointsEach = s.each));
  else if (s.total !== null) {
    const used = s.groups.filter((g) => g.pointsEach !== null).reduce((a, g) => a + g.pointsEach! * g.questions.length, 0);
    const n = left.reduce((a, g) => a + g.questions.length, 0);
    if (s.total > used) left.forEach((g) => (g.pointsEach = (s.total! - used) / n));
  }
}

/** Số câu đặt trong đoạn văn hoặc bảng: "(16) ____", "16. ____", "____ (16)". */
export function passageNumbers(text: string): { n: number; at: number; end: number; sure: boolean }[] {
  const out: { n: number; at: number; end: number; sure: boolean }[] = [];
  for (const m of text.matchAll(/\((\d{1,3})\)|(?<![\d.,])(\d{1,3})\s*[.)]?\s*(?=_{6})/g)) {
    const around = text.slice(Math.max(0, m.index - 8), m.index + m[0].length + 8);
    out.push({ n: Number(m[1] ?? m[2]), at: m.index, end: m.index + m[0].length, sure: around.includes("___") });
  }
  return out;
}

function resolveGroup(g: RawGroup, slots: number[]) {
  const how = tidy([g.title, ...g.instructions].join(" "));
  const bodyText = g.body.map((b) => (b.kind === "text" ? b.rich.text : b.kind === "table" ? b.rows.flat().map((c) => c.text).join(" \n ") : "")).join("\n");

  // 1. Chỗ trống có số trong đoạn văn / bảng
  const spots = passageNumbers(bodyText);
  const known = new Map(g.questions.map((q) => [q.number, q]));
  const runs = spots.filter((s, i) => s.sure || known.has(s.n) || slots.includes(s.n) || spots[i - 1]?.n === s.n - 1 || spots[i + 1]?.n === s.n + 1);
  // "(100)" lạc giữa đoạn văn không nối với dãy số đang có
  for (let i = runs.length - 1; i > 0; i--) if (!known.has(runs[i].n) && runs[i].n - runs[i - 1].n > 20) runs.splice(i, 1);
  const asPassage = runs.length >= 2 || runs.some((r) => r.sure);
  if (asPassage) {
    for (const r of runs) {
      const q = known.get(r.n);
      if (q) q.inPassage = true;
      else if (!g.questions.some((x) => x.number === r.n)) {
        const hint = /^[\s_.]*\(([A-Z][A-Z\s/-]*|[a-z]+)\)/.exec(bodyText.slice(r.end, r.end + 60));
        const nq: RawQuestion = { id: newId("q"), number: r.n, lines: hint ? [Rich.of(`Từ cho sẵn: ${hint[1]}`)] : [], options: [], explanation: "", inlineAnswer: null, images: [], notes: [], src: [...g.src], type: "TEXT", inPassage: true };
        known.set(r.n, nq);
        g.questions.push(nq);
      }
    }
    if (g.questions.some((q) => q.inPassage && !q.options.length)) g.questions.sort((a, b) => a.number - b.number);
  }
  // 2. Ô trả lời có số nhưng không thấy câu hỏi tương ứng
  const missing = [...new Set(slots)].filter((n) => n > 0 && !known.has(n));
  if (missing.length && (g.part === "LISTENING" || !g.questions.length) && missing.length <= 40) {
    for (const n of missing) g.questions.push({ id: newId("q"), number: n, lines: [], options: [], explanation: "", inlineAnswer: null, images: [], notes: ["Chỉ thấy ô trả lời, chưa thấy câu hỏi. Hãy xem lại bản gốc."], src: [...g.src], type: "TEXT", inPassage: false });
    g.questions.sort((a, b) => a.number - b.number);
  }

  // 3. Danh sách phương án dùng chung bị gắn nhầm vào câu cuối
  const last = g.questions[g.questions.length - 1];
  if (last && !g.shared.length && g.questions.length >= 3 && last.options.length >= 3 && g.questions.slice(0, -1).every((q) => !q.options.length)) {
    g.shared = last.options;
    last.options = [];
  }
  const noOptions = g.questions.filter((q) => !q.options.length);
  if (g.shared.length >= 2 && noOptions.length === g.questions.length && noOptions.length) {
    const long = g.shared.some((o) => o.text.length > 160);
    for (const q of g.questions) q.options = g.shared.map((o) => ({ ...o, text: long ? Rich.of(`Đoạn ${o.label.text.replace(/[^A-L]/gi, "")}`) : o.text, label: Rich.of(o.label.text), starred: false }));
    g.shared = [];
  } else if (g.shared.length && !g.body.some((b) => b.kind === "text" && b.rich.text.includes(g.shared[0].text.text))) {
    // Không dùng làm phương án chung được → giữ lại dưới dạng chữ
    for (const o of g.shared) g.body.push({ kind: "text", rich: Rich.join([o.label, o.text], " "), boxed: false });
    g.shared = [];
  }

  // 4. Dạng câu
  const error = ERROR_RE.test(how);
  const tf = TF_RE.test(how) && !/multiple|choose the (?:best|correct)/i.test(how);
  const speaking = g.part === "SPEAKING";
  const essay = ESSAY_RE.test(how) && !NOT_ESSAY_RE.test(how);
  if (!g.questions.length && (speaking || essay)) {
    // Đề tự luận / nói không đánh số: cả phần là một câu
    const text = g.body.filter((b) => b.kind === "text").map((b) => b.rich);
    g.body = g.body.filter((b) => b.kind !== "text");
    g.questions.push({ id: newId("q"), number: 0, lines: text.length ? text : [Rich.of(g.instructions.join("\n"))], options: [], explanation: "", inlineAnswer: null, images: [], notes: [], src: [...g.src], type: speaking ? "SPEAKING" : "ESSAY", inPassage: false });
  }
  for (const q of g.questions) {
    if (!q.options.length && tf) q.options = [Rich.of("True"), Rich.of("False"), ...(NG_RE.test(how) ? [Rich.of("Not given")] : [])].map((text) => ({ text, label: Rich.of(""), starred: false }));
    if (!q.options.length && error) {
      const line = q.lines[0];
      const segs = line?.segments(MARK.underline) ?? [];
      if (segs.length >= 3 && segs.length <= 5) {
        q.options = segs.map((s) => ({ text: Rich.of(s.text.replace(/\s*\(?[A-E]\)?$/, "")), label: Rich.of(""), starred: false }));
      }
    }
    if (speaking) q.type = "SPEAKING";
    else if (q.options.length >= 2) q.type = MULTI_RE.test(how) ? "MULTI" : "MCQ";
    else if (essay) q.type = "ESSAY";
    else q.type = "TEXT";
    if (q.options.some((o) => /(?:^|\s)\(?[A-H]\s?[.)]\s*\p{L}/u.test(o.text.text) && !/\b[A-Z]\.\s?[A-Z]\./.test(o.text.text))) q.notes.push("Có phương án bị dính vào nhau hoặc gõ sai chữ cái A, B, C, D. Hãy xem lại bản gốc.");
    // Chỉ một phương án: có lẽ là chữ thường bắt đầu bằng "A."
    if (q.options.length === 1) {
      q.lines.push(Rich.join([q.options[0].label, q.options[0].text], " "));
      q.options = [];
      q.notes.push("Chỉ thấy một phương án. Hãy xem lại bản gốc.");
    }
  }
}
