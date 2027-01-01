import type { Puzzle } from "./comparison";

/** Chuyên đề Cách đặt câu đúng (lớp 6, v0.21.0). s chủ ngữ, v động từ, o tân ngữ hoặc phần theo sau, k phần dễ quên. */
export type FrameTile = ["s" | "v" | "o" | "k", string];
export const SENTENCE_FRAMES: { vi: string; tiles: FrameTile[]; pattern: string; note: string }[] = [
  { vi: "Tôi cần một cái bút.", tiles: [["s", "I"], ["v", "need"], ["o", "a pen."]], pattern: "need + cái gì", note: "Giống tiếng Việt: ghép lần lượt từng phần." },
  { vi: "Ở đây mưa nhiều.", tiles: [["s", "It"], ["v", "rains"], ["o", "a lot"], ["o", "here."]], pattern: "rain", note: "Không cần tân ngữ. Nói về thời tiết thì chủ ngữ là it." },
  { vi: "Tôi đói.", tiles: [["s", "I"], ["k", "am"], ["o", "hungry."]], pattern: "be + tính từ", note: "Tiếng Việt không có từ nào ứng với am, nên rất dễ quên." },
  { vi: "Tôi nghe đài.", tiles: [["s", "I"], ["v", "listen"], ["k", "to"], ["o", "the radio."]], pattern: "listen to + cái gì", note: "Listen luôn cần to trước tân ngữ." },
  { vi: "Tôi muốn về nhà.", tiles: [["s", "I"], ["v", "want"], ["k", "to"], ["v", "go"], ["o", "home."]], pattern: "want to do", note: "Sau want là to + động từ nguyên thể." },
  { vi: "Tôi thích nấu ăn.", tiles: [["s", "I"], ["v", "enjoy"], ["k", "cooking."]], pattern: "enjoy doing", note: "Sau enjoy, động từ thêm -ing: cook → cooking." },
];

const order = "chủ ngữ, động từ, phần đi sau động từ, rồi nơi chốn hoặc thời gian";
export const SENTENCE_PUZZLES: Puzzle[] = [
  { vi: "Tớ nghe nhạc vào buổi tối.", tiles: ["music", "listen", "at", "I", "in the evening.", "to"], answer: ["I", "listen", "to", "music", "in the evening."], trap: "at", why: "Listen đi với to, không đi với at.", order },
  { vi: "Bọn tớ muốn chơi cầu lông.", tiles: ["badminton.", "playing", "want", "to play", "We"], answer: ["We", "want", "to play", "badminton."], trap: "playing", why: "Sau want dùng to V: want to play.", order },
  { vi: "Lan luyện hát mỗi ngày.", tiles: ["singing", "every day.", "to sing", "Lan", "practises"], answer: ["Lan", "practises", "singing", "every day."], trap: "to sing", why: "Sau practise dùng V-ing: practise singing.", order },
  { vi: "Trời có gió.", tiles: ["the sky", "windy.", "is", "It"], answer: ["It", "is", "windy."], trap: "the sky", why: "Nói về thời tiết, tiếng Anh dùng it, không dùng the sky.", order },
  { vi: "Tớ rất thích môn Toán.", tiles: ["very", "maths", "I", "very much.", "like"], answer: ["I", "like", "maths", "very much."], trap: "very", why: "Very không đứng trước động từ like. Đặt very much sau tân ngữ.", order },
  { vi: "Mẹ đợi tớ ở cổng trường.", tiles: ["for", "me", "My mum", "at the school gate.", "to", "waits"], answer: ["My mum", "waits", "for", "me", "at the school gate."], trap: "to", why: "Wait đi với for, không đi với to.", order },
];
