import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { vocabularyStats } from "@/server/services/vocab-admin.service";
import { VocabManager } from "@/components/vocab/VocabManager";

export const metadata: Metadata = { title: "Quản lý từ vựng" };

export default async function VocabularyPage() {
  await requireRole(["TEACHER"], "/teacher/vocabulary");
  const stats = await vocabularyStats(getDb());
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-headline text-2xl font-bold">Quản lý từ vựng</h1>
        <p className="text-sm text-ink-muted">
          Tìm, thêm, sửa, bổ sung IPA – định nghĩa – câu ví dụ; nhập/xuất Excel. Quản trị viên duyệt từng mục trước khi xác nhận chính thức.
        </p>
      </div>
      <VocabManager canModerate={false} initialStats={JSON.parse(JSON.stringify(stats))} />
    </div>
  );
}
