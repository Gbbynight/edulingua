"use client";
/**
 * Học sinh làm một CHẶNG của bài kiểm tra đầu vào (trang dựng lại thành phần này khi sang chặng mới). Câu trả lời đang làm lưu tạm trên máy (localStorage) để không mất khi tải lại.
 * Chấm ở máy chủ. Máy không phát được bài nghe → em đánh dấu bỏ qua, phần Nghe không tính điểm.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { PLACEMENT_SKILLS, PLACEMENT_SKILL_VI, type PlacementSkill, type PublicPlacementGroup, type PublicPlacementItem } from "@/lib/placement";
import { ListeningPlayer } from "@/components/student/ListeningPlayer";
import { MarkedText } from "@/components/ui/MarkedText";
import { placementDraftKey } from "@/lib/local-drafts";

type Answer = string | number | null;
type Props = { id: string; groups: PublicPlacementGroup[]; items: PublicPlacementItem[]; listenCounts: Record<string, number>; ownerId: string; stage: number; listeningOff: boolean };

function load(key: string): { answers: Record<string, Answer>; skipListening: boolean } {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "null");
    return v && typeof v === "object" ? { answers: v.answers ?? {}, skipListening: Boolean(v.skipListening) } : { answers: {}, skipListening: false };
  } catch {
    return { answers: {}, skipListening: false };
  }
}
function save(key: string, v: { answers: Record<string, Answer>; skipListening: boolean }) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* bỏ qua: bộ nhớ đầy hoặc chế độ riêng tư */
  }
}

export function PlacementPlayer({ id, groups, items, listenCounts, ownerId, stage, listeningOff }: Props) {
  const draftKey = placementDraftKey(ownerId, id);
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [skipListening, setSkipListening] = useState(listeningOff);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const started = useRef(0);

  useEffect(() => {
    started.current = Date.now();
    const d = load(draftKey);
    // Khôi phục bài làm dở trên máy (chỉ có sau khi hydrate)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnswers(d.answers);
    setSkipListening(listeningOff || d.skipListening);
  }, [draftKey, listeningOff]);

  function setA(qid: string, v: Answer) {
    setAnswers((p) => {
      const n = { ...p, [qid]: v };
      save(draftKey, { answers: n, skipListening });
      return n;
    });
  }
  function toggleSkip(v: boolean) {
    setSkipListening(v);
    save(draftKey, { answers, skipListening: v });
  }

  // Thứ tự phần: theo kỹ năng; trong mỗi phần, câu cùng nhóm (bài đọc/bài nghe) đi liền nhau
  const sections = useMemo(
    () =>
      PLACEMENT_SKILLS.map((skill) => {
        const its = items.filter((i) => i.skill === skill);
        const gids = [...new Set(its.map((i) => i.groupId).filter(Boolean))] as string[];
        return { skill, items: its, groups: gids.map((g) => groups.find((x) => x.id === g)).filter(Boolean) as PublicPlacementGroup[] };
      }).filter((s) => s.items.length),
    [items, groups],
  );
  const counted = items.filter((i) => !(skipListening && i.skill === "LISTENING"));
  const done = counted.filter((i) => answers[i.id] !== undefined && answers[i.id] !== null && answers[i.id] !== "").length;

  async function submit() {
    setBusy(true);
    setErr(null);
    try {
      await apiFetch(`/api/v1/placement/${id}/submit`, {
        method: "POST",
        json: { stage, answers, skipped: skipListening ? (["LISTENING"] as PlacementSkill[]) : [], durationSeconds: Math.min(6 * 3600, Math.round((Date.now() - started.current) / 1000)) },
      });
      try {
        localStorage.removeItem(draftKey);
      } catch {
        /* bỏ qua */
      }
      window.scrollTo({ top: 0 });
      router.refresh();
    } catch (e) {
      setErr(e instanceof ClientApiError ? e.message : "Chưa nộp được bài. Em kiểm tra mạng rồi bấm nộp lại nhé – bài làm vẫn được giữ trên máy.");
      setBusy(false);
    }
  }

  let n = 0;
  return (
    <div className="flex flex-col gap-5">
      <div className="sticky top-14 z-20 -mx-4 border-b border-slate-200 bg-white/95 px-4 py-2 sm:mx-0 sm:rounded-2xl sm:border lg:top-16">
        <div className="flex items-center justify-between text-xs font-bold">
          <span data-testid="placement-stage">Chặng {stage} · Đã trả lời {done}/{counted.length}</span>
          <span className="hidden text-ink-muted sm:inline">Bài làm được lưu tạm trên máy</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuemin={0} aria-valuemax={counted.length} aria-valuenow={done} aria-label="Tiến độ làm bài">
          <div className="h-full rounded-full bg-aurora-teal" style={{ width: `${counted.length ? (done / counted.length) * 100 : 0}%` }} />
        </div>
      </div>

      {sections.map((sec) => (
        <section key={sec.skill} className="flex flex-col gap-3" aria-labelledby={`sec-${sec.skill}`} data-testid={`section-${sec.skill}`}>
          <h2 id={`sec-${sec.skill}`} className="font-headline text-lg font-bold">{PLACEMENT_SKILL_VI[sec.skill]}</h2>
          {sec.skill === "LISTENING" && listeningOff && <p className="rounded-2xl bg-amber-50 p-3 text-sm font-semibold text-amber-900" data-testid="listening-off">Em đã chọn bỏ qua phần Nghe cho cả bài, nên phần này không tính điểm.</p>}
          {sec.skill === "LISTENING" && !listeningOff && (
            <label className="flex items-start gap-2 rounded-2xl bg-amber-50 p-3 text-xs font-semibold text-amber-900">
              <input type="checkbox" className="mt-0.5 h-4 w-4" checked={skipListening} onChange={(e) => toggleSkip(e.target.checked)} data-testid="skip-listening" />
              Máy em không phát được bài nghe (không có tiếng / không có giọng tiếng Anh) – bỏ qua phần Nghe của cả bài, phần này sẽ không tính điểm.
            </label>
          )}
          {!(sec.skill === "LISTENING" && listeningOff) && sec.groups.map((g) => (
            <div key={g.id} className="card flex flex-col gap-2 p-4">
              <p className="font-bold">{g.title}</p>
              <p className="text-sm text-ink-muted">{g.instructions}</p>
              {g.passage && <div className="whitespace-pre-line rounded-2xl bg-slate-50 p-3 text-[15px] leading-relaxed"><MarkedText text={g.passage} /></div>}
              {g.isListening && !skipListening && <ListeningPlayer attemptId={id} groupId={g.id} maxPlays={g.maxPlays} initialPlays={listenCounts[g.id] ?? 0} hasAudioFile={g.hasAudioFile} endpoint={`/api/v1/placement/${id}/listen`} />}
            </div>
          ))}
          {!(sec.skill === "LISTENING" && skipListening) && (
            <ol className="flex flex-col gap-3">
              {sec.items.map((q) => {
                n++;
                return (
                  <li key={q.id} className="card p-4" data-testid={`pq-${q.id}`}>
                    <p className="mb-2 whitespace-pre-line text-sm font-semibold"><span className="mr-1 text-aurora-blue">Câu {n}.</span><MarkedText text={q.prompt} /></p>
                    {q.kind === "MCQ" ? (
                      <div className="grid gap-2 sm:grid-cols-2" role="radiogroup">
                        {(q.options ?? []).map((o, k) => (
                          <label key={k} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2 text-sm ${answers[q.id] === k ? "border-aurora-blue bg-blue-50 font-bold" : "border-slate-200"}`}>
                            <input type="radio" name={q.id} checked={answers[q.id] === k} onChange={() => setA(q.id, k)} className="h-4 w-4 accent-aurora-blue" />
                            <MarkedText text={o} />
                          </label>
                        ))}
                      </div>
                    ) : (
                      <input className="field" value={typeof answers[q.id] === "string" ? (answers[q.id] as string) : ""} onChange={(e) => setA(q.id, e.target.value)} maxLength={300} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="Nhập câu trả lời" aria-label={`Câu trả lời câu ${n}`} />
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      ))}

      {err && <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">{err}</p>}
      <button type="button" className="btn-primary self-stretch sm:self-end" onClick={submit} disabled={busy || done === 0} data-testid="placement-submit">
        <Send className="h-4 w-4" aria-hidden /> {busy ? "Đang nộp…" : done < counted.length ? `Nộp chặng ${stage} (còn ${counted.length - done} câu trống)` : `Nộp chặng ${stage}`}
      </button>
    </div>
  );
}
