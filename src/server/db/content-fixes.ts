/**
 * Danh sách sửa lỗi học liệu ĐÃ XÁC ĐỊNH (old → new).
 *
 * Quy tắc: chỉ sửa khi giá trị trong CSDL còn ĐÚNG NGUYÊN VĂN bản cũ (`from`).
 * Nếu giáo viên/quản trị đã chỉnh nội dung đó (khác `from`) → giữ nguyên, báo "bỏ qua".
 * Thêm lỗi mới: thêm một dòng với `id` duy nhất; không xóa dòng cũ.
 */
export type ContentFix =
  | { id: string; kind: "exam_question"; examSet: string; position: number; field: "prompt" | "explanationVi"; from: string; to: string }
  | { id: string; kind: "story_exercise"; story: string; item: string; field: "explanationVi" | "prompt"; from: string; to: string };

export const CONTENT_FIXES: ContentFix[] = [
  // v0.8.3 – khoảng trắng thừa trước dấu chấm sau chỗ trống
  { id: "v083-hsg8-14-prompt", kind: "exam_question", examSet: "HSG8-01", position: 14, field: "prompt", from: "City life is noisy, but people in the countryside live more ___ .", to: "City life is noisy, but people in the countryside live more ___." },
  { id: "v083-hsg8-26-prompt", kind: "exam_question", examSet: "HSG8-01", position: 26, field: "prompt", from: "Families should store supplies for at least ___ .", to: "Families should store supplies for at least ___." },
  { id: "v083-hsg8-28-prompt", kind: "exam_question", examSet: "HSG8-01", position: 28, field: "prompt", from: "The word “which” in paragraph 2 refers to ___ .", to: "The word “which” in paragraph 2 refers to ___." },
  // v0.8.3 – lời giải thích thiếu dấu chấm / thiếu nghĩa tiếng Việt
  { id: "v083-hsg8-32-expl", kind: "exam_question", examSet: "HSG8-01", position: 32, field: "explanationVi", from: "Cấu trúc from … to …", to: "Cấu trúc from … to … (từ … đến …)." },
  { id: "v083-hsg8-33-expl", kind: "exam_question", examSet: "HSG8-01", position: 33, field: "explanationVi", from: "Liên từ chỉ kết quả trong câu ghép: …, so …", to: "Liên từ chỉ kết quả trong câu ghép: …, so … (…, vì vậy …)." },
  // v0.8.3 – trích dẫn sai nguyên văn truyện The Clever Crow
  { id: "v083-crow-c1-expl", kind: "story_exercise", story: "the-clever-crow", item: "c1", field: "explanationVi", from: "Đầu truyện: “There was no rain for many weeks, and the fields were dry.”", to: "Đầu truyện: “There was no rain for many weeks, and the fields were dry and brown.”" },
  { id: "v083-crow-c3-expl", kind: "story_exercise", story: "the-clever-crow", item: "c3", field: "explanationVi", from: "“The water was too low. He could not reach it.”", to: "Trong truyện: “…the water was too low. He could not reach it.” (nước quá thấp, quạ không với tới)." },
];
