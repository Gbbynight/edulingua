import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { createClassSchema } from "@/lib/validation";
import { createClass, listTeacherClasses } from "@/server/services/class.service";

export const GET = api({ permission: "class.manage_own" }, async ({ db, user }) => NextResponse.json({ classes: await listTeacherClasses(db, user.id) }));

export const POST = api({ permission: "class.manage_own" }, async ({ req, db, user }) => {
  const input = createClassSchema.parse(await readJson(req));
  const cls = await createClass(db, user.id, input);
  return NextResponse.json({ class: cls }, { status: 201 });
});
