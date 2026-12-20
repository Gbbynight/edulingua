import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { getPlacementView } from "@/server/services/placement.service";

export const GET = api<{ id: string }>({ permission: "placement.take" }, async ({ db, user, params }) => NextResponse.json(await getPlacementView(db, user.id, params.id)));
