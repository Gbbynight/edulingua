import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listExamSetsForStaff } from "@/server/services/exam-import.service";
import { ExamSetTable } from "@/components/exam/ExamSetTable";
import { AdminExamImport, ExamStatusActions } from "@/components/exam/AdminExamImport";

export const metadata: Metadata = { title: "Đề HSG – nhập & duyệt" };

export default async function AdminHsgPage() {
  await requireRole(["ADMIN"], "/admin/hsg");
  const rows = await listExamSetsForStaff(getDb());
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-headline text-2xl font-bold">Đề Ôn luyện HSG</h1>
        <p className="text-sm text-ink-muted">Nhập đề mới, trình chiếu để rà soát, rồi phát hành cho học sinh. Học sinh chỉ thấy bộ đề “Thử nghiệm” hoặc “Đã phát hành”.</p>
      </div>
      <AdminExamImport />
      <ExamSetTable rows={rows} presentBase="/admin/hsg/present" actions={(r) => <ExamStatusActions code={r.code} status={r.status} questions={r.questions} />} />
    </div>
  );
}
