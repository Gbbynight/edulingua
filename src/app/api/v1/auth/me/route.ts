import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { ROLE_PERMISSIONS } from "@/lib/rbac";

export const GET = api({}, async ({ user }) => NextResponse.json({ user, permissions: ROLE_PERMISSIONS[user.role] }));
