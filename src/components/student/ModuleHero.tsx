import type { LucideIcon } from "lucide-react";
import type { MascotState } from "@/lib/mascot";
import { MountainHero } from "@/components/brand/MountainHero";

const BACK: Record<"hsg" | "speaking" | "stories" | "dictionary", { href: string; label: string }> = {
  hsg: { href: "/student/practice", label: "Luyện" },
  speaking: { href: "/student/practice", label: "Luyện" },
  stories: { href: "/student/library", label: "Thư viện" },
  dictionary: { href: "/student/library", label: "Thư viện" },
};

const MASCOT: Record<"hsg" | "speaking" | "stories" | "dictionary", MascotState> = {
  hsg: "thinking",
  speaking: "welcome",
  stories: "welcome",
  dictionary: "thinking",
};

/**
 * Đầu trang của các phân hệ (Luyện nói, Kho truyện, Từ điển…). v0.12: dùng chung đầu trang thiết kế D
 * (nền chàm, dãy núi, linh vật Hồi) thay cho dải chuyển màu và ảnh minh họa cũ. Giữ nguyên tham số để không phải sửa các trang gọi.
 */
export function ModuleHero({
  theme,
  eyebrow,
  title,
  subtitle,
  Icon,
  stats,
  back,
  children,
}: {
  theme: keyof typeof MASCOT;
  /** Ghi đè đường quay lại mặc định của phân hệ (ví dụ trang chi tiết quay về danh sách). */
  back?: { href: string; label: string };
  eyebrow: string;
  title: string;
  subtitle: string;
  Icon: LucideIcon;
  /** Không còn dùng từ v0.12 (giữ để tương thích). */
  assetKey?: string;
  stats?: { label: string; value: string | number }[];
  children?: React.ReactNode;
}) {
  return (
    <MountainHero id={`hero-${theme}`} eyebrow={eyebrow} Icon={Icon} title={title} subtitle={subtitle} stats={stats} mascot={MASCOT[theme]} back={back ?? BACK[theme]} maxWidth="max-w-7xl">
      {children}
    </MountainHero>
  );
}
