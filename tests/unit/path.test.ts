import { describe, expect, it } from "vitest";
import { buildPath, currentSkills, storyLevelFor, type PathInput } from "@/lib/path";
import type { PlacementProfile } from "@/lib/placement";

const now = new Date("2027-01-10T08:00:00+07:00");
const profile: PlacementProfile = {
  skills: [
    { skill: "VOCABULARY", correct: 6, total: 12, percent: 50, band: "OK", preliminary: false },
    { skill: "GRAMMAR", correct: 2, total: 6, percent: 33, band: "WEAK", preliminary: false },
    { skill: "READING", correct: 1, total: 5, percent: 20, band: "WEAK", preliminary: false },
    { skill: "LISTENING", correct: 4, total: 5, percent: 80, band: "STRONG", preliminary: false },
    { skill: "PRONUNCIATION", correct: 2, total: 6, percent: 33, band: "WEAK", preliminary: false },
  ],
  skipped: [],
  vocabLevel: "A2",
  focus: ["READING", "GRAMMAR", "PRONUNCIATION"],
  correct: 15,
  total: 34,
};
const base: PathInput = {
  now,
  grade: 7,
  profile,
  profileAt: new Date("2027-01-05"),
  evidence: [],
  lessons: [
    { id: "L-gram", title: "Unit 3 – Past simple", skill: "GRAMMAR", grade: 7, bestPercent: null, attempts: 0 },
    { id: "L-gram9", title: "Grade 9 grammar", skill: "GRAMMAR", grade: 9, bestPercent: null, attempts: 0 },
    { id: "L-read-done", title: "Reading done well", skill: "READING", grade: 7, bestPercent: 90, attempts: 1 },
  ],
  stories: [
    { slug: "s1", title: "Crow", titleVi: "Quạ", readingLevel: 1, cefrRange: "A1", completed: false, hasAudio: true, exerciseBestPercent: null },
    { slug: "s2", title: "Market", titleVi: "Chợ", readingLevel: 2, cefrRange: "A2", completed: false, hasAudio: true, exerciseBestPercent: null },
    { slug: "s3", title: "Magi", titleVi: "Quà", readingLevel: 3, cefrRange: "B1", completed: false, hasAudio: true, exerciseBestPercent: null },
  ],
  notebook: { due: 5, total: 20, fromPlacementDue: 3, reviewedToday: false },
  openMistakes: 4,
  hsgAvailable: true,
  assignments: [],
  todayDone: [],
};

describe("lộ trình – năng lực hiện tại", () => {
  it("chỉ có đầu vào → bằng điểm đầu vào; có bài làm gần đây → cộng dồn câu thật", () => {
    expect(currentSkills(profile, []).find((s) => s.skill === "GRAMMAR")).toMatchObject({ baseline: 33, current: 33, trend: "same" });
    const s = currentSkills(profile, [{ skill: "GRAMMAR", points: 8, max: 10, source: "LESSON" }]).find((x) => x.skill === "GRAMMAR")!;
    expect(s.current).toBe(Math.round((10 / 16) * 100)); // (2 + 8) / (6 + 10)
    expect(s.trend).toBe("up");
    expect(s.recentItems).toBe(10);
  });
  it("không có dữ liệu thì không có số; kỹ năng mới chỉ từ bài làm → trend new", () => {
    expect(currentSkills(null, [])).toEqual([]);
    expect(currentSkills(null, [{ skill: "WRITING", points: 1, max: 4, source: "LESSON" }])[0]).toMatchObject({ skill: "WRITING", baseline: null, current: 25, trend: "new" });
  });
  it("cấp truyện theo vốn từ", () => {
    expect(storyLevelFor(null)).toBe(1);
    expect(storyLevelFor("A2")).toBe(2);
    expect(storyLevelFor("B2")).toBe(3);
  });
});

describe("lộ trình – đề xuất có lý do", () => {
  const p = buildPath(base);
  it("ưu tiên kỹ năng yếu nhất (Đọc 20%) và mọi đề xuất đều có lý do ghi số liệu thật", () => {
    expect(p.recommendations.length).toBeGreaterThan(0);
    for (const r of p.recommendations) expect(r.reason.length).toBeGreaterThan(20);
    const read = p.recommendations.find((r) => r.skill === "READING" && r.kind === "STORY")!;
    expect(read.reason).toContain("Đọc hiểu của em hiện đạt 20%");
    expect(read.reason).toContain("5 câu đầu vào");
  });
  it("bài học đúng kỹ năng, đúng khối; bỏ bài khác khối và bài đã làm tốt", () => {
    const hrefs = p.recommendations.map((r) => r.href);
    expect(hrefs).toContain("/student/lessons/L-gram");
    expect(hrefs).not.toContain("/student/lessons/L-gram9");
    expect(hrefs).not.toContain("/student/lessons/L-read-done");
  });
  it("truyện không vượt cấp vốn từ (A2 → cấp ≤ 2)", () => {
    const st = p.recommendations.filter((r) => r.kind === "STORY").map((r) => r.href);
    expect(st).not.toContain("/student/stories/s3");
    expect(st[0]).toBe("/student/stories/s2");
  });
  it("ôn từ đến hạn nêu số từ chưa biết ở bài đầu vào; kỹ năng mạnh (Nghe 80%) không bị đề xuất", () => {
    const rv = p.recommendations.find((r) => r.kind === "REVIEW_WORDS")!;
    expect(rv.reason).toContain("3 từ em chưa biết ở bài kiểm tra đầu vào");
    expect(p.recommendations.some((r) => r.skill === "LISTENING")).toBe(false);
  });
  it("nhiệm vụ hôm nay = 3 đề xuất đầu; đánh dấu đã làm theo hoạt động thật", () => {
    expect(p.missions).toHaveLength(3);
    const done = buildPath({ ...base, todayDone: ["lesson.submit|L-gram", "lesson.submit|"] });
    expect(done.recommendations.find((r) => r.href === "/student/lessons/L-gram")!.doneToday).toBe(true);
    expect(done.recommendations.find((r) => r.kind === "STORY")!.doneToday).toBe(false);
  });
});

describe("lộ trình – các trường hợp đặc biệt", () => {
  it("chưa làm đầu vào → đề xuất làm bài kiểm tra, nêu lý do", () => {
    const p = buildPath({ ...base, profile: null, notebook: { due: 0, total: 0, fromPlacementDue: 0, reviewedToday: false }, openMistakes: 0 });
    expect(p.recommendations[0]).toMatchObject({ kind: "PLACEMENT", href: "/student/placement" });
    expect(p.recommendations[0].reason).toContain("chưa làm bài kiểm tra đầu vào");
  });
  it("bài thầy cô giao luôn đứng đầu, hạn gần trước", () => {
    const p = buildPath({ ...base, assignments: [
      { title: "Xa", href: "/student/hsg", dueAt: new Date(now.getTime() + 10 * 86_400_000) },
      { title: "Gần", href: "/student/lessons/L-x", dueAt: new Date(now.getTime() + 86_400_000) },
    ] });
    expect(p.recommendations[0].title).toBe("Gần");
    expect(p.recommendations[0].reason).toContain("sắp đến hạn");
  });
  it("mọi kỹ năng đều Tốt → thử sức đề HSG", () => {
    const strong: PlacementProfile = { ...profile, skills: profile.skills.map((s) => ({ ...s, correct: s.total, percent: 100, band: "STRONG" as const })), focus: [] };
    const p = buildPath({ ...base, profile: strong, notebook: { due: 0, total: 0, fromPlacementDue: 0, reviewedToday: false } });
    expect(p.recommendations.map((r) => r.kind)).toContain("CHALLENGE");
    expect(p.recommendations.some((r) => r.kind === "LESSON")).toBe(false);
  });
  it("không trùng đường dẫn", () => {
    const p = buildPath(base);
    expect(new Set(p.recommendations.map((r) => r.href)).size).toBe(p.recommendations.length);
  });
});
