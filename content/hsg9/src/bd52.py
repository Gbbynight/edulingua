from kit9 import *

mcq = ([
 mc(G, "The lorry driver stopped ___ some tea, and then drove on through the night.", "to drink|drinking|drink|having drunk", "stop to V: dừng lại để làm gì.", "Dừng để uống trà rồi đi tiếp → to drink.", ("stop V-ing: thôi không làm nữa.", "Không dùng V nguyên mẫu.", "Không hợp cấu trúc."), "Tài xế xe tải dừng lại uống trà rồi lái tiếp suốt đêm."),
 mc(G, "Mum made my brother ___ to phone her every evening.", "promise|to promise|promising|promised", "make + O + V nguyên mẫu.", "→ made him promise.", ("Chủ động make không dùng to.", "Không dùng V-ing.", "Không dùng V3."), "Mẹ bắt anh tôi hứa tối nào cũng gọi điện cho mẹ."),
 mc(G, "Not only ___ the match, but they also lost their captain.", "did they lose|they lost|lost they|they did lose", "Not only + đảo ngữ.", "→ did they lose.", ("Chưa đảo ngữ.", "Thiếu trợ động từ.", "Chưa đảo ngữ."), "Họ không chỉ thua trận mà còn mất cả đội trưởng."),
 mc(G, "If only we ___ our coats! It's freezing up here.", "had brought|bring|have brought|will bring", "If only + quá khứ hoàn thành: tiếc việc đã qua.", "Đã không mang áo → had brought.", ("Không dùng hiện tại đơn.", "Không dùng hiện tại hoàn thành.", "If only … will chỉ mong về tương lai, dùng would."), "Giá mà chúng ta mang áo khoác! Trên này lạnh cóng."),
 mc(G, "Our neighbours are having their roof ___ this week.", "repaired|repair|to repair|repairing", "have + vật + V3: thuê, nhờ ai làm.", "→ having their roof repaired.", ("Cần V3.", "Không dùng to V.", "Chủ động, sai nghĩa."), "Tuần này hàng xóm của chúng tôi thuê người sửa mái nhà."),
 mc(G, "The movement ___ by three schoolgirls now has members in forty countries.", "started|starting|was started|which started", "Rút gọn mệnh đề quan hệ bị động: V3.", "= which was started by → started.", ("Chủ động, mà có by.", "Hai động từ chính trong câu.", "Thiếu was."), "Phong trào do ba nữ sinh khởi xướng nay có thành viên ở bốn mươi nước."),
 mc(V, "Everyone was angry, but nobody ___ the driver for the accident.", "blamed|accused|charged|complained", "blame somebody for something.", "+ for → blamed.", ("accuse somebody of.", "charge somebody with.", "complain about."), "Ai cũng giận, nhưng không ai đổ lỗi cho người lái xe về vụ tai nạn."),
 mc(V, "It was so foggy that I could hardly ___ out the road signs.", "make|take|see|look", "make out: nhìn ra, nhận ra.", "→ make out.", ("take out: lấy ra.", "see out: tiễn ra cửa.", "look out: coi chừng."), "Sương mù dày đến mức tôi hầu như không nhìn ra biển báo."),
 mc(V, "A day in the fresh mountain air will ___ you good.", "do|make|give|have", "do somebody good: có lợi cho ai.", "→ do you good.", ("Không nói make you good theo nghĩa này.", "Không nói give you good.", "Không nói have you good."), "Một ngày hít thở không khí trong lành trên núi sẽ tốt cho bạn."),
 mc(V, "Please don't ask me how much I earn. It's none of your ___.", "business|work|job|matter", "none of your business: không phải việc của bạn.", "Cụm cố định → business.", ("Không dùng trong cụm này.", "Không dùng trong cụm này.", "Không dùng trong cụm này."), "Xin đừng hỏi tôi kiếm được bao nhiêu. Đó không phải việc của bạn."),
 mc(V, "Our class has to ___ up with a name for the school newspaper.", "come|catch|keep|put", "come up with: nghĩ ra.", "a name → come up with.", ("catch up with: đuổi kịp.", "keep up with: theo kịp.", "put up with: chịu đựng."), "Lớp tôi phải nghĩ ra tên cho tờ báo trường."),
 mc(C, "“Would you like another slice of cake?” – “___”", "I'd love one, but I'm full.|Yes, I like it, please take.|Congratulations!|It's my pleasure.", "Từ chối lịch sự lời mời.", "I'd love one, but … → phù hợp.", ("Sai cách nói.", "Lời chúc mừng.", "Đáp lại lời cảm ơn."), "“Bạn ăn thêm một miếng bánh nữa nhé?” – “Mình muốn lắm nhưng no rồi.”"),
], """• stop to V / V-ing. • make + O + V. • Not only did they. • If only + had V3. • have something done. • rút gọn V3. • blame for; make out; do somebody good; none of your business; come up with.""")

wfs = ([
 fw("___, the plan is perfect; whether it works is another question. (THEORY)", "Theoretically", "theory → theoretical → theoretically: về lí thuyết.", "Đứng đầu câu, bổ nghĩa cả câu → trạng từ.", "Về lí thuyết thì kế hoạch hoàn hảo; có hiệu quả không lại là chuyện khác.", ["theoretically|ˌθɪəˈretɪkli|về lí thuyết"]),
 fw("The family faced great ___ after the harvest failed. (HARD)", "hardship", "hard → hardship: sự gian khổ.", "great + danh từ.", "Gia đình gặp rất nhiều gian khó sau vụ mất mùa.", ["hardship|ˈhɑːdʃɪp|sự gian khổ"]),
 fw("It isn't ___ to learn a whole language in a month. (REAL)", "realistic", "real → realistic: thực tế.", "is + tính từ.", "Học cả một ngôn ngữ trong một tháng là không thực tế.", ["realistic|ˌriːəˈlɪstɪk|thực tế"]),
 fw("My coach was very ___ when I wanted to give up. (COURAGE)", "encouraging", "courage → encourage → encouraging: khích lệ.", "very + tính từ.", "Huấn luyện viên rất hay khích lệ khi tôi muốn bỏ cuộc.", ["encouraging|ɪnˈkʌrɪdʒɪŋ|khích lệ"]),
 fw("We ___ the distance and ran out of water. (ESTIMATE)", "underestimated", "estimate → underestimate: ước lượng thấp hơn thực tế.", "ran out of water → tính thiếu.", "Chúng tôi ước lượng quãng đường quá thấp nên hết nước.", ["underestimate|ˌʌndərˈestɪmeɪt|đánh giá thấp"]),
 fw("The mobile phone has ___ the way people live. (REVOLUTION)", "revolutionized|revolutionised", "revolution → revolutionize: làm thay đổi hoàn toàn.", "has + V3.", "Điện thoại di động đã thay đổi hoàn toàn cách con người sống.", ["revolutionize|ˌrevəˈluːʃənaɪz|cách mạng hóa"]),
 fw("The boy listened to the plan with an ___ look on his face, and then yawned. (ENTHUSIASM)", "unenthusiastic", "enthusiasm → enthusiastic → unenthusiastic: không hào hứng.", "Ngáp → nghĩa phủ định.", "Cậu bé nghe kế hoạch với vẻ mặt không hào hứng rồi ngáp.", ["unenthusiastic|ˌʌnɪnˌθjuːziˈæstɪk|không hào hứng"]),
 fw("Farmers here have stopped using ___ and let the ducks eat the insects. (INSECT)", "insecticides|insecticide", "insect → insecticide: thuốc trừ sâu.", "using + danh từ.", "Nông dân ở đây thôi dùng thuốc trừ sâu và để vịt ăn sâu bọ.", ["insecticide|ɪnˈsektɪsaɪd|thuốc trừ sâu"]),
], """• Theoretically. • hardship, insecticide(s). • realistic, encouraging, unenthusiastic. • underestimated, revolutionized.""")

errors = ([
 fix("Playing chess is similar [with] fighting a small war.", "to", "similar to.", "→ similar to.", "Chơi cờ giống như đánh một trận chiến nhỏ."),
 fix("A spider has eight [leg] and most spiders have eight eyes.", "legs", "eight + danh từ số nhiều.", "→ eight legs.", "Nhện có tám chân và phần lớn nhện có tám mắt."),
 fix("[Alike] his father, Dung is afraid of heights.", "Like", "Like + danh từ: giống như.", "alike không đứng trước danh từ.", "Giống bố, Dũng sợ độ cao."),
 fix("The two men [arresting] last night have been sent home.", "arrested|who were arrested", "Rút gọn bị động: V3.", "= who were arrested → arrested.", "Hai người đàn ông bị bắt đêm qua đã được thả về nhà."),
 fix("Neither of the answers [are] right.", "is", "Neither of + N số nhiều + V số ít (văn viết chuẩn).", "→ Neither … is.", "Cả hai câu trả lời đều không đúng."),
], """• similar to. • eight legs. • Like + N. • arrested last night. • Neither of … is.""")

preps = ([
 pp("Our maths teacher is always modest and plays ___ his success.", "down", "play down: làm giảm tầm quan trọng.", "modest → plays down.", "Thầy dạy toán luôn khiêm tốn, không đề cao thành công của mình."),
 pp("He bought a motorbike just to show ___ to his friends.", "off", "show off: khoe khoang.", "→ show off.", "Anh ta mua xe máy chỉ để khoe với bạn bè."),
 pp("“May I use your phone?” – “___ all means!”", "By", "By all means: cứ tự nhiên.", "→ By all means.", "“Tôi dùng điện thoại của bạn được không?” – “Cứ tự nhiên!”"),
 pp("Two runners dropped ___ of the race because of the heat.", "out", "drop out of: bỏ cuộc.", "→ dropped out of.", "Hai người chạy bỏ cuộc vì trời nóng."),
 pp("I can't talk now. I'm busy ___ the accounts.", "with", "busy with + danh từ.", "→ busy with.", "Giờ tôi không nói chuyện được. Tôi đang bận làm sổ sách."),
], """• play down; show off; by all means; drop out of; busy with.""")

cl = ("Đọc bài về những con hải ly nhảy dù và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""In 1948 people in the American state of Idaho had a problem with beavers. The animals were cutting {1} trees and building dams near new houses. Nobody wanted to kill them, {2} the best thing was to move them to the mountains, where there were rivers but no roads.

At first they were carried there on horses. The journey was long and hot, the beavers {3} to eat, and the horses did not like their noisy passengers. {4} a man called Elmo Heter had an idea. The war had ended, and the army had more parachutes than it {5}. Why not drop the beavers from a plane?

Heter designed a wooden box that opened by {6} when it touched the ground. To test it, he used an old beaver whom he named Geronimo. Again and again Geronimo was dropped on a field, and each time he climbed out he found somebody waiting to put him {7} in the box. In the end he used to walk in without being asked.

Geronimo was given a place on the first real flight. Seventy-six beavers went {8} parachute that autumn, and all but one of them landed safely. A year later they had built dams and houses, and were doing very well.""",
[
 ("down|up to|off from|over to", "cut down: chặt.", "→ cutting down trees.", ("Sai cụm từ.", "Sai cụm từ.", "Sai cụm từ.")),
 ("so|because|although|unless", "so: vì vậy.", "Không muốn giết → nên chuyển đi.", ("because: bởi vì, ngược nhân quả.", "although: mặc dù.", "unless: trừ khi.")),
 ("refused|denied|avoided|disliked of", "refuse + to V: từ chối.", "+ to eat → refused.", ("deny + V-ing.", "avoid + V-ing.", "Sai cụm từ.")),
 ("Then|Than|Afterwards of|Since", "Then: rồi, sau đó.", "Trình tự câu chuyện → Then.", ("than dùng trong so sánh.", "Sai cụm từ.", "since: từ khi, bởi vì; câu thiếu mệnh đề chính.")),
 ("needed|need|was needing|is needed", "Quá khứ đơn, cùng thời với had.", "→ than it needed.", ("Sai thì.", "need không dùng tiếp diễn.", "Bị động, sai nghĩa.")),
 ("itself|himself|oneself|its own", "by itself: tự nó.", "a wooden box → itself.", ("Dùng cho nam.", "Dùng cho người nói chung.", "Nói on its own.")),
 ("back|again it|return|behind of", "put somebody back in: đặt trở lại.", "→ put him back in the box.", ("Thừa it.", "return là động từ, không đứng sau tân ngữ.", "Sai cụm từ.")),
 ("by|on|with|in", "by + phương tiện (không mạo từ).", "→ went by parachute.", ("on a parachute mới dùng on.", "with a parachute mới dùng with.", "Không dùng in.")),
],
"""• cut down; refuse to V; by itself; put back; by parachute.""",
"""Năm 1948, người dân bang Idaho (Mỹ) gặp rắc rối với hải ly. {1}Chúng chặt cây và xây đập gần những ngôi nhà mới. {2}Không ai muốn giết chúng, nên tốt nhất là chuyển chúng lên núi, nơi có sông nhưng không có đường.

Lúc đầu người ta chở chúng bằng ngựa. {3}Chuyến đi dài và nóng, hải ly không chịu ăn, còn ngựa thì không thích những hành khách ồn ào ấy. {4}Rồi một người tên Elmo Heter nảy ra ý tưởng. {5}Chiến tranh đã kết thúc, và quân đội có nhiều dù hơn mức cần dùng. Sao không thả hải ly từ máy bay?

{6}Heter thiết kế một chiếc hộp gỗ tự mở khi chạm đất. Để thử, ông dùng một con hải ly già mà ông đặt tên là Geronimo. {7}Geronimo bị thả xuống bãi cỏ hết lần này đến lần khác, và mỗi lần trèo ra, nó lại thấy có người đợi để cho nó trở lại hộp. Cuối cùng nó tự đi vào mà không cần ai bảo.

Geronimo được dành một chỗ trên chuyến bay thật đầu tiên. {8}Mùa thu năm ấy có bảy mươi sáu con hải ly đi bằng dù, và chỉ trừ một con, tất cả đều hạ cánh an toàn. Một năm sau, chúng đã xây đập, làm nhà và sống rất khỏe.""")

reading = ("Đọc bài về một con ngựa nổi tiếng và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""In a courtyard in Berlin, more than a hundred years ago, a crowd was waiting for a horse to answer a question. The horse's name was Hans. His owner, an old teacher called Wilhelm von Osten, had spent four years giving him lessons with a blackboard, just like a child in school.

"If the eighth day of the month is a Tuesday," said the teacher, "what is the date of the following Friday?" Hans began to tap the ground with his foot. He tapped eleven times and stopped. The crowd went wild.

Hans could add, take away, tell the time and spell the names of people he had met. Von Osten never asked for money, and that made it hard to believe that he was cheating. In 1904 a group of experts, including a vet and the manager of a circus, spent two days with the horse. They went home puzzled. There was no trick that they could find.

Then a young scientist named Oskar Pfungst tried something new. He asked other people to put the questions, and Hans was still right. But when the person asking did not know the answer, Hans was hopelessly wrong. And when the horse could not see the person's face, he did not know when to stop.

Pfungst turned his attention from the horse to the people. As Hans tapped, they leaned forward a tiny bit, waiting. At the right number they relaxed, and their heads moved up, perhaps by a millimetre. They had no idea that they were doing it. Pfungst found that even when he knew about it, he could not stop himself.

So Hans could not count. But he had discovered, all by himself, something that thirteen experts had missed. Von Osten was furious, and went on showing his horse to anyone who would come. Scientists today have not forgotten Hans. When they test a new medicine, they often make sure that even the doctor who gives it does not know which patients are getting the real one.""",
[
 ask("How did Hans give his answers?", "By hitting the ground with his foot|By pointing at a blackboard|By moving his head|By choosing between cards", "Tìm ý: “Hans began to tap the ground with his foot.”", "tap the ground = gõ chân xuống đất.", ("Bảng đen dùng khi dạy.", "Người hỏi mới cử động đầu.", "Bài không nói vậy."), "Hans trả lời bằng cách nào? – Gõ chân xuống đất."),
 ask("Why did many people believe von Osten?", "He was not making money from the horse.|He had been a circus manager.|He had written a book.|He let people ride Hans.", "Tìm ý: “Von Osten never asked for money, and that made it hard to believe that he was cheating.”", "Không lấy tiền nên khó nghi gian lận.", ("Quản lí rạp xiếc là một chuyên gia khác.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao nhiều người tin von Osten? – Ông không kiếm tiền từ con ngựa."),
 ask("When did Hans give wrong answers?", "When the person asking didn't know the answer|When von Osten was away|When the crowd was too noisy|When the questions were about dates", "Tìm ý: “when the person asking did not know the answer, Hans was hopelessly wrong”.", "Người hỏi không biết thì Hans sai.", ("Người khác hỏi Hans vẫn đúng.", "Bài không nói vậy.", "Câu hỏi về ngày tháng Hans trả lời đúng."), "Khi nào Hans trả lời sai? – Khi người hỏi không biết đáp án."),
 ask("What had Hans really learned to do?", "To notice very small movements|To count up to eleven|To recognise people's voices|To read a blackboard", "Suy luận: đầu người hỏi nhích lên “perhaps by a millimetre”.", "Hans nhận ra cử động rất nhỏ.", ("“So Hans could not count.”", "Bài không nói vậy.", "Hans không biết đọc hay đếm."), "Thật ra Hans học được gì? – Nhận ra những cử động rất nhỏ."),
 ask("Why does the writer mention new medicines?", "To show that the story still teaches scientists something|To explain how Hans died|To prove that Pfungst was a doctor|To say that horses are used in tests", "Tìm ý: “Scientists today have not forgotten Hans.”", "Bài học từ Hans vẫn được áp dụng khi thử thuốc.", ("Bài không nói về cái chết của Hans.", "Pfungst là nhà khoa học trẻ.", "Bài không nói vậy."), "Vì sao tác giả nhắc tới thuốc mới? – Để cho thấy câu chuyện vẫn là bài học cho giới khoa học."),
], """• courtyard: sân trong. • tap: gõ nhẹ. • cheat: gian lận. • puzzled: bối rối. • trick: mánh khóe. • lean: nghiêng người. • relax: thả lỏng. • furious: giận dữ.
Mẹo làm bài: chi tiết “They had no idea that they were doing it” cho biết không ai cố ý lừa dối.""",
"""Hơn một trăm năm trước, trong một khoảng sân ở Berlin, đám đông đang chờ một con ngựa trả lời câu hỏi. Con ngựa tên là Hans. Chủ nó, ông giáo già Wilhelm von Osten, đã dành bốn năm dạy nó học với bảng đen, y như một đứa trẻ ở trường.

"Nếu ngày mồng tám của tháng là thứ Ba," ông giáo nói, "thì thứ Sáu tiếp theo là ngày bao nhiêu?" Hans bắt đầu gõ chân xuống đất. Nó gõ mười một cái rồi dừng. Đám đông reo hò như điên.

Hans biết cộng, trừ, xem giờ và đánh vần tên những người nó đã gặp. Von Osten không bao giờ đòi tiền, và điều đó khiến người ta khó tin rằng ông gian lận. Năm 1904, một nhóm chuyên gia, trong đó có một bác sĩ thú y và quản lí một rạp xiếc, dành hai ngày với con ngựa. Họ ra về trong bối rối. Họ không tìm ra mánh khóe nào.

Rồi một nhà khoa học trẻ tên Oskar Pfungst thử một cách mới. Ông nhờ người khác đặt câu hỏi, và Hans vẫn đúng. Nhưng khi người hỏi không biết đáp án, Hans sai bét. Và khi con ngựa không nhìn thấy mặt người hỏi, nó không biết lúc nào phải dừng.

Pfungst chuyển sự chú ý từ con ngựa sang con người. Khi Hans gõ chân, họ hơi nghiêng người về phía trước để chờ. Tới đúng con số, họ thả lỏng, và đầu họ nhích lên, có lẽ chỉ một mi-li-mét. Họ không hề biết mình làm thế. Pfungst nhận thấy ngay cả khi đã biết, ông cũng không ngăn được mình.

Vậy là Hans không biết đếm. Nhưng tự nó đã phát hiện ra điều mà mười ba chuyên gia bỏ sót. Von Osten giận dữ, và vẫn tiếp tục cho bất cứ ai muốn đến xem con ngựa của mình. Các nhà khoa học ngày nay chưa quên Hans. Khi thử một loại thuốc mới, họ thường bảo đảm rằng ngay cả bác sĩ phát thuốc cũng không biết bệnh nhân nào nhận thuốc thật.""")

op = ("Đọc bài về chiếc tủ tự lắp và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""The cupboard arrived in a flat box, and Dad said it would {1} him half an hour to put it together. That was on Saturday morning.

There were forty-six pieces of wood, a bag of screws and a book of instructions with no words in it, {2} pictures of a smiling man. Dad did not look at the book. He said that instructions were for people {3} could not think.

By lunchtime he had made something that looked {4} a boat. Mum asked, very politely, whether the doors were supposed {5} be on the inside. Dad took everything apart and began again.

In the end it was my little sister who saved us. She is only seven, but she loves puzzles. She sat down on the floor, opened the book at page {6}, and told Dad what to do, step by step. {7} of them said a word about the morning.

The cupboard has been standing in the hall {8} then. It is strong and beautiful. There are three screws left over, and Dad says that they were extra. My sister says nothing, but she never puts anything heavy in it.""",
[
 ("take", "It takes somebody + thời gian + to V.", "→ would take him half an hour."),
 ("only|just|but", "only: chỉ.", "no words, only pictures."),
 ("who|that", "Mệnh đề quan hệ chỉ người.", "→ people who could not think."),
 ("like", "look like: trông giống.", "→ looked like a boat."),
 ("to", "be supposed to V: đáng lẽ phải.", "→ supposed to be."),
 ("one|1", "page one: trang đầu.", "Bắt đầu từ đầu → page one."),
 ("Neither|None", "Neither of them: cả hai đều không.", "Hai người → Neither."),
 ("since", "since then: từ đó.", "has been standing → since."),
],
"""• It takes him … to; only pictures; people who; look like; be supposed to; page one; Neither of them; since then.""",
"""{1}Chiếc tủ được chở đến trong một cái hộp dẹt, và bố bảo bố sẽ mất nửa tiếng để lắp. Đó là sáng thứ Bảy.

{2}Có bốn mươi sáu tấm gỗ, một túi ốc vít và một cuốn hướng dẫn không có chữ nào, chỉ có hình một người đàn ông đang cười. Bố không nhìn cuốn sách. {3}Bố nói hướng dẫn là dành cho những người không biết suy nghĩ.

{4}Đến giờ ăn trưa, bố đã làm ra một thứ trông giống chiếc thuyền. {5}Mẹ hỏi rất lịch sự rằng có phải cánh cửa đáng lẽ phải ở bên trong không. Bố tháo hết ra và làm lại từ đầu.

Cuối cùng, chính em gái tôi cứu cả nhà. Em mới bảy tuổi nhưng rất thích trò ghép hình. {6}Em ngồi xuống sàn, mở cuốn sách ở trang một và chỉ cho bố làm từng bước. {7}Cả hai bố con không ai nhắc một lời nào về buổi sáng.

{8}Từ đó chiếc tủ vẫn đứng ở hành lang. Nó chắc và đẹp. Còn thừa ba con ốc, và bố nói đó là ốc dự phòng. Em gái tôi không nói gì, nhưng em không bao giờ để thứ gì nặng vào đó.""")

rws = ([
 re_("Without his sister's help, Nam would have failed. → But ___, Nam would have failed.", ["for his sister's help", "for the help from his sister", "for the help of his sister"], "But for + N = Without + N.", "→ But for his sister's help.", "Nếu không có chị giúp thì Nam đã trượt."),
 re_("It rained so hard that the river rose. → So ___ that the river rose.", ["hard did it rain", "heavily did it rain", "heavy was the rain", "hard was the rain"], "So + adv + đảo ngữ + that.", "→ So hard did it rain.", "Trời mưa to đến mức nước sông dâng lên."),
 re_("Tam doesn't drive, and his wife doesn't drive, either. → Neither ___ drives.", ["Tam nor his wife"], "Neither A nor B.", "→ Neither Tam nor his wife drives.", "Cả Tâm lẫn vợ đều không lái xe."),
 re_("An old lighthouse stands at the end of the road. → At the end of the road ___ old lighthouse.", ["stands an", "there is an", "is an", "there stands an"], "Trạng ngữ nơi chốn đứng đầu → đảo V + S.", "→ stands an old lighthouse.", "Cuối con đường là một ngọn hải đăng cũ."),
 re_("“Will you come to the zoo tomorrow?” Mai asked me. → Mai asked me ___ to the zoo the next day.", ["if I would come", "whether I would come", "if I would go", "whether I would go"], "Câu hỏi gián tiếp: if/whether + lùi thì.", "will → would.", "Mai hỏi tôi hôm sau có đi sở thú không."),
 re_("My aunt last visited us five years ago. → It is five years ___ us.", ["since my aunt last visited", "since my aunt last visited us", "since my aunt last came to visit", "since my aunt last came to see", "since my aunt visited", "since my aunt's last visit to"], "It is … since + S + last + V2.", "→ since my aunt last visited.", "Đã năm năm kể từ lần cuối dì đến thăm chúng tôi."),
], """• But for + N. • So hard did it rain that. • Neither A nor B. • At the end … stands. • asked if I would. • It is five years since.""")

kws = ([
 key("I can't understand this map at all. (TAIL) → I can't make ___ this map.", ["head or tail of", "head nor tail of"], "can't make head or tail of: không hiểu gì.", "→ head or tail of.", "Tôi chẳng hiểu gì tấm bản đồ này."),
 key("He didn't mention his accident in the letter. (REFERENCE) → He ___ his accident in the letter.", ["made no reference to", "did not make reference to", "didn't make a reference to", "did not make a reference to", "didn't make any reference to", "did not make any reference to", "didn't make reference to"], "make reference to: nhắc tới.", "→ made no reference to.", "Anh ấy không nhắc tới vụ tai nạn trong thư."),
 key("My cousins love skateboarding. (CRAZY) → My cousins ___ skateboarding.", ["are crazy about"], "be crazy about: mê.", "→ are crazy about.", "Mấy anh em họ tôi mê trượt ván."),
 key("I don't mind whether we eat at home or go out. (DIFFERENCE) → It ___ to me whether we eat at home or go out.", ["makes no difference", "doesn't make any difference", "does not make any difference", "doesn't make a difference"], "make no difference to: không quan trọng với.", "→ makes no difference.", "Ăn ở nhà hay ra ngoài với tôi cũng như nhau."),
 key("The two songs are similar in several ways. (RESEMBLANCE) → The first song ___ the second.", ["bears some resemblance to", "bears resemblance to", "bears a certain resemblance to", "bears a close resemblance to", "bears a resemblance to", "bears a strong resemblance to", "has some resemblance to", "has a resemblance to"], "bear a resemblance to: giống.", "→ bears some resemblance to.", "Bài hát thứ nhất có nét giống bài thứ hai."),
], """• can't make head or tail of. • make no reference to. • be crazy about. • make no difference to. • bear a resemblance to.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe người hướng dẫn nói chuyện với một nhóm khách ở vườn quốc gia. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Guide: Welcome to Greenwood National Park. I'm your guide today. You may see me in photographs from the nineteen eighties. I had more hair then.
Guide: The park is famous for its trees. Some of them are over a thousand years old. People often ask about bears. We used to have some, but the last one was seen when my grandfather was a boy.
Guide: This morning's walk is about six kilometres. It isn't steep, but the path is wet after last night's rain, so I'm glad to see that you're all wearing boots. Almost all of you. Sir, those are beautiful sandals.
Guide: Please don't feed the monkeys. They aren't dangerous, but they're clever. Last week one of them opened a lady's bag, took out her sandwiches and closed it again.
Guide: We'll stop for lunch at the waterfall. You can swim in the pool below it if you like cold water. Don't try to climb the rocks beside it, please. They're as slippery as soap.
Guide: One last thing. If you get lost, stay where you are and blow the whistle that I've given you. Don't blow it for fun. Yesterday a boy did that, and nine people came running with a stretcher.""",
[
 lq("What does the guide say about bears?", "There are none in the park now.|They live near the old trees.|He saw one when he was a boy.|They are dangerous at night.", "“We used to have some, but the last one was seen when my grandfather was a boy.”", ("Bài không nói vậy.", "Ông của anh mới sống vào thời còn gấu.", "Bài không nói vậy."), "Người hướng dẫn nói gì về gấu? – Giờ trong vườn không còn con nào."),
 lq("What is the problem with the path today?", "It is wet.|It is too steep.|It is closed.|It is longer than usual.", "“the path is wet after last night's rain”", ("“It isn't steep”", "Bài không nói vậy.", "Bài không nói vậy."), "Hôm nay đường đi có vấn đề gì? – Đường ướt."),
 lq("What does the guide say about the monkeys?", "They steal food.|They bite people.|They are afraid of bags.|They like sandals.", "“one of them opened a lady's bag, took out her sandwiches”", ("“They aren't dangerous”", "Chúng biết mở túi.", "Đôi dép là của một vị khách."), "Người hướng dẫn nói gì về khỉ? – Chúng lấy trộm đồ ăn."),
 lq("What mustn't the visitors do at the waterfall?", "Climb the rocks|Swim in the pool|Have lunch|Take photographs", "“Don't try to climb the rocks beside it”", ("“You can swim in the pool”", "Đoàn sẽ ăn trưa ở đó.", "Bài không cấm."), "Khách không được làm gì ở thác? – Trèo lên đá."),
 lq("What should visitors do if they are lost?", "Wait in the same place|Walk to the waterfall|Shout loudly|Phone the guide", "“stay where you are and blow the whistle”", ("Bài không nói vậy.", "Họ phải thổi còi.", "Bài không nói vậy."), "Bị lạc thì khách nên làm gì? – Đợi nguyên tại chỗ."),
], """• steep: dốc. • path: lối đi. • slippery: trơn. • whistle: cái còi. • stretcher: cái cáng.
Mẹo làm bài: used to have = trước có, nay không còn; đây là bẫy quen thuộc.""")

lb = ("Nghe và điền từ", "Em sẽ nghe hai người ở văn phòng du lịch sửa một tờ giới thiệu bảo tàng. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Manager: Fiona, have you got a minute? We need to change the museum brochure before it goes to the printer.
Fiona: Sure. What's wrong with it?
Manager: Quite a lot. First, the photo on the front. It shows the old bridge. We want the garden instead.
Fiona: The garden. Good, it's prettier. What else?
Manager: The opening time. It says nine o'clock, but we open at ten now.
Fiona: Ten o'clock. Got it.
Manager: Then the ticket prices. Adults still pay eight pounds, but children under twelve are free from this year.
Fiona: Lovely. My son will be pleased. He's eleven.
Manager: On page three, please change the word restaurant to café. We don't serve hot meals any more, since the cook left.
Fiona: Did he leave because of the ghost?
Manager: No, because of the oven. Next, the bus. It isn't number fourteen now. It's number twenty-six.
Fiona: Twenty-six. Is that everything?
Manager: One more. The museum's closed on Mondays, not on Sundays.
Fiona: Oh dear. So who's been coming on Mondays?
Manager: About forty very angry people.""",
[
 ln("Front photo: change the bridge to the ___", "garden", "“We want the garden instead.”", "Ảnh bìa: đổi cây cầu thành khu vườn."),
 ln("New opening time: ___ o'clock", "10|ten", "“we open at ten now”", "Giờ mở cửa mới: 10 giờ."),
 ln("Free tickets for children under ___", "12|twelve", "“children under twelve are free”", "Miễn phí cho trẻ dưới 12 tuổi."),
 ln("Page 3: change “restaurant” to “___”", "café|cafe", "“change the word restaurant to café”", "Trang 3: đổi “nhà hàng” thành “quán cà phê”."),
 ln("Bus number: ___", "26|twenty-six|twenty six", "“It's number twenty-six.”", "Xe buýt số 26."),
 ln("The museum is closed on ___.", "Mondays|Monday", "“The museum's closed on Mondays, not on Sundays.”", "Bảo tàng đóng cửa vào thứ Hai."),
], """• brochure: tờ giới thiệu. • printer: nhà in, máy in. • adult: người lớn. • serve: phục vụ. • ghost: ma. • oven: lò nướng.
Mẹo làm bài: mỗi mục có thông tin cũ và mới; chỉ ghi thông tin mới (thường sau now, instead, not … but).""")

build(52, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
