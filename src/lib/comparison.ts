/** Ghép câu so sánh (v0.15.1): câu gốc giữ nguyên, chỉ thêm từ so sánh vào tính từ. Hàm thuần, không ghi điểm. */
export type Relation = "equal" | "lower" | "higher" | "top";
export const RELATIONS: { id: Relation; label: string }[] = [
  { id: "equal", label: "Bằng" }, { id: "lower", label: "Không bằng" }, { id: "higher", label: "Hơn" }, { id: "top", label: "Nhất" },
];
export type Adjective = { base: string; vi: string; er: string; est: string; rule: string };
export const ADJECTIVES: Adjective[] = [
  { base: "strong", vi: "khỏe", er: "stronger", est: "strongest", rule: "Strong là tính từ ngắn: nối đuôi -er, -est." },
  { base: "big", vi: "to", er: "bigger", est: "biggest", rule: "Big là tính từ ngắn, một nguyên âm + một phụ âm cuối: gấp đôi g rồi nối đuôi." },
  { base: "funny", vi: "ngộ nghĩnh", er: "funnier", est: "funniest", rule: "Funny tận cùng phụ âm + y: đổi y thành i rồi nối đuôi." },
  { base: "intelligent", vi: "thông minh", er: "more intelligent", est: "most intelligent", rule: "Intelligent là tính từ dài: giữ nguyên, đặt more, most đứng trước." },
  { base: "good", vi: "ngoan", er: "better", est: "best", rule: "Good là từ đặc biệt: better, best. Phải học thuộc." },
];

/** Câu tiếng Việt và câu tiếng Anh, phần so sánh đánh dấu bằng *...* như ví dụ của chuyên đề. */
export function compare(rel: Relation, a: Adjective): { vi: string; en: string; note: string } {
  const vi = "Chó của tớ", en = "My dog is";
  switch (rel) {
    case "equal": return { vi: `${vi} ${a.vi} *bằng* chó của cậu.`, en: `${en} *as* ${a.base} *as* your dog.`, note: "Bằng nhau: kẹp tính từ vào giữa hai chữ as. Tính từ giữ nguyên." };
    case "lower": return { vi: `${vi} *không* ${a.vi} *bằng* chó của cậu.`, en: `${en} *not as* ${a.base} *as* your dog.`, note: `Kém hơn: chỉ cần thêm not vào câu "bằng".${a.er.startsWith("more ") ? ` Tính từ dài còn dùng được less: less ${a.base} than.` : ""}` };
    case "higher": return { vi: `${vi} ${a.vi} *hơn* chó của cậu.`, en: `${en} *${a.er} than* your dog.`, note: a.rule };
    case "top": return { vi: `${vi} ${a.vi} *nhất* trong ba con.`, en: `${en} *the ${a.est}* of the three.`, note: `${a.rule} Luôn nhớ the.` };
  }
}

export type Puzzle = { vi: string; /** Các mảnh theo thứ tự hiện trên màn hình, gồm một mảnh bẫy. */ tiles: string[]; answer: string[]; trap: string; why: string };
export const PUZZLES: Record<string, Puzzle[]> = {
  comparatives: [
    { vi: "Voi to hơn ngựa.", tiles: ["than", "are", "more", "horses.", "Elephants", "bigger"], answer: ["Elephants", "are", "bigger", "than", "horses."], trap: "more", why: "Bigger đã có đuôi -er nghĩa là hơn, không thêm more." },
    { vi: "Phim này thú vị hơn phim kia.", tiles: ["interesting", "that one.", "as", "This film", "than", "is", "more"], answer: ["This film", "is", "more", "interesting", "than", "that one."], trap: "as", why: "As dùng cho so sánh bằng. So sánh hơn dùng than." },
    { vi: "Khỉ hài hước hơn gấu.", tiles: ["funnyer", "are", "bears.", "funnier", "Monkeys", "than"], answer: ["Monkeys", "are", "funnier", "than", "bears."], trap: "funnyer", why: "Funny tận cùng phụ âm + y nên đổi y thành i: funnier." },
    { vi: "Bút của tớ tốt hơn bút của cậu.", tiles: ["is", "gooder", "your pen.", "than", "better", "My pen"], answer: ["My pen", "is", "better", "than", "your pen."], trap: "gooder", why: "Good là từ đặc biệt, so sánh hơn là better." },
    { vi: "Lan cao bằng mẹ của bạn ấy.", tiles: ["as", "than", "is", "her mother.", "tall", "Lan", "as"], answer: ["Lan", "is", "as", "tall", "as", "her mother."], trap: "than", why: "Than dùng cho so sánh hơn. So sánh bằng kẹp tính từ giữa hai chữ as." },
    { vi: "Xe đạp không nhanh bằng ô tô.", tiles: ["fast", "as", "faster", "cars.", "are", "as", "Bikes", "not"], answer: ["Bikes", "are", "not", "as", "fast", "as", "cars."], trap: "faster", why: "Ở giữa hai chữ as, tính từ giữ nguyên: fast." },
  ],
  superlatives: [
    { vi: "Nam cao nhất lớp.", tiles: ["the", "is", "most", "in the class.", "Nam", "tallest"], answer: ["Nam", "is", "the", "tallest", "in the class."], trap: "most", why: "Tallest đã có đuôi -est nghĩa là nhất, không thêm most." },
    { vi: "Đây là bức tranh đẹp nhất trong phòng.", tiles: ["beautiful", "more", "in the room.", "the", "picture", "This is", "most"], answer: ["This is", "the", "most", "beautiful", "picture", "in the room."], trap: "more", why: "More nghĩa là hơn. Beautiful là tính từ dài nên so sánh nhất dùng the most." },
    { vi: "Tháng Sáu là tháng nóng nhất trong năm.", tiles: ["month", "hotest", "is", "of the year.", "hottest", "June", "the"], answer: ["June", "is", "the", "hottest", "month", "of the year."], trap: "hotest", why: "Hot có một nguyên âm + một phụ âm cuối nên gấp đôi t: hottest." },
    { vi: "Mai vui tính nhất nhóm.", tiles: ["than", "funniest", "Mai", "in the group.", "is", "the"], answer: ["Mai", "is", "the", "funniest", "in the group."], trap: "than", why: "So sánh nhất không đi với than." },
    { vi: "Minh là cầu thủ giỏi nhất đội.", tiles: ["player", "goodest", "the", "in the team.", "Minh", "best", "is"], answer: ["Minh", "is", "the", "best", "player", "in the team."], trap: "goodest", why: "Good là từ đặc biệt, so sánh nhất là the best." },
    { vi: "Hoa là bạn thân nhất của tớ.", tiles: ["the", "best", "is", "friend.", "Hoa", "my"], answer: ["Hoa", "is", "my", "best", "friend."], trap: "the", why: "“Của tớ” là my. Đã có my thì không dùng the." },
  ],
};

/** Kiểm tra câu đã ghép; trả lời nhắc cụ thể khi chưa đúng. */
export function checkPuzzle(p: Puzzle, picked: string[]): { ok: boolean; message: string } {
  if (picked.join("|") === p.answer.join("|")) return { ok: true, message: "Đúng rồi!" };
  if (picked.includes(p.trap)) return { ok: false, message: p.why };
  if (picked.length < p.answer.length) return { ok: false, message: "Câu còn thiếu từ." };
  return { ok: false, message: "Đủ từ rồi nhưng sai thứ tự. Em ghép lần lượt: chủ ngữ, is hoặc are, phần so sánh, phần còn lại." };
}
