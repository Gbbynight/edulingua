import Link from "next/link";

export function AuthTabs({ active }: { active: "login" | "register" }) {
  const cls = (on: boolean) => `rounded-xl py-2 text-center text-sm ${on ? "bg-white font-bold text-aurora-blue shadow-sm" : "font-semibold text-ink-muted hover:text-ink"}`;
  return (
    <nav aria-label="Đăng nhập hoặc đăng ký" className="grid grid-cols-2 rounded-2xl border border-slate-200 bg-slate-100 p-1">
      <Link href="/login" className={cls(active === "login")} aria-current={active === "login" ? "page" : undefined}>Đăng nhập</Link>
      <Link href="/register" className={cls(active === "register")} aria-current={active === "register" ? "page" : undefined}>Đăng ký mới</Link>
    </nav>
  );
}
