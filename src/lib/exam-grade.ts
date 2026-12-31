/**
 * Khối của bộ đề. Ngoài lớp 6–9 (ôn HSG) còn nhánh "Ôn thi vào 10 THPT" (v0.14.0), lưu ở cột grade với giá trị 10.
 * Giá trị 10 chỉ dùng cho bộ đề: tài khoản, lớp học, bài học và ngân hàng đầu vào vẫn chỉ có khối 6–9.
 */
export const ENTRANCE_GRADE = 10;
export const EXAM_GRADES = [6, 7, 8, 9, ENTRANCE_GRADE] as const;

/** Nhãn đầu dòng: "Lớp 9", "Vào 10 THPT". */
export const gradeLabel = (g: number) => (g === ENTRANCE_GRADE ? "Vào 10 THPT" : `Lớp ${g}`);

/** Nhãn giữa câu: "lớp 9", "vào 10". */
export const gradeSuffix = (g: number) => (g === ENTRANCE_GRADE ? "vào 10" : `lớp ${g}`);

/** Trang ngân hàng đề đúng nhánh của bộ đề (tài khoản không có khối 10 nên phải ghi rõ). */
export const examHubHref = (grade: number) => (grade === ENTRANCE_GRADE ? `/student/hsg?grade=${ENTRANCE_GRADE}` : "/student/hsg");
