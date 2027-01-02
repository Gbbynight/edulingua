import { describe, expect, it } from "vitest";
import { buildJourney, gradeCookieValue, initialGrade, JOURNEY_SKILLS, skillHref, type JourneyInput } from "@/lib/journey";

const fresh: JourneyInput = { placementDone: false, reviewed: 0, unreviewed: 0, reviewableNow: 0, practised: [], examsSubmitted: 0, grade: 7 };
const at = (o: Partial<JourneyInput>) => buildJourney({ ...fresh, ...o });

describe("Hành trình bốn chặng", () => {
  it("em mới: 0/4, bắt đầu từ bài đầu vào; chưa có câu sai không tự tính là xong chặng 2", () => {
    const j = at({});
    expect(j).toMatchObject({ at: 0, doneCount: 0, task: { href: "/student/placement", cta: "Bắt đầu chặng 1" } });
    expect(j.stages.map((s) => s.state)).toEqual(["Khoảng 20 phút", "Chưa có câu sai nào", "0/6 kĩ năng", "Chưa nộp đề nào"]);
  });

  it("chặng 2: đủ 30 câu ôn đúng; có ít hơn 30 câu sai thì ôn hết là xong", () => {
    expect(at({ placementDone: true, reviewed: 29, unreviewed: 50, reviewableNow: 50 })).toMatchObject({ at: 1, task: { title: "Ôn 10 câu sai", text: expect.stringContaining("thêm 1 câu"), href: "/student/review/session?n=10&tu=hanh-trinh" } });
    expect(at({ reviewed: 30, unreviewed: 50 }).stages[1].done).toBe(true);
    const few = at({ placementDone: true, reviewed: 8, unreviewed: 4, reviewableNow: 4 });
    expect(few.stages[1]).toMatchObject({ done: false, state: "8/12 câu", rule: "Ôn đúng 12 câu đã làm sai" });
    expect(few.task.title).toBe("Ôn 4 câu sai");
    expect(at({ reviewed: 12, unreviewed: 0 }).stages[1].done).toBe(true);
    expect(at({ reviewed: 12, unreviewed: 5, reviewCleared: true }).stages[1].done).toBe(true); // đã xong thì làm sai thêm không tụt chặng
  });

  it("chặng 2 chưa có gì để ôn: dẫn tới làm đề, không dẫn vào trang trống; thi không sai câu nào là xong", () => {
    expect(at({ placementDone: true }).task).toMatchObject({ cta: "Chọn đề", href: "/student/hsg?grade=7&type=BO_DE" });
    expect(at({ placementDone: true, examsSubmitted: 1 }).stages[1].done).toBe(true);
    expect(at({ placementDone: true, unreviewed: 5 }).task.href).toBe("/student/review"); // câu đang tạm ẩn vì thi dở
  });

  it("chặng 3: gợi ý kĩ năng còn thiếu theo đúng lớp; việc làm trước thứ tự vẫn được tính", () => {
    const j = at({ placementDone: true, reviewed: 30, practised: ["LISTENING", "PRONUNCIATION", "VOCABULARY", "GRAMMAR"], examsSubmitted: 2 });
    expect(j).toMatchObject({ at: 2, doneCount: 3, task: { title: "Luyện một bài Đọc hiểu", text: "Còn Đọc hiểu và Viết câu nữa là xong chặng 3.", href: "/student/hsg?grade=7&type=DOC" } });
    expect(j.stages[3]).toMatchObject({ done: true, state: "Đã xong", current: false });
  });

  it("xong cả bốn chặng: lên đỉnh, không còn chặng nào đang học", () => {
    const j = at({ placementDone: true, reviewed: 30, practised: [...JOURNEY_SKILLS], examsSubmitted: 1 });
    expect(j).toMatchObject({ at: 4, doneCount: 4, task: { cta: "Chọn đề mới" } });
    expect(j.stages.some((s) => s.current)).toBe(false);
  });

  it("mỗi kĩ năng có đường dẫn riêng cho từng lớp", () => {
    for (const g of [6, 7, 8, 9]) {
      const links = JOURNEY_SKILLS.map((s) => skillHref(s, g));
      expect(new Set(links).size).toBe(6);
      for (const l of links) expect(l).toMatch(new RegExp(`(grade|lop)=${g}\\b`));
    }
  });

  it("lớp mở sẵn: lần chọn trước của đúng tài khoản → lớp của em → lớp 6", () => {
    expect(initialGrade(gradeCookieValue("u1", 9), "u1", 7)).toBe(9);
    expect(initialGrade(gradeCookieValue("u2", 9), "u1", 7)).toBe(7);
    expect(initialGrade("12.u1", "u1", 8)).toBe(8);
    expect(initialGrade(undefined, "u1", null)).toBe(6);
  });
});
