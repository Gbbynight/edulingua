import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { adminUpdateUserSchema } from "@/lib/validation";
import { adminUpdateUser } from "@/server/services/admin.service";

export const PATCH = api<{ userId: string }>({ permission: "user.manage" }, async ({ req, db, user, params }) => {
  const input = adminUpdateUserSchema.parse(await readJson(req));
  return NextResponse.json({ user: await adminUpdateUser(db, user.id, params.userId, input) });
});
