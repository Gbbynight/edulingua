/** Một câu ở ba trật tự: câu kể, câu hỏi, đảo ngữ. Phần kẹp trong dấu * là trợ động từ hoặc be. Chỉ để xem, không ghi điểm. */
export type OrderView = { name: string; statement: [en: string, vi: string]; question: [en: string, vi: string]; inversion: [en: string, vi: string]; why: string };
export const ORDERS = [["statement", "Câu kể"], ["question", "Câu hỏi"], ["inversion", "Đảo ngữ"]] as const;
export type Order = (typeof ORDERS)[number][0];

export const ORDER_VIEWS: OrderView[] = [
  { name: "can", statement: ["He *can* cook.", "Anh ấy biết nấu ăn."], question: ["*Can* he cook?", "Anh ấy có biết nấu ăn không?"], inversion: ["He can't sew, nor *can* he cook.", "Anh ấy không biết may và cũng không biết nấu ăn."], why: "Câu đã có can nên đưa chính can lên trước he." },
  { name: "is", statement: ["The road *is* safe.", "Con đường an toàn."], question: ["*Is* the road safe?", "Con đường có an toàn không?"], inversion: ["The road isn't wide, nor *is* it safe.", "Con đường không rộng và cũng không an toàn."], why: "Câu đã có is nên đưa is lên trước chủ ngữ." },
  { name: "has", statement: ["She *has* called.", "Cô ấy đã gọi điện."], question: ["*Has* she called?", "Cô ấy đã gọi điện chưa?"], inversion: ["She hasn't written, nor *has* she called.", "Cô ấy chưa viết thư và cũng chưa gọi điện."], why: "Câu đã có has nên đưa has lên trước she." },
  { name: "mượn does", statement: ["She eats sweets.", "Cô ấy ăn kẹo."], question: ["*Does* she eat sweets?", "Cô ấy có ăn kẹo không?"], inversion: ["Rarely *does* she eat sweets.", "Hiếm khi cô ấy ăn kẹo."], why: "Câu chưa có trợ động từ nên mượn does, eats trở về eat." },
  { name: "mượn did", statement: ["They won the match.", "Họ đã thắng trận đấu."], question: ["*Did* they win the match?", "Họ có thắng trận đấu không?"], inversion: ["Not only *did* they win the match, but they also broke a record.", "Họ không những thắng trận đấu mà còn phá kỉ lục."], why: "Câu ở quá khứ, chưa có trợ động từ nên mượn did, won trở về win." },
];
