"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ListTree, BookOpen, SpellCheck, NotebookPen, ClipboardCheck, Compass, Trophy, Library, FilePlus2, FileText, Send, PenLine } from "lucide-react";

const ITEMS = [
  { href: "/teacher", label: "Lớp & Đội tuyển", Icon: LayoutDashboard, exact: true },
  { href: "/teacher/exams", label: "Đề của tôi", Icon: FileText },
  { href: "/teacher/assigned", label: "Bài đã giao", Icon: Send },
  { href: "/teacher/grading", label: "Chấm bài", Icon: PenLine },
  { href: "/teacher/lessons", label: "Bài học", Icon: NotebookPen },
  { href: "/teacher/curriculum", label: "Khung chương trình", Icon: ListTree },
  { href: "/teacher/stories", label: "Kho truyện", Icon: BookOpen },
  { href: "/teacher/vocabulary", label: "Từ vựng", Icon: SpellCheck },
  { href: "/teacher/placement-bank", label: "Đề đầu vào", Icon: ClipboardCheck },
  { href: "/teacher/hsg", label: "Đề HSG", Icon: Trophy },
  { href: "/teacher/discover-lang-son", label: "Xứ Lạng", Icon: Compass },
];

/**
 * Điều hướng Giáo viên (v0.12): một hàng riêng dưới đầu trang, cuộn ngang được, hiện ở MỌI độ rộng màn hình.
 * Trước đây thanh này ẩn dưới 1024px (giáo viên dùng điện thoại không có menu) và bị gãy chữ 3 dòng ở 1366px.
 */
export function TeacherNav() {
  const p = usePathname();
  return (
    <nav aria-label="Điều hướng giáo viên" className="flex gap-1 overflow-x-auto border-b border-outline-variant bg-surface px-4 sm:px-6 print:hidden">
      <Link href="/teacher/exams/new" aria-current={p === "/teacher/exams/new" ? "page" : undefined} className="my-1 flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-hoi px-4 text-sm font-extrabold text-cham" data-testid="nav-new-exam">
        <FilePlus2 className="h-4 w-4" aria-hidden /> Đăng đề
      </Link>
      {ITEMS.map((it) => {
        const active = it.exact ? p === it.href || p.startsWith("/teacher/classes") : p.startsWith(it.href) && p !== "/teacher/exams/new";
        return (
          <Link key={it.href} href={it.href} aria-current={active ? "page" : undefined}
            className={`flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3 text-sm font-semibold ${active ? "border-cham text-cham" : "border-transparent text-ink-muted hover:text-ink"}`}>
            <it.Icon className="h-4 w-4" aria-hidden /> {it.label}
          </Link>
        );
      })}
      <span className="flex min-h-11 shrink-0 cursor-default items-center gap-1.5 whitespace-nowrap px-3 text-sm font-semibold text-slate-500" title="Sẽ triển khai ở Giai đoạn 4">
        <Library className="h-4 w-4" aria-hidden /> Học liệu <span className="rounded bg-slate-100 px-1 text-xs font-bold text-slate-600">GĐ4</span>
      </span>
    </nav>
  );
}
