import { describe, expect, it } from "vitest";
import { alignWords, buildTimings, errorStats, normalizeWord, numberWords, stateAt, timeline, type TimedToken } from "@/lib/word-timing";
import { parseStory } from "@/lib/story-text";

const tok = (text: string, startMs: number, endMs = startMs + 250): TimedToken => ({ text, startMs, endMs });

describe("chuẩn hóa từ", () => {
  it("số, năm, viết tắt, từ ghép, sở hữu cách", () => {
    expect(numberWords("15")).toEqual(["fifteen"]);
    expect(numberWords("1999")).toEqual(["nineteen", "ninety", "nine"]);
    expect(numberWords("2005")).toEqual(["two", "thousand", "five"]);
    expect(numberWords("342")).toEqual(["three", "hundred", "forty", "two"]);
    expect(normalizeWord("Mr")).toEqual(["mister"]);
    expect(normalizeWord("well-known")).toEqual(["well", "known"]);
    expect(normalizeWord("Della’s")).toEqual(["dellas"]);
  });
});

describe("căn từ (forced alignment theo văn bản)", () => {
  it("khớp đủ khi nhận dạng đúng; dấu câu không ảnh hưởng", () => {
    const p = parseStory("Hello, world! It's 3 o'clock.");
    const words = p.sentences.flatMap((s) => s.words);
    const rec = [tok("hello", 100), tok("world", 500), tok("it's", 1200), tok("three", 1500), tok("o'clock", 1800)];
    const spans = alignWords(words, rec);
    expect(spans.map((s) => s?.startMs)).toEqual([100, 500, 1200, 1500, 1800]);
  });
  it("tên riêng bị nhận dạng sai chính tả vẫn khớp gần đúng; từ thừa của máy bị bỏ qua", () => {
    const words = ["Della", "counted", "her", "money"];
    const rec = [tok("della", 0), tok("um", 300), tok("counted", 600), tok("her", 900), tok("monee", 1100)];
    expect(alignWords(words, rec).map((s) => s?.startMs)).toEqual([0, 600, 900, 1100]);
  });
  it("từ giọng đọc bỏ qua → null (không nội suy giả)", () => {
    const words = ["the", "big", "red", "dog"];
    const rec = [tok("the", 0), tok("red", 600), tok("dog", 900)];
    const spans = alignWords(words, rec);
    expect(spans[1]).toBeNull();
    expect(spans.map((s) => s?.startMs ?? null)).toEqual([0, null, 600, 900]);
  });
  it("năm & viết tắt: một từ truyện ↔ nhiều từ nhận dạng, mốc = từ đầu đến từ cuối", () => {
    const words = ["Mr", "Lee", "left", "in", "1999"];
    const rec = [tok("mister", 0, 300), tok("lee", 320), tok("left", 700), tok("in", 1000), tok("nineteen", 1200, 1500), tok("ninety", 1500, 1800), tok("nine", 1800, 2100)];
    const s = alignWords(words, rec);
    expect(s[0]).toEqual({ startMs: 0, endMs: 300 });
    expect(s[4]).toEqual({ startMs: 1200, endMs: 2100 });
  });
});

describe("mốc câu, mức tô sáng và tra cứu khi phát", () => {
  const p = parseStory("The crow was thirsty. He found a pitcher.");
  const all = p.sentences.flatMap((s) => s.words);
  const full = all.map((_, i) => ({ startMs: i * 400, endMs: i * 400 + 300 }));
  it("đủ mốc → tô từng từ; khoảng nghỉ giữa từ → không có từ 'đang đọc'", () => {
    const t = buildTimings(p.sentences, full);
    expect(t.granularity).toBe("word");
    expect(t.sentences[1]).toEqual({ startMs: 1600, endMs: 3100 });
    const tl = timeline(t);
    expect(stateAt(tl, 0, "word")).toEqual({ current: 0, passed: 0, sentence: 0 });
    expect(stateAt(tl, 380, "word")).toMatchObject({ current: -1, passed: 0 }); // nghỉ sau từ 0 (end 300 + 60)
    expect(stateAt(tl, 1700, "word")).toEqual({ current: 4, passed: 4, sentence: 1 });
    expect(stateAt(tl, -5, "word")).toEqual({ current: -1, passed: -1, sentence: -1 });
  });
  it("thiếu nhiều mốc (< 85%) → chỉ tô theo câu, KHÔNG báo vị trí từng từ", () => {
    const half = full.map((w, i) => (i % 2 ? null : w));
    const t = buildTimings(p.sentences, half);
    expect(t.granularity).toBe("sentence");
    expect(stateAt(timeline(t), 1700, t.granularity)).toEqual({ current: -1, passed: -1, sentence: 1 });
  });
  it("thống kê sai lệch: trung vị & phân vị 95", () => {
    expect(errorStats([10, 20, 30, 400], [0, 0, 0, 0])).toEqual({ n: 4, median: 20, p95: 400, max: 400 });
  });
});
