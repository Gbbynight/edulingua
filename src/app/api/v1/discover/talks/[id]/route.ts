import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { deleteOwnTalk } from "@/server/services/discover.service";

/** Học sinh xóa bài nói CHƯA được chấm của mình. */
export const DELETE = api<{ id: string }>({ permission: "discover.talk" }, async ({ db, user, params }) => {
  await deleteOwnTalk(db, user.id, params.id);
  return NextResponse.json({ ok: true });
});
