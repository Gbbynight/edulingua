import { describe, expect, it } from "vitest";
import { splitStructures } from "@/lib/structure-highlight";

const marked = (t: string) => splitStructures(t).filter((s) => s.structure).map((s) => s.text.trim());

describe("splitStructures", () => {
  it("tách công thức sau 'Cấu trúc …:' và dừng ở dấu =", () => {
    expect(marked("Cấu trúc cố định: No sooner + had + S + V3 + than + S + V (quá khứ đơn) = vừa mới… thì…"))
      .toEqual(["No sooner + had + S + V3 + than + S + V (quá khứ đơn)"]);
  });
  it("cả câu là công thức", () => {
    expect(marked("Hardly/Scarcely had + S + V3 + when + S + V2.")).toEqual(["Hardly/Scarcely had + S + V3 + when + S + V2."]);
  });
  it("không có dấu + thì không tô", () => {
    expect(marked("Đảo ngữ: trợ động từ had đứng trước chủ ngữ.")).toEqual([]);
  });
  it("ghép lại đúng nguyên văn", () => {
    const t = "It's high time + S + V2: đã đến lúc; look forward to + V-ing.";
    expect(splitStructures(t).map((s) => s.text).join("")).toBe(t);
    expect(marked(t)).toEqual(["It's high time + S + V2", "look forward to + V-ing."]);
  });
});
