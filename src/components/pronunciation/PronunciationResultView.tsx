"use client";
import { useState } from "react";
import { CheckCircle2, Mic } from "lucide-react";
import { phonemeLevel, phonemeTip, wordLevel, type PronunciationResult, type WordResult } from "@/lib/pronunciation";
import { SpeakButton } from "@/components/student/SpeakButton";

export const LEVEL_CLS = {
  good: "text-emerald-600",
  fair: "text-amber-600",
  poor: "text-red-600",
  missing: "text-slate-400 line-through",
} as const;
const LEVEL_BG = { good: "bg-emerald-50 border-emerald-200", fair: "bg-amber-50 border-amber-200", poor: "bg-red-50 border-red-200" } as const;

/** Ghép kết quả từng từ (bỏ từ đọc thừa) với danh sách từ đích. */
export function alignWords(result: PronunciationResult, words: string[]): (WordResult | null)[] {
  const list = result.words.filter((w) => w.errorType !== "Insertion");
  return words.map((_, i) => list[i] ?? null);
}

export function ScoreRing({ value, size = "lg" }: { value: number; size?: "lg" | "sm" }) {
  const cls = value >= 80 ? "border-emerald-400 text-emerald-600" : value >= 60 ? "border-amber-400 text-amber-600" : "border-red-400 text-red-600";
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-full border-4 font-mono font-bold ${cls} ${size === "lg" ? "h-20 w-20 text-2xl" : "h-11 w-11 border-[3px] text-xs"}`} data-testid="score-ring">
      {value}%
    </div>
  );
}

type Props = { result: PronunciationResult; words: string[]; accent: "en-GB" | "en-US"; onPracticeWord?: (i: number) => void };

export function PronunciationResultView({ result, words, accent, onPracticeWord }: Props) {
  const aligned = alignWords(result, words);
  const [picked, setPicked] = useState<number | null>(words.length === 1 ? 0 : null);
  const w = picked !== null ? aligned[picked] : null;
  return (
    <div className="flex flex-col gap-3" data-testid="ra-result">
      <div className="flex items-center gap-4">
        <ScoreRing value={result.overall.pron} />
        <ul className="grid flex-1 grid-cols-3 gap-2 text-center text-xs">
          {([["Chính xác", result.overall.accuracy], ["Trôi chảy", result.overall.fluency], ["Đầy đủ", result.overall.completeness]] as const).map(([k, v]) => (
            <li key={k} className="rounded-xl bg-slate-50 p-2"><p className="font-mono text-lg font-bold">{v}</p><p className="text-ink-muted">{k}</p></li>
          ))}
        </ul>
      </div>
      {words.length > 1 && (
        <>
          <p className="text-xl font-extrabold leading-relaxed" lang="en" data-testid="result-words">
            {words.map((t, i) => {
              const a = aligned[i];
              const lv = a ? wordLevel(a) : "missing";
              return (
                <button key={i} type="button" onClick={() => setPicked(i)} data-level={lv}
                  className={`mr-1.5 rounded px-0.5 underline-offset-4 hover:underline ${LEVEL_CLS[lv]} ${picked === i ? "bg-slate-100" : ""}`}>
                  {t}
                </button>
              );
            })}
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
            <span className="text-emerald-600">● Tốt</span><span className="text-amber-600">● Khá</span><span className="text-red-600">● Cần sửa</span><span className="text-slate-400">● Bỏ sót</span>
            <span>— chạm vào từ để xem từng âm</span>
          </p>
        </>
      )}
      {w && picked !== null && (
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-3" data-testid="phoneme-table">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-headline text-lg font-extrabold" lang="en">
              {words[picked]} <span className={`text-sm font-semibold ${LEVEL_CLS[wordLevel(w)]}`}>{w.errorType === "Omission" ? "bỏ sót" : `${w.accuracy}%`}</span>
            </p>
            <div className="flex gap-1.5">
              <SpeakButton text={words[picked]} accent={accent} />
              <SpeakButton text={words[picked]} accent={accent} rate={0.7} />
              {onPracticeWord && words.length > 1 && (
                <button type="button" onClick={() => onPracticeWord(picked)} className="inline-flex h-8 items-center gap-1 rounded-lg bg-orange-50 px-2 text-[11px] font-bold text-accent-orange">
                  <Mic className="h-3.5 w-3.5" aria-hidden /> Luyện riêng từ này
                </button>
              )}
            </div>
          </div>
          {w.syllables && w.syllables.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5" data-testid="syllables">
              <span className="text-xs font-bold text-ink-muted">Âm tiết:</span>
              {w.syllables.map((y, i) => {
                const lv = phonemeLevel(y.accuracy);
                return (
                  <span key={i} className={`rounded-lg border px-2 py-0.5 text-sm ${LEVEL_BG[lv]}`}>
                    <span className="ipa">{y.grapheme ?? y.syllable}</span> <span className={`font-mono text-xs font-bold ${LEVEL_CLS[lv]}`}>{y.accuracy}%</span>
                  </span>
                );
              })}
            </div>
          )}
          {w.phonemes.length ? (
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-ink-muted"><tr><th className="py-1">Âm</th><th>Chính xác</th><th>Cách sửa (khẩu hình)</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {w.phonemes.map((p, i) => {
                  const lv = phonemeLevel(p.accuracy);
                  return (
                    <tr key={i}>
                      <td className="ipa py-1.5 text-lg">/{p.phoneme}/</td>
                      <td className={`font-mono font-bold ${LEVEL_CLS[lv]}`}>{p.accuracy}%</td>
                      <td className="text-xs text-ink-muted">
                        {lv === "good" ? <span className="inline-flex items-center gap-1 text-emerald-600"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Tốt</span> : (phonemeTip(p.phoneme) ?? "Nghe mẫu chậm và bắt chước khẩu hình.")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p className="text-xs text-ink-muted">{w.errorType === "Omission" ? "Em đã bỏ sót từ này." : "Không có chi tiết từng âm."}</p>
          )}
        </div>
      )}
    </div>
  );
}
