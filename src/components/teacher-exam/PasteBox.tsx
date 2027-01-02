"use client";
import { useImperativeHandle, useRef, useState, type Ref } from "react";
import type { Block } from "@/lib/teacher-exam/blocks";
import { blocksToDom, domToBlocks, htmlToBlocks, textToBlocks } from "@/lib/teacher-exam/html-blocks";

export type PasteHandle = { read: () => Block[] };

/** Ô dán từ Word hoặc Google Docs: giữ gạch chân, số thứ tự, bảng; bỏ mọi mã nhúng. */
export function PasteBox({ label, hint, tall, testId, ref }: { label: string; hint: string; tall?: boolean; testId: string; ref: Ref<PasteHandle> }) {
  const el = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState(0);
  const [empty, setEmpty] = useState(true);
  useImperativeHandle(ref, () => ({ read: () => (el.current ? domToBlocks(el.current).blocks : []) }));
  const sync = () => setEmpty(!el.current?.textContent?.trim() && !el.current?.querySelector("table"));
  return (
    <div className="flex flex-col gap-1.5">
      <span className="label">{label}</span>
      <div className="relative">
        {empty && <p aria-hidden className="pointer-events-none absolute left-4 right-4 top-3 text-base text-slate-500">{hint}</p>}
        <div ref={el} role="textbox" aria-multiline aria-label={label} contentEditable suppressContentEditableWarning data-testid={testId} onInput={sync}
          className={`field overflow-auto [&_mark]:bg-amber-200 [&_p]:my-1 [&_p]:whitespace-pre-wrap [&_table]:my-2 [&_td]:border [&_td]:border-slate-300 [&_td]:px-2 ${tall ? "h-80" : "h-40"}`}
          onDrop={(e) => e.preventDefault()}
          onPaste={(e) => {
            e.preventDefault();
            const html = e.clipboardData.getData("text/html");
            const r = html ? htmlToBlocks(html) : { blocks: textToBlocks(e.clipboardData.getData("text/plain")), images: 0 };
            if (!r.blocks.length) return;
            const sel = getSelection();
            const root = el.current!;
            const frag = blocksToDom(r.blocks);
            const at = sel?.rangeCount && root.contains(sel.anchorNode) ? sel.getRangeAt(0) : null;
            at?.deleteContents();
            // Chèn ở cấp ngoài cùng để không lồng đoạn trong đoạn
            let node: Node | null = at ? at.endContainer : null;
            while (node && node !== root && node.parentNode !== root) node = node.parentNode;
            if (node && node !== root) root.insertBefore(frag, node.nextSibling);
            else if (at && node === root) root.insertBefore(frag, root.childNodes[at.endOffset] ?? null);
            else root.appendChild(frag);
            sel?.selectAllChildren(root);
            sel?.collapseToEnd();
            setImages((n) => n + r.images);
            sync();
          }} />
      </div>
      {images > 0 && <p role="status" className="rounded-xl bg-warning-container p-3 text-sm text-on-warning-container">Phần dán có {images} hình. Hình không dán được theo cách này: hãy thêm hình vào từng câu ở bước 2, hoặc dùng cách “Tải đề từ Word”.</p>}
      {!empty && (
        <button type="button" className="self-start text-sm font-bold text-aurora-blue underline-offset-4 hover:underline"
          onClick={() => {
            el.current!.textContent = "";
            setImages(0);
            sync();
          }}>
          Xóa phần đã dán
        </button>
      )}
    </div>
  );
}
