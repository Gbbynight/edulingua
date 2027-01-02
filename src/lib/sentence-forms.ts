/** Khung đổi một câu qua nhiều dạng (lớp 8–9). Phần kẹp trong dấu * là phần cần nhìn. Chỉ để xem, không ghi điểm. */
export type Form = [en: string, vi: string, why?: string];
export type FormView = { /** Chữ trên nút; phần sau "mượn " là tiếng Anh. */ name: string; forms: Form[]; why?: string };
export type FormTable = { title: string; note: string; pick: string; kinds: string[]; views: FormView[] };

export const FORM_TABLES: Record<string, FormTable> = {
  "9/inversion": {
    title: "Đảo ngữ giống trật tự câu hỏi",
    note: "Em chọn câu, rồi đổi lần lượt ba kiểu để xem từ màu vàng đứng ở đâu. Câu kể không có từ màu vàng thì phải mượn do, does, did.",
    pick: "Câu có từ nào", kinds: ["Câu kể", "Câu hỏi", "Đảo ngữ"],
    views: [
      { name: "can", forms: [["He *can* cook.", "Anh ấy biết nấu ăn."], ["*Can* he cook?", "Anh ấy có biết nấu ăn không?"], ["He can't sew, nor *can* he cook.", "Anh ấy không biết may và cũng không biết nấu ăn."]], why: "Câu đã có can nên đưa chính can lên trước he." },
      { name: "is", forms: [["The road *is* safe.", "Con đường an toàn."], ["*Is* the road safe?", "Con đường có an toàn không?"], ["The road isn't wide, nor *is* it safe.", "Con đường không rộng và cũng không an toàn."]], why: "Câu đã có is nên đưa is lên trước chủ ngữ." },
      { name: "has", forms: [["She *has* called.", "Cô ấy đã gọi điện."], ["*Has* she called?", "Cô ấy đã gọi điện chưa?"], ["She hasn't written, nor *has* she called.", "Cô ấy chưa viết thư và cũng chưa gọi điện."]], why: "Câu đã có has nên đưa has lên trước she." },
      { name: "mượn does", forms: [["She eats sweets.", "Cô ấy ăn kẹo."], ["*Does* she eat sweets?", "Cô ấy có ăn kẹo không?"], ["Rarely *does* she eat sweets.", "Hiếm khi cô ấy ăn kẹo."]], why: "Câu chưa có trợ động từ nên mượn does, eats trở về eat." },
      { name: "mượn did", forms: [["They won the match.", "Họ đã thắng trận đấu."], ["*Did* they win the match?", "Họ có thắng trận đấu không?"], ["Not only *did* they win the match, but they also broke a record.", "Họ không những thắng trận đấu mà còn phá kỉ lục."]], why: "Câu ở quá khứ, chưa có trợ động từ nên mượn did, won trở về win." },
    ],
  },
  "9/used-to": {
    title: "Ba nghĩa của used to",
    note: "Em chọn một việc, rồi đổi lần lượt ba nghĩa để xem động từ đổi thế nào.",
    pick: "Việc gì", kinds: ["Trước đây", "Quen với", "Dần quen"],
    views: [
      { name: "cook", forms: [["Dad *used to cook* on Sundays.", "Trước đây bố hay nấu ăn vào Chủ nhật.", "Nay không còn nữa. Used to + động từ nguyên thể."], ["Dad *is used to cooking* for ten people.", "Bố đã quen nấu ăn cho mười người.", "Có is đi trước: quen với + V-ing."], ["Dad *is getting used to cooking* without salt.", "Bố đang quen dần với việc nấu ăn không có muối.", "Get used to + V-ing: quá trình quen dần."]] },
      { name: "drive", forms: [["She *used to drive* a taxi.", "Trước đây cô ấy lái taxi.", "Nay không còn lái nữa. Used to + động từ nguyên thể."], ["She *is used to driving* at night.", "Cô ấy quen lái xe ban đêm.", "Có is đi trước: quen với + V-ing."], ["She *is getting used to driving* in the snow.", "Cô ấy đang quen dần với việc lái xe khi có tuyết.", "Get used to + V-ing: quá trình quen dần."]] },
      { name: "sleep", forms: [["We *used to sleep* in one room.", "Trước đây chúng tôi ngủ chung một phòng.", "Nay không còn nữa. Used to + động từ nguyên thể."], ["We *are used to sleeping* with the light on.", "Chúng tôi quen để đèn khi ngủ.", "Có are đi trước: quen với + V-ing."], ["We *are getting used to sleeping* in tents.", "Chúng tôi đang quen dần với việc ngủ trong lều.", "Get used to + V-ing: quá trình quen dần."]] },
    ],
  },
  "8/modal-equivalents": {
    title: "Cùng một ý, ba thời điểm",
    note: "Em chọn ý muốn nói, rồi đổi thời điểm để xem can, must đổi thành gì.",
    pick: "Ý muốn nói", kinds: ["Hiện tại", "Quá khứ", "Tương lai"],
    views: [
      { name: "can", forms: [["We *can* see the sea from here.", "Từ đây chúng tôi nhìn thấy biển.", "Hiện tại: can + động từ nguyên thể."], ["We *could* see the sea from our old house.", "Từ nhà cũ chúng tôi nhìn thấy biển.", "Quá khứ của can là could."], ["We *will be able to* see the sea from our new house.", "Từ nhà mới chúng tôi sẽ nhìn thấy biển.", "Không nói will can, dùng will be able to."]] },
      { name: "must", forms: [["We *must* clean the yard.", "Chúng ta phải dọn sân.", "Hiện tại: must hoặc have to."], ["We *had to* clean the yard yesterday.", "Hôm qua chúng tôi phải dọn sân.", "Nói về quá khứ dùng had to."], ["We *will have to* clean the yard tomorrow.", "Ngày mai chúng tôi sẽ phải dọn sân.", "Không nói will must, dùng will have to."]] },
      { name: "don't have to", forms: [["He *doesn't have to* cook.", "Anh ấy không phải nấu ăn.", "Không bắt buộc. He đi với doesn't."], ["He *didn't have to* cook last night.", "Tối qua anh ấy không phải nấu ăn.", "Đã mượn didn't thì viết have to."], ["He *won't have to* cook tomorrow.", "Ngày mai anh ấy sẽ không phải nấu ăn.", "Won't là will not."]] },
    ],
  },
  "8/linking-verbs": {
    title: "Cùng một từ, ba cách dùng",
    note: "Em chọn một từ, rồi đổi lần lượt để xem phía sau là tính từ, like hay trạng từ.",
    pick: "Từ nào", kinds: ["Như thế nào", "Giống cái gì", "Hành động"],
    views: [
      { name: "look", forms: [["The boy *looks sad*.", "Cậu bé trông buồn.", "Look là động từ nối nên theo sau là tính từ sad."], ["The boy *looks like* his uncle.", "Cậu bé trông giống chú.", "Trước danh từ thêm like."], ["The boy *looked* at me *sadly*.", "Cậu bé nhìn tôi buồn bã.", "Look at là hành động nên dùng trạng từ sadly."]] },
      { name: "taste", forms: [["The tea *tastes sweet*.", "Trà có vị ngọt.", "Taste là động từ nối nên theo sau là tính từ sweet."], ["The tea *tastes like* lemon.", "Trà có vị giống chanh.", "Trước danh từ thêm like."], ["She *tasted* the tea *slowly*.", "Cô ấy nếm trà một cách chậm rãi.", "Ở đây taste là hành động nên dùng trạng từ slowly."]] },
      { name: "feel", forms: [["The blanket *feels warm*.", "Chiếc chăn sờ thấy ấm.", "Feel là động từ nối nên theo sau là tính từ warm."], ["The blanket *feels like* fur.", "Chiếc chăn sờ giống lông thú.", "Trước danh từ thêm like."], ["He *felt* the blanket *gently*.", "Anh ấy sờ chiếc chăn một cách nhẹ nhàng.", "Ở đây feel là hành động nên dùng trạng từ gently."]] },
    ],
  },
};
