import { ContentStatus } from "@/components/ui/Status";
import { StoryStatusButtons } from "./StoryModeration";

type Row = { id: string; slug: string; title: string; readingLevel: number; status: string; source: string | null; hasAudio: boolean; hasBody: boolean; createdAt: Date; author: string | null; rightsConfirmed: boolean };

export function StoryAdminTable({ rows, moderate }: { rows: Row[]; moderate: boolean }) {
  if (!rows.length) return <p className="text-sm text-ink-muted">Chưa có truyện nào.</p>;
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[760px] text-left text-sm" data-testid="story-table">
        <thead className="bg-slate-50 text-xs text-ink-muted">
          <tr><th className="px-4 py-2">Truyện</th><th className="px-4 py-2">Level</th><th className="px-4 py-2">Nguồn</th><th className="px-4 py-2">Audio</th><th className="px-4 py-2">Trạng thái</th>{moderate && <th className="px-4 py-2">Duyệt</th>}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={r.id} data-story={r.slug}>
              <td className="px-4 py-2.5"><p className="font-semibold">{r.title}</p><p className="text-xs text-ink-muted">{r.author ? `Tải lên: ${r.author}` : "Học liệu mẫu"} • {r.createdAt.toLocaleDateString("vi-VN")}</p></td>
              <td className="px-4 py-2.5">{r.readingLevel}</td>
              <td className="max-w-xs px-4 py-2.5 text-xs text-ink-muted">{r.source ?? (r.hasBody ? "—" : "Chưa có nội dung")}</td>
              <td className="px-4 py-2.5 text-xs">{r.hasAudio ? "Có" : "Giọng máy"}</td>
              <td className="px-4 py-2.5"><ContentStatus status={r.status as never} /></td>
              {moderate && <td className="px-4 py-2.5">{r.hasBody ? <StoryStatusButtons storyId={r.id} status={r.status} title={r.title} rightsConfirmed={r.rightsConfirmed} source={r.source} /> : <span className="text-xs text-ink-muted">Chưa có nội dung</span>}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
