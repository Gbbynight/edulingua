import { splitBracketError, splitStructures } from "@/lib/structure-highlight";

/** Hiển thị **chữ** thành phần gạch chân (dùng cho câu hỏi ngữ âm / tìm lỗi sai). */
export function MarkedText({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <u key={i} className="font-extrabold decoration-2 underline-offset-4">{p.slice(2, -2)}</u>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </span>
  );
}

/** Văn bản thuần (bỏ ký hiệu **) – dùng cho aria-label. */
export function plainText(text: string) {
  return text.replace(/\*\*/g, "");
}


/** Lời giải: tô đỏ, in đậm các công thức cấu trúc (dạng "No sooner + had + S + V3 + than…"). */
export function StructureText({ text }: { text: string }) {
  return (
    <>
      {splitStructures(text).map((s, i) =>
        s.structure ? (
          <strong key={i} className="cau-truc">{s.text}</strong>
        ) : (
          <MarkedText key={i} text={s.text} />
        ),
      )}
    </>
  );
}

/**
 * Câu hỏi (có thể là dạng sửa lỗi với chỗ sai trong [ ]).
 * - Chưa hiện đáp án: chỗ sai in đậm, gạch chân.
 * - Đã hiện đáp án (fix): chỗ sai màu đỏ gạch ngang, kèm từ sửa đúng màu xanh.
 */
export function PromptText({ text, fix }: { text: string; fix?: string | null }) {
  const parts = splitBracketError(text);
  if (!parts) return <MarkedText text={text} />;
  return (
    <>
      {parts.map((p, i) =>
        !p.error ? (
          <MarkedText key={i} text={p.text} />
        ) : fix ? (
          <span key={i} data-testid="error-fixed">
            <del className="loi-sai">{p.text}</del> <ins className="sua-dung">{fix}</ins>
          </span>
        ) : (
          <u key={i} className="font-extrabold decoration-2 underline-offset-4">{p.text}</u>
        ),
      )}
    </>
  );
}
