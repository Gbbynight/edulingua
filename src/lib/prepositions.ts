import type { Puzzle } from "./comparison";

/**
 * Giới từ lớp 6–9: hình tháp at/on/in, cặp đối chiếu, trục thời gian, ghép câu, luyện trộn.
 * Khóa là "lớp/slug" vì lớp 7 và lớp 8 dùng chung slug. Mọi phần ở đây để luyện, không ghi điểm.
 */
export type Prep = "at" | "on" | "in";
export type Kind = "time" | "place";
export const PREPS: Prep[] = ["at", "on", "in"];
export const KIND_LABELS: Record<Kind, string> = { time: "Thời gian", place: "Nơi chốn" };

/** Hình ảnh cốt lõi của từng giới từ; cũng là lời nhắc khi luyện trộn sai. */
export const IDEAS: Record<Kind, Record<Prep, { short: string; full: string }>> = {
  time: {
    at: { short: "một thời điểm", full: "At là một thời điểm, như một chấm trên trục thời gian: giờ, noon, midnight. At night là cụm cố định." },
    on: { short: "một ngày", full: "On là một ngày: thứ, ngày tháng, hoặc một buổi của ngày cụ thể." },
    in: { short: "một khoảng dài", full: "In là một khoảng dài: tháng, mùa, năm. Buổi nói chung cũng dùng in: in the morning. In two weeks nghĩa là hai tuần nữa." },
  },
  place: {
    at: { short: "một điểm", full: "At coi nơi đó là một điểm: chỗ hẹn, chỗ đợi, một địa chỉ." },
    on: { short: "một bề mặt", full: "On là chạm vào một bề mặt hoặc nằm dọc một đường." },
    in: { short: "bên trong", full: "In là ở bên trong một không gian: hộp, phòng, thành phố, đất nước." },
  },
};
/** Câu vè tự soạn, thể lục bát. */
export const RHYMES: Record<Kind, string[]> = {
  time: ["Giờ, đêm ta gọi at ngay,", "On đi với thứ, với ngày, nhớ chưa?", "Tháng, năm, mùa nắng, mùa mưa,", "Sáng, chiều và tối, in vừa cả thôi."],
  place: ["At là một điểm hẹn nhau,", "On trên bề mặt, in sâu bên trong."],
};

type Example = [en: string, vi: string];
export const PYRAMID: Record<number, Record<Kind, Record<Prep, Example[]>>> = {
  6: {
    time: {
      at: [["at seven o'clock", "lúc bảy giờ"], ["at noon", "lúc mười hai giờ trưa"], ["at night", "vào ban đêm"]],
      on: [["on Monday", "vào thứ Hai"], ["on 2 September", "vào ngày 2 tháng 9"], ["on Sunday morning", "vào sáng Chủ nhật"]],
      in: [["in May", "vào tháng Năm"], ["in summer", "vào mùa hè"], ["in the morning", "vào buổi sáng"]],
    },
    place: {
      at: [["at the bus stop", "ở bến xe buýt"], ["at school", "ở trường"], ["at home", "ở nhà"]],
      on: [["on the desk", "trên bàn học"], ["on the wall", "trên tường"], ["on the second floor", "trên tầng hai (Anh – Mỹ), tầng ba (Anh – Anh)"]],
      in: [["in the box", "trong hộp"], ["in the classroom", "trong lớp học"], ["in Lang Son", "ở Lạng Sơn"]],
    },
  },
  7: {
    time: {
      at: [["at midnight", "lúc nửa đêm"], ["at a quarter past seven", "lúc bảy giờ mười lăm"], ["at the weekend", "vào cuối tuần (Anh – Anh)"]],
      on: [["on my birthday", "vào ngày sinh nhật tôi"], ["on 12 May", "vào ngày 12 tháng 5"], ["on Friday evening", "vào tối thứ Sáu"]],
      in: [["in spring", "vào mùa xuân"], ["in the afternoon", "vào buổi chiều"], ["in the 21st century", "ở thế kỷ 21"]],
    },
    place: {
      at: [["at the school gate", "ở cổng trường"], ["at the crossroads", "ở ngã tư"], ["at 25 Ba Trieu Street", "ở số 25 phố Bà Triệu"]],
      on: [["on the ceiling", "trên trần nhà"], ["on the left", "ở bên trái"], ["on the floor", "trên sàn nhà"]],
      in: [["in the garden", "trong vườn"], ["in a village", "ở một ngôi làng"], ["in the sky", "trên bầu trời"]],
    },
  },
  8: {
    time: {
      at: [["at the moment", "ngay lúc này"], ["at lunchtime", "vào giờ ăn trưa"], ["at 8:45 p.m.", "lúc 8 giờ 45 tối"]],
      on: [["on New Year's Day", "vào ngày đầu năm mới"], ["on the first day of school", "vào ngày đầu tiên đi học"], ["on Tuesday afternoon", "vào chiều thứ Ba"]],
      in: [["in the 1990s", "vào những năm 1990"], ["in two weeks", "hai tuần nữa"], ["in the evening", "vào buổi tối"]],
    },
    place: {
      at: [["at the airport", "ở sân bay"], ["at the top of the page", "ở đầu trang"], ["at a party", "ở một bữa tiệc"]],
      on: [["on the coast", "ở ven biển"], ["on the screen", "trên màn hình"], ["on page 20", "ở trang 20"]],
      in: [["in the mountains", "ở vùng núi"], ["in the north of Vietnam", "ở miền Bắc Việt Nam"], ["in the corner of the room", "ở góc phòng"]],
    },
  },
  9: {
    time: {
      at: [["at the beginning of May", "vào đầu tháng Năm"], ["at the same time", "cùng một lúc"], ["at the age of ten", "lúc mười tuổi"]],
      on: [["on the evening of 5 June", "vào tối ngày 5 tháng 6"], ["on weekdays", "vào các ngày trong tuần"], ["on a rainy day", "vào một ngày mưa"]],
      in: [["in the past", "trong quá khứ"], ["in the future", "trong tương lai"], ["in ten minutes", "mười phút nữa"]],
    },
    place: {
      at: [["at the end of the street", "ở cuối phố"], ["at the entrance", "ở lối vào"], ["at the meeting", "ở cuộc họp"]],
      on: [["on the internet", "trên mạng"], ["on a farm", "ở trang trại"], ["on an island", "trên một hòn đảo"]],
      in: [["in the countryside", "ở nông thôn"], ["in the middle of the room", "ở giữa phòng"], ["in a queue", "trong hàng đợi"]],
    },
  },
};

export type Scene = "onBox" | "inBox" | "frontTree" | "behindTree" | "nextBox" | "betweenBoxes" | "onWater" | "inWater" | "onGrass" | "inGrass" | "atHospital" | "inHospital" | "between" | "among" | "inHouse" | "intoHouse" | "onBed" | "ontoBed" | "atCorner" | "inCorner";
type Side = { en: string; vi: string; scene?: Scene };
export type Contrast = { a: Side; b: Side; tip: string };

export type Lab = { kind: Kind; contrasts: Contrast[]; deadline?: boolean; roles?: boolean; puzzles: Puzzle[] };
const order = "chủ ngữ, động từ, rồi cụm có giới từ";
const noPrep = "chủ ngữ, động từ, rồi phần còn lại";
const longSubject = "danh từ chính, cụm có giới từ, động từ, rồi phần còn lại";
const p = (vi: string, tiles: string, answer: string, trap: string, why: string, hint = order): Puzzle => ({ vi, tiles: tiles.split(" / "), answer: answer.split(" / "), trap, why, order: hint });

export const LABS: Record<string, Lab> = {
  "6/place-prepositions": {
    kind: "place",
    contrasts: [
      { a: { en: "The ball is *on* the box.", vi: "Quả bóng ở trên hộp.", scene: "onBox" }, b: { en: "The ball is *in* the box.", vi: "Quả bóng ở trong hộp.", scene: "inBox" }, tip: "Chạm mặt trên của hộp dùng on, nằm bên trong dùng in." },
      { a: { en: "The ball is *in front of* the tree.", vi: "Quả bóng ở trước cái cây.", scene: "frontTree" }, b: { en: "The ball is *behind* the tree.", vi: "Quả bóng ở sau cái cây.", scene: "behindTree" }, tip: "Nhìn thấy cả quả bóng: in front of. Bị cây che một phần: behind." },
      { a: { en: "The ball is *next to* the box.", vi: "Quả bóng ở cạnh cái hộp.", scene: "nextBox" }, b: { en: "The ball is *between* the boxes.", vi: "Quả bóng ở giữa hai cái hộp.", scene: "betweenBoxes" }, tip: "Cạnh một vật dùng next to, có vật ở hai bên dùng between." },
    ],
    puzzles: [
      p("Đôi giày ở dưới giường.", "under of / The shoes / the bed. / under / are", "The shoes / are / under / the bed.", "under of", "Under đứng ngay trước danh từ, không thêm of."),
      p("Hiệu sách ở cạnh ngân hàng.", "is / next / the bank. / The bookshop / next to", "The bookshop / is / next to / the bank.", "next", "Cụm đầy đủ là next to."),
      p("Có một bức tranh trên tường.", "a picture / in / the wall. / There is / on", "There is / a picture / on / the wall.", "in", "Bức tranh chạm vào mặt tường nên dùng on."),
      p("Bố tớ đang ở sân bay.", "the airport. / on / My dad / at / is", "My dad / is / at / the airport.", "on", "Sân bay là một địa điểm, không phải bề mặt, nên dùng at."),
      p("Công viên ở giữa trường học và bệnh viện.", "to the hospital. / between / The park / and the hospital. / the school / is", "The park / is / between / the school / and the hospital.", "to the hospital.", "Between đi với and: between A and B."),
      p("Xe đạp của tớ ở trước cổng.", "the gate. / in front / is / in front of / My bike", "My bike / is / in front of / the gate.", "in front", "Cụm đầy đủ là in front of."),
    ],
  },
  "6/time-prepositions": {
    kind: "time",
    contrasts: [
      { a: { en: "I read *in* the morning.", vi: "Tôi đọc sách vào buổi sáng." }, b: { en: "I read *on* Monday morning.", vi: "Tôi đọc sách vào sáng thứ Hai." }, tip: "Buổi nói chung dùng in. Có thêm thứ thì đổi sang on." },
      { a: { en: "The fair is *in* May.", vi: "Hội chợ vào tháng Năm." }, b: { en: "The fair is *on* 5 May.", vi: "Hội chợ vào ngày 5 tháng 5." }, tip: "Chỉ có tháng dùng in. Có cả ngày dùng on." },
      { a: { en: "We swim *on* Sundays.", vi: "Chúng tôi bơi vào các Chủ nhật." }, b: { en: "We swim *every* Sunday.", vi: "Chúng tôi bơi mỗi Chủ nhật." }, tip: "Đã có every thì không dùng on." },
    ],
    puzzles: [
      p("Tớ dậy lúc sáu giờ.", "on / get up / six o'clock. / I / at", "I / get up / at / six o'clock.", "on", "Giờ là một thời điểm nên dùng at."),
      p("Bọn tớ có môn Toán vào thứ Ba.", "maths / in / We / Tuesday. / have / on", "We / have / maths / on / Tuesday.", "in", "Thứ trong tuần là một ngày nên dùng on."),
      p("Trời nóng vào mùa hè.", "hot / at / summer. / It / in / is", "It / is / hot / in / summer.", "at", "Mùa là một khoảng dài nên dùng in."),
      p("Sinh nhật của tớ vào tháng Năm.", "on / is / May. / My birthday / in", "My birthday / is / in / May.", "on", "Chỉ có tháng thì dùng in. Có cả ngày mới dùng on."),
      p("Mẹ tớ đi chợ vào sáng Chủ nhật.", "in / goes / Sunday morning. / My mum / on / to the market", "My mum / goes / to the market / on / Sunday morning.", "in", "Buổi của một ngày cụ thể dùng on."),
      p("Tớ thăm bà mỗi Chủ nhật.", "on every Sunday. / visit / I / every Sunday. / my grandma", "I / visit / my grandma / every Sunday.", "on every Sunday.", "Trước every không dùng giới từ.", noPrep),
    ],
  },
  "7/prepositions-time": {
    kind: "time",
    contrasts: [
      { a: { en: "We go out *in* the evening.", vi: "Chúng tôi đi chơi vào buổi tối." }, b: { en: "We go out *on* Saturday evening.", vi: "Chúng tôi đi chơi vào tối thứ Bảy." }, tip: "Buổi nói chung dùng in, buổi của một ngày cụ thể dùng on." },
      { a: { en: "We sing *at* Christmas.", vi: "Chúng tôi hát vào dịp Giáng sinh." }, b: { en: "We sing *on* Christmas Day.", vi: "Chúng tôi hát vào ngày Giáng sinh." }, tip: "Cả dịp lễ dùng at. Có chữ Day, tức là một ngày, dùng on." },
      { a: { en: "I saw her *on* Friday.", vi: "Tôi gặp cô ấy hôm thứ Sáu." }, b: { en: "I saw her *last* Friday.", vi: "Tôi gặp cô ấy thứ Sáu tuần trước." }, tip: "Đã có last, next, this, every thì bỏ giới từ." },
    ],
    puzzles: [
      p("Bọn tớ đá bóng vào tối thứ Sáu.", "football / in / Friday evening. / We / on / play", "We / play / football / on / Friday evening.", "in", "Có thứ Sáu, tức là một ngày cụ thể, nên dùng on."),
      p("Cú đi săn vào ban đêm.", "night. / in / Owls / at / hunt", "Owls / hunt / at / night.", "in", "At night là cụm cố định."),
      p("Anh tớ sinh năm 2008.", "2008. / My brother / on / in / was born", "My brother / was born / in / 2008.", "on", "Năm là một khoảng dài nên dùng in."),
      p("Tuần trước tớ bị ốm.", "ill / in last week. / I / last week. / was", "I / was / ill / last week.", "in last week.", "Trước last không dùng giới từ.", noPrep),
      p("Hội chợ bắt đầu vào ngày 3 tháng 6.", "starts / in / 3 June. / on / The fair", "The fair / starts / on / 3 June.", "in", "Có cả ngày nên dùng on. Chỉ có tháng mới dùng in."),
      p("Chiều nay tớ sẽ gọi cho cậu.", "you / this afternoon. / will call / in this afternoon. / I", "I / will call / you / this afternoon.", "in this afternoon.", "Trước this không dùng giới từ.", noPrep),
    ],
  },
  "7/prepositions-place": {
    kind: "place",
    contrasts: [
      { a: { en: "The boat is *on* the water.", vi: "Con thuyền ở trên mặt nước.", scene: "onWater" }, b: { en: "The fish is *in* the water.", vi: "Con cá ở dưới nước.", scene: "inWater" }, tip: "Nổi trên bề mặt dùng on, nằm bên trong làn nước dùng in." },
      { a: { en: "She is *on* the grass.", vi: "Cô ấy ở trên bãi cỏ.", scene: "onGrass" }, b: { en: "She is *in* the grass.", vi: "Cô ấy ở giữa đám cỏ cao.", scene: "inGrass" }, tip: "Cỏ thấp giống một mặt phẳng: on. Cỏ cao bao quanh người: in." },
      { a: { en: "Meet me *at* the hospital.", vi: "Gặp tôi ở bệnh viện.", scene: "atHospital" }, b: { en: "It is cool *in* the hospital.", vi: "Bên trong bệnh viện thì mát.", scene: "inHospital" }, tip: "At coi bệnh viện là một điểm hẹn. In nhấn mạnh bên trong toà nhà." },
      { a: { en: "The ball is *between* the boxes.", vi: "Quả bóng ở giữa hai cái hộp.", scene: "between" }, b: { en: "The ball is *among* the boxes.", vi: "Quả bóng ở giữa đám hộp.", scene: "among" }, tip: "Between: tách rõ từng vật ở hai bên. Among: lẫn trong một nhóm." },
    ],
    puzzles: [
      p("Cặp của tớ ở trên sàn nhà.", "in / My bag / the floor. / on / is", "My bag / is / on / the floor.", "in", "Sàn nhà là một bề mặt nên dùng on."),
      p("Cá sống dưới nước.", "live / water. / on / Fish / in", "Fish / live / in / water.", "on", "Cá ở bên trong làn nước. Tiếng Việt nói dưới nước, tiếng Anh dùng in."),
      p("Chim bay trên trời.", "the sky. / on / fly / in / Birds", "Birds / fly / in / the sky.", "on", "Bầu trời là khoảng không, không có bề mặt, nên dùng in."),
      p("Cô ấy đang đứng giữa đám đông.", "between / the crowd. / is standing / among / She", "She / is standing / among / the crowd.", "between", "Đám đông là một nhóm, không tách từng người, nên dùng among."),
      p("Tớ sống ở số 25 phố Bà Triệu.", "on / 25 Ba Trieu Street. / live / I / at", "I / live / at / 25 Ba Trieu Street.", "on", "Có số nhà là một điểm chính xác nên dùng at."),
      p("Hiệu thuốc ở đối diện bệnh viện.", "opposite of / is / the hospital. / The chemist's / opposite", "The chemist's / is / opposite / the hospital.", "opposite of", "Opposite đứng ngay trước danh từ, không thêm of."),
    ],
  },
  "8/prepositions-place": {
    kind: "place",
    contrasts: [
      { a: { en: "He is *in* the house.", vi: "Anh ấy ở trong nhà.", scene: "inHouse" }, b: { en: "He is going *into* the house.", vi: "Anh ấy đang đi vào nhà.", scene: "intoHouse" }, tip: "Into = in + to: di chuyển từ ngoài vào trong." },
      { a: { en: "The cat is *on* the bed.", vi: "Con mèo ở trên giường.", scene: "onBed" }, b: { en: "The cat is jumping *onto* the bed.", vi: "Con mèo đang nhảy lên giường.", scene: "ontoBed" }, tip: "Onto = on + to: di chuyển lên một bề mặt." },
      { a: { en: "The shop is *at* the corner of the street.", vi: "Cửa hàng ở góc phố.", scene: "atCorner" }, b: { en: "The chair is *in* the corner of the room.", vi: "Cái ghế ở góc phòng.", scene: "inCorner" }, tip: "Góc phố là một điểm: at (cũng nói on). Góc phòng nằm bên trong phòng: in." },
      { a: { en: "The boat is *on* the water.", vi: "Con thuyền ở trên mặt nước.", scene: "onWater" }, b: { en: "The fish is *in* the water.", vi: "Con cá ở dưới nước.", scene: "inWater" }, tip: "Ôn lại: bề mặt dùng on, bên trong dùng in." },
    ],
    puzzles: [
      p("Cô ấy bước vào phòng.", "onto / the room. / walked / She / into", "She / walked / into / the room.", "onto", "Onto là lên một bề mặt. Vào bên trong dùng into."),
      p("Con mèo nhảy lên bàn.", "the table. / into / The cat / onto / jumped", "The cat / jumped / onto / the table.", "into", "Mặt bàn là một bề mặt nên dùng onto."),
      p("Cậu ấy lấy một quyển sách ra khỏi cặp.", "out / a book / his bag. / He / out of / took", "He / took / a book / out of / his bag.", "out", "Trước danh từ cần đủ cụm out of."),
      p("Bọn trẻ đang chơi ở góc phòng.", "at / are playing / the corner of the room. / The children / in", "The children / are playing / in / the corner of the room.", "at", "Góc phòng nằm bên trong phòng nên dùng in. Góc phố mới dùng at."),
      p("Cái đèn treo phía trên bàn.", "the table. / on / hangs / above / The lamp", "The lamp / hangs / above / the table.", "on", "Đèn ở phía trên, không chạm mặt bàn, nên dùng above."),
      p("Cậu ấy ngã khỏi ghế.", "the chair. / into / fell / He / off", "He / fell / off / the chair.", "into", "Into là vào bên trong. Rời khỏi một bề mặt dùng off."),
    ],
  },
  "8/prepositions-time": {
    kind: "time",
    deadline: true,
    contrasts: [
      { a: { en: "Be home *by* nine.", vi: "Về nhà chậm nhất lúc chín giờ." }, b: { en: "Stay here *until* nine.", vi: "Ở lại đây đến chín giờ." }, tip: "By là hạn chót của một việc. Until là việc kéo dài đến mốc đó." },
      { a: { en: "I slept *for* two hours.", vi: "Tôi ngủ hai tiếng." }, b: { en: "I slept *during* the film.", vi: "Tôi ngủ trong lúc xem phim." }, tip: "For + độ dài thời gian. During + tên sự kiện." },
      { a: { en: "We met *in* the afternoon.", vi: "Chúng tôi gặp nhau vào buổi chiều." }, b: { en: "We met *on* Tuesday afternoon.", vi: "Chúng tôi gặp nhau vào chiều thứ Ba." }, tip: "Ôn lại: buổi nói chung dùng in, buổi của một ngày dùng on." },
    ],
    puzzles: [
      p("Em phải nộp bài tập chậm nhất vào thứ Sáu.", "until / your homework / You / by / must hand in / Friday.", "You / must hand in / your homework / by / Friday.", "until", "Until là kéo dài đến. Hạn chót dùng by."),
      p("Tớ sẽ đợi đến năm giờ.", "by / five o'clock. / will wait / I / until", "I / will wait / until / five o'clock.", "by", "Việc đợi kéo dài đến năm giờ nên dùng until."),
      p("Ông sống ở đây từ năm 1990.", "here / for / Grandpa / 1990. / has lived / since", "Grandpa / has lived / here / since / 1990.", "for", "1990 là mốc bắt đầu nên dùng since."),
      p("Bọn tớ đã đi bộ hai tiếng.", "during / walked / two hours. / We / for", "We / walked / for / two hours.", "during", "Two hours là độ dài thời gian nên dùng for."),
      p("Đừng nói chuyện trong lúc xem phim.", "while / the film. / talk / Don't / during", "Don't / talk / during / the film.", "while", "Sau while là chủ ngữ và động từ. Trước danh từ dùng during."),
      p("Cửa hàng đóng cửa vào thứ Hai.", "at / is closed / The shop / on / Mondays.", "The shop / is closed / on / Mondays.", "at", "Thứ trong tuần là một ngày nên dùng on."),
    ],
  },
  "9/preposition-phrases": {
    kind: "place",
    roles: true,
    contrasts: [
      { a: { en: "The train left *on* time.", vi: "Tàu rời ga đúng giờ." }, b: { en: "We arrived *in* time for lunch.", vi: "Chúng tôi đến kịp bữa trưa." }, tip: "On time: đúng giờ đã định. In time: kịp, trước khi quá muộn." },
      { a: { en: "We cried *at* the end of the film.", vi: "Chúng tôi khóc ở cuối phim." }, b: { en: "*In* the end, we went home.", vi: "Cuối cùng chúng tôi về nhà." }, tip: "At the end of + danh từ: ở phần cuối. In the end: rốt cuộc." },
      { a: { en: "We arrived *at* the village.", vi: "Chúng tôi đến ngôi làng." }, b: { en: "We arrived *in* Hanoi.", vi: "Chúng tôi đến Hà Nội." }, tip: "Arrive at + nơi nhỏ. Arrive in + thành phố, đất nước. Không dùng arrive to." },
      { a: { en: "He looked *for* his dog.", vi: "Anh ấy tìm con chó của mình." }, b: { en: "He looked *after* his dog.", vi: "Anh ấy chăm sóc con chó của mình." }, tip: "Đổi giới từ là đổi nghĩa, nên học cả cụm." },
    ],
    puzzles: [
      p("Những quyển sách trên bàn là của tớ.", "is / the table / mine. / The books / are / on", "The books / on / the table / are / mine.", "is", "Danh từ chính là books, số nhiều, nên dùng are.", longSubject),
      p("Cô gái mặc váy đỏ là chị tớ.", "the red dress / wears / my sister. / in / The girl / is", "The girl / in / the red dress / is / my sister.", "wears", "Câu đã có động từ is. In + quần áo nghĩa là đang mặc.", longSubject),
      p("Mọi việc phụ thuộc vào thời tiết.", "in / depends / the weather. / on / Everything", "Everything / depends / on / the weather.", "in", "Cụm cố định là depend on."),
      p("Em trai tớ bơi giỏi.", "swimming. / My brother / in / good / is / at", "My brother / is / good / at / swimming.", "in", "Cụm cố định là good at."),
      p("Bọn tớ đã bàn về kế hoạch.", "about / We / the plan. / discussed", "We / discussed / the plan.", "about", "Discuss đã có nghĩa là bàn về, không thêm about.", noPrep),
      p("Bà đang chăm sóc em bé.", "the baby. / for / Grandma / is looking / after", "Grandma / is looking / after / the baby.", "for", "Look for nghĩa là tìm. Chăm sóc là look after."),
    ],
  },
};

/** Trục thời gian by, on, before, since, for. Hôm nay là thứ Sáu. */
export const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DEADLINES: { label: string; en: string; vi: string; days: string[]; note: string }[] = [
  { label: "before Friday", en: "Finish it before Friday.", vi: "Làm xong trước thứ Sáu.", days: ["Mon", "Tue", "Wed", "Thu"], note: "Before: trước mốc, không tính thứ Sáu (<)." },
  { label: "on Friday", en: "The test is on Friday.", vi: "Bài kiểm tra vào thứ Sáu.", days: ["Fri"], note: "On: đúng ngày đó (=)." },
  { label: "by Friday", en: "Finish it by Friday.", vi: "Làm xong chậm nhất thứ Sáu.", days: ["Mon", "Tue", "Wed", "Thu", "Fri"], note: "By: trước mốc hoặc đúng mốc đều được (≤)." },
  { label: "since Tuesday", en: "It has rained since Tuesday.", vi: "Trời mưa từ thứ Ba đến nay.", days: ["Tue", "Wed", "Thu", "Fri"], note: "Since: từ mốc bắt đầu kéo đến hôm nay. Ở ví dụ này, hôm nay là thứ Sáu." },
  { label: "for two days", en: "It rained for two days.", vi: "Trời đã mưa hai ngày.", days: ["Tue", "Wed"], note: "For: đếm độ dài, chưa cho biết bắt đầu từ hôm nào. Hình chỉ là một ví dụ." },
];

/** Cụm giới từ bổ nghĩa cho danh từ hay động từ (lớp 9). */
export const ROLES: { en: string; role: "noun" | "verb"; why: string }[] = [
  { en: "The cake *in the fridge* is for Mai.", role: "noun", why: "Cho biết cái bánh nào: bánh trong tủ lạnh. Danh từ chính là cake nên dùng is." },
  { en: "We met *at the library*.", role: "verb", why: "Cho biết gặp ở đâu." },
  { en: "The people *on the bus* were tired.", role: "noun", why: "Cho biết những người nào: người trên xe buýt. Danh từ chính là people nên dùng were." },
  { en: "My father works *in a hospital*.", role: "verb", why: "Cho biết làm việc ở đâu." },
  { en: "The film starts *at eight*.", role: "verb", why: "Cho biết bắt đầu khi nào." },
  { en: "The photos *of my trip* are lovely.", role: "noun", why: "Cho biết những bức ảnh nào. Danh từ chính là photos nên dùng are, không theo trip." },
];

/** Luyện trộn at, on, in và chỗ không cần giới từ. Chỗ trống là ___. */
export type Drill = { en: string; answer: Prep | "none"; kind: Kind; why?: string };
const d = (en: string, answer: Drill["answer"], kind: Kind, why?: string): Drill => ({ en, answer, kind, why });
export const NO_PREP = "Trước next, last, this, every không dùng giới từ.";
export const DRILLS: Record<number, Drill[]> = {
  7: [
    d("Our school trip is ___ 14 March.", "on", "time"), d("My keys are ___ my pocket.", "in", "place"), d("I'll wait for you ___ the school gate.", "at", "place"),
    d("We go to the beach ___ summer.", "in", "time"), d("There is a spider ___ the ceiling.", "on", "place"), d("I saw him ___ last night.", "none", "time"),
    d("The baby woke up ___ midnight.", "at", "time"), d("My uncle works ___ Hai Phong.", "in", "place"), d("She does yoga ___ Sunday mornings.", "on", "time"), d("We play chess ___ every evening.", "none", "time"),
  ],
  8: [
    d("There is a stain ___ your shirt.", "on", "place"), d("The plane lands ___ 9:45.", "at", "time"), d("My parents got married ___ 2009.", "in", "time"),
    d("They left ___ this morning.", "none", "time"), d("The stars are bright ___ the sky.", "in", "place"), d("We had a party ___ New Year's Eve.", "on", "time", "New Year's Eve là một ngày nên dùng on."),
    d("The title is ___ the top of the page.", "at", "place"), d("It often rains here ___ September.", "in", "time"), d("I have a piano lesson ___ Thursday afternoon.", "on", "time"), d("Grandma visits us ___ every month.", "none", "time"),
  ],
  9: [
    d("There is a bank ___ the end of this street.", "at", "place"), d("He was born ___ the morning of 1 June.", "on", "time"), d("People used oil lamps ___ the past.", "in", "time"),
    d("We spent a week ___ an island.", "on", "place"), d("She learned to swim ___ the age of six.", "at", "time", "At the age of: ở tuổi, là một mốc nên dùng at."), d("We went to Da Lat ___ last summer.", "none", "time"),
    d("He lives alone ___ a small village.", "in", "place"), d("The shop closes ___ noon.", "at", "time"), d("I'll be ready ___ five minutes.", "in", "time", "In + khoảng thời gian: bao lâu nữa thì xong."), d("You can find the answer ___ page 20.", "on", "place", "Trang sách là một bề mặt nên dùng on."),
  ],
};
export function checkDrill(x: Drill, picked: Drill["answer"]): { ok: boolean; message: string } {
  return { ok: picked === x.answer, message: x.answer === "none" ? NO_PREP : x.why ?? IDEAS[x.kind][x.answer].full };
}
