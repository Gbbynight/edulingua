import { describe, expect, it } from "vitest";
import {
  gradeLesson,
  lessonContentSchema,
  norm,
  publicItems,
  publishProblems,
  seededShuffle,
  skillBreakdown,
  submissionProblems,
  tokenize,
  type LessonContent,
} from "@/lib/lessons";

const content: LessonContent = lessonContentSchema.parse({
  items: [
    { id: "q1", kind: "MCQ", prompt: "She ___ to school every day.", options: ["go", "goes", "going"], answer: 1, explanationVi: "Chủ ngữ số ít" },
    { id: "q2", kind: "GAP", prompt: "I have lived here ___ 2020.", accepted: ["since"], skill: "GRAMMAR" },
    { id: "q3", kind: "MATCH", prompt: "Nối từ với nghĩa", pairs: [{ left: "apple", right: "quả táo" }, { left: "book", right: "quyển sách" }, { left: "cat", right: "con mèo" }] },
    { id: "q4", kind: "ORDER", prompt: "", sentence: "I / have never / been / to Hanoi" },
    { id: "q5", kind: "READING", passage: "Tom lives in Da Nang. He likes swimming.", questions: [
      { id: "r1", kind: "MCQ", prompt: "Where does Tom live?", options: ["Hue", "Da Nang"], answer: 1 },
      { id: "r2", kind: "GAP", prompt: "Tom likes ___.", accepted: ["swimming", "to swim"] },
    ] },
    { id: "q6", kind: "ESSAY", prompt: "Write about your hobby.", minWords: 5, maxPoints: 4 },
  ],
});

describe("lessons – kiểm tra hợp lệ", () => {
  it("nhận đủ 6 loại câu", () => {
    expect(content.items.map((i) => i.kind)).toEqual(["MCQ", "GAP", "MATCH", "ORDER", "READING", "ESSAY"]);
  });
  it("từ chối đáp án trắc nghiệm ngoài phạm vi, mã câu trùng, vế nối trùng", () => {
    const bad = lessonContentSchema.safeParse({ items: [
      { id: "a", kind: "MCQ", prompt: "x", options: ["1", "2"], answer: 5 },
      { id: "a", kind: "GAP", prompt: "y", accepted: ["z"] },
      { id: "m", kind: "MATCH", pairs: [{ left: "a", right: "b" }, { left: "A", right: "c" }] },
    ] });
    expect(bad.success).toBe(false);
    const msgs = bad.error!.issues.map((i) => i.message);
    expect(msgs).toContain("Chọn đáp án đúng");
    expect(msgs).toContain("Mã câu bị trùng");
    expect(msgs).toContain("Các vế nối không được trùng nhau");
  });
  it("bài rỗng không được xuất bản", () => {
    expect(publishProblems({ items: [] })).toHaveLength(1);
    expect(publishProblems(content)).toEqual([]);
  });
});

describe("lessons – bản công khai không lộ đáp án", () => {
  const pub = publicItems(content, "lesson-1:1");
  const json = JSON.stringify(pub);
  it("không chứa đáp án, danh sách đáp án chấp nhận, lời giải", () => {
    expect(json).not.toContain("\"answer\"");
    expect(json).not.toContain("accepted");
    expect(json).not.toContain("since");
    expect(json).not.toContain("explanationVi");
    expect(json).not.toContain("Chủ ngữ số ít");
  });
  it("nối từ: vế phải đã xáo; sắp xếp câu: mảnh đã xáo, đủ mảnh", () => {
    const m = pub[2] as { rights: string[] };
    expect([...m.rights].sort()).toEqual(["con mèo", "quả táo", "quyển sách"].sort());
    expect(m.rights).not.toEqual(["quả táo", "quyển sách", "con mèo"]);
    const o = pub[3] as { tokens: string[] };
    expect([...o.tokens].sort()).toEqual(["I", "have never", "been", "to Hanoi"].sort());
    expect(o.tokens).not.toEqual(["I", "have never", "been", "to Hanoi"]);
  });
  it("xáo trộn ổn định theo hạt giống", () => {
    expect(publicItems(content, "lesson-1:1")).toEqual(pub);
    expect(seededShuffle([1, 2, 3, 4, 5], "a")).toEqual(seededShuffle([1, 2, 3, 4, 5], "a"));
  });
  it("2 phần tử luôn bị đảo, phần tử giống nhau không lặp vô hạn", () => {
    for (const s of ["x", "y", "z", "w"]) expect(seededShuffle(["a", "b"], s)).toEqual(["b", "a"]);
    expect(seededShuffle(["a", "a"], "x")).toEqual(["a", "a"]);
  });
});

describe("lessons – chấm điểm", () => {
  it("làm đúng hết: điểm tự động tối đa, tự luận chờ giáo viên chấm (0 điểm, không tự cho điểm)", () => {
    const g = gradeLesson(content, {
      q1: 1, q2: " Since ", q3: ["quả táo", "quyển sách", "con mèo"], q4: ["I", "have never", "been", "to Hanoi"],
      r1: 1, r2: "to swim.", q6: "I like reading books very much.",
    }, "GRAMMAR");
    expect(g.score).toBe(1 + 1 + 3 + 1 + 2);
    expect(g.maxScore).toBe(8 + 4);
    expect(g.essayPending).toBe(true);
    const essay = g.results.find((r) => r.kind === "ESSAY")!;
    expect(essay.correct).toBeNull();
    expect(essay.points).toBe(0);
  });
  it("làm sai/bỏ trống: 0 điểm; nối từ tính từng cặp đúng", () => {
    const g = gradeLesson(content, { q1: 0, q3: ["quả táo", "con mèo", "quyển sách"], q4: ["been", "I"] }, "GRAMMAR");
    expect(g.results.find((r) => r.id === "q3")!.points).toBe(1);
    expect(g.score).toBe(1);
    expect(g.essayPending).toBe(false);
    expect(g.results.find((r) => r.id === "q2")!.given).toBeNull();
  });
  it("kỹ năng: câu tự gắn > mặc định bài; đọc hiểu → READING; tự luận → WRITING", () => {
    const g = gradeLesson(content, { q1: 1, q2: "since" }, "VOCABULARY");
    const sk = Object.fromEntries(g.results.map((r) => [r.id, r.skill]));
    expect(sk).toMatchObject({ q1: "VOCABULARY", q2: "GRAMMAR", r1: "READING", r2: "READING", q6: "WRITING" });
    const b = skillBreakdown(g.results);
    expect(b.GRAMMAR).toEqual({ points: 1, max: 1 });
    expect(b.WRITING).toBeUndefined();
  });
  it("tự luận dưới số từ tối thiểu bị chặn khi nộp", () => {
    expect(submissionProblems(content, { q6: "Too short" })).toHaveProperty("q6");
    expect(submissionProblems(content, { q6: "" })).toEqual({});
  });
  it("chuẩn hóa: hoa/thường, khoảng trắng, nháy cong, dấu câu cuối", () => {
    expect(norm("  Don’t   GO! ")).toBe("don't go");
    expect(tokenize("I like  cats")).toEqual(["I", "like", "cats"]);
  });
});
