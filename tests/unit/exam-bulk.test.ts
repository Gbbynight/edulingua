import { describe, expect, it } from "vitest";
import { chunk, classifyBulkPreview, isPublishable, type BulkPreview } from "@/lib/exam-bulk";

const base: BulkPreview = { code: "A", codeExists: false, replaceable: false, update: null, total: 60, kept: 60 };

describe("Nhập và phát hành nhiều đề", () => {
  it("chỉ đề mới còn câu để nhập mới sẵn sàng", () => {
    expect(classifyBulkPreview(base)).toMatchObject({ ready: true, note: "Sẽ nhập 60 câu." });
    expect(classifyBulkPreview({ ...base, kept: 58 })).toMatchObject({ ready: true, note: "Sẽ nhập 58/60 câu, bỏ 2 câu trùng." });
    expect(classifyBulkPreview({ ...base, kept: 0 }).ready).toBe(false);
  });
  it("đề đã có: luôn bỏ qua, kể cả bản nháp thay được", () => {
    const same = classifyBulkPreview({ ...base, codeExists: true, update: { errors: [], changed: false } });
    expect(same).toMatchObject({ ready: false, same: true, note: expect.stringContaining("giống hệt") });
    for (const p of [{ replaceable: true, update: { errors: ["x"], changed: true } }, { update: { errors: [], changed: true } }, { update: null }]) {
      expect(classifyBulkPreview({ ...base, codeExists: true, ...p })).toMatchObject({ ready: false, same: false, note: expect.stringContaining("Chọn riêng") });
    }
  });
  it("chỉ Bản nháp và Thử nghiệm có câu hỏi được phát hành hàng loạt", () => {
    expect(["DRAFT", "IN_REVIEW", "PUBLISHED", "ARCHIVED"].map((status) => isPublishable({ status, questions: 1 }))).toEqual([true, true, false, false]);
    expect(isPublishable({ status: "DRAFT", questions: 0 })).toBe(false);
  });
  it("chia yêu cầu không mất phần tử", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk([], 2)).toEqual([]);
  });
});
