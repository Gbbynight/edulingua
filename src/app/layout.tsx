import type { Metadata, Viewport } from "next";
// v0.12.1: phông giao diện khai báo trong fonts.css (Latin + tiếng Việt, font-display: optional).
import "./fonts.css";
// Phiên âm IPA cần ký hiệu mở rộng → Noto Sans Mono giữ đủ bộ chữ, font-display: swap.
import "@fontsource/noto-sans-mono/500.css";
import "./globals.css";
import { NetworkStatus } from "@/components/ui/NetworkStatus";
import { PwaRegister } from "@/components/pwa/PwaRegister";
import { FontsReady } from "@/components/ui/FontsReady";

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

/*
 * Lần đầu mở (chưa có cờ "edulingua:fonts"): trang đầu tiên dùng phông của máy (html.fonts-pending, xem globals.css) để băng
 * thông dành cho nội dung và mã điều khiển. Sau sự kiện "load", tải ngầm phông thiết kế D vào bộ nhớ đệm, KHÔNG đổi phông
 * trên trang đang xem (v0.8.11 đổi phông ngay sau "load" làm vẽ lại cả trang → LCP 3,5–4,2 giây, đo ở v0.12.1).
 * Trang kế tiếp (FontsReady) và các lần mở sau dùng phông thiết kế D.
 */
const FONT_DEFER_SCRIPT = `(function(){var d=document.documentElement,k="edulingua:fonts";try{if(localStorage.getItem(k)==="1")return}catch(e){}d.classList.add("fonts-pending");function go(){var F=document.fonts;if(!F||!F.load)return;var t="Aa\u0103\u00e2\u0111\u00ea\u00f4\u01a1\u01b0\u1ea1";var L=['400 1em "Be Vietnam Pro"','500 1em "Be Vietnam Pro"','600 1em "Be Vietnam Pro"','700 1em "Be Vietnam Pro"','500 1em Lexend','600 1em Lexend','700 1em Lexend','500 1em "JetBrains Mono"','700 1em "JetBrains Mono"'];Promise.all(L.map(function(x){return F.load(x,t)})).then(function(r){for(var i=0;i<r.length;i++)if(!r[i].length)return;try{localStorage.setItem(k,"1")}catch(e){}},function(){})}if(document.readyState==="complete")setTimeout(go,0);else addEventListener("load",function(){setTimeout(go,0)})})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: FONT_DEFER_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-bold">
          Bỏ qua điều hướng
        </a>
        <NetworkStatus />
        <PwaRegister />
        <FontsReady />
        {children}
      </body>
    </html>
  );
}
