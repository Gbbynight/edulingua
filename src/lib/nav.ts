import { Map, Trophy, Mic, BookOpen, AudioLines, type LucideIcon } from "lucide-react";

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
};

/** Điều hướng chính của Học sinh: Hành trình + 4 phân hệ (BRD mục 2). */
export const STUDENT_NAV: ModuleNavItem[] = [
  { href: "/student", vi: "Hành trình", bi: "Hành trình • Journey", short: "Hành trình", Icon: Map, accent: "text-aurora-blue", exact: true },
  { href: "/student/hsg", vi: "Ôn luyện HSG", bi: "HSG • Olympiad", short: "Đề HSG", Icon: Trophy, accent: "text-aurora-blue" },
  { href: "/student/speaking", vi: "Luyện nói AI", bi: "AI Speaking", short: "Luyện nói", Icon: Mic, accent: "text-aurora-violet" },
  { href: "/student/stories", vi: "Kho truyện", bi: "Stories", short: "Truyện", Icon: BookOpen, accent: "text-aurora-teal" },
  { href: "/student/dictionary", vi: "Từ điển IPA", bi: "IPA & Vocab", short: "Từ điển", Icon: AudioLines, accent: "text-accent-orange" },
];

export function isActive(pathname: string, item: { href: string; exact?: boolean }) {
  return item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(item.href + "/");
}
