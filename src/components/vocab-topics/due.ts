import type { VocabSchedule } from "@/lib/vocab-topics";

export const viDate = (iso: string) => iso.slice(0, 10).split("-").reverse().slice(0, 2).join("/");
export const dueText = (s: VocabSchedule, today: string) =>
  s.due === null ? "Em đã ôn đủ 5 lần." : s.due <= today ? "Đến hạn ôn." : `Ôn lại ngày ${viDate(s.due)}.`;
