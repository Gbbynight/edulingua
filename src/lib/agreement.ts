import type { Puzzle } from "./comparison";
import type { Contrast } from "./prepositions";

/**
 * Hòa hợp chủ ngữ – động từ, danh từ đứng trước danh từ, ba cách nối câu, mạo từ, kiểm tra danh từ, hai chữ to, từ phủ định, đảo ngữ, động từ nối, used to, there is, mệnh đề quan hệ (lớp 6–9). Khung đổi dạng câu: `sentence-forms.ts`.
 * Khóa là "lớp/slug". Mọi phần ở đây để luyện, không ghi điểm.
 */
export type Choice = { /** Chỗ trống viết là ___ */ en: string; vi?: string; options: string[]; answer: string; why: string };
/** Chủ ngữ cắt thành từng cụm; `main` là cụm quyết định động từ. */
export type Finder = { parts: string[]; main: number; verbs: [right: string, wrong: string]; rest: string; why: string };
export type AgreementLab = { contrasts?: Contrast[]; drill: { title: string; note: string; items: Choice[] }; puzzles: Puzzle[]; maker?: boolean; finder?: boolean; checker?: boolean; /** Hai câu hỏi chọn đại từ quan hệ: `relative-steps.ts` */ steps?: boolean };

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
/** Nối hai câu thành một. */
const join2 = (from: string, tiles: string, answer: string, trap: string, why: string, order: string): Puzzle => ({ ...p("Nối thành một câu:", tiles, answer, trap, why, order), from });
const basic = "chủ ngữ, động từ, rồi phần còn lại";
const nouns = "chủ ngữ, động từ, từ nói rõ loại nào, rồi danh từ chính";
const join = "câu thứ nhất, từ nối, rồi câu thứ hai";

export const AGREEMENT: Record<string, AgreementLab> = {
  "6/there-is-there-are": {
    contrasts: [
      { a: { en: "*There is* a kite in the tree.", vi: "Trên cây có một con diều." }, b: { en: "I *have* a kite.", vi: "Tôi có một con diều." }, tip: "Nói ở đâu có gì: there is. Nói ai có gì: have, has." },
      { a: { en: "*There is* a bank on this street.", vi: "Trên phố này có một ngân hàng." }, b: { en: "*It is* a bank.", vi: "Đó là một ngân hàng." }, tip: "There is: có cái gì ở đâu. It is: vật đó là gì." },
      { a: { en: "*There is* a book and two pens.", vi: "Có một quyển sách và hai cái bút." }, b: { en: "*There are* two pens and a book.", vi: "Có hai cái bút và một quyển sách." }, tip: "Nhìn thứ được kể đầu tiên: a book đi với is, two pens đi với are." },
    ],
    drill: {
      title: "Luyện trộn: có gì ở đâu?", note: "Ở đâu có gì, hay ai có gì? Một hay nhiều?",
      items: [
        c("___ a spider on the wall!", "There is / There has", "There is", "There không đi với has."),
        c("There ___ lots of stars tonight.", "is / are", "are", "Stars là số nhiều."),
        c("There ___ a lot of snow in January.", "is / are", "is", "Snow không đếm được nên dùng is."),
        c("My aunt ___ two cafés.", "there are / has", "has", "Nói ai có gì thì dùng have, has."),
        c("There aren't ___ clouds today.", "any / no", "any", "Aren't đã là phủ định, không thêm no."),
        c("How many windows ___?", "there are / are there", "are there", "Trong câu hỏi, are đứng trước there."),
        c("Is there a zoo in your city? – Yes, ___.", "it is / there is", "there is", "Hỏi bằng is there thì trả lời bằng there is."),
        c("There ___ a banana in my bag.", "is / are", "is", "Một quả chuối nên dùng is."),
      ],
    },
    puzzles: [
      p("Gần trường có một cây cầu.", "a bridge / There / has / near the school. / is", "There / is / a bridge / near the school.", "has", "There đi với is, không đi với has.", "there, be, có cái gì, rồi ở đâu"),
      p("Trong vườn không có con ong nào.", "any / There / isn't / bees / aren't / in the garden.", "There / aren't / any / bees / in the garden.", "isn't", "Bees là số nhiều nên dùng aren't.", "there, aren't, any, danh từ, rồi ở đâu"),
      p("Thành phố này có sân bay không?", "there / Does / an airport / Is / in this city?", "Is / there / an airport / in this city?", "Does", "Câu có be thì đưa is lên đầu, không mượn does.", "is, there, có cái gì, rồi ở đâu"),
    ],
  },
  "8/object-adjective": {
    contrasts: [
      { a: { en: "We found the cave *easily*.", vi: "Chúng tôi tìm ra cái hang một cách dễ dàng." }, b: { en: "We found the cave *scary*.", vi: "Chúng tôi thấy cái hang đáng sợ." }, tip: "Easily tả việc tìm: trạng từ. Scary tả cái hang: tính từ." },
      { a: { en: "The joke made me *smile*.", vi: "Câu đùa làm tôi mỉm cười." }, b: { en: "The joke made me *cheerful*.", vi: "Câu đùa làm tôi vui vẻ." }, tip: "Sau make + tân ngữ có thể là động từ không có to, hoặc tính từ." },
      { a: { en: "*Keep* the baby *warm*.", vi: "Hãy giữ ấm cho em bé." }, b: { en: "*Keep walking*.", vi: "Cứ đi tiếp đi." }, tip: "Keep + tân ngữ + tính từ: giữ cho. Keep + V-ing: tiếp tục." },
    ],
    drill: {
      title: "Luyện trộn: tính từ, trạng từ hay động từ?", note: "Hỏi: từ cần điền tả tân ngữ hay tả cách làm?",
      items: [
        c("The new paint makes the house ___.", "beautifully / beautiful", "beautiful", "Tả ngôi nhà nên dùng tính từ."),
        c("Ice keeps the fish ___.", "fresh / freshly", "fresh", "Tả con cá nên dùng tính từ."),
        c("My dad finds golf ___.", "bored / boring", "boring", "Môn gôn gây chán: boring. Người thấy chán mới là bored."),
        c("The story made the boy ___ of ghosts.", "dream / to dream", "dream", "Make + tân ngữ + động từ không có to."),
        c("She answered the letter ___.", "politely / polite", "politely", "Tả cách trả lời nên dùng trạng từ."),
        c("I find ___ hard to remember names.", "that / it", "it", "Trước tính từ + to V cần it."),
        c("The cold wind made our hands ___.", "numb / numbly", "numb", "Tả đôi tay nên dùng tính từ numb (tê)."),
        c("The coach makes the team ___ every morning.", "to run / run", "run", "Make + tân ngữ + động từ không có to."),
      ],
    },
    puzzles: [
      p("Tấm chăn giữ ấm cho em bé.", "the baby / keeps / warmly. / The blanket / warm.", "The blanket / keeps / the baby / warm.", "warmly.", "Warm tả em bé nên dùng tính từ.", "chủ ngữ, động từ, tân ngữ, rồi tính từ"),
      p("Tin đó làm cô ấy bật khóc.", "her / The news / to cry. / cry. / made", "The news / made / her / cry.", "to cry.", "Sau make + tân ngữ, động từ không có to.", "chủ ngữ, made, tân ngữ, rồi động từ"),
      p("Tôi thấy khó ngủ ở đây.", "hard / find / to sleep here. / it / I / hardly", "I / find / it / hard / to sleep here.", "hardly", "Cần tính từ hard; hardly nghĩa là hầu như không.", "chủ ngữ, find, it, tính từ, rồi to V"),
    ],
  },
  "9/relative-pronouns": {
    steps: true,
    contrasts: [
      { a: { en: "The girl *who called me* is Vy.", vi: "Cô gái gọi cho tôi là Vy." }, b: { en: "The girl *who I called* is Vy.", vi: "Cô gái tôi gọi là Vy." }, tip: "Câu đầu: who làm chủ ngữ của called. Câu sau: I đã là chủ ngữ, who làm tân ngữ, có thể dùng whom." },
      { a: { en: "The man *to whom* I wrote never replied.", vi: "Người đàn ông tôi viết thư cho không hồi âm." }, b: { en: "The man *who* I wrote *to* never replied.", vi: "Người đàn ông tôi viết thư cho không hồi âm." }, tip: "Nói về người, giới từ đứng trước thì phải dùng whom. Để giới từ ở cuối thì dùng who, that hoặc bỏ từ nối." },
      { a: { en: "I know a boy *who's* very funny.", vi: "Tôi biết một cậu bé rất hài hước." }, b: { en: "I know a boy *whose* dog is very funny.", vi: "Tôi biết một cậu bé có con chó rất buồn cười." }, tip: "Who's là who is. Whose đứng trước danh từ, chỉ sở hữu." },
    ],
    drill: {
      title: "Luyện trộn: chọn từ nối", note: "Người hay vật? Mệnh đề thiếu gì?",
      items: [
        c("The pilot ___ flew the plane was calm.", "which / who", "who", "Người, thiếu chủ ngữ của flew."),
        c("The chair ___ leg is broken belongs to Dad.", "whose / which", "whose", "Chân của cái ghế. Whose dùng được cho cả vật."),
        c("The friend with ___ I share a room is Ben.", "who / whom", "whom", "Ngay sau giới từ with dùng whom."),
        c("The shoes ___ you want are too small.", "that / whose", "that", "Vật, thiếu tân ngữ của want."),
        c("The bag ___ hangs on the door is Mum's.", "who / which", "which", "Vật, thiếu chủ ngữ của hangs."),
        c("The neighbours ___ we invited brought fruit.", "that / which", "that", "Người thì không dùng which; that dùng được cho cả người và vật."),
        c("The chef to ___ she spoke was from Italy.", "that / whom", "whom", "Ngay sau giới từ không dùng that."),
        c("The singer ___ voice I love is only sixteen.", "whose / who", "whose", "Giọng hát của ca sĩ: whose + danh từ."),
      ],
    },
    puzzles: [
      join2("The boy won the race. He is my cousin.", "he / is my cousin. / who / won the race / The boy", "The boy / who / won the race / is my cousin.", "he", "Who đã thay he nên bỏ he.", "danh từ, who, phần còn lại của câu thứ nhất, rồi câu thứ hai"),
      join2("I have a friend. Her mother is a vet.", "whose / is a vet. / her / I have / mother / a friend", "I have / a friend / whose / mother / is a vet.", "her", "Whose đã thay her nên bỏ her.", "câu thứ nhất, whose, danh từ, rồi phần còn lại"),
      join2("The box was heavy. We carried it.", "was heavy. / it / that we carried / The box", "The box / that we carried / was heavy.", "it", "That đã thay it nên bỏ it.", "danh từ, mệnh đề tả danh từ đó, rồi phần còn lại"),
    ],
  },
  "9/defining-relative-clauses": {
    contrasts: [
      { a: { en: "The dog *that bit me* was small.", vi: "Con chó cắn tôi thì nhỏ." }, b: { en: "The dog *I fed* was small.", vi: "Con chó tôi cho ăn thì nhỏ." }, tip: "Câu đầu: that là chủ ngữ của bit nên phải giữ. Câu sau: I đã là chủ ngữ nên bỏ được that." },
      { a: { en: "The players *who trained hard* won.", vi: "Những cầu thủ tập chăm đã thắng." }, b: { en: "The players *whose coach was strict* won.", vi: "Những cầu thủ có huấn luyện viên nghiêm khắc đã thắng." }, tip: "Who thay các cầu thủ. Whose coach: huấn luyện viên của các cầu thủ." },
    ],
    drill: {
      title: "Luyện trộn: giữ hay bỏ?", note: "Tìm chủ ngữ của động từ trong mệnh đề.",
      items: [
        c("The key that ___ this door is lost.", "it opens / opens", "opens", "That đã là chủ ngữ nên không thêm it."),
        c("The letter I ___ was from Lan.", "received / received it", "received", "Mệnh đề đã tả the letter nên không lặp lại it."),
        c("The farmers ___ rice here work very hard.", "who grow / grow", "who grow", "Who làm chủ ngữ của grow nên không bỏ được."),
        c("The song ___ on the radio is new.", "is playing / that is playing", "that is playing", "That làm chủ ngữ nên không bỏ được."),
        c("The girls ___ next to us were singing.", "sat / who sat", "who sat", "Who làm chủ ngữ của sat nên không bỏ được."),
        c("The boots ___ are very comfortable.", "you gave me / you gave me them", "you gave me", "Mệnh đề đã tả the boots nên không lặp lại them."),
        c("The man ___ umbrella I took was angry.", "whose / who", "whose", "Cái ô của người đàn ông: whose + danh từ."),
        c("Students who ___ late must sign this book.", "arriving / arrive", "arrive", "Sau who cần động từ đã chia."),
      ],
    },
    puzzles: [
      join2("The hat was cheap. I bought it.", "I bought / was cheap. / it / The hat", "The hat / I bought / was cheap.", "it", "Mệnh đề đã tả the hat nên bỏ it.", "danh từ, mệnh đề tả danh từ đó, rồi phần còn lại"),
      join2("The women are nurses. They live here.", "they / are nurses. / who / The women / live here", "The women / who / live here / are nurses.", "they", "Who đã thay they nên bỏ they.", "danh từ, who, mệnh đề, rồi phần còn lại"),
      join2("This is the bird. It sings at night.", "it / at night. / sings / This is / that / the bird", "This is / the bird / that / sings / at night.", "it", "That đã thay it nên bỏ it.", "câu thứ nhất, that, rồi phần còn lại của câu thứ hai"),
    ],
  },
  "9/non-defining-relative-clauses": {
    contrasts: [
      { a: { en: "Da Lat, *which* is cool, attracts many visitors.", vi: "Đà Lạt, nơi có khí hậu mát mẻ, thu hút nhiều du khách." }, b: { en: "The city *that* she likes is cool.", vi: "Thành phố cô ấy thích thì mát mẻ." }, tip: "Sau dấu phẩy không dùng that. Không có dấu phẩy thì dùng được." },
      { a: { en: "Uncle Tu, *who* is a driver, knows every road.", vi: "Chú Tú, một tài xế, biết mọi con đường." }, b: { en: "Uncle Tu, *whose* taxi is green, knows every road.", vi: "Chú Tú, người có chiếc taxi màu xanh, biết mọi con đường." }, tip: "Who thay chú Tú. Whose taxi: taxi của chú Tú." },
    ],
    drill: {
      title: "Luyện trộn: thêm thông tin", note: "Người hay vật? Sau dấu phẩy không dùng that.",
      items: [
        c("Fansipan, ___ is 3,147 metres high, is in the north.", "that / which", "which", "Sau dấu phẩy không dùng that."),
        c("My grandfather, ___ is eighty, still rides a bike.", "who / that", "who", "Người, sau dấu phẩy dùng who."),
        c("Ms Ngoc, ___ son is in my class, is a dentist.", "who / whose", "whose", "Con trai của cô Ngọc: whose + danh từ."),
        c("This laptop, ___ I use every day, is very old.", "which / that", "which", "Vật, sau dấu phẩy dùng which."),
        c("Peter, ___ we met in Hoi An, sent us a card.", "which / whom", "whom", "Peter là người, làm tân ngữ của met."),
        c("The Mekong, ___ through Vietnam, is very long.", "which flows / which it flows", "which flows", "Which đã là chủ ngữ nên không thêm it."),
        c("Quang, ___, won the game.", "plays chess well / who plays chess well", "who plays chess well", "Không bỏ được who sau dấu phẩy."),
        c("My phone, ___ screen is broken, still works.", "whose / which", "whose", "Màn hình của điện thoại: whose + danh từ."),
      ],
    },
    puzzles: [
      join2("Mr Long is a farmer. He keeps bees.", "he / is a farmer. / Mr Long, / keeps bees, / who", "Mr Long, / who / keeps bees, / is a farmer.", "he", "Who đã thay he nên bỏ he.", "tên người, who, thông tin thêm, rồi phần còn lại"),
      join2("Ba Be Lake is in the north. It is very deep.", "that / is in the north. / which / Ba Be Lake, / is very deep,", "Ba Be Lake, / which / is very deep, / is in the north.", "that", "Sau dấu phẩy không dùng that.", "tên hồ, which, thông tin thêm, rồi phần còn lại"),
      join2("Nga speaks good English. Her father is a guide.", "speaks good English. / her / father / whose / is a guide, / Nga,", "Nga, / whose / father / is a guide, / speaks good English.", "her", "Whose đã thay her nên bỏ her.", "tên người, whose, danh từ, thông tin thêm, rồi phần còn lại"),
    ],
  },
  "9/relative-adverbs": {
    contrasts: [
      { a: { en: "The house *where* he lives is small.", vi: "Ngôi nhà anh ấy sống thì nhỏ." }, b: { en: "The house *which* he built is small.", vi: "Ngôi nhà anh ấy xây thì nhỏ." }, tip: "He lives đã đủ ý: where. He built cái gì? Còn thiếu tân ngữ: which." },
      { a: { en: "Nam drew a map, *which* was very clear.", vi: "Nam vẽ một tấm bản đồ, nó rất rõ." }, b: { en: "Nam drew a map, *which* was very kind of him.", vi: "Nam vẽ một tấm bản đồ, bạn ấy thật tốt bụng." }, tip: "Câu đầu: which là tấm bản đồ. Câu sau: which là cả việc Nam vẽ bản đồ." },
      { a: { en: "*Those who* practise every day improve.", vi: "Những người luyện tập hằng ngày sẽ tiến bộ." }, b: { en: "*Anyone who* practises every day improves.", vi: "Ai luyện tập hằng ngày cũng tiến bộ." }, tip: "Those who đi với động từ số nhiều. Anyone who đi với động từ số ít." },
    ],
    drill: {
      title: "Luyện trộn: mệnh đề đã đủ ý chưa?", note: "Đủ ý: where, when, why. Còn thiếu: which, that.",
      items: [
        c("The bakery ___ she works opens at six.", "which / where", "where", "She works đã đủ ý."),
        c("The bakery ___ she owns opens at six.", "which / where", "which", "She owns cái gì? Còn thiếu tân ngữ."),
        c("Friday is the day ___ the market is busy.", "when / which", "when", "The market is busy đã đủ ý."),
        c("He ate my cake, ___ was rude.", "that / which", "which", "Nói thêm về cả việc ăn bánh: dấu phẩy + which."),
        c("The garden ___ we bought is full of bees.", "that / where", "that", "We bought cái gì? Còn thiếu tân ngữ."),
        c("The room where we ___ is upstairs.", "study in / study", "study", "Where đã có nghĩa “ở trong đó”."),
        c("Those who ___ early can choose a seat.", "come / comes", "come", "Those là số nhiều."),
        c("The reason ___ I called is simple.", "which / why", "why", "I called đã đủ ý, nói lí do dùng why."),
      ],
    },
    puzzles: [
      join2("This is the field. We fly kites there.", "there. / where / This is / we fly kites. / the field", "This is / the field / where / we fly kites.", "there.", "Where đã thay there nên bỏ there.", "câu thứ nhất, where, rồi câu thứ hai"),
      join2("She lost the key. That was a problem.", "was a problem. / that / She / lost the key, / which", "She / lost the key, / which / was a problem.", "that", "Sau dấu phẩy dùng which, không dùng that.", "câu thứ nhất, which, rồi phần còn lại"),
      p("Những ai thích hát thì đứng ở đây.", "which / stand here. / Those / like singing / who", "Those / who / like singing / stand here.", "which", "Nói về người nên dùng who.", "those, who, mệnh đề, rồi động từ chính"),
    ],
  },
  "8/linking-verbs": {
    contrasts: [
      { a: { en: "He works *like* a horse.", vi: "Anh ấy làm việc quần quật (như ngựa)." }, b: { en: "He works *as* a farmer.", vi: "Anh ấy làm nông dân." }, tip: "Like: giống như, không phải thật. As: nghề thật." },
      { a: { en: "You look *good*.", vi: "Trông bạn ổn đấy, đẹp đấy." }, b: { en: "You cook *well*.", vi: "Bạn nấu ăn giỏi." }, tip: "Look là động từ nối, đi với tính từ good. Cook là hành động, đi với trạng từ well." },
      { a: { en: "The idea *is* new.", vi: "Ý tưởng đó mới." }, b: { en: "The idea *sounds* new.", vi: "Ý tưởng đó nghe có vẻ mới." }, tip: "Chỉ cần một động từ nối: is hoặc sounds, không nói is sounds." },
    ],
    drill: {
      title: "Luyện trộn: sau động từ này là gì?", note: "Hỏi: từ này nối hay chỉ hành động?",
      items: [
        c("Your new shoes look ___.", "expensively / expensive", "expensive", "Look là động từ nối nên dùng tính từ."),
        c("The wind sounds ___ a wolf.", "like / as", "like", "Nghe giống như sói, không phải sói thật."),
        c("He answered the question ___.", "polite / politely", "politely", "Answer là hành động nên dùng trạng từ."),
        c("My neighbour works ___ a postman.", "as / like", "as", "Postman là nghề thật của người đó."),
        c("The milk ___ sour.", "is taste / tastes", "tastes", "Taste đã là động từ, không thêm is."),
        c("The lake ___ calm this morning.", "seems / seems like", "seems", "Calm là tính từ nên không cần like."),
        c("They ___ very happy with the result.", "do / are", "are", "Trước tính từ happy cần be."),
        c("The dog smelled the meat ___.", "hungrily / hungry", "hungrily", "Ở đây con chó ngửi, là hành động, nên dùng trạng từ."),
      ],
    },
    puzzles: [
      p("Cái gối này sờ rất mềm.", "softly. / very / This pillow / soft. / feels", "This pillow / feels / very / soft.", "softly.", "Sau feel dùng tính từ soft.", "chủ ngữ, động từ nối, very, rồi tính từ"),
      p("Bạn hát như một ngôi sao.", "a star. / sing / You / as / like", "You / sing / like / a star.", "as", "Giống như, không phải ngôi sao thật, nên dùng like.", "chủ ngữ, động từ, like, rồi danh từ"),
      p("Hòn đá kia trông giống con rùa.", "a turtle. / looks / That rock / look / like", "That rock / looks / like / a turtle.", "look", "That rock là số ít nên dùng looks.", "chủ ngữ, looks, like, rồi danh từ"),
    ],
  },
  "8/modal-equivalents": {
    contrasts: [
      { a: { en: "You *mustn't* eat this.", vi: "Bạn không được ăn cái này." }, b: { en: "You *don't have to* eat this.", vi: "Bạn không bắt buộc phải ăn cái này." }, tip: "Mustn't là cấm. Don't have to là tuỳ bạn, ăn hay không cũng được." },
      { a: { en: "You *should* read more.", vi: "Bạn nên đọc nhiều hơn." }, b: { en: "You *had better* run. The bus is leaving.", vi: "Bạn chạy nhanh đi. Xe sắp chạy rồi." }, tip: "Should là lời khuyên chung. Had better dùng cho việc cần làm ngay, kẻo có chuyện." },
      { a: { en: "I *could* climb trees as a child.", vi: "Hồi nhỏ tôi biết trèo cây." }, b: { en: "I *was able to* climb out of the hole.", vi: "Tôi đã trèo ra được khỏi cái hố." }, tip: "Could: khả năng chung. Was able to: một lần cụ thể đã làm được." },
    ],
    drill: {
      title: "Luyện trộn: chọn cách nói đúng", note: "Nhìn thời điểm và từ đứng trước.",
      items: [
        c("One day people will ___ live on Mars.", "can / be able to", "be able to", "Không đặt will và can cạnh nhau."),
        c("We ___ walk home last night because there were no buses.", "had to / must", "had to", "Last night là quá khứ nên dùng had to."),
        c("The light is red. You ___ cross the road now.", "don't have to / mustn't", "mustn't", "Đèn đỏ thì cấm sang đường."),
        c("You had better ___ that hot pan.", "not touch / don't touch", "not touch", "Phủ định: had better not + V."),
        c("She ___ have to wear glasses.", "don't / doesn't", "doesn't", "Với she mượn doesn't."),
        c("Everyone ___ get out before the fire spread.", "was able to / could to", "was able to", "Sau could không có to."),
        c("The shop is open all day, so we ___ hurry.", "mustn't / don't have to", "don't have to", "Không cần vội, không phải cấm."),
        c("You ___ better put on a hat. It's very hot.", "had / have", "had", "Cụm này luôn dùng had."),
      ],
    },
    puzzles: [
      p("Tối mai tôi sẽ phải học.", "must / tomorrow night. / I will / study / have to", "I will / have to / study / tomorrow night.", "must", "Không đặt will và must cạnh nhau, dùng have to.", "chủ ngữ và will, have to, động từ, rồi thời gian"),
      p("Hôm nay em ấy không phải rửa bát.", "the dishes / doesn't / have to / today. / She / wash / has to", "She / doesn't / have to / wash / the dishes / today.", "has to", "Đã mượn doesn't thì viết have to.", "chủ ngữ, doesn't, have to, động từ, rồi phần còn lại"),
      p("Chúng ta nên gọi bác sĩ ngay.", "call / We / a doctor / to call / had better / now.", "We / had better / call / a doctor / now.", "to call", "Sau had better là động từ không có to.", "chủ ngữ, had better, động từ, rồi phần còn lại"),
    ],
  },
  "9/used-to": {
    contrasts: [
      { a: { en: "They *used to work* on a ship.", vi: "Trước đây họ làm việc trên tàu." }, b: { en: "They *are used to working* on a ship.", vi: "Họ quen làm việc trên tàu." }, tip: "Không có be: chuyện trước đây, theo sau là V. Có be: quen với, theo sau là V-ing." },
      { a: { en: "My dad *is used to using* this saw.", vi: "Bố tôi quen dùng cái cưa này." }, b: { en: "This saw *is used to cut* metal.", vi: "Cái cưa này được dùng để cắt kim loại." }, tip: "Người quen làm gì: V-ing. Đồ vật được dùng để làm gì: V." },
      { a: { en: "I *used to* play tennis.", vi: "Trước đây tôi chơi quần vợt (nay không)." }, b: { en: "I *usually* play tennis.", vi: "Tôi thường chơi quần vợt (bây giờ)." }, tip: "Used to chỉ nói chuyện quá khứ. Thói quen hiện tại dùng usually." },
    ],
    drill: {
      title: "Luyện trộn: V hay V-ing?", note: "Nhìn xem trước used có be, get không.",
      items: [
        c("My uncle used to ___ in the army.", "being / be", "be", "Không có be đi trước used nên dùng động từ nguyên thể."),
        c("Are you used to ___ spicy noodles?", "eat / eating", "eating", "Are you used to: quen với, đi với V-ing."),
        c("Scissors are used to ___ paper.", "cut / cutting", "cut", "Đồ vật được dùng để làm gì: to + V."),
        c("It took me a month to get used to ___ a uniform.", "wear / wearing", "wearing", "Get used to + V-ing: dần quen."),
        c("We didn't ___ have a television.", "use to / used to", "use to", "Trong bài thi, sau didn't viết use to."),
        c("He grew up on a farm, so he ___ hard work.", "used to / is used to", "is used to", "Quen với công việc nặng: be used to + danh từ."),
        c("___ you use to be in the school band?", "Did / Were", "Did", "Câu hỏi về trước đây: Did ... use to ...?"),
        c("My sister ___ bite her nails, but she has stopped.", "is used to / used to", "used to", "Việc trước đây, nay đã thôi."),
      ],
    },
    puzzles: [
      p("Trước đây chị tôi chơi vĩ cầm.", "playing / used to / the violin. / My sister / play", "My sister / used to / play / the violin.", "playing", "Used to không có be đi trước nên theo sau là play.", "chủ ngữ, used to, động từ, rồi phần còn lại"),
      p("Chúng tôi quen chờ đợi.", "wait. / are / We / waiting. / used to", "We / are / used to / waiting.", "wait.", "Are used to (quen với) đi với V-ing.", "chủ ngữ, be, used to, rồi V-ing"),
      p("Trước đây ở đây có chợ không?", "be / Do / Did / use to / there / a market here?", "Did / there / use to / be / a market here?", "Do", "Hỏi về trước đây nên mượn did, không dùng do.", "did, there, use to, động từ, rồi phần còn lại"),
    ],
  },
  "8/negative-words": {
    contrasts: [
      { a: { en: "I *no longer* eat meat.", vi: "Tôi không còn ăn thịt nữa." }, b: { en: "I *don't* eat meat *any more*.", vi: "Tôi không ăn thịt nữa." }, tip: "Hai câu cùng nghĩa. No longer đứng trước động từ; any more đứng cuối và phía trước phải có not." },
      { a: { en: "She works *hard*.", vi: "Cô ấy làm việc chăm chỉ." }, b: { en: "She *hardly* works.", vi: "Cô ấy hầu như không làm việc." }, tip: "Chỉ khác -ly và vị trí mà nghĩa gần như ngược nhau." },
      { a: { en: "There is *no* rice.", vi: "Không có gạo." }, b: { en: "There is *hardly any* rice.", vi: "Hầu như không có gạo (còn rất ít)." }, tip: "No là hết hẳn. Hardly any là còn rất ít." },
    ],
    drill: {
      title: "Luyện trộn: chỉ phủ định một lần", note: "Nhìn xem câu đã có từ phủ định chưa.",
      items: [
        c("I ___ hardly open my eyes.", "can / can't", "can", "Hardly đã có nghĩa phủ định nên dùng can."),
        c("We don't go there ___.", "no more / any more", "any more", "Câu đã có don't nên dùng any more."),
        c("The lake is ___ deep.", "no longer / any more", "no longer", "No longer đứng sau is; any more đứng cuối câu."),
        c("There is hardly ___ sugar in this cake.", "no / any", "any", "Sau hardly dùng any."),
        c("He trained ___ and won the race.", "hard / hardly", "hard", "Tập chăm chỉ là hard."),
        c("My aunt hardly ___ cooks.", "never / ever", "ever", "Hardly ever: hầu như không bao giờ."),
        c("She no longer ___ glasses.", "wears / doesn't wear", "wears", "Sau no longer là động từ khẳng định."),
        c("They ___ speak to us any more.", "don't / no longer", "don't", "Với any more, phía trước cần not."),
      ],
    },
    puzzles: [
      p("Anh trai tôi không còn chơi bóng rổ nữa.", "plays / My brother / no longer / basketball. / doesn't", "My brother / no longer / plays / basketball.", "doesn't", "Đã có no longer thì không dùng doesn't.", "chủ ngữ, no longer, động từ, rồi phần còn lại"),
      p("Tôi không giận bạn nữa.", "angry with you / I'm not / no more. / any more.", "I'm not / angry with you / any more.", "no more.", "Câu đã có not nên dùng any more.", "chủ ngữ và be not, tính từ, rồi any more"),
      p("Tôi hầu như không nhớ tên anh ấy.", "hardly / his name. / I can't / remember / I can", "I can / hardly / remember / his name.", "I can't", "Hardly đã có nghĩa phủ định nên dùng can.", "I can, hardly, động từ, rồi phần còn lại"),
    ],
  },
  "9/inversion": {
    contrasts: [
      { a: { en: "I *have never* heard this song.", vi: "Tôi chưa bao giờ nghe bài hát này." }, b: { en: "*Never have* I heard this song.", vi: "Chưa bao giờ tôi nghe bài hát này." }, tip: "Never ở giữa câu: trật tự thường. Never đứng đầu câu: đảo ngữ, nhấn mạnh hơn." },
      { a: { en: "He isn't rich, *and he isn't* famous.", vi: "Anh ấy không giàu và cũng không nổi tiếng." }, b: { en: "He isn't rich, *nor is he* famous.", vi: "Anh ấy không giàu và cũng không nổi tiếng." }, tip: "Nor thay cho and ... not, nên sau nor không còn not." },
      { a: { en: "*Hardly had* I spoken *when* he shouted.", vi: "Tôi vừa nói thì anh ấy quát lên." }, b: { en: "*No sooner had* I spoken *than* he shouted.", vi: "Tôi vừa nói thì anh ấy quát lên." }, tip: "Cùng nghĩa. Hardly đi với when, no sooner đi với than." },
    ],
    drill: {
      title: "Luyện trộn: đảo hay không đảo?", note: "Tìm từ phủ định và xem nó đứng ở đâu.",
      items: [
        c("Our cat doesn't like fish, nor ___ milk.", "it likes / does it like", "does it like", "Sau nor phải đảo ngữ."),
        c("Never ___ such loud music.", "have they heard / they have heard", "have they heard", "Never đứng đầu câu nên đảo."),
        c("I ___ that man before.", "have never seen / never have I seen", "have never seen", "Never ở giữa câu, sau chủ ngữ I, nên không đảo."),
        c("Rarely does my sister ___ TV.", "watches / watch", "watch", "Đã mượn does nên động từ về nguyên thể."),
        c("No sooner had we gone out ___ it started to snow.", "when / than", "than", "No sooner đi với than."),
        c("The soup wasn't hot, nor ___ tasty.", "was it / wasn't it", "was it", "Nor đã có nghĩa không nên không thêm not."),
        c("Not only ___ English, but she also teaches French.", "does she teach / she teaches", "does she teach", "Sau not only đứng đầu câu phải đảo ngữ."),
        c("Hardly had I opened the door ___ the dog ran out.", "than / when", "when", "Trong bài thi, hardly đi với when."),
      ],
    },
    puzzles: [
      p("Tôi không biết bơi và cũng không biết lặn.", "nor / dive. / can / I can't swim, / I / can't", "I can't swim, / nor / can / I / dive.", "can't", "Nor đã có nghĩa không nên dùng can.", "câu thứ nhất, nor, trợ động từ, chủ ngữ, rồi động từ"),
      p("Hiếm khi anh ấy nói về gia đình mình.", "he / Rarely / talks / does / talk / about his family.", "Rarely / does / he / talk / about his family.", "talks", "Đã mượn does nên động từ về nguyên thể: talk.", "rarely, trợ động từ, chủ ngữ, động từ, rồi phần còn lại"),
      p("Chưa bao giờ tôi thấy mệt như vậy.", "have / so tired. / felt / Never / I / feel", "Never / have / I / felt / so tired.", "feel", "Sau have dùng V3: felt.", "never, have, chủ ngữ, động từ V3, rồi phần còn lại"),
    ],
  },
  "6/articles": {
    contrasts: [
      { a: { en: "*an* onion", vi: "một củ hành" }, b: { en: "*a* red onion", vi: "một củ hành tím" }, tip: "Xét từ đứng ngay sau. Red bắt đầu bằng âm phụ âm nên dùng a." },
      { a: { en: "*a* horse", vi: "một con ngựa" }, b: { en: "*an* hour", vi: "một giờ" }, tip: "Cùng chữ h, nhưng h trong hour không đọc nên âm đầu là nguyên âm." },
      { a: { en: "*an* uncle", vi: "một người chú" }, b: { en: "*a* uniform", vi: "một bộ đồng phục" }, tip: "Cùng chữ u, nhưng uniform đọc như bắt đầu bằng chữ y trong yes." },
    ],
    drill: {
      title: "Luyện trộn: nghe âm đầu, chọn a hay an", note: "Đọc thầm từ đứng ngay sau chỗ trống.",
      items: [
        c("___ elephant", "a / an", "an", "Elephant bắt đầu bằng âm nguyên âm."),
        c("___ old bridge", "a / an", "an", "Từ ngay sau là old, bắt đầu bằng âm nguyên âm."),
        c("___ useful book", "a / an", "a", "Useful đọc như bắt đầu bằng chữ y trong yes, là phụ âm."),
        c("___ honest answer", "a / an", "an", "H trong honest không đọc, âm đầu là nguyên âm."),
        c("___ yellow umbrella", "a / an", "a", "Từ ngay sau là yellow, bắt đầu bằng âm phụ âm."),
        c("___ hot drink", "a / an", "a", "H trong hot có đọc nên là phụ âm."),
        c("___ ice cream", "a / an", "an", "Ice bắt đầu bằng âm nguyên âm."),
        c("___ one-way street", "a / an", "a", "One đọc là /wʌn/, bắt đầu bằng âm /w/, là phụ âm."),
      ],
    },
    puzzles: [
      p("Tôi ăn một quả trứng vào bữa sáng.", "egg / a / I / for breakfast. / an / eat", "I / eat / an / egg / for breakfast.", "a", "Egg bắt đầu bằng âm nguyên âm nên dùng an.", basic),
      p("Chị ấy có một chiếc ô tô cũ.", "a / She / old / car. / an / has", "She / has / an / old / car.", "a", "Từ ngay sau là old nên dùng an.", "chủ ngữ, động từ, mạo từ, tính từ, rồi danh từ"),
      p("Mặt trời rất nóng.", "is / The / sun / very hot. / A", "The / sun / is / very hot.", "A", "Mặt trời chỉ có một nên dùng the.", "mạo từ, danh từ, động từ, rồi phần còn lại"),
    ],
  },
  "7/noun-check": {
    checker: true,
    contrasts: [
      { a: { en: "I like *chicken*.", vi: "Tôi thích thịt gà." }, b: { en: "I like *chickens*.", vi: "Tôi thích những con gà." }, tip: "Chicken không đếm được là thịt gà. Thêm -s thì là những con gà." },
      { a: { en: "*this* ticket", vi: "tấm vé này" }, b: { en: "*these* tickets", vi: "những tấm vé này" }, tip: "Một vật dùng this. Nhiều vật dùng these và danh từ có -s." },
      { a: { en: "*a* friend", vi: "một người bạn" }, b: { en: "*my* friend", vi: "bạn của tôi" }, tip: "Đã có my thì không cần a: không nói a my friend." },
    ],
    drill: {
      title: "Luyện trộn: danh từ này đủ chưa?", note: "Nhìn trước, rồi ngó sau.",
      items: [
        c("I want ___.", "a kite / kite", "a kite", "Kite đếm được, số ít nên phía trước cần a."),
        c("___ grow in my garden.", "Rose / Roses", "Roses", "Phía trước trống nên phải có -s."),
        c("___ keys are on the table.", "This / These", "These", "Keys là số nhiều nên dùng these."),
        c("We drink ___ every morning.", "milk / a milk", "milk", "Milk không đếm được nên không dùng a."),
        c("The ___ are in the yard.", "women / womans", "women", "Số nhiều của woman là women."),
        c("___ cat sleeps all day.", "The my / My", "My", "Phía trước chỉ cần một từ: my."),
        c("Look at ___ star up there!", "that / those", "that", "Star là số ít và ở xa nên dùng that."),
        c("She gave me some ___.", "advices / advice", "advice", "Advice không đếm được nên không thêm -s."),
      ],
    },
    puzzles: [
      p("Tôi có một con mèo và hai con chó.", "two dogs. / cat / I have / and / a cat", "I have / a cat / and / two dogs.", "cat", "Cat là số ít nên phải có a phía trước.", "chủ ngữ và động từ, vật thứ nhất, and, rồi vật thứ hai"),
      p("Những chiếc bánh này rất ngon.", "These / delicious. / are / cakes / This", "These / cakes / are / delicious.", "This", "Cakes là số nhiều nên dùng these.", "these, danh từ, động từ, rồi tính từ"),
      p("Em trai tôi cần đôi tất mới.", "needs / My / new socks. / brother / The", "My / brother / needs / new socks.", "The", "Nói em trai tôi thì dùng my, không dùng the.", basic),
      p("Cô ấy uống nước sau bữa trưa.", "a water / after lunch. / She / water / drinks", "She / drinks / water / after lunch.", "a water", "Water không đếm được nên không dùng a.", basic),
    ],
  },
  "8/the-places-people": {
    contrasts: [
      { a: { en: "Nam *goes to school* at seven.", vi: "Nam đi học lúc bảy giờ." }, b: { en: "Nam's father *goes to the school* at ten.", vi: "Bố Nam đến trường lúc mười giờ (có việc)." }, tip: "Nam đến để học. Bố Nam đến vì việc khác nên dùng the school." },
      { a: { en: "She is *in bed*.", vi: "Cô ấy đang nằm nghỉ, ngủ." }, b: { en: "The toys are *on the bed*.", vi: "Đồ chơi ở trên giường." }, tip: "In bed nói việc ngủ, nghỉ. The bed là chính cái giường." },
      { a: { en: "He goes to *school*.", vi: "Cậu ấy đi học." }, b: { en: "He goes to *the school* on Hoa Binh Street.", vi: "Cậu ấy học ở ngôi trường trên phố Hoà Bình." }, tip: "Cả hai đều là đi học. Câu sau nói rõ trường nào nên có the." },
      { a: { en: "*a blind man*", vi: "một người đàn ông mù" }, b: { en: "*the blind*", vi: "những người mù nói chung" }, tip: "Một người thì cần danh từ man. The blind là cả một nhóm người." },
    ],
    drill: {
      title: "Luyện trộn: có the hay không?", note: "Hỏi: đến để làm gì, và có nói rõ nơi nào không?",
      items: [
        c("It's eleven o'clock. Go to ___!", "bed / the bed", "bed", "Đi ngủ là go to bed."),
        c("The plumber is at ___ to mend a pipe.", "school / the school", "the school", "Thợ sửa ống nước đến để sửa ống, không phải để học."),
        c("I left my bag at ___ near the lake.", "school / the school", "the school", "Near the lake nói rõ trường nào."),
        c("Mum goes to ___ by motorbike.", "work / the work", "work", "Go to work là cụm không có the."),
        c("There is a good film at ___ tonight.", "cinema / the cinema", "the cinema", "Rạp chiếu phim đi với the trong cụm này."),
        c("The homeless ___ a warm place to sleep.", "needs / need", "need", "The homeless là cả nhóm người, số nhiều."),
        c("Hurry up! We are late for ___.", "school / the school", "school", "Late for school là muộn giờ học, việc chính là học nên không có the."),
        c("Young people should respect ___.", "the olds / the old", "the old", "Tính từ sau the không thêm -s."),
      ],
    },
    puzzles: [
      p("Bà tôi đi ngủ sớm.", "goes to / early. / bed / the bed / My grandmother", "My grandmother / goes to / bed / early.", "the bed", "Đi ngủ là go to bed, không có the.", basic),
      p("Người thợ đến trường để sửa cửa sổ.", "to fix a window. / The worker / school / went to / the school", "The worker / went to / the school / to fix a window.", "school", "Người thợ đến để sửa cửa sổ, không phải để học, nên dùng the school.", basic),
      p("Người giàu có những ngôi nhà lớn.", "has / The / big houses. / rich / have", "The / rich / have / big houses.", "has", "The rich là cả nhóm người nên dùng have.", "the, tính từ, động từ, rồi phần còn lại"),
    ],
  },
  "9/verb-gerund": {
    contrasts: [
      { a: { en: "I *want to meet* her.", vi: "Tôi muốn gặp cô ấy." }, b: { en: "I *look forward to meeting* her.", vi: "Tôi mong được gặp cô ấy." }, tip: "Want to + V. Trong look forward to, to là giới từ nên theo sau là V-ing." },
      { a: { en: "He *used to live* in a village.", vi: "Trước đây anh ấy sống ở làng quê." }, b: { en: "He *is used to living* in a village.", vi: "Anh ấy quen sống ở làng quê." }, tip: "Used to + V: thói quen trong quá khứ, nay không còn. Be used to + V-ing: quen với việc gì." },
      { a: { en: "We *decided to walk*.", vi: "Chúng tôi quyết định đi bộ." }, b: { en: "We *listen to the radio*.", vi: "Chúng tôi nghe đài." }, tip: "To walk: to đi với động từ. To the radio: to đi với danh từ." },
    ],
    drill: {
      title: "Luyện trộn: to + V hay to + V-ing?", note: "Thử đặt một danh từ ngay sau to xem có được không.",
      items: [
        c("I look forward to ___ your new house.", "see / seeing", "seeing", "To trong look forward to là giới từ."),
        c("She hopes to ___ a pilot.", "become / becoming", "become", "Hope to + V."),
        c("My grandparents are used to ___ up early.", "get / getting", "getting", "Be used to + V-ing: quen với việc gì."),
        c("We plan to ___ a tree this weekend.", "plant / planting", "plant", "Plan to + V."),
        c("The villagers object to ___ the old trees.", "cut / cutting", "cutting", "Object to + V-ing: phản đối việc gì."),
        c("He promised to ___ me.", "help / helping", "help", "Promise to + V."),
        c("There used to ___ a pond here.", "be / being", "be", "Used to + V: trước đây có, nay không còn."),
        c("Are you looking forward to ___ camping?", "go / going", "going", "Look forward to + V-ing."),
      ],
    },
    puzzles: [
      p("Tôi mong được nghe tin từ bạn.", "hearing / I / hear / look forward to / from you.", "I / look forward to / hearing / from you.", "hear", "To trong look forward to là giới từ nên theo sau là hearing.", basic),
      p("Cô ấy muốn học nấu ăn.", "learn / She / to / wants / learning / cooking.", "She / wants / to / learn / cooking.", "learning", "Want to đi với động từ nguyên thể learn.", basic),
      p("Chúng tôi quen đi bộ đến trường.", "to school. / walk / We / are used to / walking", "We / are used to / walking / to school.", "walk", "Be used to đi với V-ing.", basic),
    ],
  },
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
