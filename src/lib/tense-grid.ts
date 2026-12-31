/** Bảng "Tọa độ thì": mỗi thì là một cặp mốc (cột) và góc nhìn (hàng). Dạng động từ ghép tự động theo thứ tự mảnh. */
export const ANCHORS = { past: "Quá khứ", present: "Hiện tại", future: "Tương lai" } as const;
export const VIEWS = {
  whole: { name: "Nhìn trọn", ask: "Nêu trọn cả việc, không nhìn vào lúc đang dở?" },
  inside: { name: "Nhìn giữa", ask: "Việc đang dở dang tại mốc?" },
  back: { name: "Nhìn lại", ask: "Tính từ trước đến mốc thì sao?" },
  process: { name: "Nhìn lại quá trình", ask: "Việc kéo dài liên tục đến mốc bao lâu?" },
} as const;
export type Anchor = keyof typeof ANCHORS;
export type View = keyof typeof VIEWS;
export type Voice = "active" | "passive";
export const ANCHOR_KEYS = Object.keys(ANCHORS) as Anchor[];
export const VIEW_KEYS = Object.keys(VIEWS) as View[];

const TENSE_NAME: Record<View, string> = { whole: "đơn", inside: "tiếp diễn", back: "hoàn thành", process: "hoàn thành tiếp diễn" };
export const tenseName = (a: Anchor, v: View) => `${ANCHORS[a]} ${TENSE_NAME[v]}`;

type Verb = { base: string; s: string; past: string; v3: string; ing: string };
const WRITE: Verb = { base: "write", s: "writes", past: "wrote", v3: "written", ing: "writing" };
const PATTERN: Verb = { base: "V", s: "V(s/es)", past: "V2/V-ed", v3: "V3", ing: "V-ing" };
const FORMS: Record<"be" | "have", Omit<Verb, "s" | "past"> & Record<"present" | "past", { one: string; all: string }>> = {
  be: { base: "be", v3: "been", ing: "being", present: { one: "is", all: "am/is/are" }, past: { one: "was", all: "was/were" } },
  have: { base: "have", v3: "had", ing: "having", present: { one: "has", all: "have/has" }, past: { one: "had", all: "had" } },
};

/** Ghép mảnh: mốc → (have + V3) → (be + V-ing) → (be + V3). Mỗi mảnh quyết định dạng của từ ngay sau. `one`: chia với chủ ngữ số ít. */
function chain(a: Anchor, v: View, voice: Voice, verb: Verb, one: boolean): string[] {
  const parts: { word: "be" | "have"; next: "v3" | "ing" }[] = [];
  if (v === "back" || v === "process") parts.push({ word: "have", next: "v3" });
  if (v === "inside" || v === "process") parts.push({ word: "be", next: "ing" });
  if (voice === "passive") parts.push({ word: "be", next: "v3" });
  const out: string[] = a === "future" ? ["will"] : [];
  let form: "first" | "base" | "v3" | "ing" = a === "future" ? "base" : "first";
  for (const p of parts) {
    out.push(form === "first" ? FORMS[p.word][a === "past" ? "past" : "present"][one ? "one" : "all"] : FORMS[p.word][form]);
    form = p.next;
  }
  out.push(form === "first" ? (a === "past" ? verb.past : verb.s) : verb[form]);
  return out;
}
export const tensePattern = (a: Anchor, v: View, voice: Voice) => chain(a, v, voice, PATTERN, false).join(" + ");
export const tenseVerb = (a: Anchor, v: View, voice: Voice) => chain(a, v, voice, WRITE, true).join(" ");

/** Đúng quy tắc nhưng hầu như không gặp: chỉ cần nhận biết. */
export const isRare = (a: Anchor, v: View, voice: Voice) => voice === "passive" && (v === "process" || (v === "inside" && a === "future"));

type Example = { en: string; vi: string };
export const EXAMPLES: Record<Voice, Record<Anchor, Partial<Record<View, Example>>>> = {
  active: {
    past: {
      whole: { en: "Mai *wrote* a letter yesterday.", vi: "Hôm qua Mai viết một lá thư." },
      inside: { en: "Mai *was writing* a letter at eight o'clock last night.", vi: "Tám giờ tối qua Mai đang viết một lá thư." },
      back: { en: "Mai *had written* the letter before I came.", vi: "Mai đã viết xong lá thư trước khi tôi đến." },
      process: { en: "Mai *had been writing* for an hour when I came.", vi: "Khi tôi đến, Mai đã viết được một tiếng rồi." },
    },
    present: {
      whole: { en: "Mai *writes* a letter every week.", vi: "Tuần nào Mai cũng viết một lá thư." },
      inside: { en: "Mai *is writing* a letter now.", vi: "Bây giờ Mai đang viết một lá thư." },
      back: { en: "Mai *has written* two letters so far.", vi: "Đến giờ Mai đã viết được hai lá thư." },
      process: { en: "Mai *has been writing* for an hour.", vi: "Mai viết suốt một tiếng nay." },
    },
    future: {
      whole: { en: "Mai *will write* a letter tomorrow.", vi: "Ngày mai Mai sẽ viết một lá thư." },
      inside: { en: "Mai *will be writing* a letter at eight o'clock tomorrow evening.", vi: "Tám giờ tối mai Mai sẽ đang viết một lá thư." },
      back: { en: "Mai *will have written* the letter by Friday.", vi: "Chậm nhất là thứ Sáu, Mai sẽ viết xong lá thư." },
      process: { en: "By nine o'clock, Mai *will have been writing* for an hour.", vi: "Đến chín giờ, Mai sẽ viết được một tiếng." },
    },
  },
  passive: {
    past: {
      whole: { en: "The letter *was written* yesterday.", vi: "Lá thư được viết hôm qua." },
      inside: { en: "The letter *was being written* at eight o'clock last night.", vi: "Tám giờ tối qua lá thư đang được viết." },
      back: { en: "The letter *had been written* before I came.", vi: "Lá thư đã được viết xong trước khi tôi đến." },
    },
    present: {
      whole: { en: "A letter *is written* every week.", vi: "Mỗi tuần có một lá thư được viết." },
      inside: { en: "The letter *is being written* now.", vi: "Bây giờ lá thư đang được viết." },
      back: { en: "The letter *has been written*.", vi: "Lá thư đã được viết xong." },
    },
    future: {
      whole: { en: "The letter *will be written* tomorrow.", vi: "Ngày mai lá thư sẽ được viết." },
      back: { en: "The letter *will have been written* by Friday.", vi: "Chậm nhất là thứ Sáu, lá thư sẽ được viết xong." },
    },
  },
};
