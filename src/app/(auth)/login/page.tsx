import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthTabs } from "@/components/auth/AuthTabs";
import { LoginForm } from "@/components/auth/LoginForm";
import { getCurrentUser } from "@/server/auth/current";
import { homePathFor } from "@/lib/rbac";
import { safeNextPath } from "@/lib/learning";

export const metadata: Metadata = { title: "Đăng nhập" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const user = await getCurrentUser();
  if (user) redirect(homePathFor(user.role));
  const next = safeNextPath((await searchParams).next) ?? undefined;
  return (
    <>
      <AuthTabs active="login" />
      <div>
        <h2 className="font-headline text-xl font-extrabold">Đăng nhập</h2>
        <p className="text-sm text-ink-muted">Tiếp tục chuỗi ngày học của bạn.</p>
      </div>
      <LoginForm next={next} />
    </>
  );
}
