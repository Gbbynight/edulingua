import { NextResponse } from "next/server";
import { z } from "zod";
import { api } from "@/server/http";
import { getClassExamReport } from "@/server/services/report.service";
import { buildClassReportWorkbook, reportFileName } from "@/server/services/report-export";
import { audit } from "@/server/services/audit";

const query = z.object({ exam: z.string().trim().min(1, "Chọn đề").max(20), format: z.enum(["json", "xlsx"]).default("json") });

/** Kết quả bài thi của lớp; `format=xlsx` để tải file Excel. Chỉ giáo viên phụ trách lớp. */
export const GET = api<{ classId: string }>({ permission: "report.export_own_class" }, async ({ req, db, user, params }) => {
  const q = query.parse({ exam: req.nextUrl.searchParams.get("exam") ?? "", format: req.nextUrl.searchParams.get("format") ?? undefined });
  const report = await getClassExamReport(db, user.id, params.classId, q.exam);
  if (q.format === "json") return NextResponse.json(report);

  const buf = await buildClassReportWorkbook(report, user.fullName);
  await audit(db, { actorId: user.id, action: "report.export", subject: params.classId, meta: { exam: q.exam, format: "xlsx", rows: report.rows.length } });
  const name = reportFileName(report.cls.name, report.exam.code);
  return new NextResponse(new Uint8Array(buf), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${name}"; filename*=UTF-8''${encodeURIComponent(name)}`,
      "Cache-Control": "no-store",
    },
  });
});
