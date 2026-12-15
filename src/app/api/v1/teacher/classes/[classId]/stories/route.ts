import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { classStoryReport } from "@/server/services/story-exercise.service";

export const GET = api<{ classId: string }>({ permission: "grading.review_own_class" }, async ({ db, user, params }) => NextResponse.json(await classStoryReport(db, user.id, params.classId)));
