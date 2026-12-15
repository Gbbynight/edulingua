import { describe, expect, it } from "vitest";
import { registerStudentSchema, createAssignmentSchema, loginSchema } from "@/lib/validation";

const base = { fullName: "Lê Minh Anh", email: "MinhAnh@Truong.EDU.vn ", password: "abc12345", grade: 8, consent: true };

describe("đăng ký học sinh", () => {
  it("hợp lệ và chuẩn hóa email", () => {
    const r = registerStudentSchema.parse(base);
    expect(r.email).toBe("minhanh@truong.edu.vn");
  });
  it("bắt buộc đồng ý xử lý dữ liệu", () => {
    expect(registerStudentSchema.safeParse({ ...base, consent: false }).success).toBe(false);
  });
  it("mật khẩu phải có chữ và số, ≥ 8 ký tự", () => {
    expect(registerStudentSchema.safeParse({ ...base, password: "abcdefgh" }).success).toBe(false);
    expect(registerStudentSchema.safeParse({ ...base, password: "a1" }).success).toBe(false);
  });
  it("khối lớp chỉ 6–9", () => {
    expect(registerStudentSchema.safeParse({ ...base, grade: 5 }).success).toBe(false);
    expect(registerStudentSchema.safeParse({ ...base, grade: 10 }).success).toBe(false);
  });
  it("không cho tự chọn vai trò khi đăng ký", () => {
    const r = registerStudentSchema.parse({ ...base, role: "ADMIN" });
    expect("role" in r).toBe(false);
  });
});

describe("giao bài", () => {
  it("hạn nộp phải ở tương lai", () => {
    expect(createAssignmentSchema.safeParse({ title: "Bài 1", module: "HSG", dueAt: "2020-01-01" }).success).toBe(false);
    expect(createAssignmentSchema.safeParse({ title: "Bài 1", module: "HSG", dueAt: new Date(Date.now() + 3600_000).toISOString() }).success).toBe(true);
  });
});

describe("đăng nhập", () => {
  it("cần đủ thông tin", () => {
    expect(loginSchema.safeParse({ identifier: "", password: "" }).success).toBe(false);
  });
});
