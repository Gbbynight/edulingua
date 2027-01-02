import { api } from "@/server/http";
import { serveExamFile } from "@/server/serve-exam-file";
import { releaseFileForStaff } from "@/server/services/teacher-exam-release.service";

/** Hình, bài nghe của một phiên bản đề: người soạn, người duyệt, giáo viên khác khi đề đã vào kho chung. Học sinh dùng đường riêng. */
export const GET = api<{ id: string; fileId: string }>({}, async ({ req, db, user, params }) => serveExamFile(req, await releaseFileForStaff(db, user, params.id, params.fileId)));
