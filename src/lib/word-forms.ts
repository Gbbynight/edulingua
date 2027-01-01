/**
 * Dạng biến đổi bất quy tắc, so sánh hơn/nhất, số đếm và số thứ tự ghép: đưa về từ gốc để tra từ điển.
 * Dạng có quy tắc (-s, -ed, -ing) do `lookupCandidates` trong story-text.ts lo. Thuật toán thuần, có unit test.
 */
export type WordForm = { base: string; note: string };

// "gốc quá-khứ phân-từ-hai"; nhiều cách viết nối bằng "/". Bỏ các động từ không đổi dạng (cut, put, read...).
const VERBS = `beat beat beaten|become became become|begin began begun|bend bent bent|bite bit bitten|blow blew blown|break broke broken|bring brought brought|build built built|burn burnt burnt|buy bought bought|catch caught caught|choose chose chosen|come came come|dig dug dug|draw drew drawn|dream dreamt dreamt|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|fly flew flown|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got got/gotten|give gave given|go went gone|grow grew grown|hang hung hung|hear heard heard|hide hid hidden|hold held held|keep kept kept|know knew known|lay laid laid|lead led led|learn learnt learnt|leave left left|lend lent lent|lie lay lain|light lit lit|lose lost lost|make made made|mean meant meant|meet met met|pay paid paid|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|sell sold sold|send sent sent|shake shook shaken|shine shone shone|shoot shot shot|show showed shown|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|smell smelt smelt|speak spoke spoken|spend spent spent|spell spelt spelt|stand stood stood|steal stole stolen|stick stuck stuck|strike struck struck|sweep swept swept|swim swam swum|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|wake woke woken|wear wore worn|win won won|write wrote written`;

const ADJECTIVES = "bad-tempered big great wise brave bright busy calm cheap clean clever close cold cool dark deep dirty dry early easy fast fat friendly funny happy hard healthy heavy high hot hungry large lazy light long loud low lucky near nice noisy old poor pretty scary quick quiet rich sad safe short simple slow small soft soon strange strong sunny sweet tall thick thin tidy warm weak wet wide windy young".split(" ");

const MORE: Record<string, [base: string, note: string]> = {
  am: ["be", "dạng của “be” đi với I"],
  is: ["be", "dạng của “be” đi với he, she, it, danh từ số ít"],
  are: ["be", "dạng của “be” đi với you, we, they, danh từ số nhiều"],
  was: ["be", "quá khứ của “be”, đi với I, he, she, it"],
  were: ["be", "quá khứ của “be”, đi với you, we, they"],
  been: ["be", "phân từ hai (V3) của “be”"],
  has: ["have", "dạng của “have” đi với he, she, it"],
  had: ["have", "quá khứ và phân từ hai (V3) của “have”"],
  does: ["do", "dạng của “do” đi với he, she, it"],
  did: ["do", "quá khứ của “do”"],
  done: ["do", "phân từ hai (V3) của “do”"],
  doing: ["do", "dạng V-ing của “do”"],
  going: ["go", "dạng V-ing của “go”"],
  using: ["use", "dạng V-ing của “use”"],
  dying: ["die", "dạng V-ing của “die”"],
  lying: ["lie", "dạng V-ing của “lie”"],
  tying: ["tie", "dạng V-ing của “tie”"],
  died: ["die", "quá khứ và phân từ hai (V3) của “die”"],
  lied: ["lie", "quá khứ và phân từ hai (V3) của “lie” với nghĩa nói dối"],
  tied: ["tie", "quá khứ và phân từ hai (V3) của “tie”"],
  children: ["child", "số nhiều của “child”"],
  men: ["man", "số nhiều của “man”"],
  women: ["woman", "số nhiều của “woman”"],
  feet: ["foot", "số nhiều của “foot”"],
  teeth: ["tooth", "số nhiều của “tooth”"],
  mice: ["mouse", "số nhiều của “mouse”"],
  these: ["this", "số nhiều của “this”"],
  those: ["that", "số nhiều của “that”"],
  knives: ["knife", "số nhiều của “knife”"],
  leaves: ["leave", "dạng của “leave” (rời đi) đi với he, she, it; cũng là số nhiều của “leaf” (chiếc lá)"],
  lives: ["live", "dạng của “live” (sống) đi với he, she, it; cũng là số nhiều của “life” (cuộc sống)"],
  shelves: ["shelf", "số nhiều của “shelf”"],
  wives: ["wife", "số nhiều của “wife”"],
  halves: ["half", "số nhiều của “half”"],
  wolves: ["wolf", "số nhiều của “wolf”"],
  scarves: ["scarf", "số nhiều của “scarf”"],
  gentlemen: ["gentleman", "số nhiều của “gentleman”"],
  a: ["a, an", "dùng trước âm phụ âm: a book"],
  an: ["a, an", "dùng trước âm nguyên âm: an apple, an hour"],
  recognise: ["recognize", "cách viết Anh – Anh của “recognize”"],
  recognised: ["recognize", "quá khứ và phân từ hai (V3) của “recognise”, cách viết Anh – Anh của “recognize”"],
  realised: ["realize", "quá khứ và phân từ hai (V3) của “realise”, cách viết Anh – Anh của “realize”"],
  babysat: ["babysit", "quá khứ và phân từ hai (V3) của “babysit”"],
};

/** Vừa là từ riêng có nghĩa khác, vừa là dạng của động từ: hiện mục từ riêng, kèm ghi chú. */
const ALSO: Record<string, string> = {
  left: "“left” còn là quá khứ và phân từ hai (V3) của “leave” (rời đi, để lại).",
  lost: "“lost” còn là quá khứ và phân từ hai (V3) của “lose” (làm mất, thua).",
  bit: "“bit” còn là quá khứ của “bite” (cắn).",
  broken: "“broken” còn là phân từ hai (V3) của “break” (làm vỡ).",
  written: "“written” còn là phân từ hai (V3) của “write” (viết).",
  rose: "“rose” còn là quá khứ của “rise” (mọc, tăng lên).",
  spoken: "“spoken” còn là phân từ hai (V3) của “speak” (nói).",
  frozen: "“frozen” còn là phân từ hai (V3) của “freeze” (đóng băng).",
  drunk: "“drunk” còn là phân từ hai (V3) của “drink” (uống).",
  shot: "“shot” còn là quá khứ và phân từ hai (V3) của “shoot” (bắn, sút).",
  bent: "“bent” còn là quá khứ và phân từ hai (V3) của “bend” (uốn cong, cúi).",
  stranger: "“stranger” còn là so sánh hơn của “strange” (kì lạ).",
  lower: "“lower” còn là so sánh hơn của “low” (thấp).",
  lay: "“lay” còn là quá khứ của “lie” (nằm).",
};

function buildForms(): Map<string, WordForm> {
  const m = new Map<string, WordForm>();
  const add = (w: string, base: string, note: string) => { if (w !== base && !(w in ALSO) && !m.has(w)) m.set(w, { base, note }); };
  for (const [w, [base, note]] of Object.entries(MORE)) m.set(w, { base, note });
  for (const row of VERBS.split("|")) {
    const [base, past, pp] = row.split(" ").map((x) => x.split("/"));
    for (const p of past) add(p, base[0], pp.includes(p) ? `quá khứ và phân từ hai (V3) của “${base[0]}”` : `quá khứ của “${base[0]}”`);
    for (const p of pp) add(p, base[0], `phân từ hai (V3) của “${base[0]}”`);
  }
  for (const a of ADJECTIVES) {
    const stem = a.endsWith("e") ? a.slice(0, -1) : /[^aeiou]y$/.test(a) && a !== "dry" ? `${a.slice(0, -1)}i` : a === "dry" ? "dri" : /^(big|fat|hot|sad|thin|wet)$/.test(a) ? a + a.at(-1) : a;
    add(`${stem}er`, a, `so sánh hơn của “${a}”`);
    add(`${stem}est`, a, `so sánh nhất của “${a}”`);
  }
  return m;
}
const FORMS = buildForms();
const clean = (w: string) => w.toLowerCase().replace(/’/g, "'");

export const irregularForm = (word: string): WordForm | null => FORMS.get(clean(word)) ?? null;
export const alsoNote = (word: string): string | null => (Object.hasOwn(ALSO, clean(word)) ? ALSO[clean(word)] : null);

const ONES = "one two three four five six seven eight nine".split(" ");
const TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const ORD = "first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth".split(" ");
// Không viết "thứ 7": dễ nhầm với ngày trong tuần
const ordinal = (n: number) => `số thứ tự ${n}${n <= 31 ? `; ngày ${n} trong tháng` : ""}`;
/** "twenty-two" → "số 22"; "ninth" → "số thứ tự 9". Không phải số thì trả null. */
export function numberMeaning(word: string): string | null {
  const w = clean(word);
  const [t, o] = w.split("-");
  const ten = TENS.indexOf(t);
  if (o && ten >= 0) {
    const tens = (ten + 2) * 10;
    if (ONES.includes(o)) return `số ${tens + ONES.indexOf(o) + 1}`;
    const i = ORD.indexOf(o);
    return i >= 0 && i < 9 ? ordinal(tens + i + 1) : null;
  }
  const ord = ORD.indexOf(w);
  if (ord >= 0) return ordinal(ord + 1);
  const bigTen = TENS.findIndex((x) => `${x.slice(0, -1)}ieth` === w);
  return bigTen > 0 ? ordinal((bigTen + 2) * 10) : null;
}
