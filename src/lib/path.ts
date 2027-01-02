/**
 * Lộ trình học cá nhân (v0.10.1) – quy tắc minh bạch, KHÔNG dùng AI.
 * Thuần, không phụ thuộc CSDL, có kiểm thử đơn vị.
 *
 * 1. Năng lực hiện tại mỗi kỹ năng = (câu đúng ở bài đầu vào + câu đúng gần đây) / (tổng câu tương ứng).
 *    Mọi con số hiển thị đều đếm từ câu trả lời thật; không có dữ liệu → không có số.
 * 2. Đề xuất theo thứ tự ưu tiên, mỗi đề xuất có LÝ DO ghi rõ số liệu dựa vào.
 * 3. Nhiệm vụ hôm nay = 3 đề xuất đầu; đánh dấu "đã làm" theo hoạt động thật trong ngày.
 */
import { BAND_VI, PLACEMENT_SKILL_VI, bandOf, type Band, type CefrStep, type PlacementProfile, type PlacementSkill } from "./placement";

/** Bằng chứng gần đây: số câu đúng / tổng theo kỹ năng (từ bài học, bài tập truyện…). */
export type SkillEvidence = { skill: PlacementSkill; points: number; max: number; source: "LESSON" | "STORY" };

export type PathLesson = { id: string; title: string; skill: string; grade: number | null; bestPercent: number | null; attempts: number };
export type PathStory = { slug: string; title: string; titleVi: string; readingLevel: number; cefrRange: string; completed: boolean; hasAudio: boolean; exerciseBestPercent: number | null };
export type PathAssignment = { title: string; href: string; dueAt: Date };

export type PathInput = {
  now: Date;
  grade: number | null;
  profile: PlacementProfile | null;
  profileAt: Date | null;
  evidence: SkillEvidence[];
  lessons: PathLesson[];
  stories: PathStory[];
  notebook: { due: number; total: number; fromPlacementDue: number; reviewedToday: boolean };
  openMistakes: number;
  hsgAvailable: boolean;
  assignments: PathAssignment[];
  /** Hoạt động hôm nay: "kind|resourceRef" (vd "lesson.submit|<id>", "story.exercise|<slug>"). */
  todayDone: string[];
};

export type SkillNow = {
  skill: PlacementSkill;
  /** % ở bài đầu vào gần nhất (null nếu kỹ năng không được chấm). */
  baseline: number | null;
  baselineItems: number;
  /** % hiện tại = đầu vào + gần đây. */
  current: number;
  recentItems: number;
  band: Band;
  trend: "up" | "down" | "same" | "new";
};

export type RecKind = "ASSIGNMENT" | "PLACEMENT" | "REVIEW_WORDS" | "LESSON" | "STORY" | "MISTAKES" | "PRONUNCIATION" | "CHALLENGE";
export type Recommendation = { id: string; kind: RecKind; title: string; href: string; reason: string; skill?: PlacementSkill; priority: number; doneToday: boolean };

const pctOf = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);
const fmtDate = (d: Date) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;

/** Kỹ năng bài học (lib/lessons) → kỹ năng hồ sơ. Nói chưa có trong hồ sơ → bỏ. */
export function lessonSkillToPlacement(s: string): PlacementSkill | null {
  return s === "VOCABULARY" || s === "GRAMMAR" || s === "READING" || s === "WRITING" || s === "LISTENING" ? s : null;
}

export function currentSkills(profile: PlacementProfile | null, evidence: SkillEvidence[]): SkillNow[] {
  const out: SkillNow[] = [];
  const skills = new Set<PlacementSkill>([...(profile?.skills.map((s) => s.skill) ?? []), ...evidence.map((e) => e.skill)]);
  for (const skill of ["VOCABULARY", "GRAMMAR", "READING", "LISTENING", "PRONUNCIATION", "WRITING"] as PlacementSkill[]) {
    if (!skills.has(skill)) continue;
    const base = profile?.skills.find((s) => s.skill === skill);
    const ev = evidence.filter((e) => e.skill === skill);
    const recentPts = ev.reduce((n, e) => n + e.points, 0);
    const recentMax = ev.reduce((n, e) => n + e.max, 0);
    const totalMax = (base?.total ?? 0) + recentMax;
    if (totalMax === 0) continue;
    const current = pctOf((base?.correct ?? 0) + recentPts, totalMax);
    const recentPct = recentMax ? pctOf(recentPts, recentMax) : null;
    const trend: SkillNow["trend"] = !base ? "new" : recentPct === null ? "same" : recentPct >= base.percent + 10 ? "up" : recentPct <= base.percent - 10 ? "down" : "same";
    out.push({ skill, baseline: base ? base.percent : null, baselineItems: base?.total ?? 0, current, recentItems: recentMax, band: bandOf(current), trend });
  }
  return out;
}

/** Cấp truyện phù hợp vốn từ: dưới A1/A1 → 1, A2 → 2, B1 trở lên → 3. */
export function storyLevelFor(vocab: CefrStep | null | undefined): number {
  return vocab === "B1" || vocab === "B2" ? 3 : vocab === "A2" ? 2 : 1;
}

function skillLine(s: SkillNow): string {
  const parts = [`${PLACEMENT_SKILL_VI[s.skill]} của em hiện đạt ${s.current}%`];
  const src: string[] = [];
  if (s.baselineItems) src.push(`${s.baselineItems} câu đầu vào`);
  if (s.recentItems) src.push(`${s.recentItems} câu làm gần đây`);
  if (src.length) parts.push(`(tính trên ${src.join(" + ")})`);
  return `${parts.join(" ")} – mức “${BAND_VI[s.band]}”.`;
}

export function buildPath(input: PathInput): { skills: SkillNow[]; recommendations: Recommendation[]; missions: Recommendation[] } {
  const skills = currentSkills(input.profile, input.evidence);
  const recs: Recommendation[] = [];
  const done = new Set(input.todayDone);
  const push = (r: Omit<Recommendation, "doneToday">, doneKey?: string) => {
    if (recs.some((x) => x.href === r.href)) return;
    recs.push({ ...r, doneToday: doneKey ? done.has(doneKey) : false });
  };

  // 1) Bài thầy cô giao – luôn ưu tiên, hạn gần trước
  for (const a of [...input.assignments].sort((x, y) => x.dueAt.getTime() - y.dueAt.getTime()).slice(0, 3)) {
    const days = Math.ceil((a.dueAt.getTime() - input.now.getTime()) / 86_400_000);
    push({ id: `as-${a.href}`, kind: "ASSIGNMENT", title: a.title, href: a.href, reason: `Thầy cô giao bài này, hạn nộp ${fmtDate(a.dueAt)}${days <= 1 ? " (sắp đến hạn)" : ""}.`, priority: 100 - Math.max(0, Math.min(days, 20)) });
  }

  // 2) Chưa có kết quả đầu vào
  if (!input.profile) {
    push({ id: "placement", kind: "PLACEMENT", title: "Làm bài kiểm tra đầu vào (~20 phút)", href: "/student/placement", reason: "Em chưa làm bài kiểm tra đầu vào nên hệ thống chưa biết em cần củng cố kỹ năng nào. Làm xong, lộ trình sẽ chọn bài theo đúng điểm mạnh, điểm yếu của em.", priority: 90 }, "placement.submit|");
  }

  const level = input.profile?.gradeLevel;
  if (input.profile && level === undefined) {
    push({ id: "placement", kind: "PLACEMENT", title: "Làm bài kiểm tra đầu vào mới (~20 phút)", href: "/student/placement", reason: "Bài kiểm tra mới cho biết em đang ở mức lớp 6, 7, 8 hay 9. Kết quả cũ của em chưa có mức lớp.", priority: 80 }, "placement.submit|");
  }
  // Mức lớp → bộ đề của lớp kế tiếp (lớp cần học tiếp)
  if (level !== undefined && input.hsgAvailable && !skills.every((s) => s.band === "STRONG")) {
    const next = Math.min(9, level + 1);
    push({ id: `grade-${next}`, kind: "LESSON", title: `Luyện tập tiếng Anh lớp ${next}`, href: `/student/hsg?grade=${next}`, reason: `Bài kiểm tra đầu vào cho thấy em ${level === 5 ? "cần củng cố kiến thức lớp 6" : `đã vững mức lớp ${level}`}${level === 5 || level === 9 ? "" : `, nên học tiếp phần lớp ${next}`}.`, priority: 60 }, "exam.submit|");
  }

  // 3) Ôn từ đến hạn
  const vocab = skills.find((s) => s.skill === "VOCABULARY");
  if (input.notebook.due > 0) {
    const extra = input.notebook.fromPlacementDue > 0 ? ` Trong đó có ${input.notebook.fromPlacementDue} từ em chưa biết ở bài kiểm tra đầu vào (đã tự thêm vào sổ).` : "";
    push(
      { id: "review", kind: "REVIEW_WORDS", title: `Ôn ${input.notebook.due} từ đến hạn`, href: "/student/notebook", skill: "VOCABULARY", reason: `${input.notebook.due} từ trong sổ từ đã đến ngày ôn – ôn đúng hạn (1–3–7–30 ngày) giúp nhớ lâu.${extra}`, priority: vocab && vocab.band === "WEAK" ? 85 : 65 },
      "notebook.review|",
    );
  }

  // 4) Theo kỹ năng yếu → khá, thấp nhất trước
  const ordered = [...skills].sort((a, b) => a.current - b.current);
  const targetLevel = storyLevelFor(input.profile?.vocabLevel);
  ordered.forEach((s, rank) => {
    if (s.band === "STRONG") return;
    const base = (s.band === "WEAK" ? 78 : 55) - rank * 3;
    // Bài học thầy cô soạn đúng kỹ năng, hợp khối, chưa làm hoặc làm chưa đạt 60%
    const lesson = input.lessons.find(
      (l) => lessonSkillToPlacement(l.skill) === s.skill && (l.grade === null || input.grade === null || l.grade === input.grade) && (l.attempts === 0 || (l.bestPercent ?? 0) < 60),
    );
    if (lesson) {
      const was = lesson.attempts ? ` Lần trước em đạt ${lesson.bestPercent ?? 0}%, làm lại để củng cố.` : "";
      push({ id: `lesson-${lesson.id}`, kind: "LESSON", title: lesson.title, href: `/student/lessons/${lesson.id}`, skill: s.skill, reason: `${skillLine(s)} Bài học này luyện đúng kỹ năng ${PLACEMENT_SKILL_VI[s.skill]}.${was}`, priority: base }, `lesson.submit|${lesson.id}`);
    }
    if (s.skill === "READING" || s.skill === "LISTENING" || s.skill === "VOCABULARY") {
      const pool = input.stories.filter((st) => !st.completed && st.readingLevel <= targetLevel && (s.skill !== "LISTENING" || st.hasAudio));
      const story = pool.sort((a, b) => b.readingLevel - a.readingLevel)[0];
      if (story) {
        const why =
          s.skill === "LISTENING"
            ? "Nghe giọng đọc mẫu, chữ sáng theo từng từ (karaoke) rồi nghe lại từng câu."
            : s.skill === "VOCABULARY"
              ? "Gặp từ trong ngữ cảnh, chạm vào từ để tra nghĩa và lưu vào sổ từ."
              : "Đọc có bản dịch từng câu, làm bài đọc hiểu ngay sau khi đọc.";
        const lvl = input.profile?.vocabLevel ? ` Truyện cấp ${story.readingLevel} (${story.cefrRange}) hợp ${level !== undefined ? `mức lớp ${level}` : `vốn từ ${input.profile.vocabLevel}`} của em.` : "";
        push({ id: `story-${story.slug}-${s.skill}`, kind: "STORY", title: `${story.titleVi} – ${story.title}`, href: `/student/stories/${story.slug}`, skill: s.skill, reason: `${skillLine(s)} ${why}${lvl}`, priority: base - 2 }, `story.exercise|${story.slug}`);
      }
    }
    if (s.skill === "PRONUNCIATION") {
      push({ id: "pron", kind: "PRONUNCIATION", title: "Luyện phát âm từ vựng", href: "/student/dictionary", skill: s.skill, reason: `${skillLine(s)} Nghe phát âm mẫu từng từ, ghi âm giọng mình rồi tự so sánh (hệ thống chưa chấm điểm phát âm).`, priority: base - 4 }, "pronunciation.practice|");
    }
    if ((s.skill === "GRAMMAR" || s.skill === "WRITING") && input.openMistakes > 0) {
      push({ id: "mistakes", kind: "MISTAKES", title: `Ôn lại ${input.openMistakes} câu đã làm sai`, href: "/student/review", skill: s.skill, reason: `${skillLine(s)} Làm lại câu mình từng sai là cách củng cố nhanh nhất.`, priority: base - 3 }, "review.answer|");
    }
  });

  // 5) Mọi kỹ năng đã Tốt → thử thách
  if (skills.length && skills.every((s) => s.band === "STRONG") && input.hsgAvailable) {
    push({ id: "challenge", kind: "CHALLENGE", title: "Thử sức với đề HSG", href: "/student/hsg", reason: "Mọi kỹ năng của em đều từ 80% trở lên – thử đề học sinh giỏi để nâng cao.", priority: 50 }, "exam.submit|");
  } else if (input.openMistakes > 0 && !recs.some((r) => r.kind === "MISTAKES")) {
    push({ id: "mistakes", kind: "MISTAKES", title: `Ôn lại ${input.openMistakes} câu đã làm sai`, href: "/student/review", reason: `Em còn ${input.openMistakes} câu làm sai chưa ôn lại.`, priority: 40 }, "review.answer|");
  }

  const recommendations = recs.sort((a, b) => b.priority - a.priority).slice(0, 6);
  return { skills, recommendations, missions: recommendations.slice(0, 3) };
}
