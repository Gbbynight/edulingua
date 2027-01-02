/** Kiểm tra "nhìn trước, ngó sau" cho một danh từ (lớp 7). Thuần, có kiểm thử đơn vị; chỉ để luyện, không ghi điểm. */
export const FRONTS = ["", "a", "the", "my", "this", "these"] as const;
export type Front = (typeof FRONTS)[number];
export const NOUNS = { book: { vi: "quyển sách", count: true }, money: { vi: "tiền", count: false } } as const;
export type Noun = keyof typeof NOUNS;

export function checkNoun(front: Front, noun: Noun, plural: boolean): { ok: boolean; sentence: string; why: string } {
  const sentence = `I need ${front ? `${front} ` : ""}${noun}${plural ? "s" : ""}.`;
  const say = (ok: boolean, why: string) => ({ ok, sentence, why });
  if (!NOUNS[noun].count) {
    if (plural) return say(false, "Money không đếm được nên không thêm -s.");
    if (front === "a") return say(false, "Money không đếm được nên không đi với a.");
    if (front === "these") return say(false, "These đi với danh từ số nhiều. Với money dùng this.");
    return say(true, front ? `Money không đếm được vẫn đi được với ${front}.` : "Money không đếm được nên đứng một mình được.");
  }
  if (plural) {
    if (front === "a") return say(false, "A nghĩa là một nên sau a không thêm -s.");
    if (front === "this") return say(false, "This đi với một vật. Nhiều vật thì dùng these.");
    return say(true, front ? `Ngó sau có -s, nhìn trước có ${front}.` : "Phía trước trống nhưng ngó sau đã có -s nên câu đủ.");
  }
  if (!front) return say(false, "Nhìn trước trống, ngó sau cũng trống. Thêm a, the, my, this hoặc thêm -s.");
  if (front === "these") return say(false, "These đi với số nhiều. Ngó sau cần có -s.");
  return say(true, `Nhìn trước đã có ${front} nên câu đủ.`);
}
