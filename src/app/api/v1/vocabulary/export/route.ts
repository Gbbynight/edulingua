import { api } from "@/server/http";
import { exportVocabulary } from "@/server/services/vocab-admin.service";
import { parseVocabListParams as listParams } from "@/lib/validation";

export const GET = api({ permission: "content.propose" }, async ({ req, db, user }) => {
  const { page, pageSize, ...filters } = listParams(req.nextUrl.searchParams);
  void page;
  void pageSize;
  const { buffer } = await exportVocabulary(db, user, filters);
  const name = `Tu-vung-EduLingua-${new Date().toISOString().slice(0, 10)}.xlsx`;
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "no-store",
    },
  });
});
