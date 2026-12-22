import { House, Mountain, Target, Library, Sparkle, type LucideIcon } from "lucide-react";

export type LangMode = "vi" | "bi";
export const LANG_COOKIE = "el_lang";

export type ModuleNavItem = {
  href: string;
  vi: string;
  bi: string;
  short: string;
  Icon: LucideIcon;
  accent: string; // text color class for active / accents
  exact?: boolean;
  /** Các trang con thuộc mục này (đánh dấu mục đang chọn khi em ở trang con). */
  match?: string[];
};

/**
 * Điều hướng chính của Học sinh (v0.12.0, thiết kế chốt D): 5 mục theo việc học, không theo phân hệ.
 * Mọi phân hệ cũ vẫn giữ nguyên địa chỉ và chức năng, chỉ được gom vào Luyện / Thư viện.
 */
export const STUDENT_NAV: ModuleNavItem[] = [
  { href: "/student", vi: "Hôm nay", bi: "Hôm nay • Today", short: "Hôm nay", Icon: House, accent: "text-cham", exact: true },
  { href: "/student/journey", vi: "Hành trình", bi: "Hành trình • Journey", short: "Hành trình", Icon: Mountain, accent: "text-cham" },
  {
    href: "/student/practice", vi: "Luyện", bi: "Luyện • Practice", short: "Luyện", Icon: Target, accent: "text-cham",
    match: ["/student/hsg", "/student/speaking", "/student/placement", "/student/lessons"],
  },
  {
    href: "/student/library", vi: "Thư viện", bi: "Thư viện • Library", short: "Thư viện", Icon: Library, accent: "text-cham",
    match: ["/student/stories", "/student/dictionary", "/student/notebook", "/student/downloads"],
  },
  { href: "/student/discover-lang-son", vi: "Xứ Lạng", bi: "Xứ Lạng • Lang Son", short: "Xứ Lạng", Icon: Sparkle, accent: "text-cham" },
];

const under = (pathname: string, base: string) => pathname === base || pathname.startsWith(base + "/");

export function isActive(pathname: string, item: { href: string; exact?: boolean; match?: string[] }) {
  if (item.exact) return pathname === item.href;
  return under(pathname, item.href) || (item.match ?? []).some((m) => under(pathname, m));
}
