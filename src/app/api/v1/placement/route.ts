import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { listPlacements, startPlacement } from "@/server/services/placement.service";

export const GET = api({ permission: "placement.take" }, async ({ db, user }) => NextResponse.json({ attempts: await listPlacements(db, user.id) }));

/** Bắt đầu kiểm tra đầu vào (hoặc trả về bài đang làm dở). */
export const POST = api({ permission: "placement.take" }, async ({ db, user }) => NextResponse.json(await startPlacement(db, user.id), { status: 201 }));
