import Link from "next/link";
import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getStudentPath } from "@/server/services/path.service";
import { RecommendationList, SkillProgress } from "@/components/student/PathViews";
import { HubHeader } from "@/components/student/HubList";
import { Hoi } from "@/components/brand/Hoi";

export const metadata: Metadata = { title: "Hành trình" };

/**
 * Mục "Hành trình" (v0.12.0 – phần 1): lộ trình cá nhân và tiến độ kỹ năng, lấy từ dữ liệu thật (lib/path.ts).
 * Bản đồ "Đường lên Mẫu Sơn" sẽ được thêm ở phần 4 của v0.12.0, trên cùng dữ liệu này.
 */
export default async function JourneyPage() {
  const user = await requireRole(["STUDENT"], "/student/journey");
  const path = await getStudentPath(getDb(), user.id);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6">
      <HubHeader title="Hành trình của em" intro="Các bài được chọn theo điểm mạnh, điểm yếu thật của em. Không bài nào bị khóa." />

      <section className="flex flex-col gap-3" aria-labelledby="journey-recs">
        <h2 id="journey-recs" className="font-headline text-xl font-semibold">Lộ trình đề xuất</h2>
        {path.recommendations.length ? (
          <RecommendationList recs={path.recommendations} />
        ) : (
          <div className="flex items-center gap-3 rounded-[22px] bg-surface p-4" data-testid="journey-empty">
            <Hoi state="encourage" size={56} />
            <p className="text-sm">Hồi chưa có bài để gợi ý. Em làm <Link href="/student/placement" className="font-bold text-ngoc-dam underline">bài kiểm tra đầu vào</Link> nhé.</p>
          </div>
        )}
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="journey-skills">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="journey-skills" className="font-headline text-xl font-semibold">Tiến độ từng kỹ năng</h2>
          <Link href="/student/placement" className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline">
            {path.hasProfile ? "Làm lại bài đầu vào" : "Làm bài kiểm tra đầu vào"}
          </Link>
        </div>
        {path.skills.length ? (
          <SkillProgress skills={path.skills} />
        ) : (
          <p className="rounded-[22px] bg-surface p-4 text-sm text-ink-muted">Sau bài kiểm tra đầu vào (~20 phút), em sẽ thấy mình mạnh, yếu ở kỹ năng nào.</p>
        )}
      </section>
    </div>
  );
}
