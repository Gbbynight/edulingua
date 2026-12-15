import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { joinClassSchema } from "@/lib/validation";
import { joinClassByCode } from "@/server/services/class.service";

export const POST = api({ permission: "class.join" }, async ({ req, db, user }) => {
  const { code } = joinClassSchema.parse(await readJson(req));
  const r = await joinClassByCode(db, user.id, code);
  return NextResponse.json(r);
});
