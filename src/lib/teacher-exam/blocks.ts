import { z } from "zod";

/**
 * Nội dung thô đọc được từ Word hoặc từ phần dán – dạng trung gian dùng chung cho mọi nguồn.
 * Word (server/docx/read-docx.ts) và phần dán (html-blocks.ts) đều đổi về dạng này,
 * sau đó MỘT bộ nhận diện duy nhất (parse-exam.ts) làm việc trên nó.
 */
export const runSchema = z.object({
  t: z.string().max(20_000),
  /** gạch chân */ u: z.boolean().optional(),
  /** đậm */ b: z.boolean().optional(),
  /** tô nền (bút dạ) */ h: z.boolean().optional(),
  /** chữ màu khác đen */ c: z.boolean().optional(),
});
export type Run = z.infer<typeof runSchema>;

const paraSchema = z.object({ k: z.literal("p"), runs: z.array(runSchema).max(3000), img: z.array(z.string().max(80)).max(20).optional() });
export type Para = z.infer<typeof paraSchema>;
const tableSchema = z.object({ k: z.literal("t"), rows: z.array(z.array(z.array(paraSchema).max(300)).max(60)).max(400) });
export type Table = z.infer<typeof tableSchema>;
export const blockSchema = z.discriminatedUnion("k", [paraSchema, tableSchema]);
export type Block = z.infer<typeof blockSchema>;
export const blocksSchema = z.array(blockSchema).max(6000);

const U = 1, B = 2, H = 4, C = 8;
export const MARK = { underline: U, bold: B, highlight: H, color: C } as const;

/** Chỗ trống trong đề: dãy gạch dưới, chấm chấm hoặc dấu ba chấm liền nhau → một kiểu duy nhất. */
export const BLANK = "______";
// Không dùng nhóm lặp lồng nhau: dòng gạch dưới rất dài sẽ làm treo máy chủ
const BLANK_RE = /_[_ ]*_[.…]{2,}|_[_ ]*_|\.{4,}[.…]*|…[.…]+/g;

/** Chuỗi kèm định dạng từng ký tự – cắt, ghép mà không mất gạch chân. */
const CYRILLIC: Record<string, string> = { А: "A", В: "B", С: "C", Е: "E", Н: "H", а: "a", с: "c", е: "e" };
export class Rich {
  constructor(
    readonly text: string,
    readonly marks: readonly number[],
  ) {}
  static of(text: string, mark = 0) {
    return new Rich(text, new Array(text.length).fill(mark));
  }
  static fromRuns(runs: readonly Run[]): Rich {
    let text = "";
    const marks: number[] = [];
    for (const r of runs) {
      let t = r.t.replace(/\*\*/g, "").replace(/\u00a0|\u2002|\u2003|\u3000/g, " ").replace(/[\u200b\u00ad\ufeff]/g, "")
        // Đề chép từ web Nga hay dùng chữ В, С Kirin trông giống hệt B, C
        .replace(/(?<!\p{L})[АВСЕНасе](?!\p{L})/gu, (ch) => CYRILLIC[ch] ?? ch);
      let m = (r.u ? U : 0) | (r.b ? B : 0) | (r.h ? H : 0) | (r.c ? C : 0);
      // Khoảng trắng / tab gạch chân = chỗ trống để điền
      if (r.u && /^\s+$/.test(t) && (t.includes("\t") || t.length >= 3)) {
        t = BLANK;
        m = 0;
      }
      text += t;
      for (let i = 0; i < t.length; i++) marks.push(m);
    }
    return new Rich(text, marks).normalizeBlanks();
  }
  static join(parts: readonly Rich[], sep: string): Rich {
    let text = "";
    const marks: number[] = [];
    parts.forEach((p, i) => {
      if (i) {
        text += sep;
        for (let j = 0; j < sep.length; j++) marks.push(0);
      }
      text += p.text;
      marks.push(...p.marks);
    });
    return new Rich(text, marks);
  }
  get length() {
    return this.text.length;
  }
  slice(from: number, to = this.text.length) {
    return new Rich(this.text.slice(from, to), this.marks.slice(from, to));
  }
  trim() {
    const s = this.text.length - this.text.trimStart().length;
    const e = this.text.trimEnd().length;
    return e <= s ? new Rich("", []) : this.slice(s, e);
  }
  split(sep: string): Rich[] {
    const out: Rich[] = [];
    let at = 0;
    for (;;) {
      const i = this.text.indexOf(sep, at);
      if (i < 0) break;
      out.push(this.slice(at, i));
      at = i + sep.length;
    }
    out.push(this.slice(at));
    return out;
  }
  /** Thay đoạn khớp bằng chuỗi khác (không định dạng). */
  replace(re: RegExp, to: string): Rich {
    const parts: Rich[] = [];
    let at = 0;
    for (const m of this.text.matchAll(re)) {
      parts.push(this.slice(at, m.index), Rich.of(to));
      at = m.index + m[0].length;
    }
    return parts.length ? Rich.join([...parts, this.slice(at)], "") : this;
  }
  normalizeBlanks() {
    return this.replace(BLANK_RE, BLANK);
  }
  /** Tỉ lệ ký tự (không tính khoảng trắng) mang định dạng `mark`. */
  share(mark: number): number {
    let n = 0, hit = 0;
    for (let i = 0; i < this.text.length; i++) {
      if (/\s/.test(this.text[i])) continue;
      n++;
      if (this.marks[i] & mark) hit++;
    }
    return n ? hit / n : 0;
  }
  /** Các đoạn liền nhau mang định dạng `mark` (bỏ đoạn chỉ có khoảng trắng hoặc chỗ trống). */
  segments(mark: number): { from: number; to: number; text: string }[] {
    const out: { from: number; to: number; text: string }[] = [];
    let s = -1;
    for (let i = 0; i <= this.text.length; i++) {
      const on = i < this.text.length && (this.marks[i] & mark) !== 0;
      if (on && s < 0) s = i;
      if (!on && s >= 0) {
        // khoảng trắng giữa hai đoạn cùng định dạng không làm đứt đoạn
        const gap = /^\s+/.exec(this.text.slice(i))?.[0].length ?? 0;
        if (gap && this.marks[i + gap] & mark) {
          i += gap - 1;
          continue;
        }
        const text = this.text.slice(s, i);
        if (/[^\s_]/.test(text)) out.push({ from: s, to: i, text: text.trim() });
        s = -1;
      }
    }
    return out;
  }
  /** Chuỗi lưu vào đề: phần gạch chân thành **…** (cùng ký hiệu với phân hệ Ôn luyện HSG). */
  toMarked(): string {
    let out = "";
    let at = 0;
    for (const s of this.segments(U)) {
      const raw = this.text.slice(s.from, s.to);
      const lead = raw.length - raw.trimStart().length;
      const inner = raw.trim();
      out += this.text.slice(at, s.from + lead);
      out += /\n/.test(inner) ? inner : `**${inner}**`;
      at = s.from + lead + inner.length;
    }
    out += this.text.slice(at);
    return tidy(out);
  }
  plain() {
    return tidy(this.text);
  }
}

export function tidy(s: string) {
  return s
    .replace(/[ \t]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Bỏ dấu tiếng Việt, chữ thường – để so tên file và tiêu đề. */
export function fold(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
}
