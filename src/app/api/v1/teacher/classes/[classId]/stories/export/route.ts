import { api } from "@/server/http";
import { exportClassStoryReport } from "@/server/services/story-exercise.service";

export const GET = api<{ classId: string }>({ permission: "report.export_own_class" }, async ({ db, user, params }) => {
  const { buffer, className } = await exportClassStoryReport(db, { id: user.id, fullName: user.fullName }, params.classId);
  const safe = className.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const name = `Ket-qua-doc-truyen-${safe}-${new Date().toISOString().slice(0, 10)}.xlsx`;
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "no-store",
    },
  });
});
