import { Fragment } from "react";
import { SENTENCE_FRAMES, type FrameTile } from "@/lib/sentence-building";

const TILE: Record<FrameTile[0], string> = {
  s: "bg-cham text-white",
  v: "bg-ngoc-dam text-white",
  o: "border-2 border-dashed border-outline bg-white text-ink",
  k: "bg-lua text-cham",
};
const LEGEND: [FrameTile[0], string][] = [["s", "Chủ ngữ (S)"], ["v", "Động từ (V)"], ["o", "Tân ngữ hoặc phần theo sau"], ["k", "Phần dễ quên (gạch chân)"]];

/** So câu tiếng Việt với câu tiếng Anh theo từng mảnh. Loại mảnh không chỉ phân biệt bằng màu: có chữ S, V, phần dễ quên được gạch chân và đọc thành tiếng. */
export function SentenceFrames() {
  return (
    <div className="card p-4 sm:p-5" data-testid="sentence-frames">
      <h3 className="font-headline font-semibold">So câu tiếng Việt với câu tiếng Anh</h3>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Chú thích màu">
        {LEGEND.map(([k, label]) => <li key={k} className="inline-flex items-center gap-1.5"><span className={`h-4 w-4 rounded ${TILE[k]}`} aria-hidden />{label}</li>)}
      </ul>
      <ul className="mt-2 divide-y divide-ke">
        {SENTENCE_FRAMES.map((f) => (
          <li key={f.vi} className="grid grid-cols-1 gap-x-5 gap-y-2 py-4 sm:grid-cols-2 sm:items-center">
            <div>
              <p>{f.vi}</p>
              <p lang="en" className="mt-1.5 flex flex-wrap items-center gap-x-1 gap-y-2 font-headline text-lg font-semibold">
                {f.tiles.map(([k, text], i) => <Fragment key={i}>{i > 0 && " "}<span className={`rounded-xl px-3 py-1.5 ${TILE[k]}`}>{(k === "s" || k === "v") && <span className="mr-1.5 align-super text-xs font-bold" aria-hidden>{k.toUpperCase()}</span>}<span lang="vi" className="sr-only">{k === "s" ? "chủ ngữ: " : k === "v" ? "động từ: " : k === "k" ? "phần dễ quên: " : ""}</span><span className={k === "k" ? "underline underline-offset-4" : undefined}>{text}</span></span></Fragment>)}
              </p>
            </div>
            <p><strong className="cau-truc">{f.pattern}</strong><br /><span className="text-ink-muted">{f.note}</span></p>
          </li>
        ))}
      </ul>
    </div>
  );
}
