import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { listAuditLogs } from "@/server/services/admin.service";

export const GET = api({ permission: "audit.read" }, async ({ db }) => NextResponse.json({ logs: await listAuditLogs(db) }));
