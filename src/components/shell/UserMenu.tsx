"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ChevronDown, UserRound } from "lucide-react";
import { clearOfflineUser } from "@/lib/offline-packs";
import { clearLocalDrafts } from "@/lib/local-drafts";
import { draftDeletePrefix } from "@/lib/offline-store";

type Props = { name: string; subtitle: string; avatarSrc?: string | null; tone?: "dark" | "light" };

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts.length > 1 ? parts[parts.length - 2][0] + parts[parts.length - 1][0] : parts[0]?.slice(0, 2) ?? "").toUpperCase();
}

export function UserMenu({ name, subtitle, avatarSrc, tone = "dark" }: Props) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  async function logout() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/v1/auth/logout", { method: "POST" });
      if (!res.ok) throw new Error();
      clearOfflineUser(); // học ngoại tuyến sau khi đăng xuất không ghi tiến độ cho tài khoản này
      clearLocalDrafts(); // bài làm dở trên máy dùng chung không để lại cho người sau
      void draftDeletePrefix("given-rec:"); // bản ghi câu nói chưa gửi trong đề thầy cô giao
      void draftDeletePrefix("talk-pending:"); // bản ghi bài nói chưa nộp (IndexedDB)
      router.replace("/login");
      router.refresh();
    } catch {
      setError("Không đăng xuất được, thử lại.");
      setBusy(false);
    }
  }

  const dark = tone === "dark";
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex min-h-10 items-center gap-2 rounded-full py-1 pl-1.5 pr-2.5 ${dark ? "border border-white/15 bg-white/10 text-white" : "border border-slate-200 bg-white text-ink"}`}
      >
        {avatarSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatarSrc} alt="" className="h-7 w-7 rounded-full object-cover" />
        ) : (
          <span aria-hidden className={`flex h-7 w-7 items-center justify-center rounded-full font-headline text-[11px] font-extrabold ${dark ? "bg-gradient-to-br from-teal-400 to-blue-500 text-slate-950" : "bg-aurora-blue text-white"}`}>
            {initials(name) || <UserRound className="h-4 w-4" />}
          </span>
        )}
        <span className="sr-only">Tài khoản: </span>
        <span className="sr-only max-w-[160px] truncate text-xs font-bold md:not-sr-only">{name}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-11 z-40 w-60 rounded-2xl border border-slate-200 bg-white p-2 text-ink shadow-xl">
          <div className="px-3 py-2">
            <p className="truncate text-sm font-bold">{name}</p>
            <p className="truncate text-xs text-ink-muted">{subtitle}</p>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={logout}
            disabled={busy}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-error hover:bg-error-container/60 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" aria-hidden />
            {busy ? "Đang đăng xuất…" : "Đăng xuất"}
          </button>
          {error && <p className="px-3 pb-1 text-xs text-error">{error}</p>}
        </div>
      )}
    </div>
  );
}
