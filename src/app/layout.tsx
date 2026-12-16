import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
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
