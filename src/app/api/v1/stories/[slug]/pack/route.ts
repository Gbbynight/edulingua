import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { getStoryForReader } from "@/server/services/story.service";

/**
 * Gói học liệu để học NGOẠI TUYẾN (v0.8.9): CHỈ nội dung truyện (văn bản, bản dịch được phép hiển thị, mốc thời gian).
 * Không kèm tiến độ, điểm, bài làm hay đáp án bài tập.
 */
export const GET = api<{ slug: string }>({ permission: "learning.use" }, async ({ db, user, params }) => {
  const s = await getStoryForReader(db, user, params.slug);
  return NextResponse.json({
    format: 1,
    slug: s.slug,
    title: s.title,
    titleVi: s.titleVi,
    readingLevel: s.readingLevel,
    cefrRange: s.cefrRange,
    summaryVi: s.summaryVi,
    source: s.source,
    body: s.body,
    hasAudio: s.hasAudio,
    audioVersion: s.audioVersion,
    contentVersion: s.contentVersion,
    sync: s.sync,
    translations: s.translations,
  });
});
