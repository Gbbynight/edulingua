import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { bankGroupUpdateSchema, updateBankGroup } from "@/server/services/placement-bank.service";

/** Sửa bài đọc / lời thoại bài nghe của ngân hàng kiểm tra đầu vào. */
export const PATCH = api<{ key: string }>({ permission: "placement.review" }, async ({ req, db, user, params }) => {
  const input = bankGroupUpdateSchema.parse(await readJson(req));
  return NextResponse.json(await updateBankGroup(db, user.id, params.key, input));
});
