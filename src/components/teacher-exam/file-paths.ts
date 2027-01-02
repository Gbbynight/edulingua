/** `source`: mã đề đang soạn, hoặc đường dẫn bắt đầu bằng "/" (file của bản đã giao, của bài học sinh đang làm). */
export const fileUrl = (source: string, id: string) => (source.startsWith("/") ? `${source}/${id}` : `/api/v1/teacher/exams/${source}/files/${id}`);
export const releaseFiles = (releaseId: string) => `/api/v1/exam-releases/${releaseId}/files`;
