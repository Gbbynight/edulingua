import { NextResponse } from "next/server";
import { api, clientIp } from "@/server/http";
import { markSourcesReviewed } from "@/server/services/discover.service";

export const POST = api<{ storyId: string }>({ permission: "discover.author" }, async ({ req, db, user, params }) => {
  await markSourcesReviewed(db, { id: user.id, role: user.role }, params.storyId, clientIp(req));
  return NextResponse.json({ ok: true });
});
