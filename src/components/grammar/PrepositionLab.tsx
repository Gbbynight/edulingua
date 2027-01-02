"use client";
import { useRef, useState } from "react";
import { markedParts } from "@/lib/grammar";
import { checkDrill, DEADLINES, DRILLS, IDEAS, KIND_LABELS, LABS, PREPS, PYRAMID, RHYMES, ROLES, WEEK, type Drill, type Kind, type Lab, type Prep } from "@/lib/prepositions";
import { SpeakButton } from "@/components/student/SpeakButton";
import { SentencePuzzle } from "./SentencePuzzle";
import { PrepositionIcon, PrepositionScene } from "./PrepositionScene";

const Marked = ({ text }: { text: string }) => markedParts(text).map(([x, on], i) => (on ? <strong key={i} className="text-accent-orange">{x}</strong> : <span key={i}>{x}</span>));
const plain = (s: string) => s.replaceAll("*", "");
export const chip = (on: boolean) => `min-h-11 rounded-xl px-4 font-bold ${on ? "bg-cham text-white" : "border-2 border-outline-variant bg-white text-ink"}`;

/** Phần đầu mục Lý thuyết: hình tháp, cặp đối chiếu, trục thời gian (lớp 8), vai trò trong câu (lớp 9). */
export function PrepositionLab({ grade, slug }: { grade: number; slug: string }) {
  const lab = LABS[`${grade}/${slug}`];
  return (
    <>
      {lab.roles && <RoleFinder />}
      <Pyramid grade={grade} start={lab.kind} />
      {lab.deadline && <DeadlineLine />}
      <Contrasts items={lab.contrasts} />
    </>
  );
}

/** Phần cuối mục Lý thuyết: ghép câu và luyện trộn (từ lớp 7). */
export function PrepositionPractice({ grade, slug }: { grade: number; slug: string }) {
  return (
    <>
      <SentencePuzzle key={`${grade}/${slug}`} puzzles={LABS[`${grade}/${slug}`].puzzles} title="Ghép câu có giới từ" />
      {DRILLS[grade] && <MixedDrill items={DRILLS[grade]} />}
    </>
  );
}

const WIDTH: Record<Prep, string> = { at: "w-3/5", on: "w-4/5", in: "w-full" };
function Pyramid({ grade, start }: { grade: number; start: Kind }) {
  const [kind, setKind] = useState<Kind>(start);
  const [prep, setPrep] = useState<Prep>("at");
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="prep-pyramid">
      <div>
        <h3 className="font-headline text-lg font-bold">Hình tháp at, on, in</h3>
        <p>Càng xuống dưới càng rộng: từ một điểm, đến một mặt hoặc một ngày, rồi một khoảng lớn. Em chạm vào từng tầng.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn thời gian hoặc nơi chốn">
        {(Object.keys(KIND_LABELS) as Kind[]).map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className={`min-h-11 rounded-xl px-4 font-bold text-cham ${k === kind ? "bg-hoi" : "bg-white"}`}>{KIND_LABELS[k]}</button>)}
      </div>
      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2">
        <div className="flex flex-col items-center gap-1.5" role="group" aria-label="Các tầng của hình tháp">
          {PREPS.map((x) => (
            <button key={x} type="button" aria-pressed={x === prep} onClick={() => setPrep(x)} className={`${WIDTH[x]} min-h-14 rounded-xl px-2 py-1.5 text-center text-cham ${x === prep ? "bg-hoi" : "bg-white"}`}>
              <span lang="en" className="block font-headline text-xl font-extrabold uppercase leading-tight">{x}</span>
              <span className="block text-sm font-semibold leading-tight">{IDEAS[kind][x].short}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 rounded-2xl bg-cham-2 p-4" aria-live="polite" data-testid="prep-detail">
          <div className="flex flex-wrap items-center gap-3">
            <PrepositionIcon kind={kind} prep={prep} />
            <p className="min-w-0 flex-[1_1_10rem]">{IDEAS[kind][prep].full}</p>
          </div>
          <ul className="flex flex-col gap-1">
            {PYRAMID[grade][kind][prep].map(([en, vi]) => (
              <li key={en} className="flex items-center justify-between gap-3">
                <span className="min-w-0"><span lang="en" className="font-headline text-lg font-semibold">{en}</span><br /><span className="text-sm text-[#D3DCEC]">{vi}</span></span>
                <SpeakButton text={en} touch />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div>
        <p className="font-headline font-semibold">Câu vè dễ nhớ</p>
        <p className="text-lua">{RHYMES[kind].map((l) => <span key={l} className="block">{l}</span>)}</p>
      </div>
    </div>
  );
}

export function Contrasts({ items, testId = "prep-contrasts" }: { items: Lab["contrasts"]; testId?: string }) {
  return (
    <div className="card p-4 sm:p-5" data-testid={testId}>
      <h3 className="font-headline font-semibold">Hai cách nói đều đúng, khác nhau ở đâu?</h3>
      <ul className="divide-y divide-ke">
        {items.map((c) => (
          <li key={c.a.en} className="py-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[c.a, c.b].map((s) => (
                <div key={s.en} className="flex flex-col gap-2">
                  {s.scene && <PrepositionScene scene={s.scene} />}
                  <div className="flex items-center justify-between gap-2">
                    <p className="min-w-0"><span lang="en" className="text-lg"><Marked text={s.en} /></span><br /><span className="text-ink-muted">{s.vi}</span></p>
                    <SpeakButton text={plain(s.en)} touch />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 font-semibold text-ngoc-dam">{c.tip}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DeadlineLine() {
  const [i, setI] = useState(2);
  const x = DEADLINES[i];
  return (
    <div className="card flex flex-col gap-4 p-4 sm:p-5" data-testid="prep-deadline">
      <div>
        <h3 className="font-headline font-semibold">Before, on, by, since, for trên trục thời gian</h3>
        <p className="text-ink-muted">Em chọn một cụm và xem những ngày được tô.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn cụm thời gian">
        {DEADLINES.map((d, k) => <button key={d.label} type="button" lang="en" aria-pressed={k === i} onClick={() => setI(k)} className={chip(k === i)}>{d.label}</button>)}
      </div>
      <ol lang="en" className="grid grid-cols-6 gap-1 text-center font-bold" aria-hidden>
        {WEEK.map((w) => <li key={w} className={`rounded-lg border-2 py-3 text-sm sm:text-base ${x.days.includes(w) ? "border-cham bg-lua text-cham" : "border-ke bg-white text-ink-muted"}`}>{w}</li>)}
      </ol>
      <div className="flex items-center justify-between gap-3" aria-live="polite">
        <p className="min-w-0"><span lang="en" className="text-lg font-semibold">{x.en}</span><br />{x.vi}<br /><span className="font-semibold text-ngoc-dam">{x.note}</span></p>
        <SpeakButton text={x.en} touch />
      </div>
    </div>
  );
}

export function Feedback({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return <p className={`rounded-2xl px-4 py-3 font-semibold ${ok ? "bg-success-container text-on-success-container" : "bg-warning-container text-on-warning-container"}`}>{ok ? "Đúng rồi! " : "Chưa đúng. "}{children}</p>;
}

function RoleFinder() {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<"noun" | "verb" | null>(null);
  const prompt = useRef<HTMLParagraphElement>(null);
  const x = ROLES[n];
  const next = () => { setN((n + 1) % ROLES.length); setPicked(null); prompt.current?.focus(); };
  return (
    <div className="card flex flex-col gap-4 p-4 sm:p-5" data-testid="prep-roles">
      <div>
        <h3 className="font-headline text-lg font-bold">Cụm giới từ nói rõ cho từ nào?</h3>
        <p className="text-sm text-ink-muted">Câu {n + 1}/{ROLES.length}. Xem phần màu cam rồi chọn. Phần này để luyện, không tính điểm.</p>
      </div>
      <p ref={prompt} tabIndex={-1} lang="en" className="text-lg outline-none"><Marked text={x.en} /></p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn câu trả lời">
        <button type="button" aria-pressed={picked === "noun"} onClick={() => setPicked("noun")} className={chip(picked === "noun")}>Danh từ: cái nào, ai?</button>
        <button type="button" aria-pressed={picked === "verb"} onClick={() => setPicked("verb")} className={chip(picked === "verb")}>Động từ: ở đâu, khi nào?</button>
      </div>
      <div aria-live="polite">{picked && <Feedback ok={picked === x.role}>{x.why}</Feedback>}</div>
      <button type="button" className="btn-ghost self-start" onClick={next}>{n === ROLES.length - 1 ? "Xem lại từ đầu" : "Câu tiếp theo"}</button>
    </div>
  );
}

const CHOICES: [Drill["answer"], string][] = [["at", "at"], ["on", "on"], ["in", "in"], ["none", "không cần"]];
function MixedDrill({ items }: { items: Drill[] }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<Drill["answer"] | null>(null);
  const prompt = useRef<HTMLParagraphElement>(null);
  const x = items[n];
  const resultBox = useRef<HTMLDivElement>(null);
  const result = picked && checkDrill(x, picked);
  // Chọn đúng thì các nút bị khóa nên phải chuyển tiêu điểm cho người dùng bàn phím
  const choose = (id: Drill["answer"]) => { setPicked(id); if (id === x.answer) resultBox.current?.focus(); };
  const last = n === items.length - 1;
  const full = x.en.replace("___ ", x.answer === "none" ? "" : `${x.answer} `);
  const next = () => { setN(last ? 0 : n + 1); setPicked(null); prompt.current?.focus(); };
  return (
    <div className="card flex flex-col gap-4 p-4 sm:p-5" data-testid="prep-drill">
      <div>
        <h3 className="font-headline text-lg font-bold">Luyện trộn at, on, in</h3>
        <p className="text-sm text-ink-muted">Câu {n + 1}/{items.length}. Thời gian và nơi chốn xen kẽ. Trong bài này, trước thứ và ngày luôn viết đủ on. Phần này để luyện, không tính điểm.</p>
      </div>
      <p ref={prompt} tabIndex={-1} lang="en" className="text-lg font-semibold outline-none">{result?.ok ? full : x.en.replace("___", "_____")}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn giới từ">
        {CHOICES.map(([id, label]) => <button key={id} type="button" lang={id === "none" ? "vi" : "en"} disabled={result?.ok} aria-pressed={picked === id} onClick={() => choose(id)} className={chip(picked === id)}>{label}</button>)}
      </div>
      <div ref={resultBox} tabIndex={-1} aria-live="polite" data-testid="drill-result" className="flex flex-col gap-3 outline-none">
        {result && !result.ok && x.answer !== "none" && <PrepositionIcon kind={x.kind} prep={x.answer} />}
        {result && <Feedback ok={result.ok}>{result.message}</Feedback>}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={result?.ok ? "btn-quest" : "btn-ghost"} onClick={next}>{last ? "Luyện lại từ đầu" : result?.ok ? "Câu tiếp theo" : "Bỏ qua"}</button>
        {result?.ok && <SpeakButton text={full} touch />}
      </div>
    </div>
  );
}
