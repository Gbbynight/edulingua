import { describe, expect, it } from "vitest";
import { providerError } from "@/server/ai/pronunciation";
import { foldVi } from "@/server/services/dictionary.service";

describe("thông báo lỗi dịch vụ chấm phát âm", () => {
  it("khóa sai/hết hạn, hết hạn mức, lỗi khác", () => {
    expect(providerError(401)).toMatchObject({ code: "AUTH" });
    expect(providerError(403).message).toMatch(/hết hạn/);
    expect(providerError(429)).toMatchObject({ code: "PROVIDER_QUOTA" });
    expect(providerError(500)).toMatchObject({ code: "PROVIDER" });
  });
});

describe("tìm tiếng Việt không dấu", () => {
  it("bỏ dấu", () => {
    expect(foldVi("Nhà Bếp")).toBe("nha bep");
    expect(foldVi("đường phố")).toBe("duong pho");
  });
});
