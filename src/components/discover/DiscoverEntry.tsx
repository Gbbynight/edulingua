import { Compass, ExternalLink } from "lucide-react";
import { XU_LANG_APP_URL } from "@/lib/external-apps";
import { BrocadeBand, LangSonScene } from "./LangSonArt";

/**
 * Lối vào ứng dụng Khám phá Xứ Lạng (đã tách thành web riêng – Discover Lang Son AI). Mở ở tab mới.
 * Không hiển thị số liệu vì dữ liệu nằm ở ứng dụng kia.
 */
export function XuLangAppEntry() {
  return (
    <a href={XU_LANG_APP_URL} target="_blank" rel="noopener noreferrer" className="group relative isolate block overflow-hidden rounded-3xl text-white shadow-md" style={{ background: "#173f33" }} data-testid="discover-entry">
      <LangSonScene className="absolute inset-0 -z-10 h-full w-full opacity-50 motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#173f33] via-[#173f33]/85 to-transparent" aria-hidden />
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-[0.2em] text-amber-200">DISCOVER LANG SON AI</p>
          <p className="font-headline text-2xl font-extrabold">Khám phá Xứ Lạng</p>
          <p className="text-base text-emerald-50">Ứng dụng riêng: hỏi trợ lý AI về danh thắng, di tích, lễ hội và ẩm thực Lạng Sơn.</p>
        </div>
        <span className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 font-bold text-emerald-950">
          <Compass className="h-5 w-5" aria-hidden /> Mở ứng dụng <ExternalLink className="h-4 w-4" aria-hidden />
          <span className="sr-only">(tab mới)</span>
        </span>
      </div>
      <BrocadeBand className="h-2 w-full" />
    </a>
  );
}
