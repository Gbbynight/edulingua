import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getStoryForReader, listStoriesFor } from "@/server/services/story.service";
import { DownloadsManager } from "@/components/pwa/DownloadsManager";

export const metadata: Metadata = { title: "Học ngoại tuyến – tải truyện" };

export default async function DownloadsPage() {
  const user = await requireRole(["STUDENT"], "/student/downloads");
  const db = getDb();
  const list = (await listStoriesFor(db, user)).filter((s) => s.canRead);
  // Phiên bản hiện tại của từng truyện → so với bản đã tải trên máy để báo "có bản mới"
  const versions = new Map(await Promise.all(list.map(async (s) => [s.slug, (await getStoryForReader(db, user, s.slug)).contentVersion] as const)));
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-6 sm:px-6">
      <BackLink href="/student/library" label="Thư viện" />
      <div>
        <h1 className="font-headline text-2xl font-extrabold">Học ngoại tuyến</h1>
        <p className="text-sm text-ink-muted">Tải truyện (cả audio) về máy để đọc, nghe khi không có mạng. Tiến độ tự đồng bộ khi có mạng trở lại.</p>
      </div>
      <DownloadsManager stories={list.map((s) => ({ slug: s.slug, title: s.title, titleVi: s.titleVi, hasAudio: s.hasAudio, version: versions.get(s.slug) ?? "" }))} />
    </div>
  );
}
