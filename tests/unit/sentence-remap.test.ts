import { describe, expect, it } from "vitest";
import { buildSentenceRemap, remapIndexSet } from "@/lib/sentence-remap";
import { parseStory } from "@/lib/story-text";
import { STORY_BODIES } from "@/server/db/seed-data/story-bodies";
import { STORY_TRANSLATIONS } from "@/server/db/seed-data/story-translations";

describe("ánh xạ chỉ số câu v1 → v2", () => {
  const body = 'It was late. "Go home!" she said. He went.\n\n"Why?" Tuan asked. Nobody knew.';
  const m = buildSentenceRemap(body);
  it("chỉ gộp, giữ thứ tự, khớp parseStory()", () => {
    expect(m.oldTexts).toEqual(["It was late.", '"Go home!"', "she said.", "He went.", '"Why?"', "Tuan asked.", "Nobody knew."]);
    expect(m.newTexts).toEqual(parseStory(body).sentences.map((s) => s.text));
    expect(m.groups).toEqual([[0], [1, 2], [3], [4, 5], [6]]);
    expect(m.oldToNew).toEqual([0, 1, 1, 2, 3, 3, 4]);
  });
  it("câu gộp chỉ tính đã xem khi đủ mọi phần", () => {
    expect(remapIndexSet([0, 1, 3, 4, 5, 6], m)).toEqual([0, 2, 3, 4]);
    expect(remapIndexSet([], m)).toEqual([]);
  });
  it("truyện mẫu: đúng 2 chỗ thay đổi; số bản dịch mẫu = số câu", () => {
    const changed = Object.entries(STORY_BODIES).filter(([, s]) => buildSentenceRemap(s.body).changed).map(([k]) => k);
    expect(changed).toEqual(["green-eco-market", "the-secret-of-the-lighthouse"]);
    for (const [slug, tr] of Object.entries(STORY_TRANSLATIONS)) expect(tr.length, slug).toBe(parseStory(STORY_BODIES[slug].body).sentences.length);
  });
});
