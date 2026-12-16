import { describe, expect, it } from "vitest";
import { STORY_EXERCISES } from "@/server/db/seed-data/story-exercises";
import { EXAM_CONTENT } from "@/server/db/seed-data/exam-questions";
import { DICTIONARY_SEED } from "@/server/db/seed-data/dictionary";
import { STORY_BODIES } from "@/server/db/seed-data/story-bodies";
import { CURRICULUM } from "@/lib/curriculum";

/** Rà soát định dạng câu hỏi & lời giải: dấu cách, dấu câu, ngoặc kép. */
function textIssues(root: unknown, name: string) {
  const out: string[] = [];
  const walk = (v: unknown, path: string) => {
    if (typeof v === "string") {
      const rules: [RegExp, string][] = [
        [/ {2,}/, "hai dấu cách liền"],
        [/\.\.(?!\.)/, "hai dấu chấm"],
        [/ [,.;:!?](?!\.)/, "dấu cách trước dấu câu"],
        [/^\s|\s$/, "dấu cách đầu/cuối"],
        [/\(\s|\s\)/, "dấu cách trong ngoặc"],
      ];
      for (const [re, why] of rules) if (re.test(v)) out.push(`${path}: ${why}: ${v.slice(0, 80)}`);
      if ((v.match(/“/g) ?? []).length !== (v.match(/”/g) ?? []).length) out.push(`${path}: ngoặc kép lệch: ${v.slice(0, 80)}`);
    } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) {
      if (/explanation/i.test(k) && typeof x === "string" && !/[.!?”)]$/.test(x)) out.push(`${path}.${k}: lời giải thiếu dấu kết câu`);
      walk(x, `${path}.${k}`);
    }
  };
  walk(root, name);
  return out;
}

describe("chất lượng nội dung câu hỏi & lời giải", () => {
  it("bài tập truyện, đề HSG, từ điển biên soạn, nội dung truyện, khung chương trình không có lỗi định dạng", () => {
    const issues = [
      ...textIssues(STORY_EXERCISES, "story"),
      ...textIssues(EXAM_CONTENT, "exam"),
      ...textIssues(DICTIONARY_SEED, "dict"),
      ...textIssues(STORY_BODIES, "body"),
      ...textIssues(CURRICULUM, "curriculum"),
    ];
    expect(issues).toEqual([]);
  });
});
