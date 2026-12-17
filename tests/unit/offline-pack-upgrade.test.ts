import { describe, expect, it } from "vitest";
import { upgradePack, type StoryPack } from "@/lib/offline-packs";
import { parseStory } from "@/lib/story-text";

/** v0.8.11 – gói tải trước khi đổi quy tắc tách câu vẫn hiển thị bản dịch & chữ chạy đúng câu. */
const body = 'It was late. "Go home!" she said. He went.';
const span = (i: number) => ({ startMs: i * 1000, endMs: i * 1000 + 900 });
const oldPack = {
  format: 1, slug: "x", title: "X", titleVi: "X", readingLevel: 1, cefrRange: "A1", summaryVi: "", source: null, body, hasAudio: true,
  audioVersion: "a", contentVersion: "c",
  sync: { mode: "word", source: "azure-tts", note: null, timings: { granularity: "word", coverage: 1, words: [], sentences: [span(0), span(1), span(2), span(3)] } },
  translations: [
    { index: 0, textVi: "Đã muộn.", status: "APPROVED" },
    { index: 1, textVi: "“Về nhà đi!”", status: "APPROVED" },
    { index: 2, textVi: "cô ấy nói.", status: "APPROVED" },
    { index: 3, textVi: "Anh ấy đi.", status: "DRAFT" },
  ],
  savedAt: 0, textBytes: 0, audioBytes: 0,
} as unknown as StoryPack;

describe("nâng cấp gói ngoại tuyến cũ", () => {
  it("gộp bản dịch và mốc câu theo chỉ số câu mới", () => {
    const p = upgradePack(oldPack);
    expect(parseStory(body).sentences).toHaveLength(3);
    expect(p.translations).toEqual([
      { index: 0, textVi: "Đã muộn.", status: "APPROVED" },
      { index: 1, textVi: "“Về nhà đi!” cô ấy nói.", status: "APPROVED" },
      { index: 2, textVi: "Anh ấy đi.", status: "DRAFT" },
    ]);
    expect(p.sync.timings!.sentences).toEqual([span(0), { startMs: 1000, endMs: 2900 }, span(3)]);
    expect(p.splitVersion).toBe(2);
  });
  it("gói mới hoặc truyện không đổi cách chia câu → giữ nguyên", () => {
    const fresh = { ...oldPack, splitVersion: 2 } as StoryPack;
    expect(upgradePack(fresh)).toBe(fresh);
    const plain = { ...oldPack, body: "One. Two." } as StoryPack;
    expect(upgradePack(plain).translations).toEqual(plain.translations);
  });
});
