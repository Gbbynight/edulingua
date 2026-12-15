import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listStoriesForStaff } from "@/server/services/story.service";
import { StoryUploadForm } from "@/components/stories/StoryUploadForm";
import { StoryAdminTable } from "@/components/stories/StoryAdminTable";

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
    </div>
  );
}
