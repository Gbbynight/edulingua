/**
 * RBAC – ma trận phân quyền dùng chung cho Backend (bắt buộc kiểm tra) và
 * Frontend (chỉ để ẩn/hiện giao diện). Không có quyền nào được cấp chỉ vì
 * một nút bị ẩn: mọi API đều gọi `can()` / `assertCan()` ở server.
 */
export const ROLES = ["STUDENT", "TEACHER", "ADMIN"] as const;
export type Role = (typeof ROLES)[number];

export const PERMISSIONS = {
  // Học sinh – dữ liệu cá nhân
  "learning.use": "Sử dụng 4 phân hệ học tập",
  "profile.read_own": "Xem hồ sơ và kết quả của chính mình",
  "notebook.manage_own": "Quản lý sổ tay từ vựng cá nhân",
  "class.join": "Tham gia lớp bằng mã lớp",
  "assignment.read_own": "Xem bài tập được giao cho mình",
  "exam.take": "Làm bài thi thử, xem kết quả và kho câu sai của mình",
  "story.read_aloud": "Ghi âm đọc truyện, xem nhận xét phát âm của mình",
  "pronunciation.practice": "Luyện phát âm từ vựng (Chạm để Nói), xem/xóa lịch sử ghi âm của mình",
  "lesson.take": "Làm bài học giáo viên của lớp mình đã xuất bản, xem kết quả của mình",
  "placement.take": "Làm bài kiểm tra đầu vào, xem hồ sơ năng lực của mình",
  "discover.talk": "Khám phá Xứ Lạng: ghi âm, nộp bài nói “Em là hướng dẫn viên”, xem nhận xét của mình",
  // Giáo viên – chỉ trong lớp mình phụ trách
  "class.manage_own": "Tạo và quản lý lớp/đội tuyển mình phụ trách",
  "class.read_members_own": "Xem học sinh trong lớp mình phụ trách",
  "assignment.manage_own_class": "Giao bài, đặt hạn nộp cho lớp mình",
  "grading.review_own_class": "Nghe ghi âm, xem bài viết, hiệu chỉnh điểm AI (Giai đoạn 4)",
  "report.export_own_class": "Xuất báo cáo lớp (Giai đoạn 4)",
  "content.propose": "Tạo và đề xuất học liệu",
  "story.translate": "Sửa và duyệt bản dịch tiếng Việt từng câu truyện",
  "story.audio_sync": "Tạo mốc thời gian từng từ cho giọng đọc truyện (Azure TTS / căn audio tải lên)",
  "lesson.author": "Soạn, sửa, xuất bản bài học của mình; xem và chấm bài làm của học sinh lớp mình",
  "exam.author": "Đăng đề: tạo, sửa, nhân bản, lưu trữ đề của chính mình; tải file đề, đáp án, bài nghe lên kho riêng",
  "placement.review": "Xem, sửa, duyệt câu hỏi ngân hàng kiểm tra đầu vào (câu chưa duyệt không dùng trong bài kiểm tra)",
  "discover.author": "Khám phá Xứ Lạng: soạn, sửa thông tin địa phương, nguồn tham khảo, hoạt động hướng dẫn viên",
  "discover.review": "Khám phá Xứ Lạng: nghe và chấm bài nói hướng dẫn viên theo rubric (giáo viên: chỉ học sinh lớp mình)",
  "exam.present": "Trình chiếu đề Ôn luyện HSG trên lớp: hiện/ẩn đáp án và giải thích từng câu",
  "question.tag": "Gắn nhãn kiến thức (nhóm, chủ điểm) cho câu hỏi đề HSG – chỉ siêu dữ liệu, không sửa nội dung đề",
  "review.analytics_own_class": "Xem phân tích lỗi sai, tiến độ Smart Review của học sinh lớp mình phụ trách",
  // Quản trị viên
  "user.manage": "Quản lý tài khoản & phân quyền",
  "content.moderate": "Kiểm duyệt và xuất bản học liệu",
  "audit.read": "Xem nhật ký hệ thống",
  "system.monitor": "Giám sát dịch vụ AI, chi phí API, sao lưu",
} as const;

export type Permission = keyof typeof PERMISSIONS;

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  STUDENT: [
    "learning.use",
    "profile.read_own",
    "notebook.manage_own",
    "class.join",
    "assignment.read_own",
    "exam.take",
    "story.read_aloud",
    "pronunciation.practice",
    "lesson.take",
    "placement.take",
    "discover.talk",
  ],
  TEACHER: [
    "learning.use",
    "profile.read_own",
    "class.manage_own",
    "class.read_members_own",
    "assignment.manage_own_class",
    "grading.review_own_class",
    "report.export_own_class",
    "content.propose",
    "story.translate",
    "story.audio_sync",
    "lesson.author",
    "exam.author",
    "placement.review",
    "discover.author",
    "discover.review",
    "exam.present",
    "question.tag",
    "review.analytics_own_class",
  ],
  // Admin quản trị hệ thống, KHÔNG mặc định đọc bài làm/ghi âm của học sinh
  // (nguyên tắc tối thiểu quyền – Section VIII). Truy cập dữ liệu học sinh
  // cụ thể cần quy trình riêng có ghi nhật ký (chưa mở trong MVP).
  ADMIN: ["profile.read_own", "user.manage", "content.moderate", "content.propose", "audit.read", "system.monitor", "story.translate", "story.audio_sync", "placement.review", "discover.author", "discover.review", "exam.present", "question.tag"],
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export function can(role: Role | null | undefined, permission: Permission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

/** Trang mặc định sau đăng nhập theo vai trò. */
export function homePathFor(role: Role): string {
  switch (role) {
    case "STUDENT":
      return "/student";
    case "TEACHER":
      return "/teacher";
    case "ADMIN":
      return "/admin";
  }
}

/** Không gian (route prefix) và vai trò được phép vào. */
export const AREA_ROLES: { prefix: string; roles: readonly Role[] }[] = [
  { prefix: "/student", roles: ["STUDENT"] },
  { prefix: "/exam", roles: ["STUDENT"] },
  { prefix: "/teacher", roles: ["TEACHER"] },
  { prefix: "/admin", roles: ["ADMIN"] },
];

export function rolesForPath(pathname: string): readonly Role[] | null {
  const hit = AREA_ROLES.find((a) => pathname === a.prefix || pathname.startsWith(a.prefix + "/"));
  return hit ? hit.roles : null;
}

export const ROLE_LABEL_VI: Record<Role, string> = {
  STUDENT: "Học sinh",
  TEACHER: "Giáo viên",
  ADMIN: "Quản trị viên",
};
