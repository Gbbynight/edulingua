import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { reviewListenText } from "@/server/services/review.service";

export const GET = api({ permission: "exam.take" }, async ({ req, db, user }) =>
  NextResponse.json(await reviewListenText(db, user.id, req.nextUrl.searchParams.get("questionId") ?? ""), { headers: { "Cache-Control": "private, no-store" } }),
);
