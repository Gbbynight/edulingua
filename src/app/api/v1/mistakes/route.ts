import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { listMistakes } from "@/server/services/exam.service";

export const GET = api({ permission: "exam.take" }, async ({ db, user }) => NextResponse.json({ mistakes: await listMistakes(db, user.id) }));
