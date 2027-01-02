import { ArrowRight } from "lucide-react";

/** Dòng ghi trên bài đang khóa vì em thi dở đề đó. Cả thẻ là liên kết về phòng thi (`examRoomHref`). */
export function LockedLessonNote() {
  return (
    <>
      <span className="block text-sm font-semibold text-amber-900">Em đang thi dở đề này. Nộp bài xong sẽ luyện được.</span>
      <span className="mt-1 flex items-center gap-1 text-sm font-bold text-amber-900 underline underline-offset-2">Làm tiếp bài thi <ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></span>
    </>
  );
}

export const examRoomHref = (attemptId: string) => `/exam/${attemptId}`;
