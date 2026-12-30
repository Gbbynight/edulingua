/**
 * Kiểu dữ liệu & xử lý kết quả chấm phát âm (Pronunciation Assessment).
 * Điểm CHỈ đến từ dịch vụ chấm phát âm thật (vd. Azure Speech). Không có dịch vụ
 * → không có điểm; tuyệt đối không suy ra điểm từ Speech-to-Text.
 */
export type ErrorType = "None" | "Mispronunciation" | "Omission" | "Insertion" | "UnexpectedBreak" | "MissingBreak" | "Monotone";
export type PhonemeResult = { phoneme: string; accuracy: number };
export type SyllableResult = { syllable: string; grapheme?: string; accuracy: number };
export type WordResult = { word: string; accuracy: number; errorType: ErrorType; phonemes: PhonemeResult[]; syllables?: SyllableResult[] };
export type PronunciationResult = {
  provider: string;
  overall: { pron: number; accuracy: number; fluency: number; completeness: number };
  words: WordResult[];
  recognized: string;
};

export type WordLevel = "good" | "fair" | "poor" | "missing";

/** Ngưỡng màu giống các ứng dụng luyện phát âm: xanh ≥80, vàng 60–79, đỏ <60. */
export function wordLevel(w: Pick<WordResult, "accuracy" | "errorType">): WordLevel {
  if (w.errorType === "Omission") return "missing";
  if (w.accuracy >= 80) return "good";
  if (w.accuracy >= 60) return "fair";
  return "poor";
}

export function phonemeLevel(accuracy: number): "good" | "fair" | "poor" {
  return accuracy >= 80 ? "good" : accuracy >= 60 ? "fair" : "poor";
}

type AzureScores = { AccuracyScore?: number; FluencyScore?: number; CompletenessScore?: number; PronScore?: number; ErrorType?: string };
type AzurePhoneme = { Phoneme?: string; AccuracyScore?: number; PronunciationAssessment?: AzureScores };
type AzureSyllable = { Syllable?: string; Grapheme?: string; AccuracyScore?: number; PronunciationAssessment?: AzureScores };
type AzureWord = { Word?: string; AccuracyScore?: number; ErrorType?: string; PronunciationAssessment?: AzureScores; Phonemes?: AzurePhoneme[]; Syllables?: AzureSyllable[] };
type AzureNBest = AzureScores & { Lexical?: string; Display?: string; PronunciationAssessment?: AzureScores; Words?: AzureWord[] };
export type AzureResponse = { RecognitionStatus?: string; DisplayText?: string; NBest?: AzureNBest[] };

const num = (...v: (number | undefined)[]) => {
  const x = v.find((n) => typeof n === "number" && Number.isFinite(n));
  return x === undefined ? 0 : Math.round(Math.max(0, Math.min(100, x)));
};

export class AssessmentError extends Error {
  constructor(public code: "NO_SPEECH" | "BAD_RESPONSE" | "PROVIDER" | "NETWORK" | "AUTH" | "PROVIDER_QUOTA" | "QUOTA", message: string) {
    super(message);
  }
}

/** Chuyển phản hồi Azure (format=detailed) thành dạng chung. */
export function parseAzureResult(json: AzureResponse): PronunciationResult {
  if (json.RecognitionStatus && json.RecognitionStatus !== "Success") {
    throw new AssessmentError("NO_SPEECH", "Không nghe rõ giọng đọc. Em đọc to, rõ hơn và thử lại nhé.");
  }
  const best = json.NBest?.[0];
  if (!best || !Array.isArray(best.Words)) throw new AssessmentError("BAD_RESPONSE", "Dịch vụ chấm phát âm trả về dữ liệu không hợp lệ.");
  const pa = best.PronunciationAssessment ?? {};
  return {
    provider: "azure",
    overall: {
      pron: num(pa.PronScore, best.PronScore),
      accuracy: num(pa.AccuracyScore, best.AccuracyScore),
      fluency: num(pa.FluencyScore, best.FluencyScore),
      completeness: num(pa.CompletenessScore, best.CompletenessScore),
    },
    recognized: best.Display ?? json.DisplayText ?? best.Lexical ?? "",
    words: best.Words.map((w) => ({
      word: w.Word ?? "",
      accuracy: num(w.PronunciationAssessment?.AccuracyScore, w.AccuracyScore),
      errorType: (w.PronunciationAssessment?.ErrorType ?? w.ErrorType ?? "None") as ErrorType,
      phonemes: (w.Phonemes ?? []).map((p) => ({ phoneme: p.Phoneme ?? "", accuracy: num(p.PronunciationAssessment?.AccuracyScore, p.AccuracyScore) })),
      ...(w.Syllables?.length
        ? { syllables: w.Syllables.map((y) => ({ syllable: y.Syllable ?? "", grapheme: y.Grapheme, accuracy: num(y.PronunciationAssessment?.AccuracyScore, y.AccuracyScore) })) }
        : {}),
    })),
  };
}

/** Mẹo khẩu hình cho các âm học sinh Việt Nam hay đọc sai (ký hiệu IPA). */
export const PHONEME_TIPS: Record<string, string> = {
  "θ": "Đặt đầu lưỡi giữa hai hàm răng, thổi hơi nhẹ, không rung cổ họng (think). Đừng đọc thành /t/ hay /s/.",
  "ð": "Đầu lưỡi giữa hai hàm răng như /θ/ nhưng rung dây thanh (this). Đừng đọc thành /d/ hay /z/.",
  "ʃ": "Chu môi ra trước, lưỡi nâng gần vòm miệng, thổi hơi “sh” (she).",
  "ʒ": "Khẩu hình như /ʃ/ nhưng rung dây thanh (vision).",
  "tʃ": "Bắt đầu như /t/ rồi bật sang /ʃ/, môi hơi tròn (chair).",
  "dʒ": "Bắt đầu như /d/ rồi bật sang /ʒ/, có rung dây thanh (job).",
  "s": "Răng gần khép, lưỡi sau răng trên, thổi hơi “xì” rõ – đặc biệt ở cuối từ (cats).",
  "z": "Như /s/ nhưng rung dây thanh, nghe như tiếng ong “zzz” (zoo, dogs).",
  "v": "Răng trên chạm nhẹ môi dưới, rung dây thanh (very). Đừng đọc thành /b/ hay /w/.",
  "f": "Răng trên chạm môi dưới, thổi hơi, không rung (fish).",
  "r": "Cong lưỡi về sau, không chạm vòm miệng, môi hơi tròn (red). Không rung lưỡi.",
  "l": "Đầu lưỡi chạm lợi sau răng trên; ở cuối từ (ball) giữ lưỡi lâu hơn.",
  "æ": "Mở miệng rộng, kéo khóe môi sang hai bên, giữa “a” và “e” (cat).",
  "e": "Miệng mở vừa, lưỡi đưa ra trước, âm ngắn (bed).",
  "ɪ": "Âm “i” ngắn, cơ miệng thả lỏng (sit). Đừng kéo dài thành /iː/.",
  "iː": "Âm “i” dài, kéo khóe môi như cười (see).",
  "ʊ": "Âm “u” ngắn, môi tròn nhẹ, thả lỏng (book).",
  "uː": "Âm “u” dài, môi tròn và đưa ra trước (food).",
  "ʌ": "Miệng mở vừa, âm “ă” ngắn, dứt khoát (cup).",
  "ɑː": "Mở miệng rộng, lưỡi hạ thấp, âm “a” dài (car).",
  "ɒ": "Miệng mở tròn, âm “o” ngắn (hot).",
  "ɔː": "Môi tròn, âm “o” dài (door).",
  "ɜː": "Môi thả lỏng, lưỡi ở giữa, âm “ơ” dài (bird).",
  "ɝ": "Âm “ơ” có cong lưỡi kiểu Mỹ (bird).",
  "ə": "Âm “ơ” rất nhẹ, ngắn, không nhấn (about).",
  "eɪ": "Trượt từ “e” sang “i” (day).",
  "aɪ": "Trượt từ “a” sang “i” (my).",
  "ɔɪ": "Trượt từ “o” sang “i” (boy).",
  "aʊ": "Trượt từ “a” sang “u”, môi tròn dần (now).",
  "əʊ": "Trượt từ “ơ” sang “u” (go).",
  "oʊ": "Trượt từ “ô” sang “u” (go – giọng Mỹ).",
  "ŋ": "Cuống lưỡi chạm vòm mềm, hơi đi qua mũi (sing). Đừng thêm âm /g/.",
  "t": "Đầu lưỡi chạm lợi trên rồi bật hơi – nhớ đọc rõ /t/ ở cuối từ (cat).",
  "d": "Như /t/ nhưng rung dây thanh; đừng bỏ âm /d/ ở cuối từ (played).",
  "k": "Cuống lưỡi chạm vòm mềm rồi bật hơi; đọc rõ ở cuối từ (book).",
  "b": "Mím môi rồi bật ra, có rung dây thanh (bag); ở cuối từ vẫn khép môi (job).",
  "ɡ": "Như /k/ nhưng rung dây thanh; đọc rõ ở cuối từ (big).",
  "m": "Mím môi, hơi đi qua mũi (man).",
  "n": "Đầu lưỡi chạm lợi trên, hơi đi qua mũi (no). Đừng đọc lẫn với /l/.",
  "ɪə": "Trượt từ “i” ngắn sang “ơ” nhẹ (near).",
  "eə": "Trượt từ “e” sang “ơ” nhẹ (hair).",
  "ʊə": "Trượt từ “u” ngắn sang “ơ” nhẹ (tour).",
  "p": "Mím môi rồi bật hơi mạnh (pen); ở cuối từ vẫn khép môi (stop).",
  "h": "Thở hơi ra nhẹ từ cổ họng (hat).",
  "w": "Tròn môi như “u” rồi mở ra nhanh (we).",
  "j": "Như âm “d” miền Nam / “i” trượt nhanh (yes).",
};

export function phonemeTip(p: string): string | null {
  return PHONEME_TIPS[p] ?? PHONEME_TIPS[p.replace(/ː/g, "")] ?? null;
}

/** So sánh các lần luyện (chỉ các lần có điểm thật). */
export function compareAttempts(scores: { pron: number; at: string }[]) {
  if (!scores.length) return null;
  const sorted = [...scores].sort((a, b) => a.at.localeCompare(b.at));
  const first = sorted[0].pron;
  const latest = sorted[sorted.length - 1].pron;
  const best = Math.max(...sorted.map((s) => s.pron));
  return { count: sorted.length, first, latest, best, change: latest - first };
}
