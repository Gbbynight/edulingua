import { api } from "@/server/http";
import { listTalksForStaff } from "@/server/services/discover.service";
import { talksWorkbook } from "@/server/services/discover-export";
import { audit } from "@/server/services/audit";

export const GET = api({ permission: "discover.review" }, async ({ req, db, user }) => {
  const classId = req.nextUrl.searchParams.get("classId") ?? undefined;
  const talks = await listTalksForStaff(db, { id: user.id, role: user.role }, { classId });
  const buf = await talksWorkbook(talks, user.fullName);
  await audit(db, { actorId: user.id, action: "discover.talks_export", meta: { rows: talks.length } });
  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="em-la-huong-dan-vien.xlsx"`,
      "Cache-Control": "private, no-store",
    },
  });
});
