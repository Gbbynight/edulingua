import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listExamSetsForStaff } from "@/server/services/exam-import.service";
import { ExamSetTable } from "@/components/exam/ExamSetTable";

export const metadata: Metadata = { title: "Đề HSG – trình chiếu" };

export default async function TeacherHsgPage() {
  await requireRole(["TEACHER"], "/teacher/hsg");
  const rows = (await listExamSetsForStaff(getDb())).filter((r) => r.status !== "ARCHIVED");
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-headline text-2xl font-bold">Đề Ôn luyện HSG</h1>
        <p className="text-sm text-ink-muted">Trình chiếu từng câu trên lớp, hiện/ẩn đáp án và giải thích. Bộ đề “Bản nháp” chưa hiện cho học sinh – thầy/cô dùng chế độ này để rà soát trước khi phát hành.</p>
      </div>
      <ExamSetTable rows={rows} presentBase="/teacher/hsg/present" labelsBase="/teacher/hsg/labels" />
    </div>
  );
}
