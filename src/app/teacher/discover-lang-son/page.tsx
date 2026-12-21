import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { DiscoverStaff } from "@/components/discover/DiscoverStaff";

export const metadata: Metadata = { title: "Khám phá Xứ Lạng – Giáo viên" };

export default async function TeacherDiscover({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requireRole(["TEACHER"], "/teacher/discover-lang-son");
  return <DiscoverStaff user={user} tab={(await searchParams).tab ?? "talks"} storiesHref="/teacher/stories" />;
}
