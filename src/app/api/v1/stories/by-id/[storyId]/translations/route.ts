import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { getTranslator } from "@/server/ai/translator";
import { approveTranslations, generateMissingTranslations, saveTranslation } from "@/server/services/story-sync.service";

export const maxDuration = 60;

/** Giáo viên sửa bản dịch một câu (có thể duyệt luôn). */
export const PUT = api<{ storyId: string }>({ permission: "story.translate" }, async ({ req, db, user, params }) => {
  const b = z
    .object({ sentenceIndex: z.number().int().min(0).max(5000), textVi: z.string().trim().min(1, "Nhập bản dịch.").max(1500), approve: z.boolean().default(false) })
    .parse(await readJson(req));
  return NextResponse.json(await saveTranslation(db, user, params.storyId, b.sentenceIndex, { textVi: b.textVi, approve: b.approve }));
});

/** {action:"approve", sentences:[…]} duyệt nguyên văn; {action:"generate"} tạo bản nháp bằng dịch máy cho câu còn thiếu. */
export const POST = api<{ storyId: string }>({ permission: "story.translate" }, async ({ req, db, user, params }) => {
  const b = z
    .discriminatedUnion("action", [
      z.object({ action: z.literal("approve"), sentences: z.array(z.number().int().min(0).max(5000)).min(1).max(2000) }),
      z.object({ action: z.literal("generate") }),
    ])
    .parse(await readJson(req));
  if (b.action === "approve") return NextResponse.json(await approveTranslations(db, user, params.storyId, b.sentences));
  return NextResponse.json(await generateMissingTranslations(db, user, params.storyId, getTranslator()));
});
