import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/server/auth/current";
import { BackLink } from "@/components/ui/BackLink";
import { StudyGuide } from "@/components/vocab-topics/StudyGuide";

export const metadata: Metadata = { title: "Cách học từ vựng" };

export default async function VocabGuidePage() {
  await requireRole(["STUDENT"], "/student/vocab/cach-hoc");
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-1">
        <BackLink href="/student/vocab" label="Từ vựng theo chủ đề" />
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">Cách học từ vựng</h1>
      </header>
      <StudyGuide />
      <Link href="/student/vocab" className="btn-quest self-start">Chọn chủ đề để học</Link>
    </div>
  );
}
