import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { vocabularyStats } from "@/server/services/vocab-admin.service";
import { VocabManager } from "@/components/vocab/VocabManager";

export const metadata: Metadata = { title: "Quản lý từ vựng" };

export default async function VocabularyPage() {
  await requireRole(["ADMIN"], "/admin/vocabulary");
  const stats = await vocabularyStats(getDb());
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-headline text-2xl font-bold">Quản lý từ vựng</h1>
        <p className="text-sm text-ink-muted">
          Tìm, thêm, sửa và duyệt từng mục từ; lọc mục thiếu dữ liệu; nhập/xuất Excel. Kiểm tra nguồn gốc học liệu trước khi xác nhận.
        </p>
      </div>
      <VocabManager canModerate={true} initialStats={JSON.parse(JSON.stringify(stats))} />
    </div>
  );
}
