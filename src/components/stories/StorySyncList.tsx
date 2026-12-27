import Link from "next/link";

type Row = { id: string; slug: string; title: string; status: string; hasAudio: boolean; sentences: number; translated: number; approved: number; needsReview: number; syncMode: "word" | "sentence" | "none" };

const SYNC_LABEL = { word: "Có mốc từng từ", sentence: "Chỉ theo câu", none: "Chưa có mốc" } as const;

/** Giọng đọc & bản dịch của mọi truyện – giáo viên và quản trị viên (v0.8.8). */
export function StorySyncList({ rows, base }: { rows: Row[]; base: string }) {
  if (!rows.length) return <p className="text-sm text-ink-muted">Chưa có truyện nào có nội dung.</p>;
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[640px] text-left text-sm" data-testid="story-sync-table">
        <thead className="bg-slate-50 text-xs text-ink-muted">
          <tr><th className="px-4 py-2">Truyện</th><th className="px-4 py-2">Giọng đọc</th><th className="px-4 py-2">Bản dịch</th><th className="px-4 py-2" /></tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={r.id} data-sync-story={r.slug}>
              <td className="px-4 py-2.5 font-semibold">{r.title}</td>
              <td className="px-4 py-2.5 text-xs">{r.hasAudio ? `Audio • ${SYNC_LABEL[r.syncMode]}` : "Giọng máy của thiết bị"}</td>
              <td className="px-4 py-2.5 text-xs tabular">{r.translated}/{r.sentences} câu • đã duyệt {r.approved}{r.needsReview ? <span className="text-error"> • {r.needsReview} cần duyệt lại</span> : null}</td>
              <td className="px-4 py-2.5 text-right"><Link href={`${base}/${r.slug}`} className="text-xs font-bold text-aurora-teal hover:underline" data-testid="manage-sync">Quản lý</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
