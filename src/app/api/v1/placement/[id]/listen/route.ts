import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { registerPlacementListen } from "@/server/services/placement.service";

const schema = z.object({ groupId: z.string().max(60) });

/** Ghi một lượt nghe (tối đa theo đề) và trả lời thoại để máy đọc khi chưa có file audio. */
export const POST = api<{ id: string }>({ permission: "placement.take" }, async ({ req, db, user, params }) => {
  const { groupId } = schema.parse(await readJson(req));
  return NextResponse.json(await registerPlacementListen(db, user.id, params.id, groupId));
});
