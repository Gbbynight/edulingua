import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { setSetting } from "@/server/services/settings.service";

/** Đổi cài đặt hệ thống (danh sách khóa cố định). */
export const PUT = api({ permission: "system.monitor" }, async ({ req, db, user }) => {
  const b = z.object({ key: z.enum(["translations.showDrafts"]), value: z.boolean() }).parse(await readJson(req));
  return NextResponse.json(await setSetting(db, user, b.key, b.value));
});
