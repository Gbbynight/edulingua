import { describe, expect, it } from "vitest";
import { normalizeRow, posLabel, splitPos } from "@/lib/vocab-import";

const row = (word: unknown, ipa: unknown, pos: unknown, level: unknown, meaning: unknown) => normalizeRow({ no: 1, word, ipa, pos, level, meaning });

describe("chuẩn hóa dòng từ vựng", () => {
  it("dòng hợp lệ", () => {
    expect(row(" kitchen ", "/ˈkɪtʃ.ən/", "n.", "A1", "nhà bếp")).toEqual({ ok: true, row: { headword: "kitchen", ipa: "/ˈkɪtʃ.ən/", pos: "n.", cefr: "A1", meaningVi: "nhà bếp" } });
  });
  it("loại từ kèm trình độ riêng → lấy trình độ thấp nhất", () => {
    expect(splitPos("n. A1, v.")).toEqual({ pos: "n., v.", levels: ["A1"] });
    expect(row("fear", "/fɪər/", "n. A2, v.", "B1", "nỗi sợ")).toMatchObject({ ok: true, row: { pos: "n., v.", cefr: "A2" } });
  });
  it("từ đồng âm đánh số: last1 → last", () => {
    expect(row("last1", "/lɑːst/", "det.", "A1", "cuối cùng")).toMatchObject({ row: { headword: "last" } });
  });
  it("loại bỏ dòng lỗi dữ liệu", () => {
    expect(row("original", "adj. A2,", null, "A2", null)).toEqual({ ok: false, reason: "thiếu hoặc sai phiên âm" });
    expect(row("n.", null, "B1", "Lỗi dữ liệu, cần kiểm tra lại", null)).toEqual({ ok: false, reason: "thiếu từ vựng" });
    expect(row("adv.", "-", "-", "B1", "trạng từ")).toEqual({ ok: false, reason: "thiếu từ vựng" });
    expect(row("cat", "/kæt/", "n.", "X9", "con mèo")).toEqual({ ok: false, reason: "sai trình độ CEFR" });
    expect(row("landfill", "/ˈlændfɪl/", "n.", "", "bãi rác")).toMatchObject({ ok: true, row: { cefr: null } });
  });
  it("nhãn loại từ tiếng Việt", () => {
    expect(posLabel("n., v.")).toBe("danh từ, động từ");
    expect(posLabel("det./pron., adv.")).toBe("từ hạn định/đại từ, trạng từ");
    expect(posLabel("noun")).toBe("danh từ");
    expect(posLabel("modal v.")).toBe("động từ khuyết thiếu");
  });
});

import { posParts } from "@/lib/vocab-import";
import { compareAttempts, parseAzureResult } from "@/lib/pronunciation";

describe("nhóm từ loại & so sánh lần luyện", () => {
  it("posParts gom ký hiệu khác nhau về cùng nhóm", () => {
    expect([...posParts("n., v.")]).toEqual(["n", "v"]);
    expect([...posParts("noun")]).toEqual(["n"]);
    expect([...posParts("det./pron., adv.")]).toEqual(["det", "pron", "adv"]);
    expect([...posParts("modal v.")]).toEqual(["v"]);
  });
  it("so sánh lần đầu – gần nhất – cao nhất (chỉ điểm thật)", () => {
    expect(compareAttempts([])).toBeNull();
    expect(compareAttempts([{ pron: 70, at: "2026-12-02" }, { pron: 55, at: "2026-12-01" }, { pron: 62, at: "2026-12-03" }])).toEqual({ count: 3, first: 55, latest: 62, best: 70, change: 7 });
  });
  it("đọc kết quả âm tiết của Azure", () => {
    const r = parseAzureResult({ RecognitionStatus: "Success", NBest: [{ PronunciationAssessment: { PronScore: 80 }, Words: [{ Word: "water", PronunciationAssessment: { AccuracyScore: 70 }, Syllables: [{ Syllable: "wɔ", Grapheme: "wa", PronunciationAssessment: { AccuracyScore: 90 } }, { Syllable: "tər", Grapheme: "ter", PronunciationAssessment: { AccuracyScore: 40 } }], Phonemes: [] }] }] });
    expect(r.words[0].syllables).toEqual([{ syllable: "wɔ", grapheme: "wa", accuracy: 90 }, { syllable: "tər", grapheme: "ter", accuracy: 40 }]);
  });
});
