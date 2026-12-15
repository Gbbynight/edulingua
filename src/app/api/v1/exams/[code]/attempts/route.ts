import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { startAttempt } from "@/server/services/exam.service";

export const POST = api<{ code: string }>({ permission: "exam.take" }, async ({ db, user, params }) => {
  const r = await startAttempt(db, user.id, decodeURIComponent(params.code).slice(0, 20));
  return NextResponse.json(r, { status: r.resumed ? 200 : 201 });
});
