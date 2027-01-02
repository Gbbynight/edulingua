"use client";
import { useRef, useState } from "react";
import { canDrop, GAPS, KINDS, RELATIVE_ITEMS, relativeSentence, relativeWords, type Gap, type Kind } from "@/lib/relative-steps";
import { SpeakButton } from "@/components/student/SpeakButton";
import { Feedback } from "./PrepositionLab";

/** Chọn đại từ quan hệ bằng hai câu hỏi: người hay vật, mệnh đề thiếu gì. */
export function RelativeSteps() {
  const [n, setN] = useState(0);
  const [kind, setKind] = useState<Kind | null>(null);
  const [gap, setGap] = useState<Gap | null>(null);
  const prompt = useRef<HTMLParagraphElement>(null);
  const second = useRef<HTMLParagraphElement>(null);
  const resultBox = useRef<HTMLDivElement>(null);
  const x = RELATIVE_ITEMS[n];
  const kindOk = kind === x.kind, done = kindOk && gap === x.gap;
  const last = n === RELATIVE_ITEMS.length - 1;
  const words = relativeWords(x.kind, x.gap);
  // Nút đúng bị khóa sau khi chọn nên phải chuyển tiêu điểm cho người dùng bàn phím
  const pickKind = (k: Kind) => { setKind(k); if (k === x.kind) second.current?.focus(); };
  const pickGap = (g: Gap) => { setGap(g); if (g === x.gap) resultBox.current?.focus(); };
  const next = () => { setN(last ? 0 : n + 1); setKind(null); setGap(null); prompt.current?.focus(); };
  const button = (on: boolean) => `min-h-12 rounded-xl px-3 py-1.5 text-center font-bold text-cham ${on ? "bg-hoi" : "bg-white"}`;
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="relative-steps">
      <div>
        <h3 className="font-headline text-lg font-bold">Hai câu hỏi để chọn từ nối</h3>
        <p>Câu {n + 1}/{RELATIVE_ITEMS.length}. Em trả lời lần lượt hai câu hỏi, từ cần điền sẽ hiện ra. Mệnh đề là phần gạch chân.</p>
      </div>
      <p ref={prompt} tabIndex={-1} lang="en" data-testid="relative-sentence" className="text-xl font-semibold outline-none">{x.noun} <b className="text-lua">{done ? words[0] : "_____"}</b> <span className="underline decoration-2 underline-offset-4">{x.clause}</span> {x.rest}</p>
      <div className="flex flex-col gap-2">
        <p id="rs-kind" className="font-semibold">1. <span lang="en">{x.noun}</span> là người hay vật?</p>
        <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="rs-kind">
          {KINDS.map(([id, label]) => <button key={id} type="button" disabled={kindOk} aria-pressed={kind === id} onClick={() => pickKind(id)} className={button(kind === id)}>{label}</button>)}
        </div>
        <div aria-live="polite">{kind && !kindOk && <Feedback ok={false}>{x.kind === "person" ? "Danh từ này chỉ người." : "Danh từ này không chỉ người."}</Feedback>}</div>
      </div>
      <div className="flex flex-col gap-2">
        <p ref={second} tabIndex={-1} id="rs-gap" className="font-semibold outline-none">2. Trong mệnh đề còn thiếu gì?</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="group" aria-labelledby="rs-gap">
          {GAPS.map(([id, label]) => <button key={id} type="button" disabled={!kindOk || done} aria-pressed={gap === id} onClick={() => pickGap(id)} className={`${button(gap === id)} ${kindOk ? "" : "opacity-50"}`}>{label}</button>)}
        </div>
      </div>
      <div ref={resultBox} tabIndex={-1} aria-live="polite" data-testid="relative-result" className="outline-none">
        {gap && <Feedback ok={done}>{x.why}{done && <> Dùng <b>{words.map((w, i) => <span key={w}>{i > 0 && (i === words.length - 1 ? " hoặc " : ", ")}<span lang="en">{w}</span></span>)}</b>{canDrop(x.gap) && ". Từ nối ở đây làm tân ngữ nên cũng có thể bỏ"}{words.includes("whom") && ". Whom trang trọng hơn who"}.</>}</Feedback>}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={done ? "btn-quest" : "btn-ghost"} onClick={next}>{last ? "Làm lại từ đầu" : done ? "Câu tiếp theo" : "Bỏ qua"}</button>
        {done && <SpeakButton text={relativeSentence(x)} touch />}
      </div>
    </div>
  );
}
