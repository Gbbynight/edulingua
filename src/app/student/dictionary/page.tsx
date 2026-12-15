import Link from "next/link";
import type { Metadata } from "next";
import { AudioLines, NotebookPen } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { dictionaryStats, notebookCounts } from "@/server/services/dictionary.service";
import { ModuleHero } from "@/components/student/ModuleHero";
import { DictionarySearch } from "@/components/student/DictionarySearch";
import { Illustration } from "@/components/ui/Illustration";
import { PhaseNotice } from "@/components/ui/Status";

export const metadata: Metadata = { title: "Từ điển thông minh & Gia sư IPA" };

const PAIRS = ["/θ/ – /s/", "/ʃ/ – /tʃ/", "/iː/ – /ɪ/", "/æ/ – /e/", "/str/", "/kts/"];

export default async function DictionaryPage() {
  const user = await requireRole(["STUDENT"], "/student/dictionary");
  const db = getDb();
  const [stats, nb] = await Promise.all([dictionaryStats(db), notebookCounts(db, user.id)]);
  return (
    <>
      <ModuleHero
        theme="dictionary"
        eyebrow="IPA & Flashcards • Phân hệ 4"
        title="Từ điển thông minh & Gia sư phát âm IPA"
        subtitle="Tra Anh–Việt 3.000 từ Oxford (A1–B2) và bộ từ lớp 6–9: phiên âm IPA, nghe phát âm chuẩn và chậm, lưu từ vào sổ tay để ôn tập ngắt quãng."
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
          <DictionarySearch />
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
              <p className="text-xs text-ink-muted">Luyện các nhóm âm dễ nhầm lẫn:</p>
              <div className="flex flex-wrap gap-1.5">
                {PAIRS.map((p) => (
                  <span key={p} className="ipa rounded-lg border border-orange-200 bg-orange-50 px-2 py-1 text-xs font-bold text-accent-orange">{p}</span>
                ))}
              </div>
            </div>
          </div>
          <PhaseNotice>
            Chấm phát âm từng âm vị IPA, tô màu lỗi và hướng dẫn khẩu hình cần công nghệ Pronunciation Assessment chuyên dụng – sẽ chọn sau khi chạy thử nghiệm PoC, không dùng Speech-to-Text để giả lập điểm.
          </PhaseNotice>
        </aside>
      </div>
    </>
  );
}
