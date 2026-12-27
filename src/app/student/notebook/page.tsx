import Link from "next/link";
import type { Metadata } from "next";
import { NotebookPen, ArrowLeft, Layers } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listNotebook } from "@/server/services/dictionary.service";
import { SRS_INTERVALS_DAYS, isPast } from "@/lib/learning";
import { WordPracticeButton } from "@/components/pronunciation/WordPracticeButton";

export const metadata: Metadata = { title: "Sổ tay từ vựng" };

const fmt = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

export default async function NotebookPage() {
  const user = await requireRole(["STUDENT"], "/student/notebook");
  const items = await listNotebook(getDb(), user.id);
  const due = items.filter((i) => isPast(i.nextReviewAt)).length;
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href="/student/dictionary" className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-accent-orange hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Từ điển IPA
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-2 font-headline text-2xl font-extrabold">
          <NotebookPen className="h-7 w-7 text-accent-orange" aria-hidden /> Sổ tay từ vựng
        </h1>
        <span className="chip bg-orange-50 font-mono text-xs text-accent-orange" data-testid="notebook-count">{items.length} từ • {due} đến hạn</span>
      </div>
      <p className="text-sm text-ink-muted">Lịch ôn tập ngắt quãng: sau {SRS_INTERVALS_DAYS.join(" → ")} ngày.</p>
      {items.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {due > 0 ? (
            <Link href="/student/notebook/review" className="btn-quest"><Layers className="h-4 w-4" aria-hidden /> Ôn {due} thẻ đến hạn</Link>
          ) : (
            <span className="rounded-2xl bg-success-container px-4 py-2.5 text-xs font-bold text-on-success-container">Không có thẻ đến hạn hôm nay</span>
          )}
          <Link href="/student/notebook/review?all=1" className="btn-ghost">Ôn sớm tất cả ({items.length} thẻ)</Link>
        </div>
      )}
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
              <div className="flex flex-wrap items-center gap-2">
                <span className={`chip ${isPast(i.nextReviewAt) ? "bg-warning-container text-on-warning-container" : "bg-slate-100 text-ink-muted"}`}>
                  Ôn lại: {fmt.format(i.nextReviewAt)}
                </span>
                <WordPracticeButton entry={{ id: i.entryId, headword: i.headword, ipaUk: i.ipaUk, ipaUs: i.ipaUs }} compact />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
