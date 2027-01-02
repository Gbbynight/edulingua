import Link from "next/link";
import type { Metadata } from "next";
import { AudioLines, NotebookPen } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { browseDictionary, dictionaryStats, notebookCounts, savedEntryIds } from "@/server/services/dictionary.service";
import { dictionaryBrowseSchema } from "@/lib/validation";
import { ModuleHero } from "@/components/student/ModuleHero";
import { DictionarySearch } from "@/components/student/DictionarySearch";
import { Illustration } from "@/components/ui/Illustration";
import { SOUND_COUNT, SOUND_PAIRS } from "@/lib/ipa-sounds";
import { assessorStatus } from "@/server/ai/pronunciation";

export const metadata: Metadata = { title: "Từ điển thông minh & Gia sư IPA" };

export default async function DictionaryPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? (raw[0] ?? "") : (raw ?? "")).slice(0, 80);
  const user = await requireRole(["STUDENT"], "/student/dictionary");
  const db = getDb();
  // Trang kết quả đầu tiên (từ khóa trên địa chỉ, bộ lọc mặc định) trả sẵn cùng trang – giống hệt /api/v1/dictionary/browse
  // Lỗi khi tra trước → initialData = null: danh sách tự gọi API như trước (báo lỗi riêng ở danh sách, không hỏng cả trang)
  const firstPage = async () => {
    try {
      const first = await browseDictionary(db, dictionaryBrowseSchema.parse({ q }));
      const saved = await savedEntryIds(db, user.id, first.results.map((x) => x.id));
      return { ...first, results: first.results.map((x) => ({ ...x, saved: saved.has(x.id) })) };
    } catch (err) {
      console.warn("[dictionary] không tra trước được trang đầu", err);
      return null;
    }
  };
  const [stats, nb, initialData] = await Promise.all([dictionaryStats(db), notebookCounts(db, user.id), firstPage()]);
  const ai = assessorStatus();
  return (
    <>
      <ModuleHero
        theme="dictionary"
        eyebrow="Từ điển và thẻ từ"
        title="Từ điển thông minh & Gia sư phát âm IPA"
        subtitle="Tra Anh–Việt 3.000 từ Oxford (A1–B2), bộ từ lớp 6–9 và từ bổ sung theo mind map: phiên âm IPA, nghe phát âm chuẩn và chậm, lưu từ vào sổ tay để ôn tập ngắt quãng."
        Icon={AudioLines}
        assetKey="module-dictionary"
        stats={[
          { label: "Mục từ hiện có", value: stats.total },
          { label: "Trình độ", value: "A1–B2" },
          { label: "Sổ tay của bạn", value: nb.total },
        ]}
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DictionarySearch initialQuery={q} initialData={initialData} />
        </div>
        <aside className="flex flex-col gap-4">
          <Link href="/student/notebook" className="card flex items-center gap-3 p-4 hover:shadow-md">
            <NotebookPen className="h-8 w-8 text-accent-orange" aria-hidden />
            <div>
              <p className="font-headline text-sm font-extrabold">Sổ tay từ vựng</p>
              <p className="text-xs text-ink-muted">{nb.total} từ • {nb.due} thẻ đến hạn ôn</p>
            </div>
          </Link>
          <div className="card overflow-hidden">
            <Illustration assetKey="ipa-wave" className="h-36 w-full object-cover" />
            <div className="flex flex-col gap-3 p-4">
              <h2 className="font-headline text-sm font-extrabold">“Chạm để Nói” – Gia sư phát âm</h2>
              <p className="text-xs text-ink-muted">Có ở mọi từ trong từ điển, sổ tay và khi chạm vào từ trong truyện.</p>
              <p className="text-xs text-ink-muted">Luyện các nhóm âm dễ nhầm lẫn:</p>
              <div className="flex flex-wrap gap-1.5">
                {SOUND_PAIRS.slice(0, 6).map((x) => (
                  <Link key={x.id} href={`/student/practice/sounds#${x.id}`} className="ipa inline-flex min-h-11 items-center rounded-lg border border-orange-200 bg-orange-50 px-2.5 text-xs font-bold text-accent-orange hover:bg-orange-100">/{x.a}/ – /{x.b}/</Link>
                ))}
              </div>
              <Link href="/student/practice/sounds#bang-am" className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline-offset-4 hover:underline" data-testid="ipa-link">Mở bảng {SOUND_COUNT} âm IPA</Link>
            </div>
          </div>
          <p className="text-[11px] leading-relaxed text-ink-muted" data-testid="dict-credit">
            Nguồn từ vựng: danh sách Oxford 3000 (© Oxford University Press); phiên âm và nghĩa tiếng Việt: tác giả Kim Loan; bộ từ lớp 6–9 và từ bổ sung theo mind map: nhóm EduLingua biên soạn. Nội dung đang chờ giáo viên rà soát.
          </p>
          <div className={`rounded-2xl border p-4 text-xs leading-relaxed ${ai.configured ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-warning-container text-on-warning-container"}`} data-testid="ai-config">
            <p className="font-bold">{ai.configured ? "Chấm phát âm: đã bật" : "Chấm phát âm: chưa cấu hình"}</p>
            <p className="mt-0.5">
              {ai.configured
                ? "Bấm “Chạm để Nói” ở mỗi từ để ghi âm và nhận điểm từng âm vị IPA, âm tiết và mẹo khẩu hình."
                : "Em vẫn ghi âm, nghe lại và so với giọng mẫu được. Điểm từng âm vị chỉ hiện khi nhà trường cấu hình dịch vụ chấm thật – hệ thống không tự tạo điểm."}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
