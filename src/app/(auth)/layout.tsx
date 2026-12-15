import { Illustration } from "@/components/ui/Illustration";
import { Logo } from "@/components/ui/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="flex min-h-dvh items-center justify-center p-4 sm:p-6">
      <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-outline-variant bg-surface shadow-xl lg:grid-cols-12">
        <div className="aurora-diag flex flex-col justify-between gap-6 p-6 text-white sm:p-8 lg:col-span-6">
          <div className="flex items-center justify-between">
            <Logo />
            <span className="rounded-full bg-teal-500 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-950">VI–EN</span>
          </div>
          <Illustration assetKey="auth-hero" priority className="hidden h-56 w-full rounded-2xl object-cover shadow-lg ring-2 ring-white/20 sm:block" />
          <div>
            <h1 className="font-headline text-xl font-extrabold leading-snug sm:text-2xl">Chào mừng đến hành trình chinh phục Tiếng Anh!</h1>
            <p className="mt-2 text-sm text-teal-100">Khám phá – Luyện tập – Tiến bộ – Chinh phục cùng trợ lý AI Nova.</p>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-5 p-6 sm:p-8 lg:col-span-6">{children}</div>
      </div>
    </main>
  );
}
