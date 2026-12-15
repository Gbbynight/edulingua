import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "../db/client";
import { SESSION_COOKIE, validateSessionToken, type SessionUser } from "./session";
import type { Role } from "@/lib/rbac";

/** Người dùng hiện tại cho Server Component (cache trong 1 request). */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const store = await cookies();
  return validateSessionToken(getDb(), store.get(SESSION_COOKIE)?.value);
});

/**
 * Bắt buộc đăng nhập + đúng vai trò. Kiểm tra thật ở server, không dựa vào
 * việc ẩn nút trên giao diện.
 */
export async function requireRole(roles: readonly Role[], nextPath?: string): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login${nextPath ? `?next=${encodeURIComponent(nextPath)}` : ""}`);
  if (!roles.includes(user.role)) redirect("/forbidden");
  return user;
}
