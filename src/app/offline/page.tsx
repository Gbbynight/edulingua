import type { Metadata } from "next";
import { OfflineHub } from "@/components/pwa/OfflineHub";

/** Trang tĩnh (không chứa dữ liệu cá nhân) – service worker lưu sẵn để mở được khi mất mạng. */
export const dynamic = "force-static";
export const metadata: Metadata = { title: "Học ngoại tuyến" };

export default function OfflinePage() {
  return (
    <main id="main" className="min-h-dvh bg-canvas">
      <OfflineHub />
    </main>
  );
}
