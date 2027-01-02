import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { liveCheck } from "@/server/services/system-check.service";

/** Kiểm tra kết nối thật tới một dịch vụ (quản trị viên). Không trả về khóa. */
export const POST = api({ permission: "system.monitor" }, async ({ req, db, user }) => {
  const { target } = z.object({ target: z.enum(["storage", "speech", "translator", "llm"]) }).parse(await readJson(req));
  return NextResponse.json(await liveCheck(db, user, target));
});
