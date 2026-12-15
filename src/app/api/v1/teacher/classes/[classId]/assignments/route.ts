import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { createAssignmentSchema } from "@/lib/validation";
import { createAssignment } from "@/server/services/class.service";

export const POST = api<{ classId: string }>({ permission: "assignment.manage_own_class" }, async ({ req, db, user, params }) => {
  const input = createAssignmentSchema.parse(await readJson(req));
  const a = await createAssignment(db, user.id, params.classId, input);
  return NextResponse.json({ assignment: a }, { status: 201 });
});
