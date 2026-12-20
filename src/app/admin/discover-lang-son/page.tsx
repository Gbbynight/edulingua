import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { DiscoverStaff } from "@/components/discover/DiscoverStaff";

export const metadata: Metadata = { title: "Khám phá Xứ Lạng – Quản trị" };

export default async function AdminDiscover({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requireRole(["ADMIN"], "/admin/discover-lang-son");
  return <DiscoverStaff user={user} tab={(await searchParams).tab ?? "lessons"} storiesHref="/admin/stories" />;
}
