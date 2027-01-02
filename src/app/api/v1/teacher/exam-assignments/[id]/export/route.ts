import { api } from "@/server/http";
import { audit } from "@/server/services/audit";
import { assignmentReport } from "@/server/services/teacher-exam-assign.service";
import { examReportWorkbook } from "@/server/services/teacher-exam-export";

/** Bảng điểm Excel của một lần giao. */
export const GET = api<{ id: string }>({ permission: "report.export_own_class" }, async ({ db, user, params }) => {
  const report = await assignmentReport(db, user.id, params.id);
  const file = await examReportWorkbook(report);
  await audit(db, { actorId: user.id, action: "teacher_exam.export", subject: params.id });
  // Tên không dấu: lưu được trên mọi máy, kể cả Windows cũ
  const name = `Ket-qua-${`${report.assignment.className}-${report.release.title}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").replace(/[^A-Za-z0-9]+/g, "-").slice(0, 100)}.xlsx`;
  return new Response(new Uint8Array(file), { headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" } });
});
