from kit8 import *

mcq = (
 mc(G, "Don't try to learn all these words in one evening. Do it little ___ little.", "by|to|and|with", "little by little: từng chút một.", "Cụm little by little.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Đừng cố học hết từ này trong một tối. Học từng chút một thôi."),
 mc(G, "We didn't ___ to the airport in time to say goodbye.", "get|reach|arrive|visit", "get to + nơi chốn.", "get to the airport.", ("reach không có to.", "arrive at.", "visit không có to."), "Chúng tôi không đến sân bay kịp để chào tạm biệt."),
 mc(G, "That orange tie doesn't ___ with your pink shirt.", "go|suit|fit|wear", "go with: hợp với (đồ vật).", "go with.", ("suit + người, không with.", "fit: vừa cỡ.", "wear: mặc."), "Cà vạt cam đó không hợp với áo hồng của bạn."),
 mc(G, "___ you leave now, you'll miss the last bus.", "Unless|If|Although|Because", "Unless = If … not.", "không đi ngay thì lỡ xe.", ("Trái nghĩa.", "although: mặc dù.", "because: vì."), "Nếu không đi ngay, bạn sẽ lỡ chuyến xe cuối."),
 mc(G, "The coach ordered them ___ late again.", "not to be|don't be|to not|not being", "order sb not to V.", "ordered them not to be.", ("Sai cấu trúc.", "Thiếu động từ.", "Cần to V."), "Huấn luyện viên ra lệnh cho họ không được đến muộn nữa."),
 mc(G, "One day the world will ___ coal and gas.", "run out of|keep up with|get into|look out of", "run out of: cạn kiệt.", "cạn than và khí đốt.", ("keep up with: theo kịp.", "get into: vào.", "look out of: nhìn ra ngoài."), "Một ngày nào đó thế giới sẽ cạn than và khí đốt."),
 mc(V, "She works in a bakery and ___ thirty thousand dong an hour.", "earns|wins|gains|pays", "earn: kiếm được (tiền công).", "earn … an hour.", ("win: thắng.", "gain: đạt được.", "pay: trả."), "Cô ấy làm ở tiệm bánh, kiếm ba mươi nghìn đồng một giờ."),
 mc(G, "Have you got ___ news about the school trip?", "any|many|a|few", "news không đếm được; câu hỏi → any.", "any news.", ("many + đếm được.", "news không dùng với a.", "few + đếm được."), "Bạn có tin gì về chuyến đi của trường chưa?"),
 mc(V, "We stopped at a filling ___ to buy petrol.", "station|garage|service|office", "filling station: trạm xăng.", "Cụm filling station.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Chúng tôi dừng ở trạm xăng để đổ xăng."),
 mc(C, "“See you at the match on Sunday!” – “___”", "Yes, see you then.|Yes, I saw you.|I'm fine, thanks.|It's my turn.", "Chào hẹn gặp lại: See you then.", "Đáp lời hẹn.", ("Sai thì.", "Trả lời How are you.", "Không hợp nghĩa."), "“Hẹn gặp ở trận đấu Chủ nhật nhé!” – “Ừ, hẹn gặp.”"),
 """• little by little. • get to. • go with. • unless. • order sb not to V. • run out of. • earn. • any news. • filling station.""")

verbs = (
 vb("The new plan ___ (discuss) by the teachers right now, so please don't go in.", "is being discussed", "Bị động hiện tại tiếp diễn.", "right now → is being discussed.", "Kế hoạch mới đang được các thầy cô thảo luận, đừng vào nhé."),
 vb("Less than half of the paint ___ (use) up to now.", "has been used", "up to now → hiện tại hoàn thành bị động.", "up to now → has been used.", "Đến giờ chưa dùng hết nửa số sơn."),
 vb("I can't find my glasses. I ___ (look) for them for hours.", "have been looking || 've been looking || have looked || 've looked", "for hours, vẫn đang tìm.", "for hours → have been looking.", "Mình không thấy kính. Tìm hàng tiếng rồi."),
 vb("If he ___ (have) a day off tomorrow, he would go to the beach, but he has to work.", "had", "Điều kiện loại 2.", "would go → had.", "Nếu mai được nghỉ thì anh ấy đã đi biển, nhưng phải làm việc."),
 vb("Quang ___ (talk) to a girl in a red hat when I saw him this morning.", "was talking", "Đang diễn ra khi hành động khác xen vào.", "when I saw → was talking.", "Sáng nay khi tôi thấy, Quang đang nói chuyện với một bạn nữ đội mũ đỏ."),
 """• is being V3. • has been used. • have been looking. • Điều kiện loại 2. • was talking when.""")

wfs = (
 fw("Thirty ___ type the letters in that office. (TYPE)", "typists", "type → typist: người đánh máy.", "Thirty + danh từ số nhiều chỉ người.", "Ba mươi nhân viên đánh máy soạn thư ở văn phòng đó.", ["typist|ˈtaɪpɪst|người đánh máy"]),
 fw("The police couldn't find any ___ for the noise in the empty house. (EXPLAIN)", "explanation|explanations", "explain → explanation: lời giải thích.", "any + danh từ.", "Công an không tìm được lời giải thích nào cho tiếng động trong nhà trống.", ["explanation|ˌekspləˈneɪʃn|lời giải thích"]),
 fw("I found his talk about bees really ___. (FASCINATE)", "fascinating", "fascinate → fascinating: hấp dẫn.", "find sth + tính từ.", "Tôi thấy bài nói chuyện về ong của ông ấy rất hấp dẫn.", ["fascinating|ˈfæsɪneɪtɪŋ|hấp dẫn"]),
 fw("He answered all the questions with great ___. (EASY)", "ease", "easy → ease: sự dễ dàng.", "with great + danh từ.", "Cậu ấy trả lời mọi câu hỏi rất dễ dàng.", ["with ease|wɪð iːz|một cách dễ dàng"]),
 fw("There is no ___ that he took the money. Nobody saw him. (PROVE)", "proof", "prove → proof: bằng chứng.", "no + danh từ.", "Không có bằng chứng anh ta lấy tiền. Chẳng ai thấy.", ["proof|pruːf|bằng chứng"]),
 """• typists. • explanation. • fascinating. • ease. • proof.""")

errors = (
 fix("The new waiter [did] three mistakes with our order.", "made", "make a mistake.", "did → made.", "Người phục vụ mới nhầm ba lần với món chúng tôi gọi."),
 fix("I'm afraid you've [lost] the train. It left five minutes ago.", "missed", "miss a train: lỡ tàu.", "lost → missed.", "E rằng bạn đã lỡ tàu. Nó đi năm phút trước."),
 fix("Could you [borrow] me your pen for a minute?", "lend", "lend: cho mượn; borrow: đi mượn.", "borrow → lend.", "Cho mình mượn bút một lát được không?"),
 fix("He [said] me that he was moving to Can Tho.", "told", "tell sb that.", "said → told.", "Cậu ấy nói với mình là sắp chuyển đến Cần Thơ."),
 fix("Please [open] the light. I can't see anything.", "turn on|switch on|put on", "turn on the light.", "open → turn on.", "Bật đèn lên đi. Mình chẳng thấy gì."),
 """• make mistakes. • miss a train. • lend. • tell sb. • turn on the light.""")

preps = (
 pp("He was late because ___ the heavy rain.", "of", "because of + N.", "because + of.", "Cậu ấy đến muộn vì mưa to."),
 pp("Is this the book you were looking ___ yesterday? I found it under the sofa.", "for", "look for: tìm.", "looking + for.", "Đây có phải cuốn sách hôm qua bạn tìm không? Mình thấy nó dưới ghế sô pha."),
 pp("She is very different ___ her twin sister.", "from|to", "different from.", "different + from.", "Cô ấy rất khác chị em sinh đôi của mình."),
 pp("Our dog was barking ___ the postman.", "at", "bark at.", "barking + at.", "Con chó nhà tôi sủa bác đưa thư."),
 pp("Hurry up if you want to be ___ time for the beginning of the film.", "in|on", "in time for: kịp.", "in time for.", "Nhanh lên nếu muốn kịp đoạn đầu phim."),
 """• because of. • look for. • different from. • bark at. • in time for.""")

cl = ("""Dabbawalas are the lunch-box men of Mumbai, in India. There are about five thousand of them, and every day they carry some two hundred thousand home-cooked lunches from people's kitchens {1} their offices.

It is a complicated journey. A box is picked up at nine in the morning, taken by bicycle to a station, put on a train, sorted, and carried on somebody's head through the crowd. At half past twelve it arrives on the right desk. In the afternoon the empty box goes home the {2} way. Many of the men left school early, so they do not use addresses. {3}, they paint small coloured signs and numbers on the lids.

They say that they make only one mistake in millions of deliveries. University professors have come from America to find {4} how they do it, and even an English prince asked to meet them. He had to change his timetable, {5} the men could not be late with the lunches.

Why don't people simply eat in a restaurant? “Food from home has something extra in it,” said one of the men. “I can't read, but I know what I am carrying.”""", [
 ("to|at|by|from", "from … to.", "from kitchens to offices.", ("Không đi với from.", "Sai nghĩa.", "Lặp từ.")),
 ("same|like|similar as|alike", "the same way: cùng cách, cùng đường.", "the same way.", ("Sai cấu trúc.", "Thừa as.", "alike không đứng trước danh từ.")),
 ("Instead|However much|Although|Because", "Instead: thay vào đó.", "không dùng địa chỉ mà vẽ kí hiệu.", ("Sai cấu trúc.", "although + mệnh đề phụ.", "because + mệnh đề phụ.")),
 ("out|up|for|on", "find out: tìm hiểu.", "find out how.", ("Sai cụm.", "Sai cụm.", "Sai cụm.")),
 ("because|so|but|although", "because: vì.", "Lí do hoàng tử đổi lịch.", ("so: nên.", "but: nhưng.", "although: mặc dù.")),
], """• from … to. • the same way. • Instead. • find out. • because.""",
"""Dabbawala là những người giao cơm hộp ở Mumbai, Ấn Độ. Có khoảng năm nghìn người, và mỗi ngày họ mang chừng hai trăm nghìn suất cơm nhà từ bếp {1} đến văn phòng.

Hành trình khá phức tạp. Hộp cơm được lấy lúc chín giờ sáng, chở bằng xe đạp ra ga, lên tàu, phân loại, rồi đội trên đầu qua đám đông. Mười hai rưỡi nó đến đúng bàn. Buổi chiều hộp rỗng về nhà theo {2} cùng con đường ấy. Nhiều người nghỉ học sớm nên họ không dùng địa chỉ. {3} Thay vào đó, họ vẽ kí hiệu màu và con số nhỏ trên nắp hộp.

Họ nói hàng triệu lần giao mới nhầm một lần. Các giáo sư đại học từ Mĩ sang để {4} tìm hiểu họ làm thế nào, và một hoàng tử Anh cũng xin gặp. Ông phải đổi lịch, {5} vì họ không thể giao cơm trễ.

Sao người ta không ăn nhà hàng cho xong? “Cơm nhà có thêm một thứ,” một người giao cơm nói. “Tôi không biết chữ, nhưng tôi biết mình đang mang gì.”""")

reading = ("""Most people think that they know what happened to the dodo. Sailors came to the island of Mauritius in 1598, found a fat, stupid bird that could not fly, and ate it. By about 1680 the last one was dead.

Only a few parts of this story are true. The dodo really couldn't fly. It didn't need to. For thousands of years there had been no large animals on the island that could hunt it, so its wings became small and its legs strong. For the same reason it was not afraid of people. That isn't stupidity. How should it have known?

The dodo wasn't very fat, either. Many of the famous pictures were painted in Europe by artists who had never seen a living dodo. Some worked from birds that had been brought to Europe in cages and fed too much ship's bread. Scientists have studied the bones and believe that the wild bird was quite slim and could run well.

And did people eat them all? Sailors did eat dodos, although one of them wrote that the longer you cooked the meat, the worse it became. Far more dangerous were the animals that came with the ships. Rats, pigs and monkeys loved eggs, and a dodo laid only one egg at a time, on the ground.

There is one strange fact left. For a long time after the bird had gone, nobody noticed. People did not believe that a kind of animal could disappear for ever. The dodo taught us that it can. We have had a lot of practice since then.""", [
 ask("Why did the dodo lose the ability to fly?", "Nothing on the island hunted it.|It ate too much bread.|The wind was too strong.|Sailors cut its wings.", "Đọc đoạn 2.", "there had been no large animals on the island that could hunt it.", ("Chỉ chim nuôi trong lồng.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao dodo mất khả năng bay? – Trên đảo không có thú săn nó."),
 ask("Why are the old pictures wrong?", "The artists hadn't seen dodos in the wild.|The artists disliked birds.|The pictures were lost.|The colours have changed.", "Đọc đoạn 3.", "painted in Europe by artists who had never seen a living dodo … or birds fed too much.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao tranh cổ sai? – Họa sĩ chưa thấy dodo hoang dã."),
 ask("What was the greatest danger to the dodo?", "Animals that ate its eggs|Hungry sailors|A disease|Cold weather", "Đọc đoạn 4.", "Far more dangerous were the animals that came with the ships.", ("Ít nguy hiểm hơn.", "Bài không nói vậy.", "Bài không nói vậy."), "Mối nguy lớn nhất? – Loài ăn trứng."),
 ask("What did one sailor write about dodo meat?", "It didn't taste good.|It was his favourite food.|It was quick to cook.|It made people ill.", "Đọc đoạn 4.", "the longer you cooked the meat, the worse it became.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Một thủy thủ viết gì về thịt dodo? – Không ngon."),
 ask("What does the last sentence mean?", "Many other animals have disappeared.|People have learnt to paint better.|People go to Mauritius very often.|Dodos have come back.", "Hiểu ý mỉa mai.", "“a lot of practice” → nhiều loài khác đã tuyệt chủng.", ("Bài không nói vậy.", "Bài không nói vậy.", "Trái ý."), "Câu cuối nghĩa là gì? – Nhiều loài khác đã biến mất."),
], """Sự thật về chim dodo: đúng, sai, bài học.""",
"""Phần lớn mọi người nghĩ mình biết chuyện gì xảy ra với chim dodo. Thủy thủ đến đảo Mauritius năm 1598, thấy một loài chim béo, ngốc, không biết bay, và ăn thịt nó. Khoảng năm 1680 con cuối cùng chết.

Chỉ vài phần câu chuyện này đúng. Dodo quả thật không biết bay. Nó không cần. Hàng nghìn năm trên đảo không có thú lớn săn nó, nên cánh nhỏ lại và chân khỏe lên. Cũng vì thế nó không sợ người. Đó không phải là ngốc. Làm sao nó biết được?

Dodo cũng không béo lắm. Nhiều bức tranh nổi tiếng được vẽ ở châu Âu bởi họa sĩ chưa từng thấy dodo sống. Có người vẽ theo những con chim bị nhốt lồng đưa về châu Âu và cho ăn quá nhiều bánh mì trên tàu. Các nhà khoa học nghiên cứu xương và tin rằng chim hoang dã khá thon và chạy giỏi.

Vậy có phải người ta ăn hết chúng? Thủy thủ có ăn dodo, dù một người viết rằng nấu càng lâu thịt càng dở. Nguy hiểm hơn nhiều là những con vật theo tàu đến. Chuột, lợn và khỉ mê trứng, mà dodo mỗi lần chỉ đẻ một trứng, ngay trên mặt đất.

Còn một điều lạ. Rất lâu sau khi loài chim biến mất, không ai để ý. Người ta không tin một loài vật có thể biến mất mãi mãi. Dodo dạy ta rằng có thể. Từ đó đến nay ta đã “thực hành” khá nhiều.""")

rws = (
 rw("Hai has the same height as his father.", "Hai is", "as tall as his father || the same height as his father", "as … as.", "the same height → as tall as.", "Hải cao bằng bố."),
 rw("Your cousin works at our school, doesn't she? What's her job?", "What does your cousin", "do at our school", "What does sb do?", "What's her job → What does she do.", "Chị họ bạn làm gì ở trường mình?"),
 rw("It is two kilometres from my house to the lake.", "My house", "is two kilometres {from|away from} the lake", "be + khoảng cách + from.", "→ is two kilometres from.", "Nhà tôi cách hồ hai cây số."),
 rw("Is this your first visit to Sa Pa?", "Is this the first", "time you {have|'ve} {visited|been to|come to} Sa Pa", "Is this the first time + hiện tại hoàn thành.", "first visit → first time you have visited.", "Đây là lần đầu bạn đến Sa Pa à?"),
 rw("If you don't water the flowers, they will die.", "The flowers", "will die if you {don't|do not} water them || will die unless you water them || will die if they {are not|aren't} watered || will die unless they are watered", "Đổi vị trí mệnh đề điều kiện.", "→ will die unless you water them.", "Hoa sẽ chết nếu bạn không tưới."),
 """• as tall as. • What does sb do? • is … from. • the first time. • unless.""")

cues = (
 cu("Do / you / want / see / the pictures / we / take / on holiday?", "Do you want to see the pictures {that |which |}we took on holiday", "want to V; mệnh đề quan hệ.", "the pictures (that) we took.", "Bạn có muốn xem ảnh chúng mình chụp kì nghỉ không?"),
 cu("The camping trip / cancel / because / the heavy rain.", "The camping trip was cancelled because of the heavy rain || The camping trip has been cancelled because of the heavy rain || The camping trip was canceled because of the heavy rain", "Bị động; because of + N.", "was cancelled because of.", "Chuyến cắm trại bị hủy vì mưa to."),
 cu("My teacher / tell / us / not / worry / the exam.", "My teacher told us not to worry about the exam || My teacher tells us not to worry about the exam || My teacher has told us not to worry about the exam", "tell sb not to V; worry about.", "told us not to worry about.", "Cô giáo bảo chúng tôi đừng lo về kì thi."),
 cu("English / speak / all over / the world.", "English is spoken all over the world", "Bị động hiện tại đơn.", "is spoken.", "Tiếng Anh được nói khắp thế giới."),
 cu("The harder / he / work, / the more / money / he / earn.", "The harder he works, the more money he earns", "The + so sánh hơn, the + so sánh hơn.", "The harder … the more money.", "Anh ấy càng làm chăm càng kiếm được nhiều tiền."),
 """• the pictures (that) we took. • was cancelled because of. • tell sb not to V. • is spoken. • the harder … the more.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
