import type { Metadata, Viewport } from "next";
// v0.8.11: chỉ nạp bảng chữ Latin + tiếng Việt (bỏ latin-ext, cyrillic…) – giao diện không đổi, bớt ~65 KB khi mở lần đầu.
// Phiên âm IPA cần ký hiệu mở rộng → Noto Sans Mono giữ đủ bộ chữ.
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/latin-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-500.css";
import "@fontsource/be-vietnam-pro/latin-600.css";
import "@fontsource/be-vietnam-pro/vietnamese-600.css";
import "@fontsource/be-vietnam-pro/latin-700.css";
import "@fontsource/be-vietnam-pro/vietnamese-700.css";
// v0.12.0: tiêu đề dùng Lexend (dễ đọc, đủ dấu tiếng Việt) thay Plus Jakarta Sans.
import "@fontsource/lexend/latin-500.css";
import "@fontsource/lexend/vietnamese-500.css";
import "@fontsource/lexend/latin-600.css";
import "@fontsource/lexend/vietnamese-600.css";
import "@fontsource/lexend/latin-700.css";
import "@fontsource/lexend/vietnamese-700.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/vietnamese-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@fontsource/jetbrains-mono/vietnamese-700.css";
import "@fontsource/noto-sans-mono/500.css";
import "./globals.css";
import { NetworkStatus } from "@/components/ui/NetworkStatus";
import { PwaRegister } from "@/components/pwa/PwaRegister";

export const metadata: Metadata = {
  title: { default: "EduLingua 6–9 – Học tiếng Anh & Ôn luyện HSG THCS", template: "%s – EduLingua 6–9" },
  description: "Khám phá – Luyện tập – Tiến bộ – Chinh phục. Nền tảng học tiếng Anh và ôn luyện học sinh giỏi THCS lớp 6–9.",
  applicationName: "EduLingua",
  // iPhone/iPad: mở như ứng dụng độc lập khi “Thêm vào Màn hình chính”
  appleWebApp: { capable: true, title: "EduLingua", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" }, { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E1B4B",
};

const FONT_DEFER_SCRIPT = `(function(){var d=document.documentElement,k="edulingua:fonts";try{if(localStorage.getItem(k)==="1")return}catch(e){}d.classList.add("fonts-pending");function go(){d.classList.remove("fonts-pending");if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){try{localStorage.setItem(k,"1")}catch(e){}})}if(document.readyState==="complete")setTimeout(go,0);else addEventListener("load",function(){setTimeout(go,0)})})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* v0.8.11: chỉ lần đầu (phông chưa có trên máy) mới hoãn tải phông tới khi trang tải xong – xem globals.css */}
        <script dangerouslySetInnerHTML={{ __html: FONT_DEFER_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-bold">
          Bỏ qua điều hướng
        </a>
        <NetworkStatus />
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
