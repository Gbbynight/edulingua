"use client";
import { useRef, useState } from "react";
import { AGREEMENT, describeWord, ENDS, finderSentence, FINDERS, STARTS, type Choice, type End, type Start } from "@/lib/agreement";
import { checkNoun, FRONTS, NOUNS, type Front, type Noun } from "@/lib/noun-check";
import { FORM_TABLES, type FormTable } from "@/lib/sentence-forms";
import { SpeakButton } from "@/components/student/SpeakButton";
import { chip, Contrasts, Feedback } from "./PrepositionLab";
import { RelativeSteps } from "./RelativeSteps";
import { SentencePuzzle } from "./SentencePuzzle";

/** Phần đầu mục Lý thuyết: ghép everyone, nobody và kiểm tra danh từ (lớp 7), tìm từ quyết định động từ (lớp 9), hai câu hỏi chọn từ nối (lớp 9), đổi dạng câu (lớp 6, 8, 9), cặp đối chiếu. */
export function AgreementLab({ id }: { id: string }) {
  const lab = AGREEMENT[id];
  return (
    <>
      {lab.maker && <WordMaker />}
      {lab.finder && <SubjectFinder />}
      {lab.checker && <NounChecker />}
      {lab.steps && <RelativeSteps />}
      {FORM_TABLES[id] && <FormSwitch table={FORM_TABLES[id]} />}
      {lab.contrasts && <Contrasts items={lab.contrasts} testId="agreement-contrasts" />}
    </>
  );
}

/** Phần cuối mục Lý thuyết: luyện trộn và ghép câu. */
export function AgreementPractice({ id }: { id: string }) {
  const lab = AGREEMENT[id];
  return (
    <>
      <ChoiceDrill {...lab.drill} />
      <SentencePuzzle puzzles={lab.puzzles} title="Ghép câu" />
    </>
  );
}

function WordMaker() {
  const [start, setStart] = useState<Start>("every");
  const [end, setEnd] = useState<End>("one");
  const x = describeWord(start, end);
  const button = (on: boolean) => `min-h-14 rounded-xl px-2 py-1.5 text-center text-cham ${on ? "bg-hoi" : "bg-white"}`;
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="word-maker">
      <div>
        <h3 className="font-headline text-lg font-bold">Ghép 7 mảnh, được 12 từ</h3>
        <p>Em chọn một nửa đầu và một nửa sau.</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Nửa đầu">
        {STARTS.map(([id, vi]) => <button key={id} type="button" aria-pressed={id === start} onClick={() => setStart(id)} className={button(id === start)}><span lang="en" className="block font-headline text-xl font-bold leading-tight">{id}-</span><span className="text-sm font-semibold">{vi}</span></button>)}
      </div>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Nửa sau">
        {ENDS.map(([id, vi]) => <button key={id} type="button" aria-pressed={id === end} onClick={() => setEnd(id)} className={button(id === end)}><span lang="en" className="block font-headline text-xl font-bold leading-tight">-{id}</span><span className="text-sm font-semibold">{vi}</span></button>)}
      </div>
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-cham-2 p-4" aria-live="polite" data-testid="word-made">
        <p className="min-w-0">
          <span lang="en" className="font-headline text-2xl font-bold text-lua">{x.word}</span>: {x.vi}<br />
          <span lang="en" className="text-lg font-semibold">{x.sentence}</span><br />
          <span className="text-[#D3DCEC]">{x.sentenceVi}</span>
        </p>
        <SpeakButton text={x.sentence} touch />
      </div>
      <p className="font-semibold text-lua">Cả 12 từ đều đi với động từ số ít: is, was, has, likes.</p>
    </div>
  );
}

function NounChecker() {
  const [front, setFront] = useState<Front>("");
  const [noun, setNoun] = useState<Noun>("book");
  const [plural, setPlural] = useState(false);
  const x = checkNoun(front, noun, plural);
  const button = (on: boolean) => `min-h-12 rounded-xl px-2 py-1.5 text-center text-lg font-bold text-cham ${on ? "bg-hoi" : "bg-white"}`;
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="noun-checker">
      <div>
        <h3 className="font-headline text-lg font-bold">Nhìn trước, ngó sau</h3>
        <p>Em chọn từ đứng trước, danh từ và đuôi, rồi xem câu đã đúng chưa.</p>
      </div>
      <div className="flex flex-col gap-2">
        <p className="font-semibold" id="nc-noun">Danh từ</p>
        <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="nc-noun">
          {(Object.keys(NOUNS) as Noun[]).map((n) => <button key={n} type="button" aria-pressed={n === noun} onClick={() => setNoun(n)} className={button(n === noun)}><span lang="en">{n}</span><span className="block text-sm font-semibold">{NOUNS[n].vi}</span></button>)}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="font-semibold" id="nc-front">Nhìn trước</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6" role="group" aria-labelledby="nc-front">
          {FRONTS.map((f) => <button key={f} type="button" lang={f ? "en" : "vi"} aria-pressed={f === front} onClick={() => setFront(f)} className={button(f === front)}>{f || "trống"}</button>)}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="font-semibold" id="nc-end">Ngó sau</p>
        <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="nc-end">
          {[false, true].map((v) => <button key={String(v)} type="button" aria-pressed={v === plural} onClick={() => setPlural(v)} className={button(v === plural)}>{v ? "có -s" : "không có -s"}</button>)}
        </div>
      </div>
      <div aria-live="polite" data-testid="noun-verdict" className="flex flex-col gap-3">
        <div className="flex min-h-12 items-center justify-between gap-3">
          <p lang="en" className="font-headline text-2xl font-bold text-lua">{x.sentence}</p>
          {x.ok && <SpeakButton text={x.sentence} touch />}
        </div>
        <Feedback ok={x.ok}>{x.why}</Feedback>
      </div>
    </div>
  );
}

function FormSwitch({ table }: { table: FormTable }) {
  const [n, setN] = useState(0);
  const [kind, setKind] = useState(0);
  const x = table.views[n];
  const [en, vi, why] = x.forms[kind];
  const button = (on: boolean) => `min-h-12 rounded-xl px-3 py-1.5 text-center font-bold text-cham ${on ? "bg-hoi" : "bg-white"}`;
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="form-switch">
      <div>
        <h3 className="font-headline text-lg font-bold">{table.title}</h3>
        <p>{table.note}</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={table.pick}>
        {table.views.map((v, i) => <button key={v.name} type="button" aria-pressed={i === n} onClick={() => setN(i)} className={button(i === n)}>{v.name.startsWith("mượn ") && "mượn "}<span lang="en">{v.name.replace("mượn ", "")}</span></button>)}
      </div>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Dạng câu">
        {table.kinds.map((label, i) => <button key={label} type="button" aria-pressed={i === kind} onClick={() => setKind(i)} className={button(i === kind)}>{label}</button>)}
      </div>
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-cham-2 p-4" aria-live="polite" data-testid="form-view">
        <p className="min-w-0">
          <span lang="en" className="text-xl font-semibold">{en.split("*").map((t, i) => (i % 2 ? <b key={i} className="text-lua underline">{t}</b> : t))}</span><br />
          <span className="text-[#D3DCEC]">{vi}</span><br />
          <span className="font-semibold">{why ?? x.why}</span>
        </p>
        <SpeakButton text={en.replaceAll("*", "")} touch />
      </div>
    </div>
  );
}

function SubjectFinder() {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const prompt = useRef<HTMLParagraphElement>(null);
  const resultBox = useRef<HTMLDivElement>(null);
  const x = FINDERS[n];
  const ok = picked === x.main;
  const last = n === FINDERS.length - 1;
  const choose = (i: number) => { setPicked(i); if (i === x.main) resultBox.current?.focus(); };
  const next = () => { setN(last ? 0 : n + 1); setPicked(null); prompt.current?.focus(); };
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="subject-finder">
      <div>
        <h3 className="font-headline text-lg font-bold">Từ nào quyết định động từ?</h3>
        <p>Câu {n + 1}/{FINDERS.length}. Chủ ngữ được cắt thành hai phần. Em chạm vào phần quyết định động từ.</p>
      </div>
      <p ref={prompt} tabIndex={-1} lang="en" className="text-lg font-semibold outline-none">{x.parts.join(" ")} <span className="text-lua">{ok ? x.verbs[0] : `(${[...x.verbs].sort().join(" / ")})`}</span> {x.rest}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Các phần của chủ ngữ">
        {x.parts.map((t, i) => <button key={t} type="button" lang="en" disabled={ok} aria-pressed={picked === i} onClick={() => choose(i)} className={`min-h-12 rounded-xl px-4 text-lg font-bold text-cham ${picked === i ? "bg-hoi" : "bg-white"} ${ok && i > x.main ? "line-through opacity-60" : ""}`}>{t}</button>)}
      </div>
      <div ref={resultBox} tabIndex={-1} aria-live="polite" data-testid="finder-result" className="outline-none">{picked !== null && <Feedback ok={ok}>{x.why}</Feedback>}</div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={ok ? "btn-quest" : "btn-ghost"} onClick={next}>{last ? "Xem lại từ đầu" : ok ? "Câu tiếp theo" : "Bỏ qua"}</button>
        {ok && <SpeakButton text={finderSentence(x)} touch />}
      </div>
    </div>
  );
}

function ChoiceDrill({ title, note, items }: { title: string; note: string; items: Choice[] }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const prompt = useRef<HTMLParagraphElement>(null);
  const resultBox = useRef<HTMLDivElement>(null);
  const x = items[n];
  const ok = picked === x.answer;
  const last = n === items.length - 1;
  const full = x.en.replace("___", x.answer);
  const choose = (o: string) => { setPicked(o); if (o === x.answer) resultBox.current?.focus(); };
  const next = () => { setN(last ? 0 : n + 1); setPicked(null); prompt.current?.focus(); };
  const label: Record<string, string> = { ",": "dấu phẩy ,", ";": "dấu chấm phẩy ;" };
  return (
    <div className="card flex flex-col gap-4 p-4 sm:p-5" data-testid="choice-drill">
      <div>
        <h3 className="font-headline text-lg font-bold">{title}</h3>
        <p className="text-sm text-ink-muted">Câu {n + 1}/{items.length}. {note} Phần này để luyện, không tính điểm.</p>
      </div>
      <p ref={prompt} tabIndex={-1} className="text-lg font-semibold outline-none">{x.vi ? <>{x.vi}{ok && <>: <span lang="en">{full}</span></>}</> : <span lang="en">{ok ? full : x.en.replace("___", x.answer in label ? " ___" : "_____")}</span>}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn câu trả lời">
        {x.options.map((o) => <button key={o} type="button" lang={o in label ? "vi" : "en"} disabled={ok} aria-pressed={picked === o} onClick={() => choose(o)} className={chip(picked === o)}>{label[o] ?? o}</button>)}
      </div>
      <div ref={resultBox} tabIndex={-1} aria-live="polite" data-testid="choice-result" className="outline-none">{picked && <Feedback ok={ok}>{x.why}</Feedback>}</div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={ok ? "btn-quest" : "btn-ghost"} onClick={next}>{last ? "Luyện lại từ đầu" : ok ? "Câu tiếp theo" : "Bỏ qua"}</button>
        {ok && <SpeakButton text={full} touch />}
      </div>
    </div>
  );
}
