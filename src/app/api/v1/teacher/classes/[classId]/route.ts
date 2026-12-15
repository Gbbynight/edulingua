import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { getTeacherClass } from "@/server/services/class.service";

export const GET = api<{ classId: string }>({ permission: "class.read_members_own" }, async ({ db, user, params }) =>
  NextResponse.json(await getTeacherClass(db, user.id, params.classId)),
);
