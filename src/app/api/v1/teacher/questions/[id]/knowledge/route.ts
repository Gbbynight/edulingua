import { NextResponse } from "next/server";
import { z } from "zod";
import { api, clientIp, readJson } from "@/server/http";
import { setQuestionKnowledge } from "@/server/services/knowledge.service";

const schema = z.object({ group: z.string().max(30).nullable(), topic: z.string().max(60).nullable() });

/** Gắn / xóa nhãn kiến thức của một câu hỏi (giáo viên, quản trị). Không sửa nội dung câu hỏi. */
export const PUT = api<{ id: string }>({ permission: "question.tag" }, async ({ req, db, user, params }) => {
  const input = schema.parse(await readJson(req, 2_000));
  return NextResponse.json(await setQuestionKnowledge(db, user.id, params.id, input, clientIp(req)));
});
