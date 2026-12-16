import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { systemOverview } from "@/server/services/system-check.service";
import { DraftTranslationToggle, SystemChecks } from "@/components/admin/SystemChecks";

export const metadata: Metadata = { title: "Kiểm tra cấu hình" };
export const dynamic = "force-dynamic";

export default async function SystemPage() {
  const user = await requireRole(["ADMIN"], "/admin/system");
  const { items, counts: c, settings } = await systemOverview(getDb(), user);
  const stat = (label: string, v: number | string, id: string) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-4" data-testid={`count-${id}`}>
      <p className="text-xs font-semibold text-ink-muted">{label}</p>
      <p className="font-headline text-2xl font-extrabold tabular">{v}</p>
    </div>
  );
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold">Kiểm tra cấu hình hệ thống</h1>
        <p className="text-sm text-ink-muted">Trạng thái các dịch vụ và học liệu. Trang này không hiển thị khóa API hay mật khẩu.</p>
      </div>
      <SystemChecks items={items} />
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-lg font-bold">Học liệu Kho truyện</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {stat("Truyện có nội dung", c.stories, "stories")}
          {stat("Truyện đã có audio", `${c.withAudio}/${c.stories}`, "audio")}
          {stat("Có mốc thời gian từng từ", `${c.wordTimings}/${c.stories}`, "word-timings")}
          {stat("Chỉ có mốc theo câu", c.sentenceTimings, "sentence-timings")}
          {stat("Câu dịch đã duyệt", `${c.approved}/${c.sentences}`, "approved")}
          {stat("Câu dịch chưa duyệt (nháp)", c.drafts, "drafts")}
          {stat("Cần duyệt lại (câu gốc đã đổi)", c.needsReview, "needs-review")}
          {stat("Câu chưa có bản dịch", c.missing, "missing")}
        </div>
        {c.withAudio < c.stories && (
          <p className="text-xs text-ink-muted">Truyện chưa có audio vẫn nghe được bằng giọng máy của thiết bị. Tạo giọng đọc Azure có mốc từng từ ở Kho truyện → Giọng đọc & bản dịch (cần Azure Speech và nơi lưu file).</p>
        )}
      </section>
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="font-headline text-lg font-bold">Cài đặt bản dịch</h2>
        <DraftTranslationToggle value={settings.showDraftTranslations} />
      </section>
    </div>
  );
}
