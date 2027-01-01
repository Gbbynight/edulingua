/** Bài học phát âm theo nhóm âm: kiểu dữ liệu và hàm thuần. Nội dung ở content/pronunciation (dựng bằng src/build.py). */
export type LessonWord = { word: string; ipa: string; vi?: string; /** Phần gạch chân: [đầu, cuối) trong từ. */ mark?: [number, number]; /** Từ minh họa âm thứ mấy của bài. */ side?: number | null };
export type LessonSound = { symbol: string; word: string; label: string; how: string };
type QuestionKind = "sound" | "stress";
type LessonQuestion = { id: string; kind: QuestionKind; options: LessonWord[]; answer: number; explain: string };
export type PublicLessonQuestion = { id: string; kind: QuestionKind; options: Pick<LessonWord, "word" | "mark">[] };
type LessonBody = {
  slug: string;
  title: string;
  intro: string;
  sounds: LessonSound[];
  tips: { title: string; text: string }[];
  pairHeads: string[] | null;
  pairs: [LessonWord, LessonWord][];
  spelling: { side: number | null; title: string; note: string; words: LessonWord[] }[];
  sentences: { parts: { text: string; side?: number }[]; vi: string }[];
  remember: string[];
};
export type PronunciationLesson = LessonBody & { questions: LessonQuestion[] };
/** Bản gửi về máy học sinh: không có đáp án, giải thích, và không có phiên âm của các lựa chọn (phiên âm làm lộ đáp án). */
export type PublicLesson = LessonBody & { questions: PublicLessonQuestion[] };
export type PronunciationStage = { title: string; note: string; lessons: PronunciationLesson[] };
export type LessonScore = { correct: number; total: number };
export type LessonQuestionResult = { id: string; given: number | null; answer: number; correct: boolean; explain: string; ipa: string[] };

export function publicLesson({ questions, ...body }: PronunciationLesson): PublicLesson {
  return { ...body, questions: questions.map((q) => ({ id: q.id, kind: q.kind, options: q.options.map(({ word, mark }) => (mark ? { word, mark } : { word })) })) };
}

/** Đầu hai cột của phần cặp từ. Chỉ dùng ký hiệu âm khi đúng với mọi cặp; không thì để trống, màu chữ cho biết âm. */
export function pairHeads({ pairHeads: given, sounds, pairs }: Pick<PublicLesson, "pairHeads" | "sounds" | "pairs">): string[] | null {
  if (given) return given;
  return sounds.length === 2 && pairs.every(([a, b]) => a.side === 0 && b.side === 1) ? sounds.map((s) => `/${s.symbol}/`) : null;
}

export function gradeLesson(lesson: PronunciationLesson, answers: Record<string, number>): LessonQuestionResult[] {
  return lesson.questions.map((q) => {
    const given = Object.hasOwn(answers, q.id) ? answers[q.id] : null;
    return { id: q.id, given, answer: q.answer, correct: given === q.answer, explain: q.explain, ipa: q.options.map((o) => o.ipa) };
  });
}

export const lessonRef = (slug: string, s: LessonScore) => `${slug}:${s.correct}/${s.total}`;
/** Kết quả tốt nhất theo bài, khóa là slug. */
export function bestLessonScores(refs: (string | null)[]): Record<string, LessonScore> {
  const out: Record<string, LessonScore> = {};
  for (const r of refs) {
    const m = r?.match(/^([a-z0-9-]+):(\d+)\/(\d+)$/);
    if (!m) continue;
    const s = { correct: Number(m[2]), total: Number(m[3]) };
    if (s.total > 0 && (!out[m[1]] || s.correct / s.total > out[m[1]].correct / out[m[1]].total)) out[m[1]] = s;
  }
  return out;
}

/** File nghe của từ và câu nói theo; `public/audio/pronunciation` do src/make_audio.py tạo. */
const audioUrl = (name: string) => `/audio/pronunciation/${encodeURIComponent(name)}.mp3`;
export const wordAudio = (word: string) => audioUrl(word.toLowerCase());
export const sentenceAudio = (slug: string, index: number) => audioUrl(`${slug}-${index + 1}`);

/** Từ tách thành [trước, phần gạch chân, sau]. */
export const markedParts = ({ word, mark }: Pick<LessonWord, "word" | "mark">): [string, string, string] => (mark ? [word.slice(0, mark[0]), word.slice(mark[0], mark[1]), word.slice(mark[1])] : [word, "", ""]);
