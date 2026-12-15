import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthTabs } from "@/components/auth/AuthTabs";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { getCurrentUser } from "@/server/auth/current";
import { homePathFor } from "@/lib/rbac";

export const metadata: Metadata = { title: "Đăng ký học sinh" };

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect(homePathFor(user.role));
  return (
    <>
      <AuthTabs active="register" />
      <div>
        <h2 className="font-headline text-xl font-extrabold">Tạo tài khoản học sinh</h2>
        <p className="text-sm text-ink-muted">Chọn khối lớp để bắt đầu lộ trình phù hợp.</p>
      </div>
      <RegisterForm />
    </>
  );
}
