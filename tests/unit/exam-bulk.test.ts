import { describe, expect, it } from "vitest";
import { chunk, classifyBulkPreview, isPublishable, type BulkPreview } from "@/lib/exam-bulk";

const base: BulkPreview = { code: "A", codeExists: false, replaceable: false, update: null, total: 60, kept: 60 };

describe("Nhập và phát hành nhiều đề", () => {
  it("chỉ đề mới còn câu để nhập mới sẵn sàng", () => {
    expect(classifyBulkPreview(base)).toMatchObject({ ready: true, note: "Sẽ nhập 60 câu." });
    expect(classifyBulkPreview({ ...base, kept: 58 })).toMatchObject({ ready: true, note: "Sẽ nhập 58/60 câu, bỏ 2 câu trùng." });
    expect(classifyBulkPreview({ ...base, kept: 0 }).ready).toBe(false);
  });
  it("đề đã có mà không phải chỉ thêm phần Nghe: bỏ qua, kể cả bản nháp thay được", () => {
    const same = classifyBulkPreview({ ...base, codeExists: true, update: { errors: [], changed: false, questions: 0, added: 0, listeningOnly: false, addedMinutes: 0 } });
    expect(same).toMatchObject({ ready: false, same: true, note: expect.stringContaining("giống hệt") });
    for (const p of [{ replaceable: true, update: { errors: ["x"], changed: true, questions: 0, added: 10, listeningOnly: false, addedMinutes: 15 } }, { update: { errors: [], changed: true, questions: 3, added: 0, listeningOnly: false, addedMinutes: 0 } }, { update: { errors: [], changed: true, questions: 0, added: 10, listeningOnly: false, addedMinutes: 15 } }, { update: null }]) {
      expect(classifyBulkPreview({ ...base, codeExists: true, ...p })).toMatchObject({ ready: false, same: false, note: expect.stringContaining("Chọn riêng") });
    }
  });
  it("đề đã có, câu cũ khớp hẳn, file chỉ thêm phần Nghe: cho thêm hàng loạt", () => {
    expect(classifyBulkPreview({ ...base, codeExists: true, kept: 10, update: { errors: [], changed: true, questions: 0, added: 10, listeningOnly: true, addedMinutes: 15 } })).toMatchObject({ ready: true, same: false, addListening: true, note: expect.stringContaining("10 câu nghe, thời gian làm bài thêm 15 phút") });
    expect(classifyBulkPreview(base).addListening).toBeUndefined();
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
