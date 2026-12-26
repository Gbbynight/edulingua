import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { CurriculumTable } from "@/components/ui/CurriculumTable";

export const metadata: Metadata = { title: "Khung chương trình" };

export default async function StudentCurriculum({ searchParams }: { searchParams: Promise<{ grade?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/hsg/curriculum");
  const g = Number((await searchParams).grade ?? user.grade ?? 6);
  const grade = ([6, 7, 8, 9].includes(g) ? g : 6) as 6 | 7 | 8 | 9;
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 sm:px-6">
      <Link href="/student/hsg" className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Ngân hàng đề</Link>
      <h1 className="font-headline text-2xl font-extrabold">Khung chương trình – ngữ pháp từng Unit</h1>
      <CurriculumTable grade={grade} basePath="/student/hsg/curriculum" />
    </div>
  );
}
