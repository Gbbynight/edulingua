import { describe, expect, it } from "vitest";
import { AssessmentError, parseAzureResult, phonemeTip, wordLevel } from "@/lib/pronunciation";
import { encodeWav, parseWavHeader } from "@/lib/wav";
import { decrypt, encrypt } from "@/server/storage";
import { randomBytes } from "node:crypto";

const AZURE = {
  RecognitionStatus: "Success",
  NBest: [
    {
      Display: "Think about it.",
      PronunciationAssessment: { AccuracyScore: 72.4, FluencyScore: 90, CompletenessScore: 100, PronScore: 80.6 },
      Words: [
        { Word: "think", PronunciationAssessment: { AccuracyScore: 41, ErrorType: "Mispronunciation" }, Phonemes: [{ Phoneme: "θ", PronunciationAssessment: { AccuracyScore: 12 } }, { Phoneme: "ɪ", PronunciationAssessment: { AccuracyScore: 95 } }] },
        { Word: "about", PronunciationAssessment: { AccuracyScore: 88, ErrorType: "None" }, Phonemes: [] },
        { Word: "it", AccuracyScore: 0, ErrorType: "Omission" },
      ],
    },
  ],
};

describe("đọc kết quả chấm phát âm Azure", () => {
  it("điểm tổng, từng từ, từng âm (cả 2 kiểu cấu trúc)", () => {
    const r = parseAzureResult(AZURE);
    expect(r.overall).toEqual({ pron: 81, accuracy: 72, fluency: 90, completeness: 100 });
    expect(r.words.map((w) => [w.word, w.accuracy, w.errorType])).toEqual([["think", 41, "Mispronunciation"], ["about", 88, "None"], ["it", 0, "Omission"]]);
    expect(r.words[0].phonemes).toEqual([{ phoneme: "θ", accuracy: 12 }, { phoneme: "ɪ", accuracy: 95 }]);
    expect(r.words.map(wordLevel)).toEqual(["poor", "good", "missing"]);
  });
  it("không nghe được giọng → lỗi rõ ràng, không có điểm", () => {
    expect(() => parseAzureResult({ RecognitionStatus: "NoMatch" })).toThrow(AssessmentError);
    expect(() => parseAzureResult({ RecognitionStatus: "Success", NBest: [] })).toThrow(AssessmentError);
  });
  it("có mẹo khẩu hình cho âm khó", () => {
    expect(phonemeTip("θ")).toMatch(/răng/);
    expect(phonemeTip("xyz")).toBeNull();
  });
});

describe("WAV & mã hóa bản ghi", () => {
  it("mã hóa WAV 16 kHz mono và đọc lại header", () => {
    const wav = encodeWav(new Float32Array(16000).fill(0.1));
    expect(parseWavHeader(wav)).toEqual({ sampleRate: 16000, channels: 1, bitsPerSample: 16, dataBytes: 32000, durationMs: 1000 });
    expect(parseWavHeader(new TextEncoder().encode("not a wav file at all, definitely not a wav file"))).toBeNull();
  });
  it("AES-256-GCM: giải mã đúng, sai khóa hoặc sửa dữ liệu thì báo lỗi", () => {
    const key = randomBytes(32);
    const data = Buffer.from("giong doc cua hoc sinh");
    const blob = encrypt(data, key);
    expect(blob.includes(data)).toBe(false);
    expect(decrypt(blob, key).equals(data)).toBe(true);
    expect(() => decrypt(blob, randomBytes(32))).toThrow();
    const tampered = Buffer.from(blob);
    tampered[tampered.length - 1] ^= 1;
    expect(() => decrypt(tampered, key)).toThrow();
  });
});
