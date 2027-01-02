import { api } from "@/server/http";
import { serveExamFile } from "@/server/serve-exam-file";
import { fileForStudent } from "@/server/services/teacher-exam-assign.service";

/** Hình, bài nghe của bài đang làm. Không gửi tên file gốc vì tên có thể chứa đáp án. */
export const GET = api<{ id: string; fileId: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => serveExamFile(req, { ...(await fileForStudent(db, user.id, params.id, params.fileId)), name: undefined }));
