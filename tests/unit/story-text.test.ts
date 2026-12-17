import { describe, expect, it } from "vitest";
import { lookupCandidates, parseStory, splitSentences, tokenize, wordIndexAtChar } from "@/lib/story-text";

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

describe("v0.8.11 – không tách lời dẫn thoại khỏi lời thoại", () => {
  it("chữ thường hoặc Tên + động từ nói ngay sau lời thoại → cùng một câu", () => {
    expect(splitSentences('"Reduce, reuse, recycle!" he shouted with a big smile. At the end of the day, they counted.')).toEqual([
      '"Reduce, reuse, recycle!" he shouted with a big smile.',
      "At the end of the day, they counted.",
    ]);
    expect(splitSentences('"Should we go inside?" Tuan asked nervously. Mai hesitated.')).toEqual(['"Should we go inside?" Tuan asked nervously.', "Mai hesitated."]);
    expect(splitSentences("“Stop!” Mr Bao said. We stopped.")).toEqual(["“Stop!” Mr Bao said.", "We stopped."]);
  });
  it("câu mới thật vẫn được tách", () => {
    expect(splitSentences('Mr Bao said, "Hello!" Did he go?')).toEqual(['Mr Bao said, "Hello!"', "Did he go?"]);
    expect(splitSentences('"Maybe I can build one." His friends laughed at him.')).toEqual(['"Maybe I can build one."', "His friends laughed at him."]);
    expect(splitSentences('"Just for a minute. We\'ll be careful."')).toEqual(['"Just for a minute.', 'We\'ll be careful."']);
    expect(splitSentences("He won! The crowd cheered.")).toEqual(["He won!", "The crowd cheered."]);
  });
});
