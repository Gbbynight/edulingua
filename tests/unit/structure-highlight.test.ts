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

describe("khung cấu trúc viết bằng dấu …", () => {
  it("tô đỏ Hardly had… when… trong lý do sai", () => {
    expect(marked("when đi với Hardly/Scarcely (Hardly had… when…), không đi với No sooner.")).toEqual(["Hardly had… when…"]);
  });
  it("neither… nor… và the more… the more…", () => {
    expect(marked("Dùng neither… nor… để nối hai chủ ngữ")).toEqual(["neither… nor…"]);
    expect(marked("Cấu trúc the more… the more… diễn tả")).toEqual(["the more… the more…"]);
  });
  it("không tô chữ tiếng Việt có dấu …", () => {
    expect(marked("= vừa mới… thì…")).toEqual([]);
    expect(marked("có of all… là dấu hiệu so sánh nhất")).toEqual([]);
  });
});

import { splitBracketError } from "@/lib/structure-highlight";
describe("splitBracketError", () => {
  it("tách chỗ sai trong [ ]", () => {
    expect(splitBracketError("Lan is the [more] hard-working.")).toEqual([
      { text: "Lan is the ", error: false },
      { text: "more", error: true },
      { text: " hard-working.", error: false },
    ]);
  });
  it("câu không có [ ] thì trả về null", () => {
    expect(splitBracketError("It was ___. (PREDICT)")).toBeNull();
  });
});
