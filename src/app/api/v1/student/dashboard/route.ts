import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { getStudentDashboard } from "@/server/services/student.service";

export const GET = api({ permission: "assignment.read_own" }, async ({ db, user }) => NextResponse.json(await getStudentDashboard(db, user.id)));
