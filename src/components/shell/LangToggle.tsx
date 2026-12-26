"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LANG_COOKIE, type LangMode } from "@/lib/nav";

export function LangToggle({ lang }: { lang: LangMode }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const set = (mode: LangMode) => {
    document.cookie = `${LANG_COOKIE}=${mode}; path=/; max-age=31536000; samesite=lax`;
    start(() => router.refresh());
  };
  const base = "inline-flex min-h-8 items-center rounded-full px-2 text-[11px] transition-colors";
  return (
    <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 p-0.5" role="group" aria-label="Chế độ ngôn ngữ giao diện" aria-busy={pending}>
      <button type="button" onClick={() => set("vi")} aria-pressed={lang === "vi"} className={`${base} ${lang === "vi" ? "bg-teal-500 font-bold text-slate-950" : "font-semibold text-slate-200 hover:text-white"}`}>
        VI
      </button>
      <button type="button" onClick={() => set("bi")} aria-pressed={lang === "bi"} className={`${base} px-2.5 ${lang === "bi" ? "bg-teal-500 font-bold text-slate-950" : "font-semibold text-slate-200 hover:text-white"}`}>
        VI–EN
      </button>
    </div>
  );
}
