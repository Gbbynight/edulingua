import type { ExplanationDetail as Detail } from "@/server/db/schema";
import { MarkedText, StructureText } from "@/components/ui/MarkedText";

const letter = (i: number) => String.fromCharCode(65 + i);

/**
 * Giải thích chi tiết của 1 câu (v0.12): vì sao đúng, vì sao từng phương án sai, ngữ pháp, từ vựng.
 * Chỉ được hiển thị khi đã có dữ liệu (sau khi nộp bài, hoặc giáo viên bấm "Hiện" khi trình chiếu).
 */
const SIZE = { md: "text-lg gap-5", lg: "text-xl gap-5", xl: "text-2xl gap-6", "2xl": "text-3xl gap-7" } as const;

export function ExplanationDetailView({ detail, options, size = "md" }: { detail: Detail; options?: string[] | null; size?: keyof typeof SIZE }) {
  const t = SIZE[size];
  return (
    <div className={`flex flex-col rounded-xl bg-nen px-5 py-5 ${t}`} data-testid="explanation-detail">
      <p><strong className="text-ngoc-dam">✓ Vì sao đúng:</strong> <StructureText text={detail.whyCorrect} /></p>
      {detail.wrongOptions && detail.wrongOptions.length > 0 && (
        <div>
          <strong className="text-[#7A3409]">✗ Vì sao các phương án khác sai:</strong>
          <ul className="mt-2 flex list-none flex-col gap-2 pl-0">
            {detail.wrongOptions.map((w) => (
              <li key={w.index}>
                <strong>{letter(w.index)}{options?.[w.index] ? <> (<MarkedText text={options[w.index]} />)</> : null}:</strong> <StructureText text={w.why} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {detail.grammar && detail.grammar.length > 0 && (
        <div>
          <strong className="text-thocam">Ngữ pháp cần nhớ:</strong>
          <ul className="mt-2 flex list-disc flex-col gap-1 pl-6">{detail.grammar.map((g, i) => <li key={i}><StructureText text={g} /></li>)}</ul>
        </div>
      )}
      {detail.vocabulary && detail.vocabulary.length > 0 && (
        <div>
          <strong className="text-cham">Từ vựng liên quan:</strong>
          <ul className="mt-2 flex list-disc flex-col gap-1 pl-6">
            {detail.vocabulary.map((v, i) => (
              <li key={i}><span lang="en" className="font-semibold">{v.term}</span>: {v.meaningVi}{v.note ? ` – ${v.note}` : ""}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
