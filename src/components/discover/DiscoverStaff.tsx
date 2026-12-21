import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import type { Role } from "@/lib/rbac";
import { getDb } from "@/server/db/client";
import { attachableStories, listDiscover, listTalksForStaff } from "@/server/services/discover.service";
import { ContentStatus } from "@/components/ui/Status";
import { CoverUpload, MetaEditor, SourcesReviewedButton, TalkReview } from "./StaffTools";

const ORIGIN_VI: Record<string, string> = { AI_DRAFT: "Bản nháp AI", AI_EDITED: "AI soạn, đã sửa", TEACHER: "Giáo viên soạn" };

/** Trang quản lý Khám phá Xứ Lạng (dùng chung giáo viên & quản trị viên). */
export async function DiscoverStaff({ user, tab, storiesHref }: { user: { id: string; role: Role }; tab: string; storiesHref: string }) {
  const db = getDb();
  const base = user.role === "ADMIN" ? "/admin/discover-lang-son" : "/teacher/discover-lang-son";
  const [talks, data, attachable] = await Promise.all([listTalksForStaff(db, user), listDiscover(db, user), attachableStories(db, user)]);
  const pending = talks.filter((t) => t.status === "SUBMITTED").length;
  const tabs = [
    { k: "talks", label: `Bài nói học sinh (${pending} chờ chấm)` },
    { k: "lessons", label: `Bài học địa phương (${data.lessons.length})` },
  ];
  const active = tabs.some((t) => t.k === tab) ? tab : "talks";
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-headline text-2xl font-bold">Khám phá Xứ Lạng – Discover Lang Son</h1>
        <p className="text-sm text-ink-muted">Bài học địa phương dùng chung Kho truyện (nội dung, bản dịch, bài tập, giao bài, báo cáo tiến độ). Tại đây thầy cô đối chiếu nguồn, sửa hoạt động hướng dẫn viên, tải ảnh thật và chấm bài nói của học sinh {user.role === "TEACHER" ? "lớp mình" : ""}.</p>
      </div>
      <nav className="flex flex-wrap gap-2" aria-label="Mục">
        {tabs.map((t) => <Link key={t.k} href={`${base}?tab=${t.k}`} aria-current={active === t.k ? "page" : undefined} className={`chip px-3 py-1.5 ${active === t.k ? "bg-aurora-blue text-white" : "bg-slate-100"}`}>{t.label}</Link>)}
      </nav>

      {active === "talks" ? (
        <section className="flex flex-col gap-3" aria-label="Bài nói">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-ink-muted">Rubric 5 tiêu chí, mỗi tiêu chí 1–5 (tổng 25). Học sinh được dấu “Hướng dẫn viên” khi tổng từ 15. Không có điểm phát âm tự động.</p>
            {talks.length > 0 && <a href="/api/v1/discover/talks/export" download className="btn-ghost" data-testid="talks-export"><Download className="h-4 w-4" aria-hidden /> Xuất Excel</a>}
          </div>
          {talks.length === 0 ? <p className="card p-5 text-sm text-ink-muted" data-testid="no-talks">Chưa có bài nói nào{user.role === "TEACHER" ? " của học sinh lớp thầy cô" : ""}.</p> : <ul className="flex flex-col gap-3">{talks.map((t) => <TalkReview key={t.id} talk={t} />)}</ul>}
        </section>
      ) : (
        <section className="flex flex-col gap-4" aria-label="Bài học">
          <p className="text-sm text-ink-muted">Quy trình: (1) đọc bài và bản dịch ở Kho truyện; (2) đối chiếu nguồn tham khảo rồi bấm xác nhận; (3) quản trị viên xuất bản ở Kho truyện; (4) giao bài cho lớp như truyện bình thường.</p>
          <ul className="flex flex-col gap-3">
            {data.lessons.map((l) => (
              <li key={l.slug} className="card flex flex-col gap-2 p-4" data-testid={`staff-lesson-${l.slug}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold"><span lang="en">{l.title}</span> · {l.meta.placeName}</p>
                  <span className="flex flex-wrap items-center gap-2"><ContentStatus status={l.status} /><span className="chip bg-slate-100 text-xs">{ORIGIN_VI[l.origin] ?? l.origin}</span></span>
                </div>
                <p className="text-xs text-ink-muted">{l.meta.factNoteVi}</p>
                {l.meta.sources.length > 0 && <ol className="list-decimal pl-5 text-xs">{l.meta.sources.map((s) => <li key={s.url}><a className="text-aurora-teal underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.title} <ExternalLink className="inline h-3 w-3" aria-hidden /></a></li>)}</ol>}
                <div className="flex flex-wrap items-center gap-3">
                  <SourcesReviewedButton storyId={l.storyId} reviewedAt={l.sourcesReviewedAt} />
                  <Link href={storiesHref} className="btn-ghost">Duyệt nội dung & bản dịch ở Kho truyện</Link>
                </div>
                <CoverUpload storyId={l.storyId} />
                <details className="text-sm"><summary className="cursor-pointer font-semibold">Sửa thông tin địa phương & hoạt động hướng dẫn viên</summary><div className="mt-2"><MetaEditor storyId={l.storyId} initial={l.meta} /></div></details>
              </li>
            ))}
          </ul>
          <section className="card flex flex-col gap-2 p-4" aria-labelledby="attach-h">
            <h2 id="attach-h" className="font-bold">Thêm bài địa phương mới</h2>
            <p className="text-sm text-ink-muted">Soạn bài đọc ở <Link href={storiesHref} className="text-aurora-teal underline">Kho truyện</Link> (nội dung, audio, bài tập), rồi gắn thông tin địa phương tại đây. Gợi ý chủ đề: Mẫu Sơn, Động Tam Thanh – Nhị Thanh, Thành nhà Mạc, Ải Chi Lăng, văn hóa Tày – Nùng, phở chua, vịt quay, bánh áp chao, hoa đào Xứ Lạng, đời sống học sinh miền núi.</p>
            {attachable.length === 0 ? (
              <p className="text-sm text-ink-muted" data-testid="no-attachable">Chưa có truyện nào {user.role === "TEACHER" ? "của thầy cô " : ""}có nội dung mà chưa gắn vào Khám phá Xứ Lạng.</p>
            ) : (
              <ul className="flex flex-col gap-2">{attachable.map((s) => <li key={s.id}><details><summary className="cursor-pointer font-semibold">{s.title}</summary><div className="mt-2"><MetaEditor storyId={s.id} /></div></details></li>)}</ul>
            )}
          </section>
        </section>
      )}
    </div>
  );
}
