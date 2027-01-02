/** Ghép câu so sánh (v0.15.2, lớp 7 từ v0.17.1, trạng từ lớp 8 từ v0.17.2): câu gốc giữ nguyên, chỉ thêm phần so sánh. Hàm thuần, không ghi điểm. */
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

type Adverb = { v: string; base: string; vi: [string, string]; er: string; est: string; rule: string };
/** So sánh cách làm một việc: mỗi trạng từ đi với một động từ hợp nghĩa. */
function adverbSet(chant: string, first: string, words: Record<string, Adverb>): BuilderSet {
  return {
    title: "Một câu gốc, bốn kiểu so sánh",
    labels: { equal: "Bằng", lower: "Không bằng", higher: "Hơn", top: "Nhất" },
    words: Object.keys(words), first, chant,
    base: (w) => `Nam ${words[w].v} ${w}.`,
    compare(rel, w) {
      const { v, base, vi: [does, how], er, est, rule } = words[w];
      switch (rel) {
        case "equal": return { vi: `Nam ${does} ${how} *bằng* Long.`, en: `Nam ${v} *as* ${w} *as* Long.`, note: "Bằng nhau: kẹp trạng từ vào giữa hai chữ as. Trạng từ giữ nguyên." };
        case "lower": return { vi: `Nam ${does} *không* ${how} *bằng* Long.`, en: `Nam *doesn't* ${base} *as* ${w} *as* Long.`, note: `Không bằng: đổi câu "bằng" sang phủ định. Sau doesn't dùng ${base}.${er.startsWith("more ") ? ` Cách nói khác: Nam ${v} less ${w} than Long.` : ""}` };
        case "higher": return { vi: `Nam ${does} ${how} *hơn* Long.`, en: `Nam ${v} *${er} than* Long.`, note: rule };
        case "top": return { vi: `Nam ${does} ${how} *nhất* lớp.`, en: `Nam ${v} *the ${est}* in the class.`, note: `${rule} So sánh nhất có the đứng trước.` };
      }
    },
  };
}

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
  shortAdverbs: adverbSet("ngắn thì nối đuôi, không thêm more, most.", "fast", {
    fast: { v: "runs", base: "run", vi: ["chạy", "nhanh"], er: "faster", est: "fastest", rule: "Fast là trạng từ ngắn: nối đuôi -er, -est." },
    hard: { v: "works", base: "work", vi: ["làm việc", "chăm"], er: "harder", est: "hardest", rule: "Hard là trạng từ ngắn: nối đuôi -er, -est. Đừng nhầm với hardly (hầu như không)." },
    high: { v: "jumps", base: "jump", vi: ["nhảy", "cao"], er: "higher", est: "highest", rule: "High là trạng từ ngắn: nối đuôi -er, -est." },
    late: { v: "goes to bed", base: "go to bed", vi: ["đi ngủ", "muộn"], er: "later", est: "latest", rule: "Late tận cùng là e: chỉ thêm -r, -st." },
    early: { v: "gets up", base: "get up", vi: ["dậy", "sớm"], er: "earlier", est: "earliest", rule: "Early đổi y thành i rồi nối đuôi." },
  }),
  longAdverbs: adverbSet("đuôi -ly thì more, most đứng trước; well, badly phải học thuộc.", "quickly", {
    quickly: { v: "eats", base: "eat", vi: ["ăn", "nhanh"], er: "more quickly", est: "most quickly", rule: "Quickly có đuôi -ly: giữ nguyên, đặt more, most đứng trước." },
    carefully: { v: "writes", base: "write", vi: ["viết", "cẩn thận"], er: "more carefully", est: "most carefully", rule: "Carefully có đuôi -ly: giữ nguyên, đặt more, most đứng trước." },
    clearly: { v: "speaks", base: "speak", vi: ["nói", "rõ"], er: "more clearly", est: "most clearly", rule: "Clearly có đuôi -ly: giữ nguyên, đặt more, most đứng trước." },
    well: { v: "sings", base: "sing", vi: ["hát", "hay"], er: "better", est: "best", rule: "Well là từ đặc biệt: better, best." },
    badly: { v: "draws", base: "draw", vi: ["vẽ", "xấu"], er: "worse", est: "worst", rule: "Badly là từ đặc biệt: worse, worst." },
  }),
};
/** Bảng so sánh hiện ở từng chuyên đề. */
export const BUILDERS: Record<string, { set: keyof typeof SETS; start: Relation }[]> = {
  comparatives: [{ set: "dog", start: "higher" }],
  superlatives: [{ set: "dog", start: "top" }],
  "comparatives-superlatives": [{ set: "song", start: "higher" }],
  "as-as": [{ set: "dog", start: "equal" }, { set: "quantity", start: "equal" }],
  "comparative-adverbs-short": [{ set: "shortAdverbs", start: "higher" }],
  "comparative-adverbs-long-irregular": [{ set: "longAdverbs", start: "higher" }],
};

export type Puzzle = { vi: string; /** Hai câu tiếng Anh cần nối thành một. */ from?: string; /** Các mảnh theo thứ tự hiện trên màn hình, gồm một mảnh bẫy. */ tiles: string[]; answer: string[]; trap: string; why: string; /** Lời nhắc khi sai thứ tự, nếu khác câu so sánh. */ order?: string };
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
  "comparative-adverbs-short": [
    { vi: "Thỏ chạy nhanh hơn rùa.", tiles: ["than", "Rabbits", "more", "faster", "tortoises.", "run"], answer: ["Rabbits", "run", "faster", "than", "tortoises."], trap: "more", why: "Faster đã có đuôi -er nghĩa là hơn, không thêm more." },
    { vi: "Bố tớ dậy sớm hơn mẹ tớ.", tiles: ["earlyer", "my mum.", "gets up", "than", "My dad", "earlier"], answer: ["My dad", "gets up", "earlier", "than", "my mum."], trap: "earlyer", why: "Early đổi y thành i rồi thêm -er: earlier." },
    { vi: "Xe buýt đến muộn hơn hôm qua.", tiles: ["lateer", "came", "yesterday.", "later", "The bus", "than"], answer: ["The bus", "came", "later", "than", "yesterday."], trap: "lateer", why: "Late tận cùng là e nên chỉ thêm -r: later." },
    { vi: "Diều của tớ bay cao hơn nhiều so với diều của cậu.", tiles: ["than", "very higher", "flies", "yours.", "My kite", "much higher"], answer: ["My kite", "flies", "much higher", "than", "yours."], trap: "very higher", why: "Trước so sánh hơn dùng much, không dùng very." },
    { vi: "Nam học chăm hơn anh của bạn ấy.", tiles: ["his brother.", "hardlier", "studies", "than", "harder", "Nam"], answer: ["Nam", "studies", "harder", "than", "his brother."], trap: "hardlier", why: "Trạng từ hard thêm -er: harder. Không có từ hardlier." },
    { vi: "Lan bơi nhanh nhất lớp.", tiles: ["in the class.", "the fastest", "Lan", "the most fastest", "swims"], answer: ["Lan", "swims", "the fastest", "in the class."], trap: "the most fastest", why: "Fastest đã có đuôi -est nghĩa là nhất, không thêm most." },
  ],
  "comparative-adverbs-long-irregular": [
    { vi: "Long ăn không nhanh bằng anh của bạn ấy.", tiles: ["as", "quick", "doesn't eat", "his brother.", "quickly", "as", "Long"], answer: ["Long", "doesn't eat", "as", "quickly", "as", "his brother."], trap: "quick", why: "Eat là động từ hành động nên dùng trạng từ quickly." },
    { vi: "Lan viết cẩn thận hơn em trai của bạn ấy.", tiles: ["careful", "than", "writes", "more", "Lan", "carefully", "her brother."], answer: ["Lan", "writes", "more", "carefully", "than", "her brother."], trap: "careful", why: "Writes là động từ hành động nên dùng trạng từ carefully." },
    { vi: "Cô ấy nói tiếng Anh tốt hơn trước.", tiles: ["better", "before.", "speaks English", "gooder", "than", "She"], answer: ["She", "speaks English", "better", "than", "before."], trap: "gooder", why: "Trạng từ của good là well, so sánh hơn là better." },
    { vi: "Đội tớ chơi tệ hơn đội cậu.", tiles: ["played", "badlier", "your team.", "My team", "worse", "than"], answer: ["My team", "played", "worse", "than", "your team."], trap: "badlier", why: "Badly là từ đặc biệt, so sánh hơn là worse." },
    { vi: "Tớ đi bơi ít thường xuyên hơn chị tớ.", tiles: ["less often", "than", "I", "my sister.", "less oftener", "go swimming"], answer: ["I", "go swimming", "less often", "than", "my sister."], trap: "less oftener", why: "Sau less, trạng từ giữ nguyên: less often." },
    { vi: "Minh làm việc cẩn thận nhất nhóm.", tiles: ["carefully", "the more", "in the group.", "works", "the most", "Minh"], answer: ["Minh", "works", "the most", "carefully", "in the group."], trap: "the more", why: "More nghĩa là hơn. Nhất là the most." },
  ],
};

/** Kiểm tra câu đã ghép; trả lời nhắc cụ thể khi chưa đúng. */
export function checkPuzzle(p: Puzzle, picked: string[]): { ok: boolean; message: string } {
  if (picked.join("|") === p.answer.join("|")) return { ok: true, message: "Đúng rồi!" };
  if (picked.includes(p.trap)) return { ok: false, message: p.why };
  if (picked.length < p.answer.length) return { ok: false, message: "Câu còn thiếu từ." };
  return { ok: false, message: `Đủ từ rồi nhưng sai thứ tự. Em ghép lần lượt: ${p.order ?? "chủ ngữ, động từ, phần so sánh, phần còn lại"}.` };
}
