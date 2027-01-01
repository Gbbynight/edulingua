/** Ghép câu so sánh (v0.15.2, lớp 7 từ v0.17.1): câu gốc giữ nguyên, chỉ thêm phần so sánh. Hàm thuần, không ghi điểm. */
export type Relation = "equal" | "lower" | "higher" | "top";
type Compared = { vi: string; en: string; note: string };
/** Một bảng đổi kiểu so sánh. Phần so sánh trong câu đánh dấu bằng *...* như ví dụ của chuyên đề. */
export type BuilderSet = { title: string; labels: Record<Relation, string>; words: string[]; first: string; base: (word: string) => string; compare: (rel: Relation, word: string) => Compared; chant: string };
export const RELATIONS: Relation[] = ["equal", "lower", "higher", "top"];

type Adjective = { vi: string; er: string; est: string; rule: string };
type Frame = { vi: string; viOther: string; viAll: string; en: string; enOther: string };
function adjectiveSet(f: Frame, first: string, words: Record<string, Adjective>): BuilderSet {
  return {
    title: "Một câu gốc, bốn kiểu so sánh",
    labels: { equal: "Bằng", lower: "Không bằng", higher: "Hơn", top: "Nhất" },
    words: Object.keys(words), first,
    base: (w) => `${f.en} ${w}.`,
    chant: "ngắn thì nối đuôi, dài thì more, most đứng trước.",
    compare(rel, w) {
      const a = words[w];
      switch (rel) {
        case "equal": return { vi: `${f.vi} ${a.vi} *bằng* ${f.viOther}.`, en: `${f.en} *as* ${w} *as* ${f.enOther}.`, note: "Bằng nhau: kẹp tính từ vào giữa hai chữ as. Tính từ giữ nguyên." };
        case "lower": return { vi: `${f.vi} *không* ${a.vi} *bằng* ${f.viOther}.`, en: `${f.en} *not as* ${w} *as* ${f.enOther}.`, note: `Kém hơn: chỉ cần thêm not vào câu "bằng".${a.er.startsWith("more ") ? ` Tính từ dài còn dùng được less: less ${w} than.` : ""}` };
        case "higher": return { vi: `${f.vi} ${a.vi} *hơn* ${f.viOther}.`, en: `${f.en} *${a.er} than* ${f.enOther}.`, note: a.rule };
        case "top": return { vi: `${f.vi} ${a.vi} *nhất* ${f.viAll}.`, en: `${f.en} *the ${a.est}* of the three.`, note: `${a.rule} Luôn nhớ the.` };
      }
    },
  };
}

const NOUNS: Record<string, { vi: string; countable: boolean }> = {
  books: { vi: "sách", countable: true }, friends: { vi: "bạn", countable: true }, money: { vi: "tiền", countable: false }, homework: { vi: "bài tập về nhà", countable: false },
};
const quantitySet: BuilderSet = {
  title: "So sánh số lượng",
  labels: { equal: "Nhiều bằng", lower: "Không nhiều bằng", higher: "Nhiều hơn", top: "Nhiều nhất" },
  words: Object.keys(NOUNS), first: "books",
  base: (w) => `I have ${NOUNS[w].countable ? "many" : "a lot of"} ${w}.`,
  chant: "đếm được thì many, fewer; không đếm được thì much, less.",
  compare(rel, w) {
    const { vi, countable } = NOUNS[w], many = countable ? "many" : "much", fewer = countable ? "fewer" : "less";
    const kind = `${w[0].toUpperCase()}${w.slice(1)} ${countable ? "đếm được" : "không đếm được"}`;
    switch (rel) {
      case "equal": return { vi: `Tớ có *nhiều* ${vi} *bằng* Lan.`, en: `I have *as ${many}* ${w} *as* Lan.`, note: `${kind} nên dùng ${many}. Danh từ cũng nằm giữa hai chữ as.` };
      case "lower": return { vi: `Tớ *không* có *nhiều* ${vi} *bằng* Lan.`, en: `I *don't* have *as ${many}* ${w} *as* Lan.`, note: `Kém hơn: đổi câu "bằng" sang phủ định. Cách nói khác: I have ${fewer} ${w} than Lan.` };
      case "higher": return { vi: `Tớ có *nhiều* ${vi} *hơn* Lan.`, en: `I have *more* ${w} *than* Lan.`, note: "Nhiều hơn luôn là more, dù danh từ đếm được hay không đếm được." };
      case "top": return { vi: `Tớ có *nhiều* ${vi} *nhất* lớp.`, en: `I have *the most* ${w} in the class.`, note: "Nhiều nhất luôn là the most, dù danh từ đếm được hay không đếm được." };
    }
  },
};

const FUNNY = "Funny tận cùng phụ âm + y: đổi y thành i rồi nối đuôi.", GOOD = "Good là từ đặc biệt: better, best. Phải học thuộc.";
export const SETS = {
  dog: adjectiveSet({ vi: "Chó của tớ", viOther: "chó của cậu", viAll: "trong ba con", en: "My dog is", enOther: "your dog" }, "big", {
    strong: { vi: "khỏe", er: "stronger", est: "strongest", rule: "Strong là tính từ ngắn: nối đuôi -er, -est." },
    big: { vi: "to", er: "bigger", est: "biggest", rule: "Big là tính từ ngắn, một nguyên âm + một phụ âm cuối: gấp đôi g rồi nối đuôi." },
    funny: { vi: "ngộ nghĩnh", er: "funnier", est: "funniest", rule: FUNNY },
    intelligent: { vi: "thông minh", er: "more intelligent", est: "most intelligent", rule: "Intelligent là tính từ dài: giữ nguyên, đặt more, most đứng trước." },
    good: { vi: "ngoan", er: "better", est: "best", rule: GOOD },
  }),
  song: adjectiveSet({ vi: "Bài hát này", viOther: "bài kia", viAll: "trong ba bài", en: "This song is", enOther: "that one" }, "popular", {
    short: { vi: "ngắn", er: "shorter", est: "shortest", rule: "Short là tính từ ngắn: nối đuôi -er, -est." },
    sad: { vi: "buồn", er: "sadder", est: "saddest", rule: "Sad là tính từ ngắn, một nguyên âm + một phụ âm cuối: gấp đôi d rồi nối đuôi." },
    funny: { vi: "vui nhộn", er: "funnier", est: "funniest", rule: FUNNY },
    popular: { vi: "phổ biến", er: "more popular", est: "most popular", rule: "Popular là tính từ dài: giữ nguyên, đặt more, most đứng trước." },
    good: { vi: "hay", er: "better", est: "best", rule: GOOD },
  }),
  quantity: quantitySet,
};
/** Bảng so sánh hiện ở từng chuyên đề. */
export const BUILDERS: Record<string, { set: keyof typeof SETS; start: Relation }[]> = {
  comparatives: [{ set: "dog", start: "higher" }],
  superlatives: [{ set: "dog", start: "top" }],
  "comparatives-superlatives": [{ set: "song", start: "higher" }],
  "as-as": [{ set: "dog", start: "equal" }, { set: "quantity", start: "equal" }],
};

export type Puzzle = { vi: string; /** Các mảnh theo thứ tự hiện trên màn hình, gồm một mảnh bẫy. */ tiles: string[]; answer: string[]; trap: string; why: string; /** Lời nhắc khi sai thứ tự, nếu khác câu so sánh. */ order?: string };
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
  "comparatives-superlatives": [
    { vi: "Đàn piano nặng hơn đàn ghi-ta.", tiles: ["than", "heavyer", "are", "guitars.", "Pianos", "heavier"], answer: ["Pianos", "are", "heavier", "than", "guitars."], trap: "heavyer", why: "Heavy tận cùng phụ âm + y nên đổi y thành i: heavier." },
    { vi: "Nhạc pop phổ biến hơn nhạc cổ điển.", tiles: ["popular", "popularer", "is", "classical music.", "more", "Pop music", "than"], answer: ["Pop music", "is", "more", "popular", "than", "classical music."], trap: "popularer", why: "Popular là tính từ dài: dùng more popular, không thêm -er." },
    { vi: "Trò chơi này kém thú vị hơn trò chơi kia.", tiles: ["interesting", "less", "that one.", "as", "This game", "than", "is"], answer: ["This game", "is", "less", "interesting", "than", "that one."], trap: "as", why: "Kém hơn là less ... than. Less không đi với as." },
    { vi: "Đây là bộ phim dở nhất trong năm.", tiles: ["film", "baddest", "the", "of the year.", "worst", "This is"], answer: ["This is", "the", "worst", "film", "of the year."], trap: "baddest", why: "Bad là từ đặc biệt: bad, worse, worst." },
    { vi: "Tớ có nhiều sách hơn chị tớ.", tiles: ["books", "most", "than", "I", "more", "have", "my sister."], answer: ["I", "have", "more", "books", "than", "my sister."], trap: "most", why: "Nhiều hơn là more ... than. Most nghĩa là nhiều nhất." },
    { vi: "Lớp tớ có ít học sinh hơn lớp cậu.", tiles: ["less", "students", "has", "your class.", "fewer", "My class", "than"], answer: ["My class", "has", "fewer", "students", "than", "your class."], trap: "less", why: "Students đếm được nên dùng fewer. Less đi với danh từ không đếm được." },
  ],
  "as-as": [
    { vi: "Vẽ tranh thú vị như chụp ảnh.", tiles: ["as", "than", "interesting", "is", "photography.", "Painting", "as"], answer: ["Painting", "is", "as", "interesting", "as", "photography."], trap: "than", why: "So sánh bằng kẹp tính từ giữa hai chữ as, không dùng than." },
    { vi: "Bài kiểm tra này không khó bằng bài trước.", tiles: ["harder", "as", "is", "the last one.", "hard", "not", "as", "This test"], answer: ["This test", "is", "not", "as", "hard", "as", "the last one."], trap: "harder", why: "Ở giữa hai chữ as, tính từ giữ nguyên: hard." },
    { vi: "Hoa vẽ đẹp như anh của bạn ấy.", tiles: ["good", "as", "her brother.", "draws", "well", "Hoa", "as"], answer: ["Hoa", "draws", "as", "well", "as", "her brother."], trap: "good", why: "Draws là động từ hành động nên dùng trạng từ well." },
    { vi: "Nam chạy không nhanh bằng anh của bạn ấy.", tiles: ["fast", "not", "as", "doesn't run", "his brother.", "as", "Nam"], answer: ["Nam", "doesn't run", "as", "fast", "as", "his brother."], trap: "not", why: "Doesn't đã có nghĩa là không, đừng thêm not." },
    { vi: "Tớ có nhiều bạn bằng cậu.", tiles: ["much", "friends", "as", "you.", "I have", "many", "as"], answer: ["I have", "as", "many", "friends", "as", "you."], trap: "much", why: "Friends đếm được nên dùng many. Much đi với danh từ không đếm được." },
    { vi: "Bố tớ không uống nhiều cà phê bằng mẹ tớ.", tiles: ["as", "many coffee", "my mum.", "doesn't drink", "much coffee", "as", "My dad"], answer: ["My dad", "doesn't drink", "as", "much coffee", "as", "my mum."], trap: "many coffee", why: "Coffee ở đây không đếm được nên dùng much." },
  ],
};

/** Kiểm tra câu đã ghép; trả lời nhắc cụ thể khi chưa đúng. */
export function checkPuzzle(p: Puzzle, picked: string[]): { ok: boolean; message: string } {
  if (picked.join("|") === p.answer.join("|")) return { ok: true, message: "Đúng rồi!" };
  if (picked.includes(p.trap)) return { ok: false, message: p.why };
  if (picked.length < p.answer.length) return { ok: false, message: "Câu còn thiếu từ." };
  return { ok: false, message: `Đủ từ rồi nhưng sai thứ tự. Em ghép lần lượt: ${p.order ?? "chủ ngữ, động từ, phần so sánh, phần còn lại"}.` };
}
