import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listStoriesForStaff } from "@/server/services/story.service";
import { StoryUploadForm } from "@/components/stories/StoryUploadForm";
import { StoryAdminTable } from "@/components/stories/StoryAdminTable";
import { StorySyncList } from "@/components/stories/StorySyncList";
import { listStoriesForSync } from "@/server/services/story-sync.service";

export const metadata: Metadata = { title: "Kho truyện – tải truyện lên" };

export default async function TeacherStories() {
  const user = await requireRole(["TEACHER"], "/teacher/stories");
  const rows = await listStoriesForStaff(getDb(), user);
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-headline text-2xl font-bold">Kho truyện</h1>
        <p className="text-sm text-ink-muted">Thầy cô tải truyện và audio đọc mẫu lên; quản trị viên duyệt rồi học sinh mới đọc được.</p>
      </div>
      <StoryUploadForm />
      <h2 className="font-headline text-lg font-bold">Truyện thầy cô đã tải lên</h2>
      <StoryAdminTable rows={rows} moderate={false} />
      <h2 className="font-headline text-lg font-bold">Giọng đọc & bản dịch tiếng Việt</h2>
      <p className="-mt-3 text-sm text-ink-muted">Đồng bộ chữ chạy theo giọng đọc và bản dịch từng câu cho mọi truyện.</p>
      <StorySyncList rows={await listStoriesForSync(getDb(), user)} base="/teacher/stories" />
    </div>
  );
}
