import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { placementBankItems } from "@/server/db/schema";
import { bankFilterSchema, listBank } from "@/server/services/placement-bank.service";
import { BankReview } from "@/components/placement/BankReview";

export const metadata: Metadata = { title: "Ngân hàng câu đầu vào" };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireRole(["TEACHER"], "/teacher/placement-bank");
  const sp = await searchParams;
  const f = bankFilterSchema.safeParse({ grade: sp.grade ?? 6, status: sp.status ?? "IN_REVIEW" });
  const filter = f.success ? f.data : { grade: 6, status: "IN_REVIEW" as const };
  const db = getDb();
  const [data, all] = await Promise.all([
    listBank(db, filter),
    db.select({ grade: placementBankItems.grade, skill: placementBankItems.skill, status: placementBankItems.status }).from(placementBankItems),
  ]);
  return <BankReview base="/teacher/placement-bank" grade={filter.grade ?? 6} status={filter.status ?? "IN_REVIEW"} data={data} allItems={all} />;
}
