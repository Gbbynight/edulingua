import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { adminCreateUserSchema } from "@/lib/validation";
import { adminCreateUser, listUsers } from "@/server/services/admin.service";
import { isRole } from "@/lib/rbac";

export const GET = api({ permission: "user.manage" }, async ({ req, db }) => {
  const sp = req.nextUrl.searchParams;
  const role = sp.get("role");
  const r = await listUsers(db, {
    role: isRole(role) ? role : undefined,
    q: sp.get("q")?.slice(0, 80) || undefined,
    limit: Math.min(Number(sp.get("limit") ?? 50) || 50, 200),
    offset: Math.max(Number(sp.get("offset") ?? 0) || 0, 0),
  });
  return NextResponse.json(r);
});

export const POST = api({ permission: "user.manage" }, async ({ req, db, user }) => {
  const input = adminCreateUserSchema.parse(await readJson(req));
  return NextResponse.json({ user: await adminCreateUser(db, user.id, input) }, { status: 201 });
});
