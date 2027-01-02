import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import family from "../../content/vocab/maps/family.json";
import rhyme from "../../content/vocab/maps/rhyme.json";
import topic from "../../content/vocab/maps/topic.json";
import extra from "@/server/db/seed-data/mind-map-words.json";
import oxford from "@/server/db/seed-data/oxford3000.json";
import { DICTIONARY_SEED } from "@/server/db/seed-data/dictionary";
import { posLabel } from "@/lib/vocab-import";
import { colouredPart, MAP_KINDS, MAP_LEVELS, type MapKind, type MapLevel, mapCells, mapKindOf, mapLevel, mapLevelOf, mapListHref, mapRef, parseMapRef, sharedPart, type VocabMap } from "@/lib/vocab-maps";
import { isRightWord, parseWriteRef, POS_VI } from "@/lib/vocab-topics";

const maps = [...family, ...topic, ...rhyme] as unknown as VocabMap[];

describe("mind map từ vựng", () => {
  it("học liệu: 3 đến 8 từ quanh từ gốc, không trùng từ hay nghĩa, hình có thật, câu ví dụ chứa từ", () => {
    expect(new Set(maps.map((m) => m.slug)).size).toBe(maps.length);
    // Từ ở giữa sơ đồ chủ đề chỉ là tên chủ đề nên được trùng
    const every = maps.flatMap((m) => (m.kind === "topic" ? m.words : [m.hub, ...m.words]).map((w) => `${m.kind === "rhyme"} ${w.word}`));
    expect(new Set(every).size).toBe(every.length);
    for (const m of maps) {
      const all = [m.hub, ...m.words];
      expect(mapCells(m.words.length).length, m.slug).toBe(m.words.length);
      expect(new Set(all.map((w) => w.meaning)).size, m.slug).toBe(all.length);
      expect(Boolean(m.theme), m.slug).toBe(m.kind !== "family");
      expect(m.tip.split("**").length % 2, m.slug).toBe(1);
      for (const w of all) {
        expect(POS_VI[w.pos], w.word).toBeTruthy();
        if (w.image) expect(existsSync(`public/vocab/${w.image}.svg`), w.image).toBe(true);
        expect(isRightWord(w, w.example.split("*")[1]), w.word).toBe(true);
      }
      // Không từ nào trong sơ đồ được chấm đúng bằng đáp án của từ khác
      for (const a of m.words) for (const b of all) if (a !== b) expect(isRightWord(a, b.word), `${a.word}/${b.word}`).toBe(false);
    }
  });

  it("kiểu sơ đồ đọc từ địa chỉ; giá trị lạ thì về họ từ", () => {
    for (const k of Object.keys(MAP_KINDS) as MapKind[]) expect(mapKindOf(new URLSearchParams(mapListHref(k).split("?")[1]).get("kieu")!)).toBe(k);
    expect(mapKindOf("abc")).toBe("family");
    expect(mapKindOf()).toBe("family");
    expect(MAP_KINDS.topic.ask("sea")).toContain("“sea”");
  });

  it("lọc theo mức: địa chỉ đọc lại được, kiểu nào cũng có đủ ba mức", () => {
    for (const l of Object.keys(MAP_LEVELS) as MapLevel[]) {
      expect(mapLevelOf(new URLSearchParams(mapListHref("topic", l).split("?")[1]).get("muc")!)).toBe(l);
      for (const k of Object.keys(MAP_KINDS) as MapKind[]) expect(maps.filter((m) => m.kind === k && mapLevel(m) === l).length, `${k} ${l}`).toBeGreaterThan(4);
    }
    expect(mapLevelOf("abc")).toBeUndefined();
    const at = (slug: string) => mapLevel(maps.find((m) => m.slug === slug)!);
    expect([at("trai-cay"), at("rac-thai"), at("trai-dat"), at("luat-phap")]).toEqual(["easy", "easy", "medium", "hard"]);
  });

  it("từ ngoài bộ có sẵn đều có trong phần thêm vào Từ điển, không trùng, đủ phiên âm, nghĩa, ví dụ", () => {
    const heads = extra.map((w) => w.headword.toLowerCase());
    expect(new Set(heads).size).toBe(heads.length);
    const known = new Set([...oxford.map((w) => w.headword), ...DICTIONARY_SEED.map((w) => w[0])].map((w) => w.toLowerCase()));
    expect(heads.filter((w) => known.has(w))).toEqual([]);
    // Chỗ trống hai từ, số nhiều và cách viết khác của từ đã có thì không thành mục riêng
    const missing = new Set(maps.flatMap((m) => [m.hub, ...m.words]).map((w) => w.word.toLowerCase()).filter((w) => !known.has(w) && !heads.includes(w)));
    expect([...missing].sort()).toEqual(["busy with", "children", "criticise", "promise to", "realise"]);
    for (const w of extra) {
      expect(w.cefr, w.headword).toBeNull();
      expect(w.ipa, w.headword).toMatch(/^\/.+\/$/);
      expect(w.meaningVi && w.example && w.exampleVi && !w.example.includes("*"), w.headword).toBeTruthy();
      expect(posLabel(w.pos), w.headword).not.toBe(w.pos);
    }
  });

  it("ô của sơ đồ không trùng nhau và không đè lên từ gốc", () => {
    for (let n = 3; n <= 8; n++) {
      const keys = mapCells(n).map((c) => c.join());
      expect(new Set(keys).size).toBe(n);
      expect(keys).not.toContain("2,2");
    }
  });

  it("phần chung với từ gốc; mã kết quả đọc lại được và không lẫn với nhóm từ", () => {
    const cake = maps.find((m) => m.slug === "van-cake")!;
    expect(colouredPart(cake, cake.words.find((w) => w.word === "break")!)).toEqual(["br", "eak", ""]);
    const sea = maps.find((m) => m.kind === "topic")!;
    expect(colouredPart(sea, sea.words[0])).toEqual([sea.words[0].word, "", ""]);
    expect(sharedPart("act", "reaction")).toEqual(["re", "act", "ion"]);
    expect(sharedPart("happy", "unhappily")).toEqual(["un", "happ", "ily"]);
    expect(sharedPart("able", "ability")).toEqual(["ability", "", ""]);
    expect(parseMapRef(mapRef("act", 6, 7))).toEqual({ slug: "act", correct: 6, total: 7 });
    expect(parseMapRef("g6-my-new-school-1:write:7/8")).toBeNull();
    expect(parseWriteRef(mapRef("act", 6, 7))).toBeNull();
  });
});
