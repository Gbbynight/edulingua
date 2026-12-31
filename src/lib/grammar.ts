/** Ôn luyện ngữ pháp (v0.15.0): kiểu dữ liệu và hàm thuần. Nội dung ở content/grammar, chỉ đọc ở máy chủ vì có đáp án. */
export const GRAMMAR_LEVELS = { recognition: "Nhận biết", understanding: "Thông hiểu", application: "Vận dụng" } as const;
export type GrammarLevel = keyof typeof GRAMMAR_LEVELS;
/** Bài làm được chấm riêng từng phần: ba mức của chuyên đề, bài kiểm tra chuyên đề (lớp 7, 8, 9), hoặc bài ôn tập cuối chặng. */
export type GrammarPart = GrammarLevel | "test" | "review";
export const PART_LABEL: Record<GrammarPart, string> = { ...GRAMMAR_LEVELS, test: "Kiểm tra", review: "Ôn tập" };
export const GRAMMAR_LEVEL_ORDER = Object.keys(GRAMMAR_LEVELS) as GrammarLevel[];

type Base = { id: string; level: GrammarPart; prompt: string; explain: string; /** Câu ôn tập: chuyên đề cần xem lại. */ topic?: string; /** Câu kiểm tra: mức của câu, dùng để xét đạt. */ of?: GrammarLevel };
/** Trắc nghiệm: `why` ghi lý do sai của từng lựa chọn không đúng; không có thì phần giải thích nói chung cho cả câu. */
export type ChoiceQuestion = Base & { options: { id: string; text: string }[]; answer: string; why?: Record<string, string> };
/** Tự điền: `accept[0]` là đáp án hiển thị, các phần tử sau là cách viết khác cũng được chấp nhận. */
export type TypedQuestion = Base & { accept: string[] };
export type GrammarQuestion = ChoiceQuestion | TypedQuestion;

/** Mảnh ghép công thức: s chủ ngữ, x be/trợ động từ, n not, v động từ, a trạng từ, w từ để hỏi, o phần còn lại, q dấu hỏi. */
export type TileKind = "s" | "x" | "n" | "v" | "a" | "w" | "o" | "q";
/** repeat: lặp lại; span: đang dở dang quanh lúc nói; past: đã xong; future: chưa xảy ra; pastspan: đang dở dang lúc đó; interrupt: việc ngắn xen vào việc dài; untilnow: kéo dài đến nay; sometime: trước đây, không rõ lúc nào; result: đã xong, còn kết quả bây giờ. */
export type TimeLane = { label: string; shape: "repeat" | "span" | "past" | "future" | "pastspan" | "interrupt" | "untilnow" | "sometime" | "result"; note: string; example: string };
/** Công thức, biểu đồ, bài giải mẫu: chỉ có ở các chuyên đề về thì. Trong ghi chú, phần tiếng Anh đánh dấu bằng *...*. */
export type GrammarVisual = {
  key: { equations: string[]; note: string };
  chart: { type: "timeline"; lanes: TimeLane[]; caption: string } | { type: "scale"; levels: [string, string, number][]; caption: string };
  groups: { title: string; rows: { sign: string; tiles: { kind: TileKind; text: string }[]; example: string; note: string }[] }[];
  cases?: { title: string; left: string; rows: { result: string; when: string; example: string }[]; note?: string };
  solved: { problem: string; steps: { ask: string; do: string }[]; answer: string };
};

export type GrammarTopic = {
  id: string; slug: string; titleVi: string; titleEn: string; core: boolean; units: number[]; goal: string;
  /** Sơ đồ tóm tắt: một câu hỏi và các nhánh "khi nào → dùng gì → ví dụ". */
  map: { title: string; branches: { when: string; use: string; example: string }[] };
  theory: { title: string; items: string[] }[];
  formulas: { pattern: string; use: string; example: string }[];
  /** `en` đánh dấu phần cần chú ý bằng *...*; `say` là câu đọc khi khác câu viết (số, ngày tháng). */
  examples: { en: string; vi: string; say?: string }[];
  words: { word: string; ipa: string }[];
  errors: { wrong: string; right: string; why: string }[];
  questions: GrammarQuestion[];
  visual?: GrammarVisual;
};
export type GrammarBook = { grade: number; stages: { title: string; note: string; topics: string[]; review: { slug: string; questions: GrammarQuestion[] } }[]; topics: GrammarTopic[] };

/** Câu hỏi gửi cho học sinh trước khi nộp: không kèm đáp án, giải thích. */
export type PublicQuestion = { id: string; level: GrammarPart; prompt: string; options?: { id: string; text: string }[] };
export type QuestionResult = { id: string; correct: boolean; answer: string; explain: string; why?: Record<string, string>; review?: { slug: string; title: string } };

export const isChoice = (q: GrammarQuestion): q is ChoiceQuestion => "options" in q;
export const toPublic = (q: GrammarQuestion): PublicQuestion => ({ id: q.id, level: q.level, prompt: q.prompt, ...(isChoice(q) ? { options: q.options } : {}) });

/** So câu tự điền: bỏ qua hoa thường, khoảng trắng thừa, dấu kết câu và kiểu dấu nháy cong. */
export function normalizeAnswer(s: string): string {
  return s.normalize("NFC").toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, " ").replace(/\s+([.,?!])/g, "$1").replace(/,\s*/g, ", ").trim().replace(/[.,?!]+$/, "").trim();
}

export function gradeQuestion(q: GrammarQuestion, given: string | undefined): QuestionResult {
  if (isChoice(q)) return { id: q.id, correct: given === q.answer, answer: q.answer, explain: q.explain, why: q.why };
  const g = normalizeAnswer(given ?? "");
  return { id: q.id, correct: g !== "" && q.accept.some((a) => normalizeAnswer(a) === g), answer: q.accept[0], explain: q.explain };
}

/** Xếp loại bài kiểm tra 15 câu theo tài liệu: đạt khi đúng từ 12 câu và mỗi mức đúng từ 3 câu; 8 câu trở lên là đang tiến bộ. */
export type TestVerdict = "mastered" | "improving" | "review";
export const VERDICT_TEXT: Record<TestVerdict, string> = {
  mastered: "Đạt: em đã nắm vững chuyên đề này.",
  improving: "Đang tiến bộ: em xem lại các câu sai rồi làm lại để đạt.",
  review: "Cần ôn lại: em đọc lại lý thuyết và làm lại bài tập trước khi kiểm tra lần nữa.",
};
export function testVerdict(answers: { of?: GrammarLevel; correct: boolean }[]): TestVerdict {
  const right = answers.filter((a) => a.correct);
  if (right.length >= 12 && GRAMMAR_LEVEL_ORDER.every((l) => right.filter((a) => a.of === l).length >= 3)) return "mastered";
  return right.length >= 8 ? "improving" : "review";
}

/** "Lan *walks* to school" → [["Lan ", false], ["walks", true], [" to school", false]] */
export function markedParts(s: string): [string, boolean][] {
  return s.split("*").map((x, i): [string, boolean] => [x, i % 2 === 1]).filter(([x]) => x !== "");
}

/** Kết quả tốt nhất từng mức, lưu ở learning_activities.resource_ref dạng "slug:level:đúng/tổng". */
export type LevelBest = Partial<Record<GrammarPart, { correct: number; total: number }>>;
export const scoreRef = (slug: string, level: GrammarPart, correct: number, total: number) => `${slug}:${level}:${correct}/${total}`;
export function bestScores(refs: (string | null)[]): Record<string, LevelBest> {
  const out: Record<string, LevelBest> = {};
  for (const r of refs) {
    const m = r?.match(/^([a-z0-9-]+):(recognition|understanding|application|test|review):(\d+)\/(\d+)$/);
    if (!m) continue;
    const level = m[2] as GrammarPart, correct = Number(m[3]), total = Number(m[4]);
    const best = (out[m[1]] ??= {});
    if (total > 0 && (!best[level] || correct / total > best[level].correct / best[level].total)) best[level] = { correct, total };
  }
  return out;
}

/** Lựa chọn, câu sai viết toàn tiếng Anh thì đánh dấu lang="en" cho trình đọc màn hình; có chữ tiếng Việt thì để theo trang. */
export const textLang = (s: string) => (/[À-ỹđ]/i.test(s) ? undefined : "en");
