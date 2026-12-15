import "server-only";
import { cookies } from "next/headers";
import { LANG_COOKIE, type LangMode } from "@/lib/nav";

export async function getLang(): Promise<LangMode> {
  const v = (await cookies()).get(LANG_COOKIE)?.value;
  return v === "vi" ? "vi" : "bi";
}
