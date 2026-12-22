import { describe, expect, it } from "vitest";
import sample from "../fixtures/hsg-import-sample.json";
import { findDuplicates, importExamSchema, normalizeForCompare, questionHash, describeIssues } from "@/lib/exam-import";

const clone = () => JSON.parse(JSON.stringify(sample));

describe("khuôn nhập đề HSG", () => {
  it("file mẫu hợp lệ", () => {
    expect(importExamSchema.safeParse(sample).success).toBe(true);
  });

  it("thiếu lý do sai của một phương án → báo lỗi rõ phương án nào", () => {
    const d = clone();
    d.groups[0].questions[0].wrongOptions.pop();
    const r = importExamSchema.safeParse(d);
    expect(r.success).toBe(false);
    if (!r.success) expect(describeIssues(r.error).join("\n")).toContain("phương án D");
  });

  it("correctIndex ngoài phạm vi, thiếu giải thích, câu điền từ thiếu đáp án đều bị chặn", () => {
    const a = clone(); a.groups[0].questions[0].correctIndex = 9;
    const b = clone(); delete b.groups[0].questions[1].explanationVi;
    const c = clone(); delete c.groups[1].questions[0].accepted;
    const e = clone(); delete e.groups[0].questions[0].whyCorrect;
    for (const x of [a, b, c, e]) expect(importExamSchema.safeParse(x).success).toBe(false);
  });

  it("không cho trường lạ (tránh gõ nhầm tên trường làm mất dữ liệu)", () => {
    const d = clone(); d.groups[0].questions[0].explaination = "x";
    expect(importExamSchema.safeParse(d).success).toBe(false);
  });
});

describe("chống trùng câu hỏi", () => {
  it("chuẩn hóa: bỏ dấu câu, khoảng trắng, chữ hoa, đánh dấu **; giữ dấu tiếng Việt", () => {
    expect(normalizeForCompare("  By the time WE **reached**,  the bus ______ .")).toBe("by the time we reached the bus");
    expect(normalizeForCompare("Bến xe")).toBe("bến xe");
  });

  it("trùng khi chỉ khác dấu câu/khoảng trắng/thứ tự phương án; khác khi phương án khác", () => {
    const a = questionHash({ prompt: "She ___ to school.", options: ["go", "goes", "going"] });
    expect(questionHash({ prompt: "she  ___ to school", options: ["going", "go", "goes"] })).toBe(a);
    expect(questionHash({ prompt: "She ___ to school.", options: ["go", "goes", "gone"] })).not.toBe(a);
  });

  it("bỏ câu trùng trong file (giữ câu trước) và câu đã có trong CSDL", () => {
    const d = importExamSchema.parse(clone());
    const dupInFile = { ...d.groups[0].questions[0], prompt: d.groups[0].questions[0].prompt.toUpperCase() };
    d.groups[1].questions.push(dupInFile);
    const inDb = new Map([[questionHash(d.groups[0].questions[1]), "HSG9-01 câu 7"]]);
    const { keep, duplicates } = findDuplicates(d, inDb);
    expect(keep.map((k) => k.position)).toEqual([1, 3]);
    expect(duplicates).toEqual([
      expect.objectContaining({ position: 2, reason: "IN_DATABASE", otherRef: "HSG9-01 câu 7" }),
      expect.objectContaining({ position: 4, reason: "IN_FILE", otherRef: "câu 1 trong file" }),
    ]);
  });
});
