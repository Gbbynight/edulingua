import type { Puzzle } from "./comparison";
import type { Contrast } from "./prepositions";

/**
 * Hòa hợp chủ ngữ – động từ, danh từ đứng trước danh từ, ba cách nối câu (lớp 7–9).
 * Khóa là "lớp/slug". Mọi phần ở đây để luyện, không ghi điểm.
 */
export type Choice = { /** Chỗ trống viết là ___ */ en: string; vi?: string; options: string[]; answer: string; why: string };
/** Chủ ngữ cắt thành từng cụm; `main` là cụm quyết định động từ. */
export type Finder = { parts: string[]; main: number; verbs: [right: string, wrong: string]; rest: string; why: string };
export type AgreementLab = { contrasts?: Contrast[]; drill: { title: string; note: string; items: Choice[] }; puzzles: Puzzle[]; maker?: boolean; finder?: boolean };

export const STARTS = [["some", "nào đó"], ["any", "bất kì"], ["no", "không"], ["every", "mọi"]] as const;
export const ENDS = [["body", "người"], ["one", "người"], ["thing", "vật, việc"]] as const;
export type Start = (typeof STARTS)[number][0];
export type End = (typeof ENDS)[number][0];
/** Ghép hai mảnh; no one viết rời. */
export const makeWord = (s: Start, e: End) => (s === "no" && e === "one" ? "no one" : s + e);
type Said = { vi: string; en: string; sentenceVi: string };
const PERSON: Record<Start, Said> = {
  some: { vi: "ai đó", en: "@ is at the gate.", sentenceVi: "Có ai đó ở cổng." },
  any: { vi: "ai (trong câu hỏi, phủ định)", en: "Is @ at the gate?", sentenceVi: "Có ai ở cổng không?" },
  no: { vi: "không ai", en: "@ is at the gate.", sentenceVi: "Không có ai ở cổng." },
  every: { vi: "mọi người", en: "@ is at the gate.", sentenceVi: "Mọi người đang ở cổng." },
};
const THING: Record<Start, Said> = {
  some: { vi: "cái gì đó", en: "@ is on the stove.", sentenceVi: "Có cái gì đó trên bếp." },
  any: { vi: "cái gì (trong câu hỏi, phủ định)", en: "Is @ on the stove?", sentenceVi: "Có gì trên bếp không?" },
  no: { vi: "không có gì", en: "@ is on the stove.", sentenceVi: "Không có gì trên bếp." },
  every: { vi: "mọi thứ", en: "@ is on the stove.", sentenceVi: "Mọi thứ đang ở trên bếp." },
};
export function describeWord(s: Start, e: End) {
  const word = makeWord(s, e), d = (e === "thing" ? THING : PERSON)[s];
  return { word, vi: d.vi, sentence: d.en.replace("@", d.en.startsWith("@") ? word[0].toUpperCase() + word.slice(1) : word), sentenceVi: d.sentenceVi };
}

export const FINDERS: Finder[] = [
  { parts: ["The basket", "of oranges"], main: 0, verbs: ["is", "are"], rest: "on the chair.", why: "Cái ở trên ghế là cái giỏ. Of oranges chỉ nói giỏ đựng gì." },
  { parts: ["The girls", "in the blue car"], main: 0, verbs: ["are", "is"], rest: "my cousins.", why: "Các cô gái là em họ tôi, không phải chiếc xe." },
  { parts: ["The dog", "that chased the cats"], main: 0, verbs: ["belongs", "belong"], rest: "to Mr Ba.", why: "Con chó là của ông Ba. Phần that chased the cats chỉ nói rõ con nào." },
  { parts: ["Washing", "the dishes"], main: 0, verbs: ["is", "are"], rest: "my job at home.", why: "Việc của tôi là rửa bát, một việc nên là số ít." },
  { parts: ["The singer,", "as well as the dancers,"], main: 0, verbs: ["is", "are"], rest: "on the bus.", why: "As well as chỉ kèm thêm, động từ vẫn chia theo the singer." },
  { parts: ["One", "of the computers"], main: 0, verbs: ["doesn't", "don't"], rest: "work.", why: "Chỉ một máy bị hỏng nên động từ số ít." },
  { parts: ["Neither the coach", "nor the players"], main: 1, verbs: ["want", "wants"], rest: "to stop.", why: "Với neither ... nor, động từ chia theo danh từ gần nó nhất: the players." },
  { parts: ["The price", "of these tickets"], main: 0, verbs: ["has", "have"], rest: "gone up.", why: "Cái tăng lên là giá, không phải vé." },
];

const say = (x: Finder, verb: string) => `${x.parts.join(" ")} ${verb} ${x.rest}`;
export const finderSentence = (x: Finder) => say(x, x.verbs[0]);

const p = (vi: string, tiles: string, answer: string, trap: string, why: string, order: string): Puzzle => ({ vi, tiles: tiles.split(" / "), answer: answer.split(" / "), trap, why, order });
const c = (en: string, options: string, answer: string, why: string, vi?: string): Choice => ({ en, vi, options: options.split(" / "), answer, why });
const basic = "chủ ngữ, động từ, rồi phần còn lại";
const nouns = "chủ ngữ, động từ, từ nói rõ loại nào, rồi danh từ chính";
const join = "câu thứ nhất, từ nối, rồi câu thứ hai";

export const AGREEMENT: Record<string, AgreementLab> = {
  "7/indefinite-pronouns": {
    maker: true,
    contrasts: [
      { a: { en: "*Everyone* is hungry.", vi: "Mọi người đều đói." }, b: { en: "*The boys* are hungry.", vi: "Các bạn nam đều đói." }, tip: "Cả hai câu đều nói về nhiều người, nhưng everyone tính từng người một nên dùng is." },
      { a: { en: "*Nobody* likes snakes.", vi: "Không ai thích rắn." }, b: { en: "We *don't* like snakes.", vi: "Chúng tôi không thích rắn." }, tip: "Nobody đã là không ai rồi nên động từ không cần not." },
      { a: { en: "a *cold* drink", vi: "một đồ uống lạnh" }, b: { en: "something *cold*", vi: "cái gì đó lạnh" }, tip: "Danh từ thường: tính từ đứng trước. Something, anything, nothing: tính từ đứng sau." },
    ],
    drill: {
      title: "Luyện trộn: chọn từ đúng", note: "Chọn từ, chia động từ và vị trí tính từ xen kẽ.",
      items: [
        c("Everybody ___ ice cream.", "love / loves", "loves", "Everybody đi với động từ số ít, thêm -s."),
        c("My cats ___ fish.", "love / loves", "love", "My cats có s, số nhiều, nên động từ không thêm -s."),
        c("There isn't ___ on the roof.", "anybody / nobody", "anybody", "Câu đã có isn't nên dùng anybody."),
        c("Nobody ___ late today.", "was / wasn't", "was", "Nobody đã có nghĩa phủ định, không thêm not."),
        c("I heard ___ outside.", "strange something / something strange", "something strange", "Tính từ đứng sau something."),
        c("___ everything ready?", "Is / Are", "Is", "Everything là số ít nên dùng Is."),
        c("The children ___ tired.", "is / are", "are", "Children là số nhiều dù không có s."),
        c("___ needs help in the kitchen.", "Somebody / Something", "Somebody", "Người mới cần giúp, nên dùng -body."),
      ],
    },
    puzzles: [
      p("Mọi người đều biết bài hát này.", "knows / this song. / know / Everybody", "Everybody / knows / this song.", "know", "Everybody là số ít nên động từ thêm -s.", basic),
      p("Không ai sống ở đây.", "here. / lives / Nobody / doesn't", "Nobody / lives / here.", "doesn't", "Nobody đã có nghĩa phủ định, không thêm doesn't.", basic),
      p("Tôi có một thứ đặc biệt cho bạn.", "special / for you. / I / specially / something / have", "I / have / something / special / for you.", "specially", "Sau something dùng tính từ special, không dùng trạng từ.", "chủ ngữ, động từ, something, tính từ, rồi phần còn lại"),
      p("Hôm nay tôi chưa ăn gì cả.", "anything / today. / eaten / nothing / I / haven't", "I / haven't / eaten / anything / today.", "nothing", "Đã có haven't nên dùng anything, chỉ phủ định một lần.", basic),
    ],
  },
  "8/noun-modifiers": {
    contrasts: [
      { a: { en: "a *yellow* cup", vi: "cái cốc màu vàng" }, b: { en: "a *paper* cup", vi: "cái cốc bằng giấy" }, tip: "Yellow là tính từ: trông thế nào. Paper là danh từ: làm bằng gì." },
      { a: { en: "a *milk bottle*", vi: "chai đựng sữa" }, b: { en: "a *bottle of milk*", vi: "một chai sữa" }, tip: "Milk bottle là cái chai. Bottle of milk là sữa đựng trong chai." },
      { a: { en: "a *flower* garden", vi: "vườn trồng hoa" }, b: { en: "a *garden* flower", vi: "một bông hoa vườn" }, tip: "Flower garden là một khu vườn. Garden flower là một bông hoa." },
      { a: { en: "a *four-hour* film", vi: "bộ phim bốn tiếng" }, b: { en: "The film is *four hours* long.", vi: "Bộ phim dài bốn tiếng." }, tip: "Đứng trước danh từ: gạch nối, không -s. Sau is: viết rời, có -s." },
    ],
    drill: {
      title: "Luyện trộn: cụm nào đúng nghĩa?", note: "Đọc nghĩa tiếng Việt rồi chọn cụm tiếng Anh.",
      items: [
        c("___", "a chocolate cake / a cake chocolate", "a chocolate cake", "Vật chính là cake nên đứng cuối.", "cái bánh sô-cô-la"),
        c("___", "a wall stone / a stone wall", "a stone wall", "Wall là vật chính; stone cho biết chất liệu.", "bức tường bằng đá"),
        c("___", "a toys box / a toy box", "a toy box", "Danh từ đứng trước để số ít, dù hộp có nhiều đồ chơi.", "hộp đựng đồ chơi"),
        c("___", "a healthy worker / a health worker", "a health worker", "Ngành y tế dùng danh từ health. Healthy worker là người lao động khoẻ mạnh.", "nhân viên y tế"),
        c("___", "two bus drivers / two buses driver", "two bus drivers", "Muốn nói nhiều thì đổi từ cuối.", "hai tài xế xe buýt"),
        c("___", "a six-months course / a six-month course", "a six-month course", "Có gạch nối đứng trước danh từ thì không thêm -s.", "khoá học sáu tháng"),
        c("___", "a happy song / a happiness song", "a happy song", "Nói bài hát thế nào thì dùng tính từ.", "một bài hát vui"),
        c("___", "a club sports / a sports club", "a sports club", "Club là vật chính. Sports là từ giữ nguyên s.", "câu lạc bộ thể thao"),
      ],
    },
    puzzles: [
      p("Chị tôi muốn có một cái túi da.", "bag. / wants / My sister / leathers / leather / a", "My sister / wants / a / leather / bag.", "leathers", "Danh từ đứng trước để số ít.", nouns),
      p("Chúng tôi trồng ba cây chanh.", "trees. / We / lemon / planted / three / lemons", "We / planted / three / lemon / trees.", "lemons", "Chỉ từ cuối trees ở số nhiều.", nouns),
      p("Họ có một em bé hai tuổi.", "They / baby. / two-year-old / two-years-old / have / a", "They / have / a / two-year-old / baby.", "two-years-old", "Đứng trước danh từ thì year không thêm -s.", nouns),
      p("Cửa bếp đang mở.", "door / is / open. / kitchen / The / are", "The / kitchen / door / is / open.", "are", "Động từ chia theo từ cuối door, số ít.", "the, từ nói rõ loại nào, danh từ chính, động từ, rồi tính từ"),
    ],
  },
  "8/coordinating-linkers": {
    contrasts: [
      { a: { en: "The room is small, *but* it is bright.", vi: "Căn phòng nhỏ nhưng sáng." }, b: { en: "The room is small; *however*, it is bright.", vi: "Căn phòng nhỏ; tuy nhiên, nó sáng." }, tip: "But: một dấu phẩy ở trước. However: chấm phẩy ở trước, dấu phẩy ở sau." },
      { a: { en: "The park is free, *and* it opens daily.", vi: "Công viên miễn phí và mở cửa hằng ngày." }, b: { en: "The park is free; *moreover*, it opens daily.", vi: "Công viên miễn phí; hơn nữa, nó mở cửa hằng ngày." }, tip: "Moreover thêm một ý cùng chiều như and, nhưng trang trọng hơn." },
      { a: { en: "I was ill, *so* I stayed in bed.", vi: "Tôi ốm nên nằm nghỉ." }, b: { en: "I was ill; *therefore*, I stayed in bed.", vi: "Tôi ốm; vì vậy, tôi nằm nghỉ." }, tip: "Hai câu cùng nghĩa kết quả, khác dấu câu." },
    ],
    drill: {
      title: "Luyện trộn: dấu câu và từ nối", note: "Nhìn cả nghĩa và dấu câu.",
      items: [
        c("The hotel is cheap___ moreover, it is near the beach.", ", / ;", ";", "Trước moreover trong cùng một câu cần dấu chấm phẩy."),
        c("I called you twice___ but you didn't answer.", ", / ;", ",", "But là từ nối ngắn, chỉ cần dấu phẩy ở trước."),
        c("The bike is old; ___, it runs well.", "but / however", "however", "Sau chấm phẩy và trước dấu phẩy là trạng từ nối however."),
        c("She lost her ticket; ___, she couldn't get on the train.", "moreover / therefore", "therefore", "Không lên được tàu là kết quả nên dùng therefore."),
        c("Cycling is healthy; ___, it saves money.", "moreover / however", "moreover", "Tiết kiệm tiền là thêm một ý tốt, cùng chiều."),
        c("You can pay now, ___ you can pay later.", "or / therefore", "or", "Hai lựa chọn nối bằng or, trước nó là dấu phẩy."),
        c("The lake looks calm; ___, it is very deep.", "however / so", "however", "Ý trái với mong đợi; so không đứng giữa chấm phẩy và dấu phẩy."),
        c("It was getting dark, ___ we turned on the lights.", "so / therefore", "so", "Chỉ có dấu phẩy ở trước nên dùng từ nối ngắn so."),
      ],
    },
    puzzles: [
      p("Trời nóng nên tôi mở cửa sổ.", "I opened the window. / so / It was hot, / so that", "It was hot, / so / I opened the window.", "so that", "Kết quả dùng so; so that nghĩa là để mà.", join),
      p("Cuốn sách dày; tuy nhiên, nó dễ đọc.", "it is easy to read. / The book is thick; / but / however,", "The book is thick; / however, / it is easy to read.", "but", "Đã có dấu chấm phẩy thì dùng however, có dấu phẩy theo sau.", join),
      p("Chợ ở gần; hơn nữa, rau tươi.", "The market is near; / although / the vegetables are fresh. / moreover,", "The market is near; / moreover, / the vegetables are fresh.", "although", "Thêm một ý cùng chiều thì dùng moreover.", join),
    ],
  },
  "9/subject-verb-agreement": {
    finder: true,
    drill: {
      title: "Luyện trộn: số ít hay số nhiều?", note: "Các bẫy xen kẽ nhau. Em tìm từ quyết định động từ trước.",
      items: [
        c("The news ___ not as bad as we thought.", "is / are", "is", "News có s nhưng là số ít."),
        c("Drinking enough water ___ you healthy.", "keep / keeps", "keeps", "Drinking enough water là một việc, số ít."),
        c("One of the lamps ___ broken.", "is / are", "is", "Chỉ một cái đèn bị hỏng."),
        c("The people in this village ___ kind.", "is / are", "are", "People là số nhiều dù không có s."),
        c("The number of birds here ___ fallen.", "has / have", "has", "The number of nói về con số, số ít."),
        c("A number of birds ___ flown away.", "has / have", "have", "A number of nghĩa là nhiều, số nhiều."),
        c("Ten minutes ___ not enough.", "is / are", "is", "Một khoảng thời gian tính là một khối."),
        c("Either Lan or her sisters ___ the cooking.", "does / do", "do", "Với either ... or, chia theo danh từ gần nhất: her sisters."),
      ],
    },
    puzzles: [
      p("Chơi thể thao giúp tôi thư giãn.", "helps / relax. / help / Playing / sports / me", "Playing / sports / helps / me / relax.", "help", "Playing sports là một việc nên động từ thêm -s.", basic),
      p("Một trong những người bạn của tôi biết nấu phở.", "cook pho. / my friends / One of / can / my friend", "One of / my friends / can / cook pho.", "my friend", "Sau one of là danh từ số nhiều.", basic),
      p("Chiếc túi đựng những cuốn sách ở trên sàn.", "is / on the floor. / of books / The bag / are", "The bag / of books / is / on the floor.", "are", "Cái ở trên sàn là chiếc túi, số ít.", "danh từ chính, phần chen giữa, động từ, rồi phần còn lại"),
      p("Dậy sớm không khó.", "up early / isn't / hard. / Getting / Get", "Getting / up early / isn't / hard.", "Get", "Động từ làm chủ ngữ phải đổi thành V-ing.", basic),
    ],
  },
};
