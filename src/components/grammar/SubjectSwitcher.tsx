"use client";
import { useState } from "react";

const SUBJECTS = ["I", "You", "We", "They", "He", "She", "Lan"];
const SINGULAR = new Set(["He", "She", "Lan"]);

/** Đổi chủ ngữ để thấy động từ thay đổi ở câu khẳng định, phủ định và câu hỏi. */
export function SubjectSwitcher() {
  const [s, setS] = useState("He");
  const third = SINGULAR.has(s);
  const mid = s === "I" || s === "Lan" ? s : s.toLowerCase();
  const b = "text-lua";
  return (
    <div className="rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="subject-switcher">
      <p>Đổi chủ ngữ và xem động từ thay đổi thế nào:</p>
      <div className="my-3 flex flex-wrap gap-2">
        {SUBJECTS.map((x) => <button key={x} type="button" aria-pressed={x === s} onClick={() => setS(x)} className={`min-h-11 rounded-xl px-4 font-bold text-cham ${x === s ? "bg-hoi" : "bg-white"}`}>{x}</button>)}
      </div>
      <dl aria-live="polite" lang="en" className="flex flex-col gap-2 font-headline text-xl font-semibold">
        <div><dt lang="vi" className="font-body text-sm font-normal text-[#D3DCEC]">Khẳng định</dt><dd>{s} <span className={b}>{third ? "plays" : "play"}</span> chess.</dd></div>
        <div><dt lang="vi" className="font-body text-sm font-normal text-[#D3DCEC]">Phủ định</dt><dd>{s} <span className={b}>{third ? "doesn't" : "don't"} play</span> chess.</dd></div>
        <div><dt lang="vi" className="font-body text-sm font-normal text-[#D3DCEC]">Câu hỏi</dt><dd><span className={b}>{third ? "Does" : "Do"}</span> {mid} <span className={b}>play</span> chess?</dd></div>
      </dl>
    </div>
  );
}
