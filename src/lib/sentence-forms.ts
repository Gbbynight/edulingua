/** Khung đổi một câu qua nhiều dạng (lớp 6, 8, 9). Phần kẹp trong dấu * là phần cần nhìn. Chỉ để xem, không ghi điểm. */
export type Form = [en: string, vi: string, why?: string];
export type FormView = { /** Chữ trên nút; phần sau "mượn " là tiếng Anh. */ name: string; forms: Form[]; why?: string };
export type FormTable = { title: string; note: string; pick: string; kinds: string[]; views: FormView[] };

export const FORM_TABLES: Record<string, FormTable> = {
  "6/there-is-there-are": {
    title: "Có, không có, hỏi có không",
    note: "Em chọn một thứ, rồi đổi lần lượt ba kiểu câu để xem phần màu vàng.",
    pick: "Thứ gì", kinds: ["Có", "Không có", "Hỏi"],
    views: [
      { name: "lamp", forms: [["*There is a* lamp on the desk.", "Trên bàn có một cái đèn.", "Một cái đèn: there is a."], ["*There isn't a* lamp on the desk.", "Trên bàn không có cái đèn nào.", "Thêm not sau is."], ["*Is there a* lamp on the desk?", "Trên bàn có cái đèn nào không?", "Đưa is lên trước there."]] },
      { name: "cups", forms: [["*There are* three cups on the shelf.", "Trên giá có ba cái cốc.", "Ba cái cốc: there are."], ["*There aren't any* cups on the shelf.", "Trên giá không có cái cốc nào.", "Phủ định với danh từ số nhiều dùng aren't any."], ["*Are there any* cups on the shelf?", "Trên giá có cái cốc nào không?", "Đưa are lên trước there, dùng any."]] },
      { name: "milk", forms: [["*There is some* milk in the jug.", "Trong bình có một ít sữa.", "Milk không đếm được nên dùng is."], ["*There isn't any* milk in the jug.", "Trong bình không có chút sữa nào.", "Phủ định với danh từ không đếm được dùng isn't any."], ["*Is there any* milk in the jug?", "Trong bình có sữa không?", "Đưa is lên trước there, dùng any."]] },
    ],
  },
  "8/object-adjective": {
    title: "Làm cho, giữ cho, thấy",
    note: "Em chọn nói về ai, cái gì, rồi đổi động từ. Từ màu vàng cuối câu luôn là tính từ, tả người hoặc vật em chọn.",
    pick: "Nói về", kinds: ["Làm cho", "Giữ cho", "Thấy"],
    views: [
      { name: "the room", forms: [["The lamp *makes* the room *bright*.", "Chiếc đèn làm căn phòng sáng.", "Make + tân ngữ + tính từ. The room is bright."], ["We *keep* the room *clean*.", "Chúng tôi giữ cho căn phòng sạch.", "Keep + tân ngữ + tính từ. The room is clean."], ["I *find* the room *small*.", "Tôi thấy căn phòng nhỏ.", "Find + tân ngữ + tính từ. The room is small."]] },
      { name: "the children", forms: [["The clown *makes* the children *cheerful*.", "Chú hề làm bọn trẻ vui vẻ.", "Make + tân ngữ + tính từ. The children are cheerful."], ["Helmets *keep* the children *safe*.", "Mũ bảo hiểm giữ an toàn cho bọn trẻ.", "Keep + tân ngữ + tính từ. The children are safe."], ["Ms Ha *finds* the children *polite*.", "Cô Hà thấy bọn trẻ lễ phép.", "Find + tân ngữ + tính từ. The children are polite."]] },
      { name: "the tea", forms: [["Honey *makes* the tea *sweet*.", "Mật ong làm trà ngọt.", "Make + tân ngữ + tính từ. The tea is sweet."], ["This pot *keeps* the tea *hot*.", "Chiếc ấm này giữ cho trà nóng.", "Keep + tân ngữ + tính từ. The tea is hot."], ["He *finds* the tea *strong*.", "Anh ấy thấy trà đặc.", "Find + tân ngữ + tính từ. The tea is strong."]] },
    ],
  },
  "9/defining-relative-clauses": {
    title: "Khi nào bỏ được từ nối?",
    note: "Em chọn một danh từ, rồi đổi lần lượt ba kiểu để xem trong mệnh đề đã có chủ ngữ chưa.",
    pick: "Danh từ nào", kinds: ["Từ nối làm chủ ngữ", "Từ nối làm tân ngữ", "Bỏ từ nối"],
    views: [
      { name: "the bus", forms: [["The bus *that goes* to school is full.", "Chiếc xe buýt đến trường đã đầy.", "That là chủ ngữ của goes nên không bỏ được."], ["The bus *that we take* is full.", "Chiếc xe buýt chúng tôi đi đã đầy.", "We là chủ ngữ. That là tân ngữ của take."], ["The bus *we take* is full.", "Chiếc xe buýt chúng tôi đi đã đầy.", "That làm tân ngữ nên bỏ được."]] },
      { name: "the man", forms: [["The man *who lives* upstairs is a baker.", "Người đàn ông sống ở tầng trên là thợ làm bánh.", "Who là chủ ngữ của lives nên không bỏ được."], ["The man *who we met* is a baker.", "Người đàn ông chúng tôi gặp là thợ làm bánh.", "We là chủ ngữ. Who là tân ngữ của met."], ["The man *we met* is a baker.", "Người đàn ông chúng tôi gặp là thợ làm bánh.", "Who làm tân ngữ nên bỏ được."]] },
      { name: "the photo", forms: [["The photo *which won* the prize is beautiful.", "Bức ảnh đoạt giải rất đẹp.", "Which là chủ ngữ của won nên không bỏ được."], ["The photo *which you took* is beautiful.", "Bức ảnh bạn chụp rất đẹp.", "You là chủ ngữ. Which là tân ngữ của took."], ["The photo *you took* is beautiful.", "Bức ảnh bạn chụp rất đẹp.", "Which làm tân ngữ nên bỏ được."]] },
    ],
  },
  "9/non-defining-relative-clauses": {
    title: "Dấu phẩy làm đổi nghĩa",
    note: "Em chọn một danh từ, rồi đổi lần lượt ba kiểu. Có dấu phẩy và không có dấu phẩy khác nghĩa nhau.",
    pick: "Danh từ nào", kinds: ["Hai câu", "Có dấu phẩy", "Không dấu phẩy"],
    views: [
      { name: "my sister", forms: [["My sister is a nurse. *She* lives in Hue.", "Chị tôi là y tá. Chị ấy sống ở Huế.", "She là my sister, khi nối thì đổi thành who."], ["My sister, *who* lives in Hue, is a nurse.", "Chị tôi là y tá, chị ấy sống ở Huế.", "Người nghe đã biết là chị nào. Huế chỉ là thông tin thêm."], ["My sister *who* lives in Hue is a nurse.", "Người chị sống ở Huế của tôi là y tá.", "Tôi có nhiều chị. Mệnh đề nói rõ là chị nào."]] },
      { name: "the cakes", forms: [["The cakes were sweet. *They* had cream on top.", "Những chiếc bánh rất ngọt. Chúng có kem ở trên.", "They là the cakes, khi nối thì đổi thành which."], ["The cakes, *which* had cream on top, were sweet.", "Những chiếc bánh rất ngọt, tất cả đều có kem ở trên.", "Tất cả bánh đều có kem và đều ngọt."], ["The cakes *which* had cream on top were sweet.", "Những chiếc bánh có kem ở trên thì ngọt.", "Chỉ nói về những chiếc có kem."]] },
      { name: "the students", forms: [["The students got prizes. *They* read ten books.", "Các học sinh được thưởng. Họ đã đọc mười quyển sách.", "They là the students, khi nối thì đổi thành who."], ["The students, *who* read ten books, got prizes.", "Các học sinh đều đọc mười quyển sách và đều được thưởng.", "Tất cả học sinh đều được thưởng."], ["The students *who* read ten books got prizes.", "Những học sinh đọc mười quyển sách thì được thưởng.", "Chỉ những bạn đọc mười quyển mới được thưởng."]] },
    ],
  },
  "9/relative-adverbs": {
    title: "Mệnh đề đã đủ ý chưa?",
    note: "Cùng một danh từ, từ nối đổi theo phần đứng sau. Em đổi lần lượt ba kiểu để xem.",
    pick: "Danh từ nào", kinds: ["Đã đủ ý", "Thiếu tân ngữ", "Thiếu chủ ngữ"],
    views: [
      { name: "the café", forms: [["This is the café *where* we meet.", "Đây là quán cà phê nơi chúng tôi gặp nhau.", "We meet đã đủ ý nên dùng where."], ["This is the café *which* we own.", "Đây là quán cà phê của chúng tôi.", "We own cái gì? Còn thiếu tân ngữ nên dùng which hoặc that."], ["This is the café *which* sells pancakes.", "Đây là quán cà phê bán bánh kếp.", "Trước sells chưa có chủ ngữ nên dùng which hoặc that."]] },
      { name: "the day", forms: [["I remember the day *when* we moved house.", "Tôi nhớ ngày chúng tôi chuyển nhà.", "We moved house đã đủ ý nên dùng when."], ["I remember the day *that* we spent in Hue.", "Tôi nhớ ngày chúng tôi ở Huế.", "We spent cái gì? Còn thiếu tân ngữ nên dùng that hoặc which."], ["I remember the day *that* changed my life.", "Tôi nhớ ngày đã thay đổi đời tôi.", "Trước changed chưa có chủ ngữ nên dùng that hoặc which."]] },
      { name: "the reason", forms: [["That is the reason *why* he left.", "Đó là lí do anh ấy rời đi.", "He left đã đủ ý nên dùng why."], ["That is the reason *that* he gave.", "Đó là lí do anh ấy đưa ra.", "He gave cái gì? Còn thiếu tân ngữ nên dùng that hoặc which."], ["That is the reason *that* matters most.", "Đó là lí do quan trọng nhất.", "Trước matters chưa có chủ ngữ nên dùng that hoặc which."]] },
    ],
  },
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
