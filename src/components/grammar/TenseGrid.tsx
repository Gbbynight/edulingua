"use client";
import { Fragment, useState } from "react";
import { markedParts } from "@/lib/grammar";
import { ANCHORS, ANCHOR_KEYS, EXAMPLES, isRare, tenseName, tensePattern, tenseVerb, VIEWS, VIEW_KEYS, type Anchor, type View, type Voice } from "@/lib/tense-grid";
import { SpeakButton } from "@/components/student/SpeakButton";

const MARK_X: Record<Anchor, number> = { past: 95, present: 180, future: 265 };
const VOICES: [Voice, string][] = [["active", "Chủ động"], ["passive", "Bị động"]];

/** Cờ là mốc; phần màu vàng là hành động nhìn từ mốc đó. */
function Picture({ anchor, view }: { anchor: Anchor; view: View }) {
  const x = MARK_X[anchor], lua = "var(--color-lua)";
  return (
    <svg viewBox="0 0 360 96" role="img" aria-label={`${tenseName(anchor, view)}: ${VIEWS[view].ask}`} className="mx-auto w-full max-w-md">
      <path d="M10 60H346M339 54l8 6l-8 6" fill="none" stroke="#D3DCEC" strokeWidth="2" />
      {ANCHOR_KEYS.map((a) => <text key={a} x={MARK_X[a]} y="90" textAnchor="middle" fontSize="17" fontWeight={a === anchor ? 700 : 400} fill={a === anchor ? "white" : "#D3DCEC"}>{ANCHORS[a]}</text>)}
      {view === "inside" && <rect x={x - 38} y="51" width="76" height="18" rx="9" fill={lua} />}
      {view === "process" && <rect x={x - 72} y="51" width="72" height="18" rx="9" fill={lua} />}
      {view === "back" && <><circle cx={x - 55} cy="60" r="10" fill={lua} /><path d={`M${x - 40} 60H${x - 8}M${x - 16} 53l8 7l-8 7`} fill="none" stroke={lua} strokeWidth="4" /></>}
      <path d={`M${x} 70V14h26l-7 9l7 9H${x}`} fill="var(--color-hoi)" stroke="white" strokeWidth="2.5" strokeLinejoin="round" />
      {view === "whole" && (anchor === "present" ? [-70, -35, 0, 35, 70] : [0]).map((d) => <circle key={d} cx={x + d} cy="60" r="11" fill={lua} stroke="white" strokeWidth="2" />)}
    </svg>
  );
}

/** Bảng đủ 12 thì: chọn một ô để xem hình, công thức, ví dụ. */
export function TenseGrid() {
  const [voice, setVoice] = useState<Voice>("active");
  const [[anchor, view], setCell] = useState<[Anchor, View]>(["present", "whole"]);
  const example = EXAMPLES[voice][anchor][view];
  const chip = (on: boolean) => `min-h-11 rounded-xl px-4 font-bold text-cham ${on ? "bg-hoi" : "bg-white"}`;
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="tense-grid">
      <div>
        <h3 className="font-headline text-lg font-bold">Bảng tọa độ thì</h3>
        <p>Cột là mốc, hàng là góc nhìn. Em chọn một ô để xem hình, công thức và ví dụ với động từ <span lang="en" className="font-bold text-lua">write</span>.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn chủ động hay bị động">
        {VOICES.map(([k, label]) => <button key={k} type="button" aria-pressed={k === voice} onClick={() => setVoice(k)} className={chip(k === voice)}>{label}</button>)}
      </div>
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2" role="group" aria-label="Chọn mốc và góc nhìn">
        {ANCHOR_KEYS.map((a) => <p key={a} aria-hidden className="text-center font-headline font-bold text-lua">{ANCHORS[a]}</p>)}
        {VIEW_KEYS.map((v) => (
          <Fragment key={v}>
            <p aria-hidden className="col-span-3 mt-1 text-sm"><strong>{VIEWS[v].name}</strong></p>
            {ANCHOR_KEYS.map((a) => {
              const on = a === anchor && v === view;
              return (
                <button key={a} type="button" aria-pressed={on} aria-label={`${VIEWS[v].name}, ${tenseName(a, v)}: ${tenseVerb(a, v, voice)}${isRare(a, v, voice) ? " (hiếm gặp)" : ""}`} onClick={() => setCell([a, v])}
                  className={`min-h-12 min-w-0 rounded-xl px-1.5 py-1.5 text-sm font-bold sm:text-base ${on ? "bg-hoi text-cham" : isRare(a, v, voice) ? "border border-dashed border-[#D3DCEC] text-[#D3DCEC]" : "bg-white text-cham"}`}>
                  <span lang="en">{tenseVerb(a, v, voice)}</span>
                </button>
              );
            })}
          </Fragment>
        ))}
      </div>
      <div className="rounded-2xl bg-cham-2 px-4 py-3">
        <Picture anchor={anchor} view={view} />
        <div className="mt-2 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div aria-live="polite" className="min-w-0" data-testid="tense-detail">
            <p className="font-headline text-lg font-bold">{tenseName(anchor, view)}{voice === "passive" && ", bị động"}</p>
            <p className="text-sm text-[#D3DCEC]">{VIEWS[view].name}: {VIEWS[view].ask}</p>
            <p className="mt-1 font-headline text-lg font-bold text-lua">S + {tensePattern(anchor, view, voice)}</p>
            {example ? <>
              <p lang="en" className="mt-1 font-semibold">{markedParts(example.en).map(([x, on], i) => (on ? <strong key={i} className="text-lua">{x}</strong> : <span key={i}>{x}</span>))}</p>
              <p className="text-[#D3DCEC]">{example.vi}</p>
            </> : <p className="mt-1">Dạng này đúng quy tắc nhưng rất hiếm gặp, em chỉ cần nhận biết.</p>}
          </div>
          {example && <SpeakButton text={example.en.replaceAll("*", "")} touch />}
        </div>
      </div>
    </div>
  );
}
