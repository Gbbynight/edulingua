"use client";
import { useState } from "react";
import { markedParts } from "@/lib/grammar";
import { RELATIONS, SETS, type Relation } from "@/lib/comparison";
import { SpeakButton } from "@/components/student/SpeakButton";

const Marked = ({ text }: { text: string }) => markedParts(text).map(([x, on], i) => (on ? <strong key={i} className="text-lua">{x}</strong> : <span key={i}>{x}</span>));

/** Chọn kiểu so sánh và từ để thấy câu gốc giữ nguyên, chỉ phần so sánh thay đổi. */
export function ComparisonBuilder({ set, start }: { set: keyof typeof SETS; start: Relation }) {
  const s = SETS[set];
  const [rel, setRel] = useState<Relation>(start);
  const [word, setWord] = useState(s.first);
  const c = s.compare(rel, word);
  const chip = (on: boolean) => `min-h-11 rounded-xl px-4 font-bold text-cham ${on ? "bg-hoi" : "bg-white"}`;
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="comparison-builder">
      <div>
        <h3 className="font-headline text-lg font-bold">{s.title}</h3>
        <p>Câu gốc: <span lang="en" className="font-semibold">{s.base(word)}</span> Em đổi thử và xem phần màu vàng.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={`${s.title}: chọn kiểu so sánh`}>
        {RELATIONS.map((r) => <button key={r} type="button" aria-pressed={r === rel} onClick={() => setRel(r)} className={chip(r === rel)}>{s.labels[r]}</button>)}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={`${s.title}: chọn từ`}>
        {s.words.map((w) => <button key={w} type="button" lang="en" aria-pressed={w === word} onClick={() => setWord(w)} className={chip(w === word)}>{w}</button>)}
      </div>
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-cham-2 px-4 py-3">
        <div aria-live="polite" className="min-w-0">
          <p><Marked text={c.vi} /></p>
          <p lang="en" className="font-headline text-xl font-semibold" data-testid="comparison-sentence"><Marked text={c.en} /></p>
          <p className="mt-1 text-sm text-[#D3DCEC]">{c.note}</p>
        </div>
        <SpeakButton text={c.en.replaceAll("*", "")} touch />
      </div>
      <p className="font-headline font-semibold">Câu thần chú: <span className="text-lua">{s.chant}</span></p>
    </div>
  );
}
