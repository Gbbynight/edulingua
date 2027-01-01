import { Flame } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { activityDays } from "@/server/services/activity.service";
import { computeStreak, localDate } from "@/lib/learning";
import { getLang } from "@/server/lang";
import { Logo } from "@/components/ui/Logo";
import { DesktopNav, BottomNav } from "@/components/shell/NavLinks";
import { LangToggle } from "@/components/shell/LangToggle";
import { UserMenu } from "@/components/shell/UserMenu";
import { OfflineSync } from "@/components/shell/OfflineSync";
import { NavigationProgress } from "@/components/shell/NavigationProgress";
import { Suspense } from "react";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["STUDENT"], "/student");
  const [lang, days] = await Promise.all([getLang(), activityDays(getDb(), user.id)]);
  const streak = computeStreak(days, localDate());

  return (
    <div className="flex min-h-dvh flex-col pb-24 lg:pb-0">
      {/* useSearchParams cần ranh giới Suspense; thanh không có nội dung khi mở trang nên không ảnh hưởng hiển thị */}
      <Suspense fallback={null}>
        <NavigationProgress />
      </Suspense>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-aurora-navy text-white print:hidden">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-16">
          <Logo href="/student" tinyIconOnly />
          <DesktopNav lang={lang} />
          <div className="flex shrink-0 items-center gap-2">
            <LangToggle lang={lang} />
            <span
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold tabular sm:flex lg:hidden xl:flex"
              title="Chuỗi ngày học liên tục (tính từ hoạt động học thật)"
              data-testid="streak-chip"
            >
              <Flame className="h-4 w-4 text-orange-400" aria-hidden fill="currentColor" />
              {streak} ngày
            </span>
            <UserMenu name={user.fullName} subtitle={`Học sinh • Lớp ${user.grade ?? "?"}`} />
          </div>
        </div>
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      <OfflineSync userId={user.id} />
      <BottomNav />
    </div>
  );
}
