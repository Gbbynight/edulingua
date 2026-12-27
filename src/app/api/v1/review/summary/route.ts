import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { reviewSummary } from "@/server/services/review.service";

export const GET = api({ permission: "exam.take" }, async ({ db, user }) =>
  NextResponse.json({ summary: await reviewSummary(db, user.id) }, { headers: { "Cache-Control": "private, no-store" } }),
);
