import { splitStructures } from "@/lib/structure-highlight";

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
