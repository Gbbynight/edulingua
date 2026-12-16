import { describe, expect, it } from "vitest";
import { boundariesFromEvents, wordsFromFastTranscription } from "@/server/ai/speech-timing";

describe("đọc kết quả dịch vụ giọng nói Azure (định dạng theo tài liệu Microsoft)", () => {
  it("WordBoundary: đổi tick (100 ns) → ms, bỏ ranh giới dấu câu/câu", () => {
    const ev = [
      { audioOffset: 500_000, duration: 2_500_000, text: "Hello", boundaryType: "WordBoundary" },
      { audioOffset: 3_000_000, duration: 500_000, text: ",", boundaryType: "PunctuationBoundary" },
      { audioOffset: 4_000_000, duration: 3_000_000, text: "world", boundaryType: "WordBoundary" },
      { audioOffset: 0, duration: 0, text: "Hello, world.", boundaryType: "SentenceBoundary" },
    ];
    expect(boundariesFromEvents(ev)).toEqual([
      { text: "Hello", startMs: 50, endMs: 300 },
      { text: "world", startMs: 400, endMs: 700 },
    ]);
  });
  it("Fast Transcription: phrases[].words[] → mốc từ, sắp theo thời gian", () => {
    const json = {
      durationMilliseconds: 2000,
      phrases: [
        { offsetMilliseconds: 960, durationMilliseconds: 640, text: "Good afternoon.", words: [{ text: "Good", offsetMilliseconds: 960, durationMilliseconds: 240 }, { text: "afternoon.", offsetMilliseconds: 1200, durationMilliseconds: 400 }] },
        { offsetMilliseconds: 100, durationMilliseconds: 300, text: "Hi.", words: [{ text: "Hi.", offsetMilliseconds: 100, durationMilliseconds: 300 }] },
      ],
    };
    expect(wordsFromFastTranscription(json)).toEqual([
      { text: "Hi.", startMs: 100, endMs: 400 },
      { text: "Good", startMs: 960, endMs: 1200 },
      { text: "afternoon.", startMs: 1200, endMs: 1600 },
    ]);
    expect(wordsFromFastTranscription({})).toEqual([]);
  });
});
