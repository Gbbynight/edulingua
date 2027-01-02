/** Hai câu hỏi để chọn đại từ quan hệ (lớp 9): danh từ là người hay vật, mệnh đề còn thiếu gì. Chỉ để luyện, không ghi điểm. */
export const KINDS = [["person", "Người"], ["thing", "Vật"]] as const;
export const GAPS = [["subject", "Thiếu chủ ngữ"], ["object", "Thiếu tân ngữ"], ["owner", "Thiếu “của ai, của cái gì”"]] as const;
export type Kind = (typeof KINDS)[number][0];
export type Gap = (typeof GAPS)[number][0];
/** Câu = noun + ___ + clause + rest; `why` giải thích mệnh đề thiếu gì. */
export type RelativeItem = { noun: string; clause: string; rest: string; kind: Kind; gap: Gap; why: string };

const WORDS: Record<Kind, Record<Gap, string[]>> = {
  person: { subject: ["who", "that"], object: ["who", "whom", "that"], owner: ["whose"] },
  thing: { subject: ["which", "that"], object: ["which", "that"], owner: ["whose"] },
};
export const relativeWords = (kind: Kind, gap: Gap) => WORDS[kind][gap];
/** Từ nối làm tân ngữ thì bỏ được. */
export const canDrop = (gap: Gap) => gap === "object";

export const RELATIVE_ITEMS: RelativeItem[] = [
  { noun: "The woman", clause: "sold me this hat", rest: "was kind.", kind: "person", gap: "subject", why: "Ai bán mũ? Trước sold chưa có chủ ngữ." },
  { noun: "The kite", clause: "my brother made", rest: "flies very high.", kind: "thing", gap: "object", why: "Made đã có chủ ngữ my brother. Làm cái gì? Còn thiếu tân ngữ." },
  { noun: "The boy", clause: "bike was stolen", rest: "is upset.", kind: "person", gap: "owner", why: "Xe đạp của ai? Ngay sau chỗ trống là danh từ bike." },
  { noun: "The machine", clause: "cuts the grass", rest: "is noisy.", kind: "thing", gap: "subject", why: "Cái gì cắt cỏ? Trước cuts chưa có chủ ngữ." },
  { noun: "The doctor", clause: "we trust", rest: "is Mr Ha.", kind: "person", gap: "object", why: "Trust đã có chủ ngữ we. Tin ai? Còn thiếu tân ngữ." },
  { noun: "The tree", clause: "leaves are red", rest: "is a maple.", kind: "thing", gap: "owner", why: "Lá của cái gì? Ngay sau chỗ trống là danh từ leaves." },
  { noun: "The children", clause: "are singing", rest: "come from Lao Cai.", kind: "person", gap: "subject", why: "Ai đang hát? Trước are singing chưa có chủ ngữ." },
  { noun: "The song", clause: "I am listening to", rest: "is very old.", kind: "thing", gap: "object", why: "Nghe cái gì? Sau giới từ to còn thiếu tân ngữ." },
];
export const relativeSentence = (x: RelativeItem) => `${x.noun} ${relativeWords(x.kind, x.gap)[0]} ${x.clause} ${x.rest}`;
