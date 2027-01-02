import Link from "next/link";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getJourneyData } from "@/server/services/journey.service";
import { buildJourney, GRADE_COOKIE, initialGrade, REVIEW_BATCH } from "@/lib/journey";
import { JourneyMap, StageList } from "@/components/student/JourneyMap";
import { SkillPicker } from "@/components/student/SkillPicker";

export const metadata: Metadata = { title: "Hành trình" };

/** Mục "Hành trình": bốn chặng lên đỉnh Mẫu Sơn và kĩ năng của em. Mọi số lấy từ kết quả học thật (journey.service). */
export default async function JourneyPage() {
  const user = await requireRole(["STUDENT"], "/student/journey");
  const [d, jar] = await Promise.all([getJourneyData(getDb(), user.id), cookies()]);
  const journey = buildJourney({ ...d, grade: initialGrade(undefined, user.id, user.grade) });
  const percent = Object.fromEntries(d.skills.map((s) => [s.skill, s.current]));
  const batch = Math.min(REVIEW_BATCH, d.reviewableNow);
  return (
    <>
      <JourneyMap journey={journey} streakDays={d.streakDays} />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-10 pt-7 sm:px-6 xl:px-8">
        <section aria-labelledby="journey-stages-h" className="flex flex-col gap-3">
          <h2 id="journey-stages-h" className="font-headline text-2xl font-semibold">Bốn chặng của em</h2>
          <StageList stages={journey.stages} />
          {/* Chặng 2 đang là việc nên làm trước thì nút cam ở trên đã dẫn tới đây */}
          {batch > 0 && journey.at !== 1 && (
            <div className="flex items-center justify-between gap-3 rounded-3xl bg-white px-5 py-4 shadow-sm" data-testid="journey-review">
              <div className="flex min-w-0 flex-col">
                <h3 className="font-headline text-lg font-semibold">Ôn {batch} câu sai</h3>
                <p className="text-[15px] text-ink-muted">Mỗi ngày một ít là đủ. Hôm nay có {d.reviewableNow} câu cần ôn.</p>
              </div>
              <Link href={`/student/review/session?n=${REVIEW_BATCH}`} className="inline-flex min-h-11 shrink-0 items-center rounded-2xl border-2 border-ngoc-dam px-4 text-[15px] font-bold text-ngoc-dam">Ôn ngay</Link>
            </div>
          )}
        </section>
        <section aria-labelledby="journey-skills-h" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 id="journey-skills-h" className="font-headline text-2xl font-semibold">Kĩ năng của em</h2>
            {d.placementDone ? (
              <Link href="/student/placement" className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline">Làm lại bài đầu vào</Link>
            ) : (
              <p className="text-[15px] text-ink-muted">{d.skills.length ? "Làm bài đầu vào để bảng kĩ năng đầy đủ hơn" : "Làm bài đầu vào để mở bảng kĩ năng của em"}</p>
            )}
          </div>
          <SkillPicker userId={user.id} grade={initialGrade(jar.get(GRADE_COOKIE)?.value, user.id, user.grade)} percent={percent} />
          {d.skills.length > 0 && <p className="text-sm text-ink-muted">Phần trăm là tỉ lệ câu đúng ở bài đầu vào, bài học và bài tập truyện 30 ngày gần đây, tính chung cho mọi lớp.</p>}
        </section>
      </div>
    </>
  );
}
