import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listStoriesForStaff } from "@/server/services/story.service";
import { StoryUploadForm } from "@/components/stories/StoryUploadForm";
import { StoryAdminTable } from "@/components/stories/StoryAdminTable";
import { StorySyncList } from "@/components/stories/StorySyncList";
import { listStoriesForSync } from "@/server/services/story-sync.service";

export const metadata: Metadata = { title: "Duyệt truyện" };

export default async function AdminStories() {
  const user = await requireRole(["ADMIN"], "/admin/stories");
  const rows = await listStoriesForStaff(getDb(), user);
  const waiting = rows.filter((r) => r.status === "IN_REVIEW").length;
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-headline text-2xl font-bold">Kho truyện – duyệt & xuất bản</h1>
        <p className="text-sm text-ink-muted">{waiting} truyện chờ duyệt. Kiểm tra nguồn gốc/bản quyền trước khi xuất bản cho học sinh.</p>
      </div>
      <StoryAdminTable rows={rows} moderate />
      <h2 className="font-headline text-lg font-bold">Giọng đọc & bản dịch tiếng Việt</h2>
      <p className="-mt-3 text-sm text-ink-muted">Đồng bộ chữ chạy theo giọng đọc và bản dịch từng câu cho mọi truyện.</p>
      <StorySyncList rows={await listStoriesForSync(getDb(), user)} base="/admin/stories" />
      <StoryUploadForm />
    </div>
  );
}
