import type { ExplanationDetail } from "@/server/db/schema";
import { StructureText } from "@/components/ui/MarkedText";

/** Giải thích chi tiết của cả bài (và bản dịch bài đọc nếu có). Chỉ hiển thị sau khi kiểm tra hết câu hoặc nộp bài. */
export function GroupSummary({ notes }: { notes?: ExplanationDetail["groupNotes"] | null }) {
  if (!notes?.summaryVi && !notes?.passageVi) return null;
  return (
    <section className="flex flex-col gap-4 rounded-3xl border-l-[6px] border-l-thocam bg-white p-5 shadow-sm sm:p-6" data-testid="group-summary">
      <h3 className="font-headline text-xl font-extrabold">Giải thích chi tiết toàn bài</h3>
      {notes.summaryVi && (
        <div className="flex flex-col gap-2 text-lg leading-relaxed">
          {notes.summaryVi.split("\n").filter((l) => l.trim()).map((l, i) => <p key={i}><StructureText text={l} /></p>)}
        </div>
      )}
      {notes.passageVi && (
        <div>
          <h4 className="font-bold text-cham">Bản dịch bài đọc</h4>
          <p className="mt-1 whitespace-pre-line text-lg leading-relaxed">{notes.passageVi}</p>
        </div>
      )}
    </section>
  );
}
