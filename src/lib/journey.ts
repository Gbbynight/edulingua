/**
 * Hành trình "Bốn chặng lên đỉnh Mẫu Sơn" – quy tắc thuần, không phụ thuộc CSDL, có kiểm thử đơn vị.
 *
 * Xong chặng khi:
 *  1. Kiểm tra đầu vào: đã nộp bài đầu vào.
 *  2. Ôn câu sai: ôn đúng 30 câu đã làm sai trong Smart Review (lượt vừa xem đáp án không tính).
 *     Chưa có đủ 30 câu sai thì ôn đúng hết số câu đang có; đã xong thì không mở lại khi làm sai thêm. Đã thi mà không sai câu nào cũng là xong.
 *  3. Luyện kĩ năng: mỗi kĩ năng ít nhất một bài.
 *  4. Thi thử: nộp ít nhất một đề có làm bài.
 * Không chặng nào bị khóa: em làm theo thứ tự nào cũng được tính, kết quả có từ trước cũng được tính.
 */
import { PLACEMENT_SKILL_VI, type PlacementSkill } from "./placement";

export const REVIEW_GOAL = 30;
export const REVIEW_BATCH = 10;
export const JOURNEY_GRADES = [6, 7, 8, 9] as const;
export type JourneyGrade = (typeof JOURNEY_GRADES)[number];

/** Thứ tự ô kĩ năng trên trang và thứ tự gợi ý ở chặng 3. */
export const JOURNEY_SKILLS = ["LISTENING", "PRONUNCIATION", "VOCABULARY", "GRAMMAR", "READING", "WRITING"] as const satisfies readonly PlacementSkill[];

/** Nơi luyện từng kĩ năng, đúng khối đang chọn. */
export function skillHref(skill: PlacementSkill, grade: number): string {
  switch (skill) {
    case "LISTENING": return `/student/listening?lop=${grade}`;
    case "VOCABULARY": return `/student/vocab?grade=${grade}`;
    case "GRAMMAR": return `/student/grammar?grade=${grade}`;
    case "PRONUNCIATION": return `/student/hsg?grade=${grade}&type=PHAT_AM`;
    case "READING": return `/student/hsg?grade=${grade}&type=DOC`;
    case "WRITING": return `/student/hsg?grade=${grade}&type=VIET`;
  }
}

const isGrade = (g: unknown): g is JourneyGrade => JOURNEY_GRADES.includes(g as JourneyGrade);

/** Lớp em chọn lần trước nhớ trong cookie, kèm mã tài khoản để máy dùng chung không lấy lựa chọn của bạn khác. */
export const GRADE_COOKIE = "journey_grade";
export const gradeCookieValue = (userId: string, grade: number) => `${grade}.${userId}`;
/** Lớp mở sẵn: lớp đã chọn lần trước → lớp của em → lớp 6. */
export function initialGrade(cookie: string | undefined, userId: string, own: number | null): JourneyGrade {
  const [g, id] = (cookie ?? "").split(".");
  if (id === userId && isGrade(Number(g))) return Number(g) as JourneyGrade;
  return isGrade(own) ? own : 6;
}

export type JourneyInput = {
  placementDone: boolean;
  /** Số câu sai khác nhau đã ôn đúng. */
  reviewed: number;
  /** Số câu sai trong kho chưa ôn đúng lần nào. */
  unreviewed: number;
  /** Đã từng ôn đúng hết kho câu sai: chặng 2 xong hẳn, làm sai thêm cũng không mở lại. */
  reviewCleared?: boolean;
  /** Số câu ôn ngay được và ôn đúng thì tính thêm. */
  reviewableNow: number;
  practised: PlacementSkill[];
  examsSubmitted: number;
  grade: number;
};

export type JourneyStage = { n: 1 | 2 | 3 | 4; name: string; rule: string; state: string; done: boolean; current: boolean; href: string; /** 0–100, số thật. */ percent: number; /** Chữ trên lối vào chặng. */ action: string };
export type JourneyTask = { title: string; text: string; cta: string; href: string };
export type Journey = { stages: JourneyStage[]; doneCount: number; /** 0–3: chặng đang học; 4: đã lên đỉnh. */ at: number; task: JourneyTask };

const reviewSession = `/student/review/session?n=${REVIEW_BATCH}&tu=hanh-trinh`;
const joinVi = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} và ${xs.at(-1)}`);

export function buildJourney(i: JourneyInput): Journey {
  const goal = Math.min(REVIEW_GOAL, i.reviewed + i.unreviewed);
  const missing = JOURNEY_SKILLS.filter((s) => !i.practised.includes(s));
  const practised = JOURNEY_SKILLS.length - missing.length;
  const examHref = `/student/hsg?grade=${i.grade}&type=BO_DE`;
  const noMistakes = goal === 0;
  const done = [i.placementDone, i.reviewCleared || (noMistakes ? i.examsSubmitted > 0 : i.reviewed >= goal), missing.length === 0, i.examsSubmitted > 0];
  const firstOpen = done.indexOf(false);
  const at = firstOpen < 0 ? 4 : firstOpen;

  const reviewHref = noMistakes ? examHref : i.reviewableNow > 0 ? reviewSession : "/student/review";
  const skillTo = missing.length ? skillHref(missing[0], i.grade) : "/student/practice";
  const defs: (Omit<JourneyStage, "done" | "current" | "n"> & { again: string })[] = [
    { name: "Kiểm tra đầu vào", rule: "Làm xong bài đầu vào", state: "Khoảng 20 phút", href: "/student/placement", percent: 0, action: "Bắt đầu", again: "Xem kết quả" },
    { name: "Ôn câu sai", rule: noMistakes || goal === REVIEW_GOAL ? `Ôn đúng ${REVIEW_GOAL} câu đã làm sai` : `Ôn đúng ${goal} câu đã làm sai`, state: noMistakes ? "Chưa có câu sai" : `${i.reviewed}/${goal} câu`, href: reviewHref, percent: noMistakes ? 0 : Math.round((i.reviewed / goal) * 100), action: noMistakes ? "Làm một đề" : "Ôn câu sai", again: noMistakes ? "Làm một đề" : "Ôn tiếp" },
    { name: "Luyện kĩ năng", rule: "Luyện mỗi kĩ năng ít nhất một bài", state: `${practised}/${JOURNEY_SKILLS.length} kĩ năng`, href: skillTo, percent: Math.round((practised / JOURNEY_SKILLS.length) * 100), action: practised ? "Luyện tiếp" : "Luyện ngay", again: "Luyện tiếp" },
    { name: "Thi thử", rule: "Nộp một đề thi thử", state: "Chưa nộp đề", href: examHref, percent: 0, action: "Chọn đề", again: "Làm đề mới" },
  ];
  const stages = defs.map(({ again, ...d }, k): JourneyStage => ({ ...d, n: (k + 1) as JourneyStage["n"], done: done[k], current: k === at, state: done[k] ? "Đã xong" : d.state, percent: done[k] ? 100 : d.percent, action: done[k] ? again : d.action }));

  const tasks: (() => JourneyTask)[] = [
    () => ({ title: "Làm bài kiểm tra đầu vào", text: "Khoảng 20 phút. Làm xong, em biết mình nên luyện gì trước.", cta: "Bắt đầu chặng 1", href: "/student/placement" }),
    () =>
      noMistakes
        ? { title: "Làm một đề để bắt đầu", text: "Em chưa có câu sai nào để ôn. Câu làm sai trong đề sẽ tự vào kho.", cta: "Chọn đề", href: examHref }
        : i.reviewableNow === 0
          ? { title: "Ôn câu đã làm sai", text: "Câu vừa xem lời giải thì hôm sau ôn lại mới được tính. Em quay lại sau nhé.", cta: "Xem lịch ôn", href: reviewHref }
          : { title: `Ôn ${Math.min(REVIEW_BATCH, i.reviewableNow)} câu sai`, text: `Ôn đúng thêm ${goal - i.reviewed} câu là xong chặng 2. Câu vừa xem lời giải thì hôm sau ôn mới tính.`, cta: "Vào chặng 2", href: reviewHref },
    () => ({ title: `Luyện một bài ${PLACEMENT_SKILL_VI[missing[0]]}`, text: `Còn ${missing.length > 3 ? `${missing.length} kĩ năng` : joinVi(missing.map((s) => PLACEMENT_SKILL_VI[s]))} nữa là xong chặng 3.`, cta: practised ? "Tiếp tục chặng 3" : "Vào chặng 3", href: skillTo }),
    () => ({ title: "Thi thử một đề", text: "Nộp bài là em lên tới đỉnh Mẫu Sơn.", cta: "Vào chặng 4", href: examHref }),
    () => ({ title: "Em đã lên tới đỉnh!", text: "Giỏi lắm. Em thử sức với một đề mới nhé.", cta: "Chọn đề mới", href: examHref }),
  ];
  return { stages, doneCount: done.filter(Boolean).length, at, task: tasks[at]() };
}
