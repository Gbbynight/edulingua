import { describe, expect, it } from "vitest";
import { parseBank, renumberBlanks } from "../../scripts/extract-hsg-html";

const html = `<html><body><script>
const bank=[[["II · Chọn đáp án","Nobody called, ___? [x]","did they","Giải thích \\"ngắn\\"",["did they","didn't they"],""],
["III · Điền một từ","Chỗ trống 56","to","",[],"We decided (56) ___ go and had very (56) ___ time."]]],first=4,$=x=>x
alert("không được chạy")
</script></body></html>`;

describe("tách đề HSG từ HTML (không chạy mã trong file)", () => {
  it("đọc mảng bank bằng JSON, bỏ qua ngoặc trong chuỗi, lấy số đề bắt đầu", () => {
    const { first, bank } = parseBank(html);
    expect(first).toBe(4);
    expect(bank).toHaveLength(1);
    expect(bank[0][0][1]).toBe("Nobody called, ___? [x]");
    expect(bank[0][0][3]).toBe('Giải thích "ngắn"');
  });

  it("đánh số lại chỗ trống bị lặp (56)", () => {
    expect(renumberBlanks("a (56) ___ b (56) ___ c", 56)).toBe("a (56) ___ b (57) ___ c");
  });

  it("báo lỗi rõ khi file không có ngân hàng câu hỏi hoặc sai cấu trúc", () => {
    expect(() => parseBank("<html></html>")).toThrow(/const bank=/);
    expect(() => parseBank('const bank=[["thiếu cột"]]')).toThrow(/Cấu trúc/);
  });
});
