import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { CurriculumTable } from "@/components/ui/CurriculumTable";

export const metadata: Metadata = { title: "Khung chương trình" };

export default async function TeacherCurriculum({ searchParams }: { searchParams: Promise<{ grade?: string }> }) {
  await requireRole(["TEACHER"], "/teacher/curriculum");
  const g = Number((await searchParams).grade ?? 8);
  const grade = ([6, 7, 8, 9].includes(g) ? g : 8) as 6 | 7 | 8 | 9;
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-headline text-2xl font-bold">Khung chương trình Tiếng Anh 6–9</h1>
      <CurriculumTable grade={grade} basePath="/teacher/curriculum" />
    </div>
  );
}
