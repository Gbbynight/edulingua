"use client";
import { useEffect, useRef } from "react";
import { Underline } from "lucide-react";
import { BLANK } from "@/lib/teacher-exam/blocks";

/**
 * Ô nhập chữ có gạch chân. Giáo viên thấy chữ gạch chân thật, không thấy ký hiệu;
 * bên trong lưu dạng **chữ** như các đề khác trên web.
 */
function render(el: HTMLElement, value: string) {
  el.textContent = "";
  for (const part of value.split(/(\*\*[^*\n]+\*\*)/g)) {
    if (!part) continue;
    const marked = /^\*\*[^*\n]+\*\*$/.test(part);
    const host = marked ? el.appendChild(document.createElement("u")) : el;
    (marked ? part.slice(2, -2) : part).split("\n").forEach((line, i) => {
      if (i) host.appendChild(document.createElement("br"));
      if (line) host.appendChild(document.createTextNode(line));
    });
  }
  if (value.endsWith("\n")) el.appendChild(document.createElement("br"));
}

export function readRich(el: HTMLElement): string {
  let out = "";
  const walk = (n: Node, u: boolean) => {
    if (n.nodeType === 3) {
      const t = (n.nodeValue ?? "").replace(/\u00a0/g, " ").replace(/\*\*+/g, "*").replace(/\r?\n/g, " ");
      if (!t) return;
      const inner = t.trim();
      out += u && inner && !inner.includes("*") ? t.replace(inner, () => `**${inner}**`) : t;
      return;
    }
    if (n.nodeType !== 1) return;
    const e = n as HTMLElement;
    if (e.tagName === "BR") return void (out += "\n");
    if (/^(DIV|P)$/.test(e.tagName) && out && !out.endsWith("\n")) out += "\n";
    const under = u || e.tagName === "U" || /underline/.test(e.style.textDecoration);
    e.childNodes.forEach((c) => walk(c, under));
  };
  el.childNodes.forEach((c) => walk(c, false));
  // Trình duyệt thêm một <br> ở cuối để con trỏ xuống dòng được
  return out.replace(/\*\*\*\*/g, "").replace(/\n$/, "");
}

export function RichField({ value, onChange, label, multiline = true, blank = false, hideLabel = false, testId, max = 6000 }: { value: string; onChange: (v: string) => void; label: string; multiline?: boolean; blank?: boolean; hideLabel?: boolean; testId?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (ref.current && value !== last.current) {
      render(ref.current, value);
      last.current = value;
    }
  }, [value]);
  const emit = () => {
    const v = readRich(ref.current!).slice(0, max);
    last.current = v;
    onChange(v);
  };
  const insert = (text: string) => document.execCommand("insertText", false, text);
  const tool = "inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-ink hover:bg-nen";
  // Giữ vùng chữ đang chọn khi bấm nút
  const keep = (e: React.PointerEvent | React.MouseEvent) => e.preventDefault();
  return (
    <div className="group flex min-w-0 flex-1 flex-col gap-1">
      <div className={`flex flex-wrap items-center justify-between gap-1.5 ${hideLabel ? "sr-only" : ""}`}>
        <span className="label">{label}</span>
      </div>
      <div
        ref={ref}
        role="textbox"
        aria-label={label}
        aria-multiline={multiline}
        contentEditable
        suppressContentEditableWarning
        data-testid={testId}
        className={`field whitespace-pre-wrap break-words [&_u]:decoration-2 [&_u]:underline-offset-4 ${multiline ? "max-h-80 overflow-y-auto" : ""}`}
        onInput={emit}
        onBlur={emit}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (multiline) document.execCommand("insertLineBreak");
          }
        }}
        onPaste={(e) => {
          e.preventDefault();
          const t = e.clipboardData.getData("text/plain").replace(/\r\n?/g, "\n").trimEnd();
          (multiline ? t : t.replace(/\n+/g, " ")).split("\n").forEach((line, i) => {
            if (i) document.execCommand("insertLineBreak");
            if (line) insert(line);
          });
        }}
        onDrop={(e) => e.preventDefault()}
      />
      <div className={`flex-wrap gap-1.5 ${hideLabel && !multiline ? "hidden group-focus-within:flex" : "flex"}`}>
        <button type="button" className={tool} onPointerDown={keep} onMouseDown={keep} title="Bôi đen chữ rồi bấm để gạch chân hoặc bỏ gạch chân"
          onClick={() => {
            ref.current?.focus();
            document.execCommand("underline");
            emit();
          }}>
          <Underline className="h-3.5 w-3.5" aria-hidden /> Gạch chân
        </button>
        {blank && (
          <button type="button" className={tool} onPointerDown={keep} onMouseDown={keep}
            onClick={() => {
              const el = ref.current!;
              const sel = getSelection();
              if (!sel?.rangeCount || !el.contains(sel.anchorNode)) {
                el.focus();
                sel?.selectAllChildren(el);
                sel?.collapseToEnd();
              }
              insert(BLANK);
              emit();
            }}>
            + Chỗ trống
          </button>
        )}
      </div>
    </div>
  );
}
