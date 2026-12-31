"use client";
import { useState } from "react";
import { markedParts } from "@/lib/grammar";
import { ADJECTIVES, compare, RELATIONS, type Relation } from "@/lib/comparison";
import { SpeakButton } from "@/components/student/SpeakButton";

const Marked = ({ text }: { text: string }) => markedParts(text).map(([x, on], i) => (on ? <strong key={i} className="text-lua">{x}</strong> : <span key={i}>{x}</span>));

/** Chọn mức so sánh và tính từ để thấy câu gốc giữ nguyên, chỉ phần so sánh thay đổi. */
export function ComparisonBuilder({ start }: { start: Relation }) {
  const [rel, setRel] = useState<Relation>(start);
  const [adj, setAdj] = useState(ADJECTIVES[1]);
  const c = compare(rel, adj);
  const chip = (on: boolean) => `min-h-11 rounded-xl px-4 font-bold text-cham ${on ? "bg-hoi" : "bg-white"}`;
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="comparison-builder">
      <div>
        <h3 className="font-headline text-lg font-bold">Một câu gốc, bốn kiểu so sánh</h3>
        <p>Câu gốc: <span lang="en" className="font-semibold">My dog is {adj.base}.</span> Em đổi thử và xem phần màu vàng.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn kiểu so sánh">
        {RELATIONS.map((r) => <button key={r.id} type="button" aria-pressed={r.id === rel} onClick={() => setRel(r.id)} className={chip(r.id === rel)}>{r.label}</button>)}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn tính từ">
        {ADJECTIVES.map((a) => <button key={a.base} type="button" lang="en" aria-pressed={a.base === adj.base} onClick={() => setAdj(a)} className={chip(a.base === adj.base)}>{a.base}</button>)}
      </div>
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-cham-2 px-4 py-3">
        <div aria-live="polite" className="min-w-0">
          <p><Marked text={c.vi} /></p>
          <p lang="en" className="font-headline text-xl font-semibold" data-testid="comparison-sentence"><Marked text={c.en} /></p>
          <p className="mt-1 text-sm text-[#D3DCEC]">{c.note}</p>
        </div>
        <SpeakButton text={c.en.replaceAll("*", "")} touch />
      </div>
      <p className="font-headline font-semibold">Câu thần chú: <span className="text-lua">ngắn thì nối đuôi, dài thì more, most đứng trước.</span></p>
    </div>
  );
}
