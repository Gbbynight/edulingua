"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Headphones, LayoutGrid, Languages, PenLine, Volume2, type LucideIcon } from "lucide-react";
import type { PlacementSkill } from "@/lib/placement";
import { GRADE_COOKIE, gradeCookieValue, initialGrade, JOURNEY_GRADES, JOURNEY_SKILLS, skillHref, type JourneyGrade } from "@/lib/journey";

/** Màu từng kĩ năng theo màu dạng bài ở trang Ôn luyện (lib/exam-category); chữ trắng tương phản ≥ 4,5:1. */
const LOOK: Record<PlacementSkill, { name: string; Icon: LucideIcon; bg: string; ink: string }> = {
  LISTENING: { name: "Nghe", Icon: Headphones, bg: "bg-[#a21caf]", ink: "text-[#a21caf]" },
  PRONUNCIATION: { name: "Phát âm", Icon: Volume2, bg: "bg-[#6d28d9]", ink: "text-[#6d28d9]" },
  VOCABULARY: { name: "Từ vựng", Icon: Languages, bg: "bg-[#be123c]", ink: "text-[#be123c]" },
  GRAMMAR: { name: "Ngữ pháp", Icon: LayoutGrid, bg: "bg-[#0369a1]", ink: "text-[#0369a1]" },
  READING: { name: "Đọc hiểu", Icon: BookOpen, bg: "bg-[#047857]", ink: "text-[#047857]" },
  WRITING: { name: "Viết câu", Icon: PenLine, bg: "bg-[#a8480a]", ink: "text-[#a8480a]" },
};

function rememberGrade(userId: string, grade: JourneyGrade) {
  document.cookie = `${GRADE_COOKIE}=${gradeCookieValue(userId, grade)}; path=/student; max-age=31536000; samesite=lax`;
}

/** Chọn lớp rồi vào đúng bài luyện của lớp đó. Đổi lớp không đổi phần trăm: đó là năng lực chung của em. */
export function SkillPicker({ userId, grade: first, percent }: { userId: string; grade: JourneyGrade; percent: Partial<Record<PlacementSkill, number>> }) {
  const [grade, setGrade] = useState(first);
  // Bấm Quay lại: trình duyệt dùng lại trang đã tải nên `first` có thể cũ hơn lựa chọn vừa nhớ
  useEffect(() => {
    const saved = document.cookie.split("; ").find((c) => c.startsWith(`${GRADE_COOKIE}=`))?.slice(GRADE_COOKIE.length + 1);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc một lần sau khi trang đã hydrate
    setGrade(initialGrade(saved, userId, first));
  }, [userId, first]);
  function pick(g: JourneyGrade) {
    setGrade(g);
    rememberGrade(userId, g);
  }
  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-labelledby="pick-grade" className="flex flex-wrap items-center gap-2" data-testid="journey-grades">
        <span id="pick-grade" className="w-full text-base font-bold md:mr-1 md:w-auto">Luyện bài của</span>
        {JOURNEY_GRADES.map((g) => (
          <button key={g} type="button" aria-pressed={g === grade} onClick={() => pick(g)} className={`min-h-11 flex-1 whitespace-nowrap rounded-2xl border-2 px-1 text-[15px] font-bold md:flex-none md:px-5 md:text-base ${g === grade ? "border-cham bg-cham text-white" : "border-[#c9d3e3] bg-white text-cham"}`}>
            Lớp {g}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4" data-testid="journey-skills">
        {JOURNEY_SKILLS.map((s) => {
          const { name, Icon, bg, ink } = LOOK[s];
          const pct = percent[s];
          return (
            <li key={s}>
              <Link href={skillHref(s, grade)} prefetch={false} className={`hover-lift flex h-full flex-col gap-2.5 rounded-3xl p-4 text-white lg:flex-row lg:items-center lg:gap-4 lg:p-5 ${bg}`} data-testid={`skill-${s}`}>
                <span className="flex items-center justify-between lg:contents">
                  <Icon className="h-9 w-9 shrink-0 lg:h-12 lg:w-12" strokeWidth={1.8} aria-hidden />
                  <span className={`rounded-full bg-white px-3 py-1 text-sm font-bold lg:order-last lg:px-4 lg:py-2 lg:text-[15px] ${ink}`}>Luyện</span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className="font-headline text-lg font-semibold lg:text-xl">{name}</span>
                  {pct !== undefined && (
                    <span className="flex items-center gap-2" data-testid={`percent-${s}`}>
                      <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/30" aria-hidden><span className="block h-full rounded-full bg-white" style={{ width: `${pct}%` }} /></span>
                      <span className="text-sm font-bold tabular"><span className="sr-only">Đúng </span>{pct}%</span>
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
