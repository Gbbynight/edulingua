"use client";
import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";

type Props = {
  src: string | null;
  alt: string;
  fallback: string; // tailwind gradient classes, vd "from-blue-800 to-indigo-900"
  className?: string;
  priority?: boolean;
  label?: string;
  /** v0.8.11: ảnh trang trí – chỉ tải sau khi trang đã tải xong, nhường băng thông mạng yếu cho phần học. */
  afterLoad?: boolean;
};

/**
 * Ảnh minh họa có khối dự phòng: khi mạng yếu hoặc liên kết Stitch hết hạn,
 * hiển thị nền gradient cùng màu phân hệ thay vì ảnh vỡ.
 */
export function SmartImage({ src, alt, fallback, className = "", priority, label, afterLoad }: Props) {
  const [failed, setFailed] = useState(!src);
  const [ready, setReady] = useState(!afterLoad);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (ready) return;
    const go = () => setTimeout(() => setReady(true), 0);
    if (document.readyState === "complete") {
      const t = go();
      return () => clearTimeout(t);
    }
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, [ready]);
  // Ảnh có thể lỗi trước khi React hydrate (onError chưa gắn) → kiểm tra lại khi mount
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br ${fallback} text-white/70 ${className}`}
      >
        <span className="flex flex-col items-center gap-1 text-center text-[11px] font-semibold">
          <ImageOff className="h-6 w-6" aria-hidden />
          {label ?? "Ảnh minh họa"}
        </span>
      </div>
    );
  }
  if (!ready) return <div role="img" aria-label={alt} className={`bg-gradient-to-br ${fallback} ${className}`} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      // nền màu phân hệ hiển thị trong lúc ảnh đang tải (mạng yếu)
      className={`bg-gradient-to-br ${fallback} ${className}`}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
