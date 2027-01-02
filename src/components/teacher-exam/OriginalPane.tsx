"use client";
import { useEffect, useRef } from "react";
import { MarkedText } from "@/components/ui/MarkedText";
import { ROLE_VI, type OriginalDoc } from "@/lib/teacher-exam/model";
import { ExamImage, TableView } from "./media";

/** Bản gốc để đối chiếu: bấm một câu thì phần tương ứng trong bản gốc được tô sáng và cuộn tới. */
export function OriginalPane({ docs, examId, focus }: { docs: readonly OriginalDoc[]; examId: string; focus?: [number, number] }) {
  const box = useRef<HTMLDivElement>(null);
  const from = focus?.[0];
  useEffect(() => {
    if (from === undefined) return;
    const c = box.current;
    const el = c?.querySelector<HTMLElement>(`[data-line="${from}"]`);
    if (c && el) c.scrollTo({ top: el.offsetTop - c.clientHeight / 4 });
  }, [from]);
  // Câu hỏi chỉ trỏ tới các file đề; file đáp án đánh số tiếp sau
  const order = [...docs.filter((d) => d.role === "EXAM"), ...docs.filter((d) => d.role !== "EXAM")];
  const starts = order.map((_, i) => order.slice(0, i).reduce((s, d) => s + d.lines.length, 0));
  return (
    <div ref={box} tabIndex={0} aria-label="Bản gốc" className="de-thi relative max-h-[75vh] overflow-auto rounded-2xl border border-outline-variant bg-white p-4 text-sm" data-testid="original">
      {order.map((d, di) => (
        <section key={di} className="mb-6">
          <h3 className="mb-2 break-all border-b border-ke pb-1 font-body text-sm font-bold text-ink-muted">{ROLE_VI[d.role]}: {d.name}</h3>
          {d.lines.map((l, i) => {
            const n = starts[di] + i;
            const on = focus && n >= focus[0] && n <= focus[1];
            return (
              <div key={i} data-line={n} className={on ? "-mx-2 bg-amber-100 px-2" : ""}>
                {"rows" in l ? <TableView rows={l.rows} /> : "img" in l ? <ExamImage examId={examId} id={l.img} /> : l.t || l.imgs ? <>{l.t && <p className="whitespace-pre-line break-words"><MarkedText text={l.t} /></p>}{l.imgs?.map((x) => <ExamImage key={x} examId={examId} id={x} />)}</> : <p aria-hidden>&nbsp;</p>}
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
