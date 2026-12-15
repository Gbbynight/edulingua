import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { suggestWords } from "@/server/services/dictionary.service";

export const GET = api({ permission: "learning.use" }, async ({ req, db }) => {
  const q = (req.nextUrl.searchParams.get("q") ?? "").slice(0, 80);
  const dir = req.nextUrl.searchParams.get("dir") === "vi" ? "vi" : "en";
  return NextResponse.json({ suggestions: await suggestWords(db, q, dir) });
});
