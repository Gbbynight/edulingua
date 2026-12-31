import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { listQuestionsForLabeling } from "@/server/services/knowledge.service";
import { KnowledgeLabelEditor } from "@/components/review/KnowledgeLabelEditor";
import { BackLink } from "@/components/ui/BackLink";
import { PromptText } from "@/components/ui/MarkedText";
import { tagLabel } from "@/lib/knowledge-tags";
import { gradeLabel } from "@/lib/exam-grade";

export const metadata: Metadata = { title: "Nhãn kiến thức câu hỏi" };
const SOURCE_VI = { TEACHER: "giáo viên gắn", METADATA: "suy ra từ tên mục/kỹ năng", NONE: "chưa có căn cứ" } as const;

/** v0.13 – Giáo viên gắn nhãn kiến thức (Smart Review, phân tích lỗi sai, câu tương tự). Không sửa nội dung câu hỏi. */
export default async function LabelsPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  await requireRole(["TEACHER"], `/teacher/hsg/labels/${code}`);
  let data;
  try {
    data = await listQuestionsForLabeling(getDb(), decodeURIComponent(code));
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  const { set, questions } = data;
  return (
    <div className="flex flex-col gap-5">
      <BackLink href="/teacher/hsg" label="Đề Ôn luyện HSG" />
      <div>
        <h1 className="font-headline text-2xl font-bold">Nhãn kiến thức – {set.code}</h1>
        <p className="text-sm text-ink-muted">{set.title} · {gradeLabel(set.grade)}. Nhãn dùng để phân loại lỗi sai, gợi ý câu tương tự và thống kê. Chỉ thay đổi nhãn, không sửa nội dung câu hỏi. Bỏ trống = dùng nhãn suy ra từ tên mục, kỹ năng của đề.</p>
      </div>
      <ol className="flex flex-col gap-3" data-testid="label-list">
        {questions.map((q) => (
          <li key={q.id} className="card flex flex-col gap-3 p-4" data-testid="label-row">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="font-mono text-aurora-blue">Câu {q.position}</span>
              <span className="text-ink-muted">{q.section} · {q.skill} · {q.type === "ESSAY" ? "Tự luận (không ôn tự động)" : q.type === "MCQ" ? "Trắc nghiệm" : "Điền / viết lại"}</span>
              <span className="chip bg-sky-50 text-sky-900" data-testid="label-effective">Đang dùng: {tagLabel(q.effective)} ({SOURCE_VI[q.effective.source]})</span>
              {q.knowledgeSetAt && q.setByName && <span className="text-ink-muted">· {q.setByName} cập nhật</span>}
            </div>
            <p className="de-thi line-clamp-3 whitespace-pre-line text-base"><PromptText text={q.prompt} /></p>
            <KnowledgeLabelEditor questionId={q.id} group={q.knowledgeGroup} topic={q.knowledgeTopic} />
          </li>
        ))}
      </ol>
    </div>
  );
}
