from kit7 import *

mcq = (
 mc(G, "The older my grandfather gets, ___ he becomes.", "the more patient|more patient|the most patient|the patient", "The + so sánh hơn, the + so sánh hơn.", "The older …, the more patient ….", ("Thiếu the.", "Không dùng so sánh nhất.", "Cần so sánh hơn."), "Ông tôi càng già càng kiên nhẫn."),
 mc(G, "Portuguese is ___ in Brazil.", "spoken|speaking|spoke|speak", "is + V3: bị động.", "Portuguese is spoken.", ("Ngôn ngữ không tự nói.", "Cần V3.", "Cần V3."), "Tiếng Bồ Đào Nha được nói ở Brazil."),
 mc(G, "This silk ___ very soft. Is it expensive?", "feels|feels like|is feeling|touches", "feel + tính từ: có cảm giác.", "feels soft.", ("feel like + danh từ.", "feel theo nghĩa này không dùng tiếp diễn.", "touch: chạm vào."), "Vải lụa này sờ rất mềm. Có đắt không?"),
 mc(V, "After he stopped working, my grandfather spent his ___ on a trip round Viet Nam.", "savings|salary|coins|bills", "savings: tiền tiết kiệm.", "Đã nghỉ việc → tiền tiết kiệm.", ("salary: lương, đã nghỉ làm.", "coins: tiền xu.", "bills: hóa đơn."), "Sau khi nghỉ làm, ông tôi dùng tiền tiết kiệm đi du lịch khắp Việt Nam.", ["savings|ˈseɪvɪŋz|tiền tiết kiệm"]),
 mc(G, "Mum left a note on the table so that we ___ where she was.", "would know|will know|know|knowing", "so that + would/could (quá khứ).", "left → would know.", ("Câu ở quá khứ.", "Câu ở quá khứ.", "Cần động từ chia thì."), "Mẹ để lại mảnh giấy trên bàn để chúng tôi biết mẹ ở đâu."),
 mc(G, "How much ___ do you want in your tea? One spoon or two?", "sugar|sugars|spoon|cups", "How much + danh từ không đếm được.", "sugar không đếm được.", ("sugar không có số nhiều ở đây.", "spoon đếm được.", "cups đếm được."), "Bạn muốn bao nhiêu đường trong trà? Một hay hai thìa?"),
 mc(V, "If you follow this path, you can't ___ wrong.", "go|take|make|do", "go wrong: nhầm, sai.", "can't go wrong.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Cứ đi theo lối này, bạn không thể nhầm được."),
 mc(G, "I ___ Mr. Tung since he was a student.", "have known|know|knew|am knowing", "since → hiện tại hoàn thành.", "have known.", ("since cần hoàn thành.", "since cần hoàn thành.", "know không dùng tiếp diễn."), "Tôi biết anh Tùng từ khi anh còn là sinh viên."),
 mc(G, "Would you like me ___ the cake into eight pieces?", "to cut|cut|cutting|cuts", "would like sb to V.", "like me to cut.", ("Thiếu to.", "Cần to V.", "Cần to V."), "Bạn có muốn mình cắt bánh thành tám miếng không?"),
 mc(C, "“Take care on the road, Grandpa!” – “___”", "Thanks, I will.|You're welcome.|Yes, please.|No, I don't care.", "Đáp lời dặn dò: Thanks, I will.", "Nhận lời dặn.", ("Đáp lời cảm ơn.", "Dùng nhận lời mời.", "Thiếu lịch sự."), "“Ông đi đường cẩn thận nhé!” – “Cảm ơn cháu, ông sẽ cẩn thận.”"),
 """• The older, the more patient. • is spoken. • feel + adj. • savings. • so that … would. • How much sugar. • go wrong. • have known since. • would like sb to V.""")

verbs = (
 vb("Once a dentist has fitted them, these wires always ___ (push) the teeth slowly into the right place.", "push", "Hiện tại đơn, chủ ngữ số nhiều.", "always → push.", "Khi nha sĩ đã lắp, những sợi dây này luôn từ từ đẩy răng về đúng vị trí."),
 vb("My cousin suggested ___ (go) to the night market.", "going", "suggest + V-ing.", "suggested → going.", "Em họ tôi đề nghị đi chợ đêm."),
 vb("The letter ___ (send) yesterday, so it should arrive today.", "was sent", "Bị động quá khứ đơn.", "yesterday → was sent.", "Thư được gửi hôm qua nên hôm nay sẽ đến."),
 vb("She looked tired because she ___ (not sleep) well the night before.", "had not slept || hadn't slept || had not been sleeping || hadn't been sleeping", "the night before → quá khứ hoàn thành.", "looked → hadn't slept.", "Cô ấy trông mệt vì đêm trước ngủ không ngon."),
 vb("Children are usually afraid of ___ (leave) alone in the dark.", "being left", "afraid of + being V3 (bị động).", "bị để một mình → being left.", "Trẻ em thường sợ bị để một mình trong bóng tối."),
 """• Hiện tại đơn. • suggest V-ing. • was sent. • hadn't slept. • afraid of being left.""")

wfs = (
 fw("Scientists have made an important ___ about sleep. (DISCOVER)", "discovery", "discover → discovery: khám phá.", "an important + danh từ.", "Các nhà khoa học có khám phá quan trọng về giấc ngủ.", ["discovery|dɪˈskʌvəri|khám phá"]),
 fw("The ___ on the bus had to wait an hour for a new driver. (PASS)", "passengers", "pass → passenger: hành khách; số nhiều.", "The + danh từ số nhiều.", "Hành khách trên xe buýt phải đợi tài xế mới một tiếng.", ["passenger|ˈpæsɪndʒə(r)|hành khách"]),
 fw("There was a strong ___ that the restaurant would close. (POSSIBLE)", "possibility", "possible → possibility: khả năng.", "a strong + danh từ.", "Có nhiều khả năng nhà hàng sẽ đóng cửa.", ["possibility|ˌpɒsəˈbɪləti|khả năng"]),
 fw("He held the baby bird very ___. (GENTLE)", "gently", "gentle → gently (bỏ e thêm y).", "held + trạng từ.", "Cậu ấy cầm chú chim non rất nhẹ nhàng.", ["gently|ˈdʒentli|một cách nhẹ nhàng"]),
 fw("My sister is studying to be an ___. (ACCOUNT)", "accountant", "account → accountant: kế toán.", "an + nghề nghiệp.", "Chị tôi đang học làm kế toán.", ["accountant|əˈkaʊntənt|kế toán"]),
 """• discover → discovery. • passenger. • possible → possibility. • gentle → gently. • account → accountant.""")

errors = (
 fix("It was [so a] cold night that we lit a fire.", "such a", "such + a + adj + N + that.", "so a → such a.", "Đêm lạnh đến mức chúng tôi phải nhóm lửa."),
 fix("If I [am] taller, I could reach the top shelf.", "were|was", "Điều kiện loại 2: If + quá khứ.", "could → were.", "Nếu cao hơn, tôi có thể với tới giá trên cùng."),
 fix("They live in a house [who] has a red roof.", "which|that", "Chỉ vật dùng which/that.", "who → which.", "Họ sống trong ngôi nhà mái đỏ."),
 fix("My father told me [turn] off the computer.", "to turn", "tell sb to V.", "turn → to turn.", "Bố bảo tôi tắt máy tính."),
 fix("Ten kilometres [are] too far to walk.", "is", "Khoảng cách là một khối → số ít.", "are → is.", "Mười cây số thì quá xa để đi bộ."),
 """• such a cold night. • If I were. • a house which. • tell sb to V. • Khoảng cách + số ít.""")

preps = (
 pp("I'll be back ___ a minute. Please wait here.", "in", "in + khoảng thời gian: sau.", "in a minute.", "Một phút nữa tôi quay lại. Xin đợi ở đây."),
 pp("Everyone laughed ___ his funny hat.", "at", "laugh at.", "laughed + at.", "Mọi người cười chiếc mũ ngộ nghĩnh của anh ấy."),
 pp("My brother is thinking ___ joining the army.", "of|about", "think of/about + V-ing.", "thinking of joining.", "Anh tôi đang nghĩ đến việc nhập ngũ."),
 pp("She was wearing gold rings ___ all her fingers.", "on", "on one's finger.", "rings on fingers.", "Bà ấy đeo nhẫn vàng ở tất cả các ngón tay."),
 pp("The shop doesn't sell stamps, but you can buy them ___ the post office.", "at|from|in", "at + địa điểm.", "at the post office.", "Cửa hàng không bán tem, nhưng bạn có thể mua ở bưu điện."),
 """• in a minute • laugh at • think of • on her fingers • at the post office""")

cl = ("""Before 1840, sending a letter in Britain was a problem. The price depended on the distance, and it was paid by the person who {1} the letter, not by the sender. Some people used secret signs on the envelope. The receiver looked at the sign, understood the message and gave the letter back without {2} a penny!

A teacher called Rowland Hill had a better idea: the sender should pay, and every letter should cost {3} same. To show that the money had been paid, he invented a small piece of paper with glue on the back. The first stamp, the Penny Black, {4} the head of Queen Victoria on it.

At first there were no holes between the stamps, so people had to cut them with scissors. Today stamps are used less and less, but collectors still love them. In 2014 one tiny red stamp {5} sold for nearly ten million dollars.""", [
 ("received|got", "Quá khứ đơn: receive a letter.", "không phải người gửi → người nhận."),
 ("paying|spending", "without + V-ing.", "trả lại thư mà không mất đồng nào."),
 ("the", "the same: như nhau.", "cost the same."),
 ("had|showed|carried|bore|has|shows|bears", "have … on it: có hình.", "The first stamp had the head of Queen Victoria."),
 ("was", "Bị động quá khứ đơn.", "one stamp was sold in 2014."),
], """• receive a letter. • without paying. • the same. • had … on it. • was sold for.""",
"""Trước năm 1840, gửi thư ở Anh là cả vấn đề. Giá tùy theo khoảng cách, và do người {1} nhận thư trả, không phải người gửi. Một số người dùng kí hiệu bí mật trên phong bì. Người nhận nhìn kí hiệu, hiểu lời nhắn rồi trả lại thư mà không {2} phải trả một xu!

Một thầy giáo tên Rowland Hill có ý hay hơn: người gửi trả tiền, và mọi lá thư có giá {3} như nhau. Để cho thấy tiền đã trả, ông phát minh ra mảnh giấy nhỏ có keo ở mặt sau. Con tem đầu tiên, Penny Black, {4} có hình đầu Nữ hoàng Victoria.

Lúc đầu không có lỗ giữa các con tem, nên người ta phải dùng kéo cắt. Ngày nay tem ngày càng ít dùng, nhưng người sưu tầm vẫn mê. Năm 2014 một con tem đỏ nhỏ xíu {5} đã được bán với giá gần mười triệu đô la.""")

reading = ("""CLEAN RIVER SUNDAY – A report by Class 7A

On the ninth of November, forty-two students and eleven parents met at Dong Bridge at seven in the morning. We had gloves, bags and three small boats. Our job was to collect rubbish from one kilometre of the river.

We divided into four teams. The boat team had the most difficult work, because plastic bags were caught in the roots of the trees. The bank team filled sixty bags before ten o'clock. The third team counted and weighed everything. The last team made tea and took photographs.

We found some surprising things: a television, a school desk, four motorbike helmets and a wedding photograph. But three quarters of the rubbish was plastic, mostly bags and bottles.

Not everything went well. One boat had a hole, and two students got wet. We ran out of gloves at nine, so some people had to stop. Next time we will bring more.

Mr. Phan, who has lived beside the bridge for fifty years, brought us a basket of bananas. He said that he used to drink this water when he was a boy. We have written to the shops near the river and asked them not to give customers free plastic bags. Six of them have agreed so far.""", [
 ask("Which team worked in the hardest conditions?", "The boat team|The bank team|The counting team|The tea team", "Tìm most difficult ở đoạn 2.", "The boat team had the most difficult work.", ("Đội này đầy sáu mươi bao.", "Đội này đếm và cân.", "Đội này pha trà, chụp ảnh."), "Đội nào làm việc vất vả nhất? – Đội thuyền."),
 ask("What was most of the rubbish made of?", "Plastic|Metal|Wood|Paper", "Tìm three quarters.", "three quarters of the rubbish was plastic.", ("Chỉ vài đồ lạ.", "Chỉ có một chiếc bàn học.", "Bài không nói vậy."), "Phần lớn rác là gì? – Nhựa."),
 ask("Why did some people stop working at nine?", "There were not enough gloves.|It began to rain.|They were hungry.|The boats were full.", "Tìm ran out of gloves.", "We ran out of gloves at nine.", ("Bài không nói vậy.", "Bài không nói vậy.", "Một thuyền bị thủng."), "Vì sao vài người phải dừng lúc chín giờ? – Không đủ găng tay."),
 ask("What does Mr. Phan's memory tell us?", "The river used to be clean.|The bridge is new.|He has never drunk tea.|The river was not deep.", "Tìm used to drink this water.", "Hồi nhỏ ông uống được nước sông → sông từng sạch.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Kỉ niệm của ông Phan cho biết gì? – Con sông từng sạch."),
 ask("What have the students done after the event?", "Asked shops to use fewer plastic bags|Bought a new boat|Sold the things they found|Built a new bridge", "Đọc hai câu cuối.", "asked them not to give customers free plastic bags.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Sau sự kiện học sinh làm gì? – Đề nghị cửa hàng dùng ít túi ni-lông hơn."),
], """Bản báo cáo của lớp 7A về ngày làm sạch dòng sông.""",
"""CHỦ NHẬT LÀM SẠCH DÒNG SÔNG – Báo cáo của lớp 7A

Ngày 9 tháng Mười một, bốn mươi hai học sinh và mười một phụ huynh gặp nhau ở cầu Đông lúc bảy giờ sáng. Chúng mình có găng tay, bao và ba chiếc thuyền nhỏ. Nhiệm vụ là nhặt rác trên một cây số dòng sông.

Chúng mình chia làm bốn đội. Đội thuyền làm việc khó nhất, vì túi ni-lông mắc vào rễ cây. Đội trên bờ nhặt đầy sáu mươi bao trước mười giờ. Đội thứ ba đếm và cân mọi thứ. Đội cuối pha trà và chụp ảnh.

Chúng mình tìm thấy vài thứ bất ngờ: một chiếc ti-vi, một bàn học, bốn mũ bảo hiểm và một tấm ảnh cưới. Nhưng ba phần tư số rác là nhựa, chủ yếu là túi và chai.

Không phải mọi thứ đều suôn sẻ. Một chiếc thuyền bị thủng, và hai bạn bị ướt. Chín giờ thì hết găng tay, nên vài người phải dừng. Lần sau chúng mình sẽ mang nhiều hơn.

Ông Phan, người sống cạnh cầu năm mươi năm, mang cho chúng mình một giỏ chuối. Ông nói hồi nhỏ ông từng uống nước sông này. Chúng mình đã viết thư cho các cửa hàng gần sông, đề nghị họ không phát túi ni-lông miễn phí. Đến nay sáu cửa hàng đã đồng ý.""")

rws = (
 rw("My cousin is too young to drive a car.", "My cousin isn't", "old enough to drive a car", "too young = not old enough.", "→ isn't old enough.", "Em họ tôi chưa đủ tuổi lái ô tô."),
 rw("Did they build this temple in 1890?", "Was", "this temple built in 1890", "Bị động quá khứ đơn dạng câu hỏi.", "Did … build → Was … built.", "Ngôi đền này được xây năm 1890 phải không?"),
 rw("She is a better singer than I am.", "I can't", "sing {as|so} well as {she can|her|she does}", "better singer → can't sing as well as.", "singer → sing.", "Tôi không hát hay bằng cô ấy."),
 rw("“Let me help you with that box,” the boy said to the old lady.", "The boy offered", "to help the old lady with {that|the} box || to help the old lady with her box", "offer to V: đề nghị giúp.", "Let me help → offered to help.", "Cậu bé đề nghị giúp bà cụ bê chiếc hộp."),
 rw("It has been raining for three hours.", "It started", "{raining|to rain} three hours ago", "have been V-ing for = started … ago.", "for three hours → three hours ago.", "Trời bắt đầu mưa cách đây ba tiếng."),
 """• isn't old enough. • Was … built? • can't sing as well as. • offer to V. • started … ago.""")

cues = (
 cu("The doctor / advise / my father / eat / less meat / more vegetables.", "The doctor {advised|advises|has advised} my father to eat less meat and more vegetables", "advise sb to V.", "advised my father to eat.", "Bác sĩ khuyên bố tôi ăn ít thịt và nhiều rau hơn."),
 cu("When / I / arrive / the station, / the train / already / leave.", "When I arrived at the station, the train had already left", "Quá khứ hoàn thành: việc xảy ra trước.", "had already left.", "Khi tôi đến ga thì tàu đã chạy."),
 cu("Smoking / not allow / this building.", "Smoking {is not|isn't} allowed in this building", "Bị động hiện tại đơn.", "is not allowed in.", "Không được hút thuốc trong tòa nhà này."),
 cu("It / be / such / heavy box / I / can't / lift / it.", "It {is|'s} such a heavy box that I {can't|cannot} lift it", "such + a + adj + N + that.", "such a heavy box that.", "Chiếc hộp nặng đến mức tôi không nhấc nổi."),
 cu("You / ever / think / become / a teacher?", "Have you ever thought {of|about} becoming a teacher || Do you ever think {of|about} becoming a teacher", "Have you ever V3?; think of V-ing.", "thought of becoming.", "Bạn đã bao giờ nghĩ đến việc làm giáo viên chưa?"),
 """• advise sb to V. • had already left. • is not allowed. • such a … that. • Have you ever thought of V-ing.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
