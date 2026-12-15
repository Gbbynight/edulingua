import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { vocabularyStats } from "@/server/services/vocab-admin.service";

export const GET = api({ permission: "content.propose" }, async ({ db }) => NextResponse.json(await vocabularyStats(db)));
