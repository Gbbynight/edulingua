import type { MetadataRoute } from "next";

/** Web App Manifest (v0.8.9) – cài lên màn hình chính, mở như ứng dụng độc lập. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "EduLingua 6–9 – Học tiếng Anh THCS",
    short_name: "EduLingua",
    description: "Học tiếng Anh và ôn luyện học sinh giỏi THCS lớp 6–9: đọc truyện, nghe, luyện nói, từ điển IPA.",
    lang: "vi",
    dir: "ltr",
    start_url: "/student?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait",
    background_color: "#F8FAFC",
    theme_color: "#1E1B4B",
    categories: ["education", "kids"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Kho truyện", url: "/student/stories", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Học ngoại tuyến", url: "/offline", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
