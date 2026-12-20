import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { bankItemUpdateSchema, updateBankItem } from "@/server/services/placement-bank.service";

/** Sửa / duyệt / bỏ một câu trong ngân hàng kiểm tra đầu vào. */
export const PATCH = api<{ id: string }>({ permission: "placement.review" }, async ({ req, db, user, params }) => {
  const input = bankItemUpdateSchema.parse(await readJson(req));
  return NextResponse.json(await updateBankItem(db, user.id, params.id, input));
});
