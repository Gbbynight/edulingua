import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { submitPlacement, submitPlacementSchema } from "@/server/services/placement.service";

/** Nộp bài: chấm ở máy chủ, trả hồ sơ năng lực theo kỹ năng. */
export const POST = api<{ id: string }>({ permission: "placement.take" }, async ({ req, db, user, params }) => {
  const input = submitPlacementSchema.parse(await readJson(req, 100_000));
  return NextResponse.json(await submitPlacement(db, user.id, params.id, input));
});
