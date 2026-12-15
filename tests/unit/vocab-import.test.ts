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
  });
  it("nhãn loại từ tiếng Việt", () => {
    expect(posLabel("n., v.")).toBe("danh từ, động từ");
    expect(posLabel("det./pron., adv.")).toBe("từ hạn định/đại từ, trạng từ");
    expect(posLabel("noun")).toBe("danh từ");
    expect(posLabel("modal v.")).toBe("động từ khuyết thiếu");
  });
});
