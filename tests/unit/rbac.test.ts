import { describe, expect, it } from "vitest";
import { can, homePathFor, rolesForPath, ROLE_PERMISSIONS, PERMISSIONS, type Permission } from "@/lib/rbac";

describe("RBAC matrix", () => {
  it("học sinh không có quyền quản lý lớp hay tài khoản", () => {
    expect(can("STUDENT", "learning.use")).toBe(true);
    expect(can("STUDENT", "class.manage_own")).toBe(false);
    expect(can("STUDENT", "user.manage")).toBe(false);
    expect(can("STUDENT", "audit.read")).toBe(false);
    expect(can("STUDENT", "exam.take")).toBe(true);
  });
  it("giáo viên quản lý lớp mình nhưng không quản trị hệ thống", () => {
    expect(can("TEACHER", "class.manage_own")).toBe(true);
    expect(can("TEACHER", "assignment.manage_own_class")).toBe(true);
    expect(can("TEACHER", "user.manage")).toBe(false);
    expect(can("TEACHER", "class.join")).toBe(false);
    expect(can("TEACHER", "exam.take")).toBe(false);
    expect(can("ADMIN", "exam.take")).toBe(false);
  });
  it("quản trị viên không mặc định đọc dữ liệu học tập của học sinh", () => {
    expect(can("ADMIN", "user.manage")).toBe(true);
    expect(can("ADMIN", "grading.review_own_class")).toBe(false);
    expect(can("ADMIN", "notebook.manage_own")).toBe(false);
  });
  it("không có vai trò thì không có quyền", () => {
    expect(can(null, "learning.use")).toBe(false);
    expect(can(undefined, "profile.read_own")).toBe(false);
  });
  it("mọi quyền gán cho vai trò đều đã được khai báo", () => {
    const all = Object.keys(PERMISSIONS) as Permission[];
    for (const perms of Object.values(ROLE_PERMISSIONS)) for (const p of perms) expect(all).toContain(p);
  });
  it("định tuyến không gian theo vai trò", () => {
    expect(homePathFor("STUDENT")).toBe("/student");
    expect(homePathFor("TEACHER")).toBe("/teacher");
    expect(homePathFor("ADMIN")).toBe("/admin");
    expect(rolesForPath("/teacher/classes/abc")).toEqual(["TEACHER"]);
    expect(rolesForPath("/studentx")).toBeNull();
    expect(rolesForPath("/")).toBeNull();
  });
});

describe("v0.8.8 – bản dịch & mốc thời gian truyện", () => {
  it("giáo viên, quản trị viên được sửa/duyệt bản dịch và tạo mốc thời gian; học sinh không", () => {
    for (const p of ["story.translate", "story.audio_sync"] as const) {
      expect(can("TEACHER", p)).toBe(true);
      expect(can("ADMIN", p)).toBe(true);
      expect(can("STUDENT", p)).toBe(false);
    }
  });
});

describe("v0.9.0 – bài học do giáo viên soạn", () => {
  it("chỉ giáo viên soạn bài; chỉ học sinh làm bài; quản trị viên không đọc bài làm học sinh", () => {
    expect(can("TEACHER", "lesson.author")).toBe(true);
    expect(can("STUDENT", "lesson.author")).toBe(false);
    expect(can("ADMIN", "lesson.author")).toBe(false);
    expect(can("STUDENT", "lesson.take")).toBe(true);
    expect(can("TEACHER", "lesson.take")).toBe(false);
    expect(can("ADMIN", "lesson.take")).toBe(false);
  });
});

describe("GĐ1 – kiểm tra đầu vào", () => {
  it("chỉ học sinh làm bài kiểm tra đầu vào", () => {
    expect(can("STUDENT", "placement.take")).toBe(true);
    expect(can("TEACHER", "placement.take")).toBe(false);
    expect(can("ADMIN", "placement.take")).toBe(false);
  });
});

describe("v0.10.1 – duyệt ngân hàng câu đầu vào", () => {
  it("giáo viên và quản trị viên duyệt được; học sinh không", () => {
    expect(can("TEACHER", "placement.review")).toBe(true);
    expect(can("ADMIN", "placement.review")).toBe(true);
    expect(can("STUDENT", "placement.review")).toBe(false);
  });
});

describe("v0.11.0 – Khám phá Xứ Lạng", () => {
  it("chỉ học sinh nộp bài nói; giáo viên & quản trị soạn bài và chấm; học sinh không soạn/chấm", () => {
    expect(can("STUDENT", "discover.talk")).toBe(true);
    expect(can("TEACHER", "discover.talk")).toBe(false);
    expect(can("ADMIN", "discover.talk")).toBe(false);
    for (const p of ["discover.author", "discover.review"] as const) {
      expect(can("TEACHER", p)).toBe(true);
      expect(can("ADMIN", p)).toBe(true);
      expect(can("STUDENT", p)).toBe(false);
    }
  });
});

describe("Ôn luyện HSG – trình chiếu & nhập đề (v0.12)", () => {
  it("chỉ giáo viên và quản trị được trình chiếu (xem đáp án theo từng câu)", () => {
    expect(can("TEACHER", "exam.present")).toBe(true);
    expect(can("ADMIN", "exam.present")).toBe(true);
    expect(can("STUDENT", "exam.present")).toBe(false);
  });
  it("v0.13: gắn nhãn kiến thức – giáo viên, quản trị; phân tích lỗi sai lớp – chỉ giáo viên (lớp mình)", () => {
    expect(can("TEACHER", "question.tag")).toBe(true);
    expect(can("ADMIN", "question.tag")).toBe(true);
    expect(can("STUDENT", "question.tag")).toBe(false);
    expect(can("TEACHER", "review.analytics_own_class")).toBe(true);
    expect(can("ADMIN", "review.analytics_own_class")).toBe(false);
    expect(can("STUDENT", "review.analytics_own_class")).toBe(false);
  });
  it("chỉ quản trị được nhập đề và phát hành (content.moderate)", () => {
    expect(can("ADMIN", "content.moderate")).toBe(true);
    expect(can("TEACHER", "content.moderate")).toBe(false);
    expect(can("STUDENT", "content.moderate")).toBe(false);
  });
});

describe("Đăng đề của giáo viên", () => {
  it("chỉ giáo viên soạn đề riêng; quản trị viên và học sinh không mở được bản thảo", () => {
    expect(can("TEACHER", "exam.author")).toBe(true);
    expect(can("ADMIN", "exam.author")).toBe(false);
    expect(can("STUDENT", "exam.author")).toBe(false);
  });
});
