/**
 * Bài làm dở lưu tạm trên máy (localStorage) – v0.10.1.
 * Khóa gắn với TÀI KHOẢN (máy dùng chung ở phòng máy: em sau không thấy câu trả lời của em trước),
 * và bị xóa hết khi đăng xuất.
 */
export const DRAFT_PREFIXES = ["edulingua:lesson:", "edulingua:placement:", "edulingua:teacher-exam:", "edulingua:given-exam:"] as const;

export function lessonDraftKey(userId: string, lessonId: string, version: number): string {
  return `edulingua:lesson:${userId}:${lessonId}:${version}`;
}
export function placementDraftKey(userId: string, attemptId: string): string {
  return `edulingua:placement:${userId}:${attemptId}`;
}
/** Câu trả lời của bài thầy cô giao chưa gửi được lên máy chủ. */
export function givenExamDraftKey(userId: string, submissionId: string): string {
  return `edulingua:given-exam:${userId}:${submissionId}`;
}
/** Phần đề giáo viên đang soạn mà chưa lưu được lên máy chủ (mất mạng). */
export function teacherExamDraftKey(userId: string, examId: string): string {
  return `edulingua:teacher-exam:${userId}:${examId}`;
}

/** Xóa mọi bài làm dở trên máy (gọi khi đăng xuất). Trả về số mục đã xóa. */
export function clearLocalDrafts(store: Pick<Storage, "length" | "key" | "removeItem"> | null = typeof localStorage !== "undefined" ? localStorage : null): number {
  if (!store) return 0;
  const keys: string[] = [];
  try {
    for (let i = 0; i < store.length; i++) {
      const k = store.key(i);
      if (k && DRAFT_PREFIXES.some((p) => k.startsWith(p))) keys.push(k);
    }
    keys.forEach((k) => store.removeItem(k));
  } catch {
    return 0;
  }
  return keys.length;
}
