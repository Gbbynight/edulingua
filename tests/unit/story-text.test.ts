import { describe, expect, it } from "vitest";
import { estimateWordTimes, lookupCandidates, parseStory, splitSentences, tokenize, wordAt, wordIndexAtChar } from "@/lib/story-text";

describe("tách truyện thành đoạn, câu, từ", () => {
  const story = parseStory(`It was a hot day. Mr Bao said, "Hello!" Did he go?\n\nThe crow's idea worked… Finally, he drank.`);
  it("đoạn & câu (không tách sau Mr.)", () => {
    expect(story.paragraphs).toHaveLength(2);
    expect(story.sentences.map((s) => s.text)).toEqual(["It was a hot day.", 'Mr Bao said, "Hello!"', "Did he go?", "The crow's idea worked…", "Finally, he drank."]);
    expect(splitSentences("I met Mr. Smith. He smiled.")).toEqual(["I met Mr. Smith.", "He smiled."]);
  });
  it("chỉ số từ liên tục giữa các câu, giữ dấu câu & từ có dấu nháy", () => {
    expect(story.wordCount).toBe(19);
    const s3 = story.sentences[3];
    expect(s3.words).toEqual(["The", "crow's", "idea", "worked"]);
    expect(s3.startWord).toBe(12);
    expect(tokenize("Hi, Lan!").map((t) => t.text).join("")).toBe("Hi, Lan!");
    expect(tokenize("well-known x").filter((t) => t.word).map((t) => t.text)).toEqual(["well-known", "x"]);
  });
  it("vị trí ký tự của giọng máy → từ đang đọc", () => {
    const s = story.sentences[1]; // Mr Bao said, "Hello!"
    expect(wordIndexAtChar(s, 0)).toBe(s.startWord);
    expect(wordIndexAtChar(s, 3)).toBe(s.startWord + 1);
    expect(wordIndexAtChar(s, 11)).toBe(s.startWord + 3); // dấu phẩy → từ tiếp theo
  });
});

describe("mốc thời gian ước lượng", () => {
  const story = parseStory("One two three. Four five, six.");
  const t = estimateWordTimes(story.sentences, 12);
  it("tăng dần, bắt đầu từ 0, nằm trong thời lượng", () => {
    expect(t).toHaveLength(6);
    expect(t[0]).toBe(0);
    for (let i = 1; i < t.length; i++) expect(t[i]).toBeGreaterThan(t[i - 1]);
    expect(t[5]).toBeLessThan(12);
  });
  it("tìm từ theo thời điểm", () => {
    expect(wordAt(t, -1)).toBe(-1);
    expect(wordAt(t, 0)).toBe(0);
    expect(wordAt(t, t[3] + 0.01)).toBe(3);
    expect(wordAt(t, 999)).toBe(5);
  });
});

describe("dạng gốc để tra từ", () => {
  it("số nhiều, quá khứ, V-ing, sở hữu", () => {
    expect(lookupCandidates("Birds")).toContain("bird");
    expect(lookupCandidates("stories")).toContain("story");
    expect(lookupCandidates("dropped")).toContain("drop");
    expect(lookupCandidates("liked")).toContain("like");
    expect(lookupCandidates("making")).toContain("make");
    expect(lookupCandidates("running")).toContain("run");
    expect(lookupCandidates("crow's")).toEqual(["crow"]);
  });
});
