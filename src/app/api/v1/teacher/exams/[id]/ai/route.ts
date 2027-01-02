import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { aiOverview } from "@/server/services/teacher-exam-ai.service";

/** AI có dùng được không, ngân sách còn bao nhiêu, các gợi ý của đề này. */
export const GET = api<{ id: string }>({ permission: "exam.author" }, async ({ db, user, params }) => NextResponse.json(await aiOverview(db, user.id, params.id)));
