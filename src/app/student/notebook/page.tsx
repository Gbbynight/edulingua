import Link from "next/link";
import type { Metadata } from "next";
import { NotebookPen, ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listNotebook } from "@/server/services/dictionary.service";
import { PhaseNotice } from "@/components/ui/Status";
import { SRS_INTERVALS_DAYS, isPast } from "@/lib/learning";

export const metadata: Metadata = { title: "Sổ tay từ vựng" };

const fmt = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

export default async function NotebookPage() {
  const user = await requireRole(["STUDENT"], "/student/notebook");
  const items = await listNotebook(getDb(), user.id);
  const due = items.filter((i) => isPast(i.nextReviewAt)).length;
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href="/student/dictionary" className="flex items-center gap-1 self-start text-sm font-bold text-accent-orange hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Từ điển IPA
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-2 font-headline text-2xl font-extrabold">
          <NotebookPen className="h-7 w-7 text-accent-orange" aria-hidden /> Sổ tay từ vựng
        </h1>
        <span className="chip bg-orange-50 font-mono text-xs text-accent-orange" data-testid="notebook-count">{items.length} từ • {due} đến hạn</span>
      </div>
      <p className="text-sm text-ink-muted">Lịch ôn tập ngắt quãng: sau {SRS_INTERVALS_DAYS.join(" → ")} ngày.</p>
      {items.length === 0 ? (
        <p className="card p-6 text-sm text-ink-muted">Sổ tay đang trống. Hãy tra từ trong <Link href="/student/dictionary" className="font-bold text-accent-orange">Từ điển IPA</Link> và bấm “Lưu vào sổ tay”.</p>
      ) : (
        <ul className="card divide-y divide-slate-100" data-testid="notebook-list">
          {items.map((i) => (
            <li key={i.entryId} className="flex flex-wrap items-center justify-between gap-2 p-4">
              <div>
                <p className="font-headline font-bold">{i.headword} <span className="ipa ml-2 text-sm font-normal text-accent-orange">{i.ipaUk}</span></p>
                <p className="text-sm text-ink-muted">{i.meaningVi}</p>
              </div>
              <span className={`chip ${isPast(i.nextReviewAt) ? "bg-warning-container text-on-warning-container" : "bg-slate-100 text-ink-muted"}`}>
                Ôn lại: {fmt.format(i.nextReviewAt)}
              </span>
            </li>
          ))}
        </ul>
      )}
      <PhaseNotice>Chế độ Flashcard lật thẻ và đánh giá “Nhớ / Chưa nhớ” để cập nhật lịch ôn sẽ có ở Giai đoạn 4 (Tiện ích cá nhân hóa).</PhaseNotice>
    </div>
  );
}
