import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { answersSchema, submitSubmission } from "@/server/services/teacher-exam-assign.service";

export const POST = api<{ id: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => NextResponse.json(await submitSubmission(db, user.id, params.id, answersSchema.parse(await readJson(req, 1_000_000)))));
