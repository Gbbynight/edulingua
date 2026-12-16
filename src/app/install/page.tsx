import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { InstallGuide } from "@/components/pwa/InstallGuide";

export const dynamic = "force-static";
export const metadata: Metadata = { title: "Cài EduLingua lên điện thoại" };

export default function InstallPage() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-4 bg-canvas px-4 py-6">
      <Link href="/student" className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-teal"><ArrowLeft className="h-4 w-4" aria-hidden /> Về trang học</Link>
      <h1 className="font-headline text-2xl font-extrabold">Cài EduLingua lên màn hình chính</h1>
      <p className="text-sm text-ink-muted">Cài một lần, mở như ứng dụng: nhanh hơn, toàn màn hình, học được cả khi mất mạng. Không cần tải từ kho ứng dụng.</p>
      <InstallGuide />
    </main>
  );
}
