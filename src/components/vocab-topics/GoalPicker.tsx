"use client";
import { useRouter } from "next/navigation";
import { VOCAB_GOAL_COOKIE, VOCAB_GOALS } from "@/lib/vocab-topics";

const saveGoal = (g: number) => { document.cookie = `${VOCAB_GOAL_COOKIE}=${g}; path=/; max-age=31536000; samesite=lax`; };

/** Mục tiêu số nhóm từ mới mỗi ngày. Lựa chọn nhớ bằng cookie trên thiết bị; số đã học lấy từ nhật ký học tập. */
export function GoalPicker({ goal, done, words }: { goal: number; done: number; words: number }) {
  const router = useRouter();
  const choose = (g: number) => {
    saveGoal(g);
    router.refresh();
  };
  return (
    <section aria-labelledby="muc-tieu" className="card flex flex-col gap-3 p-4 sm:p-5" data-testid="vocab-goal">
      <div>
        <h2 id="muc-tieu" className="font-headline text-lg font-bold">Hôm nay: {done}/{goal} nhóm từ mới</h2>
        <p className="text-sm text-ink-muted">{done >= goal ? `Em đã đạt mục tiêu với ${words} từ mới. Giờ chỉ cần ôn nhóm đến hạn.` : "Học đủ mục tiêu rồi dừng, để dành sức cho việc ôn."}</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Mục tiêu mỗi ngày">
        {VOCAB_GOALS.map((g) => (
          <button key={g} type="button" aria-pressed={g === goal} onClick={() => choose(g)} className={`min-h-11 rounded-2xl border-2 px-4 text-sm font-bold ${g === goal ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>{g} nhóm mỗi ngày{g === 1 && " (nên chọn)"}</button>
        ))}
      </div>
    </section>
  );
}
