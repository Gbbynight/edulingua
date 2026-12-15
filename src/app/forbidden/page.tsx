import Link from "next/link";
import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { getCurrentUser } from "@/server/auth/current";
import { homePathFor, ROLE_LABEL_VI } from "@/lib/rbac";

export const metadata: Metadata = { title: "Không có quyền truy cập" };

export default async function ForbiddenPage() {
  const user = await getCurrentUser();
  return (
    <main id="main" className="flex min-h-dvh items-center justify-center p-6">
      <div className="card max-w-md p-8 text-center" data-testid="forbidden">
        <ShieldAlert className="mx-auto h-12 w-12 text-error" aria-hidden />
        <h1 className="mt-4 font-headline text-xl font-extrabold">Bạn không có quyền vào khu vực này</h1>
        <p className="mt-2 text-sm text-ink-muted">
          {user ? `Tài khoản ${ROLE_LABEL_VI[user.role]} chỉ được truy cập không gian của mình.` : "Vui lòng đăng nhập bằng tài khoản phù hợp."}
        </p>
        <Link href={user ? homePathFor(user.role) : "/login"} className="btn-primary mt-6">
          {user ? "Về không gian của tôi" : "Đăng nhập"}
        </Link>
      </div>
    </main>
  );
}
