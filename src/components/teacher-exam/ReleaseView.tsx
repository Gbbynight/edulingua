"use client";
import { StudentGroup } from "./PreviewStep";
import { releaseFiles } from "./media";
import { type ExamContent } from "@/lib/teacher-exam/model";

/** Toàn bộ nội dung và đáp án của một bản đã chốt: chỉ để đọc. */
export function ReleaseView({ releaseId, content }: { releaseId: string; content: ExamContent }) {
  const none = new Map<string, boolean | null>();
  return (
    <div className="@container card flex flex-col gap-8 p-4 sm:p-6" data-testid="release-view">
      {content.groups.map((g, i) => <StudentGroup key={g.id} g={g} prev={content.groups[i - 1]} examId={releaseFiles(releaseId)} answers={{}} done readOnly marks={none} onAnswer={() => undefined} />)}
    </div>
  );
}
