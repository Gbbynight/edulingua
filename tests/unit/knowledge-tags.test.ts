import { describe, expect, it } from "vitest";
import { masteryLevel, tagLabel, tagOf, topicsOf, trendOf, TOPICS, KNOWLEDGE_GROUP_ORDER, groupOfTopic } from "@/lib/knowledge-tags";

describe("nhãn kiến thức: nhãn giáo viên → siêu dữ liệu → chưa phân loại", () => {
  it("tên mục cụ thể cho chủ điểm (so khớp chính xác, không phân biệt hoa thường/khoảng trắng)", () => {
    expect(tagOf({ skill: "Grammar", section: "Câu điều kiện", type: "MCQ" })).toEqual({ group: "GRAMMAR", topic: "GRAMMAR.CONDITIONALS", source: "METADATA" });
    expect(tagOf({ skill: "Vocabulary", section: "  giới   từ ", type: "TEXT" }).topic).toBe("GRAMMAR.PREPOSITIONS");
    expect(tagOf({ skill: "Word form", section: "Dạng đúng của từ", type: "TEXT" }).topic).toBe("WORD_FORMATION.WORD_FORM");
    expect(tagOf({ skill: "Writing", section: "Viết lại câu", type: "TEXT" }).group).toBe("TRANSFORMATION");
    expect(tagOf({ skill: "Reading", section: "Điền từ", type: "TEXT" }).topic).toBe("READING.CLOZE");
  });
  it("mục chung chung: chỉ biết nhóm từ kỹ năng, chủ điểm 'chưa phân loại'", () => {
    const t = tagOf({ skill: "Grammar", section: "Từ vựng & Ngữ pháp", type: "MCQ" });
    expect(t).toEqual({ group: "GRAMMAR", topic: "GRAMMAR.UNSPECIFIED", source: "METADATA" });
    expect(tagLabel(t)).toBe("Ngữ pháp");
    expect(tagOf({ skill: "Pronunciation", section: "Ngữ âm", type: "MCQ" }).topic).toBe("PRONUNCIATION.UNSPECIFIED");
    // Mục "Ngữ âm" chứa câu trọng âm → theo kỹ năng, không gán nhầm Phát âm
    expect(tagOf({ skill: "Stress", section: "Ngữ âm", type: "MCQ" }).group).toBe("STRESS");
  });
  it("không có căn cứ → Chưa phân loại", () => {
    const t = tagOf({ skill: "Mixed", section: "Phần A", type: "MCQ" });
    expect(t).toEqual({ group: "OTHER", topic: "OTHER.UNSPECIFIED", source: "NONE" });
    expect(tagLabel(t)).toBe("Chưa phân loại");
  });
  it("nhãn giáo viên được ưu tiên; mã không hợp lệ bị bỏ qua", () => {
    expect(tagOf({ skill: "Pronunciation", section: "Ngữ âm", type: "MCQ", knowledgeTopic: "PRONUNCIATION.ENDING_ED" })).toEqual({ group: "PRONUNCIATION", topic: "PRONUNCIATION.ENDING_ED", source: "TEACHER" });
    expect(tagOf({ skill: "Grammar", section: "Ngữ pháp", type: "MCQ", knowledgeGroup: "VOCABULARY" }).group).toBe("VOCABULARY");
    expect(tagOf({ skill: "Grammar", section: "Câu điều kiện", type: "MCQ", knowledgeTopic: "XXX.Y" }).topic).toBe("GRAMMAR.CONDITIONALS");
    expect(tagLabel({ group: "GRAMMAR", topic: "GRAMMAR.PASSIVE" })).toBe("Ngữ pháp – Câu bị động");
  });
  it("mỗi nhóm có mục 'chưa phân loại chủ điểm'; mọi chủ điểm thuộc một nhóm hợp lệ", () => {
    for (const g of KNOWLEDGE_GROUP_ORDER) expect(topicsOf(g).some((t) => t.id === `${g}.UNSPECIFIED`)).toBe(true);
    for (const id of Object.keys(TOPICS)) expect(KNOWLEDGE_GROUP_ORDER).toContain(groupOfTopic(id));
  });
});

describe("mức độ nắm kiến thức và xu hướng", () => {
  it("ngưỡng: <5 lượt chưa đủ dữ liệu; <50% cần củng cố; <70% đang tiến bộ; <85% khá vững; ≥85% + ≥10 lượt + hết câu chờ ôn → thành thạo", () => {
    expect(masteryLevel(4, 0, 0)).toBe("INSUFFICIENT");
    expect(masteryLevel(5, 2, 0)).toBe("NEEDS_WORK");
    expect(masteryLevel(10, 5, 0)).toBe("IMPROVING");
    expect(masteryLevel(10, 7, 0)).toBe("GOOD");
    expect(masteryLevel(10, 9, 0)).toBe("MASTERED");
    expect(masteryLevel(10, 9, 1)).toBe("GOOD");
    expect(masteryLevel(6, 6, 0)).toBe("GOOD"); // chưa đủ 10 lượt
  });
  it("xu hướng chỉ tính khi mỗi giai đoạn có ≥ 5 lượt; chênh ≥ 10 điểm %", () => {
    expect(trendOf({ answered: 4, correct: 4 }, { answered: 10, correct: 1 })).toBeNull();
    expect(trendOf({ answered: 10, correct: 8 }, { answered: 10, correct: 5 })).toBe("UP");
    expect(trendOf({ answered: 10, correct: 4 }, { answered: 10, correct: 6 })).toBe("DOWN");
    expect(trendOf({ answered: 10, correct: 6 }, { answered: 10, correct: 6 })).toBe("FLAT");
  });
});
