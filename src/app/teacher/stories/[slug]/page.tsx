import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { can } from "@/lib/rbac";
import { getStorySyncDetail } from "@/server/services/story-sync.service";
import { getSpeechTimingProvider } from "@/server/ai/speech-timing";
import { getTranslator } from "@/server/ai/translator";
import { storageStatus } from "@/server/storage";
import { StorySyncManager } from "@/components/stories/StorySyncManager";

export const metadata: Metadata = { title: "Giọng đọc & bản dịch truyện" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/stories/${slug}`);
  const story = await getStorySyncDetail(getDb(), user, slug).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });
  const services = {
    speech: getSpeechTimingProvider()
      ? { configured: true, message: "Dịch vụ giọng nói Azure đã sẵn sàng." }
      : { configured: false, message: "Dịch vụ giọng nói Azure chưa được cấu hình (AI_SPEECH_PROVIDER / AI_SPEECH_API_KEY / AI_SPEECH_REGION)." },
    translator: getTranslator()
      ? { configured: true, message: "" }
      : { configured: false, message: "Dịch máy chưa được cấu hình (AI_TRANSLATOR_*): thầy cô nhập hoặc sửa bản dịch trực tiếp bên dưới." },
    storage: storageStatus(),
  };
  return (
    <div className="flex flex-col gap-5">
      <Link href="/teacher/stories" className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-teal hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Kho truyện</Link>
      <h1 className="font-headline text-2xl font-bold" lang="en">{story.title}</h1>
      <StorySyncManager story={story} services={services} canSync={can(user.role, "story.audio_sync")} />
    </div>
  );
}
