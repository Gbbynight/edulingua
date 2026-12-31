from kit8 import *

mcq = (
 mc(G, "Everyone is here today, ___?", "aren't they|isn't he|are they|is he", "everyone → they; vế trước khẳng định.", "is → aren't they.", ("Đại từ dùng they.", "Vế đuôi phải phủ định.", "Vế đuôi phải phủ định."), "Hôm nay mọi người có mặt đủ, phải không?"),
 mc(G, "The team ___ by an experienced cook won the rice-cooking contest.", "led|leading|leads|was led", "Rút gọn bị động: V3.", "team (which was) led by.", ("Nghĩa chủ động.", "Câu đã có động từ won.", "Thừa was."), "Đội do một đầu bếp lâu năm dẫn dắt đã thắng cuộc thi nấu cơm."),
 mc(V, "Farmers put kitchen waste in a heap to make ___ for their fields.", "compost|glass|plastic|cloth", "compost: phân trộn.", "kitchen waste → compost.", ("glass: thủy tinh.", "plastic: nhựa.", "cloth: vải."), "Nông dân gom rác bếp thành đống để làm phân bón ruộng."),
 mc(G, "I looked for my keys for an hour, and ___ I found them in the fridge!", "in the end|at the end|on time|in time", "in the end: cuối cùng.", "Sau một tiếng → in the end.", ("at the end of + N.", "on time: đúng giờ.", "in time: kịp giờ."), "Mình tìm chìa khóa cả tiếng, cuối cùng thấy trong tủ lạnh!"),
 mc(G, "It is hard to keep in ___ with friends who live abroad.", "touch|contact to|hand|line", "keep in touch with: giữ liên lạc.", "Cụm keep in touch with.", ("Thừa to.", "Sai cụm.", "Sai cụm."), "Khó giữ liên lạc với bạn bè sống ở nước ngoài."),
 mc(C, "“What a lovely garden you have!” – “___”", "Thank you. I'm glad you like it.|No problem.|Not at all, it's cheap.|You're welcome.", "Đáp lời khen: cảm ơn.", "Lời khen → Thank you.", ("Đáp lời xin lỗi.", "Không hợp nghĩa.", "Đáp lời cảm ơn."), "“Vườn nhà bạn đẹp quá!” – “Cảm ơn. Mình vui vì bạn thích.”"),
 mc(V, "The word “rewrite” means to write something ___.", "again|before|badly|quickly", "re-: lại, lần nữa.", "rewrite = write again.", ("pre-: trước.", "mis-: sai.", "Không phải nghĩa của re-."), "Từ “rewrite” nghĩa là viết lại lần nữa."),
 mc(G, "It was rude of us ___ the visitors waiting so long.", "to keep|keep|kept|for keep", "It was rude of sb to V; keep sb V-ing.", "to keep … waiting.", ("Cần to V.", "Cần to V.", "Sai cấu trúc."), "Chúng ta thật bất lịch sự khi để khách đợi quá lâu."),
 mc(V, "Ha Long Bay is famous for its nearly two thousand ___ islands.", "limestone|paper|wooden|metal", "limestone: đá vôi.", "Đảo ở Hạ Long là đảo đá vôi.", ("paper: bằng giấy.", "wooden: bằng gỗ.", "metal: kim loại."), "Vịnh Hạ Long nổi tiếng với gần hai nghìn đảo đá vôi."),
 mc(G, "The film was ___ exciting that I forgot to eat my popcorn.", "so|such|too|very", "so + adj + that.", "so exciting that.", ("such + danh từ.", "too … to.", "very không đi với that."), "Phim hay đến mức mình quên ăn bỏng ngô."),
 """• everyone … aren't they. • V3 rút gọn. • compost. • in the end. • keep in touch with. • re- = again. • keep sb V-ing. • so … that.""")

verbs = (
 vb("People used to make fire by ___ (rub) two sticks together.", "rubbing", "by + V-ing.", "by → rubbing.", "Người xưa từng tạo lửa bằng cách cọ hai que vào nhau."),
 vb("The statue broke while it ___ (move) to another room.", "was being moved", "Bị động quá khứ tiếp diễn.", "while it was being moved.", "Bức tượng bị vỡ khi đang được chuyển sang phòng khác."),
 vb("My sister detests ___ (read) horror stories.", "reading", "detest + V-ing: ghét.", "detests reading.", "Chị tôi ghét đọc truyện kinh dị."),
 vb("I'm sorry I ___ (not / write) to you for such a long time.", "haven't written || have not written", "for a long time → hiện tại hoàn thành.", "for → haven't written.", "Xin lỗi vì đã lâu mình không viết thư cho bạn."),
 vb("Nam will be very happy ___ (help) his grandfather in the garden.", "to help", "happy + to V.", "happy to help.", "Nam sẽ rất vui được giúp ông làm vườn."),
 """• by V-ing. • was being V3. • detest V-ing. • haven't written for. • happy to V.""")

wfs = (
 fw("We should ___ glass bottles to save energy. (CYCLE)", "recycle", "cycle → recycle: tái chế.", "should + động từ.", "Ta nên tái chế chai thủy tinh để tiết kiệm năng lượng.", ["recycle|ˌriːˈsaɪkl|tái chế"]),
 fw("The ___ of the car park will start in May. (CONSTRUCT)", "construction", "construct → construction: việc xây dựng.", "The + danh từ + of.", "Việc xây bãi đỗ xe sẽ bắt đầu vào tháng Năm.", ["construction|kənˈstrʌkʃn|sự xây dựng"]),
 fw("Congratulations! You passed the exam ___. (EASY)", "easily", "easy → easily.", "passed + trạng từ.", "Chúc mừng! Bạn đỗ kì thi thật dễ dàng.", ["easily|ˈiːzəli|dễ dàng"]),
 fw("The new ___ of the shop is only twenty-five. (MANAGE)", "manager", "manage → manager: quản lí.", "The new + danh từ chỉ người.", "Quản lí mới của cửa hàng mới hai mươi lăm tuổi.", ["manager|ˈmænɪdʒə(r)|quản lí"]),
 fw("I was a bit ___ when I met the staff for the first time. (NERVE)", "nervous", "nerve → nervous: lo lắng.", "a bit + tính từ.", "Lần đầu gặp nhân viên tôi hơi hồi hộp.", ["nervous|ˈnɜːvəs|lo lắng"]),
 """• recycle. • construction. • easily. • manager. • nervous.""")

errors = (
 fix("You really must [to have] your hair cut, Paddy.", "have", "must + V nguyên mẫu.", "to have → have.", "Paddy, con thật sự phải đi cắt tóc đi."),
 fix("Congratulations [for] passing your driving test!", "on", "congratulations on + V-ing.", "for → on.", "Chúc mừng bạn đã thi đỗ bằng lái!"),
 fix("He was too tired [for] go to the cinema with us.", "to", "too + adj + to V.", "for → to.", "Anh ấy quá mệt không đi xem phim cùng chúng tôi được."),
 fix("I have been busy [move] into my new flat.", "moving", "busy + V-ing.", "move → moving.", "Mình bận chuyển vào căn hộ mới."),
 fix("We have a spare bed, so you can stay [at] the night.", "for", "stay for the night.", "at → for.", "Nhà mình có giường trống nên bạn có thể ở lại qua đêm."),
 """• must V. • congratulations on. • too … to. • busy V-ing. • for the night.""")

preps = (
 pp("Thank you ___ your letter. It was lovely to hear from you.", "for", "thank you for.", "Thank you + for.", "Cảm ơn thư của bạn. Thật vui khi nhận tin bạn."),
 pp("In the end everything turned ___ all right.", "out", "turn out: hóa ra, kết thúc.", "turned out all right.", "Cuối cùng mọi chuyện đều ổn."),
 pp("I think we will get ___ well with our new neighbours.", "on|along", "get on well with: hòa hợp với.", "get on with.", "Mình nghĩ chúng ta sẽ hợp với hàng xóm mới."),
 pp("I can put you ___ for the night in my brother's room.", "up", "put sb up: cho ngủ nhờ.", "put you up.", "Mình có thể cho bạn ngủ nhờ ở phòng anh mình."),
 pp("Fill ___ this form and give it back to me, please.", "in|out", "fill in: điền.", "fill in a form.", "Vui lòng điền vào mẫu này rồi đưa lại cho tôi."),
 """• thank you for. • turn out. • get on with. • put sb up. • fill in.""")

cl = ("""Every year Australians throw away millions of old phones, and most of them lie in a drawer for years before anybody does anything about {1}. A school in Melbourne decided to change that.

The pupils put a big box in front of the school gate and asked the neighbours to fill it. In three weeks they {2} 1,400 phones. A company that recycles metals took them apart. From one tonne of phones you can get more gold {3} from one tonne of rock in a gold mine!

The money was used to buy tablets for a children's hospital. One of the patients wrote back: “I'm {4} this letter on your phones!”

The project has spread to sixty schools. Of course, the best thing for the planet would be to keep our phones longer. “My phone is six years old,” says Ella, the girl {5} idea it was. “The screen is broken, but it still makes calls. That's what phones are for, isn't it?”""", [
 ("them|it|its|theirs", "them thay cho phones.", "does anything about them.", ("phones là số nhiều.", "Tính từ sở hữu.", "Đại từ sở hữu.")),
 ("collected|collect|collecting|have collected", "Quá khứ đơn.", "Kể chuyện quá khứ: in three weeks they collected.", ("Sai thì.", "Thiếu trợ động từ.", "Sai thì.")),
 ("than|as|that|like", "more … than.", "more gold than.", ("as … as.", "Sai từ nối.", "Sai từ nối.")),
 ("writing|reading|sending|drawing", "write a letter on: viết trên.", "Viết thư trên máy tính bảng.", ("read: đọc, người viết không đọc.", "send … from.", "draw: vẽ.")),
 ("whose|who|which|whom", "whose + danh từ: của người mà.", "the girl whose idea it was.", ("who không đi với idea.", "Chỉ vật.", "whom làm tân ngữ.")),
], """• them. • collected. • more than. • writing. • whose idea.""",
"""Mỗi năm người Úc bỏ đi hàng triệu điện thoại cũ, và phần lớn nằm trong ngăn kéo nhiều năm trước khi có ai làm gì với {1} chúng. Một trường học ở Melbourne quyết định thay đổi điều đó.

Học sinh đặt một chiếc hộp lớn trước cổng trường và nhờ hàng xóm bỏ đầy vào. Sau ba tuần các em {2} thu được 1.400 điện thoại. Một công ty tái chế kim loại tháo rời chúng. Từ một tấn điện thoại, bạn lấy được nhiều vàng hơn {3} so với một tấn đá trong mỏ vàng!

Số tiền được dùng mua máy tính bảng cho một bệnh viện nhi. Một bệnh nhân viết thư lại: “Mình đang {4} viết lá thư này trên những chiếc điện thoại của các bạn đấy!”

Dự án đã lan ra sáu mươi trường. Tất nhiên, điều tốt nhất cho hành tinh là dùng điện thoại lâu hơn. “Điện thoại của em sáu năm tuổi rồi,” Ella, cô bé {5} là chủ nhân của ý tưởng, nói. “Màn hình vỡ nhưng vẫn gọi được. Điện thoại sinh ra để làm thế, đúng không?”""")

reading = ("""Do you ever forget people's names two minutes after you meet them? You are not alone. Scientists say that our brain is good at remembering faces and places but not at remembering words that have no picture.

The best “memory sportsmen” in the world use this fact. Alex Mullen, an American student, can remember the order of a pack of 52 cards in less than twenty seconds. He says that he has an ordinary brain. When he looks at a card, he sees a person or an animal instead – the king of hearts, for example, is his uncle. Then he takes a walk through his parents' house in his mind, and he leaves one of these pictures in every corner. To remember the cards, he only has to walk through the house again.

You can use the same trick at school. Imagine that you have to learn five English words: a ladder, a pirate, soap, a drum and snow. Put the ladder against your front door. A pirate is climbing it. He slips on the soap in the hall, falls on a drum in the kitchen, and when you open the bathroom door, snow comes out. The sillier the picture is, the better it works.

Of course, sleep helps as well. While you sleep, your brain puts the day's information in order. So don't stay up all night before an exam. Take a short walk through your house – and then go to bed.""", [
 ask("According to scientists, which is the most difficult to remember?", "A person's name|A person's face|A street corner|A room", "Đọc đoạn 1.", "not at remembering words that have no picture.", ("good at remembering faces.", "Là nơi chốn, dễ nhớ.", "Là nơi chốn, dễ nhớ."), "Theo khoa học, điều gì khó nhớ nhất? – Tên người."),
 ask("What does Alex do with the cards?", "He changes them into pictures.|He writes them down.|He puts them in his house.|He reads them aloud.", "Đọc đoạn 2.", "he sees a person or an animal instead.", ("Bài không nói vậy.", "Chỉ đặt hình ảnh trong tưởng tượng.", "Bài không nói vậy."), "Alex làm gì với các lá bài? – Biến thành hình ảnh."),
 ask("In the example, where does the pirate fall?", "In the kitchen|In the hall|In the bathroom|In front of the door", "Đọc đoạn 3.", "falls on a drum in the kitchen.", ("Hắn trượt xà phòng ở hành lang.", "Tuyết ở phòng tắm.", "Thang ở cửa trước."), "Trong ví dụ, tên cướp biển ngã ở đâu? – Trong bếp."),
 ask("What kind of picture works best?", "A funny one|A beautiful one|A small one|A real one", "Tìm The sillier.", "The sillier the picture is, the better it works.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Hình ảnh nào hiệu quả nhất? – Hình buồn cười."),
 ask("What advice does the writer give about exams?", "Get enough sleep the night before.|Study all night.|Walk to school.|Clean your house first.", "Đọc đoạn cuối.", "don't stay up all night before an exam.", ("Ngược lại.", "Chỉ “đi dạo” trong tưởng tượng.", "Bài không nói vậy."), "Tác giả khuyên gì về kì thi? – Ngủ đủ đêm trước đó."),
], """Mẹo ghi nhớ bằng hình ảnh: hiểu nguyên lí và ví dụ.""",
"""Bạn có bao giờ quên tên người ta chỉ hai phút sau khi gặp không? Không chỉ mình bạn đâu. Các nhà khoa học nói não ta giỏi nhớ khuôn mặt và nơi chốn, nhưng không giỏi nhớ những từ không có hình ảnh.

Những “vận động viên trí nhớ” giỏi nhất thế giới tận dụng điều này. Alex Mullen, một sinh viên Mỹ, nhớ được thứ tự của bộ bài 52 lá trong chưa đầy hai mươi giây. Anh nói não mình bình thường. Khi nhìn một lá bài, anh lại thấy một người hoặc con vật – chẳng hạn vua cơ là chú của anh. Rồi trong đầu anh đi dạo qua nhà bố mẹ và đặt ở mỗi góc một hình ảnh. Để nhớ các lá bài, anh chỉ cần đi lại qua ngôi nhà ấy.

Bạn có thể dùng mẹo này ở trường. Giả sử bạn phải học năm từ tiếng Anh: thang, cướp biển, xà phòng, trống và tuyết. Dựng cái thang vào cửa trước. Một tên cướp biển đang trèo lên. Hắn trượt xà phòng ở hành lang, ngã vào cái trống trong bếp, và khi bạn mở cửa phòng tắm, tuyết ùa ra. Hình ảnh càng ngớ ngẩn thì càng hiệu quả.

Dĩ nhiên giấc ngủ cũng giúp ích. Khi bạn ngủ, não sắp xếp lại thông tin trong ngày. Vì vậy đừng thức trắng đêm trước kì thi. Hãy đi dạo một vòng qua ngôi nhà của bạn – rồi đi ngủ.""")

rws = (
 rw("They were painting the kitchen when we called.", "The kitchen", "was being painted when we called", "Bị động quá khứ tiếp diễn.", "were painting → was being painted.", "Khi chúng tôi gọi thì bếp đang được sơn."),
 rw("It is thirty years since they got married.", "They have", "been married for thirty years", "have been married for.", "since they got married → have been married for.", "Họ kết hôn được ba mươi năm rồi."),
 rw("I find it easy to make new friends.", "I have no difficulty", "{in making|making} new friends", "have no difficulty (in) V-ing.", "find it easy → have no difficulty.", "Tôi không gặp khó khăn gì khi kết bạn mới."),
 rw("The boy is too short to reach the shelf.", "The boy isn't", "tall enough to reach the shelf", "not + adj trái nghĩa + enough.", "too short → isn't tall enough.", "Cậu bé không đủ cao để với tới kệ."),
 rw("“Let's go for a walk after dinner,” said Hung.", "Hung suggested", "going for a walk after dinner || that we {should go|go} for a walk after dinner || that they {should go|go} for a walk after dinner || we go for a walk after dinner || we should go for a walk after dinner || they go for a walk after dinner || they should go for a walk after dinner", "suggest V-ing.", "Let's go → suggested going.", "Hùng rủ đi dạo sau bữa tối."),
 """• was being V3. • have been married for. • have no difficulty V-ing. • not tall enough. • suggest V-ing.""")

cues = (
 cu("As / you / know, / I / just / start / a new job / a video shop.", "As you know, {I have|I've} just started a new job {in|at} a video shop", "just → hiện tại hoàn thành.", "have just started.", "Như bạn biết đấy, mình vừa bắt đầu công việc mới ở tiệm băng đĩa."),
 cu("The main reason / I / write / be / invite / you / my party.", "The main reason I am writing is to invite you to my party || The main reason {why I'm|that I'm|why I am|that I am} writing is to invite you to my party || The main reason {why |that |}I write is to invite you to my party", "is to V; invite sb to.", "is to invite you to.", "Lí do chính mình viết thư là để mời bạn dự tiệc."),
 cu("Please / tell / me / if / you / can / come / so that / I / give / you / the details.", "Please tell me if you can come so that I can give you the details", "so that + can.", "so that I can give.", "Hãy cho mình biết bạn có đến được không để mình gửi chi tiết."),
 cu("Plastic bags / should / reuse / instead / throw away.", "Plastic bags should be reused instead of being thrown away || Plastic bags should be reused instead of {thrown away|throwing them away}", "should be V3; instead of being V3.", "should be reused instead of being.", "Túi ni lông nên được dùng lại thay vì vứt đi."),
 cu("She / be / the only girl / her class / who / can / drive / a tractor.", "She is the only girl in her class who can drive a tractor || She was the only girl in her class who could drive a tractor", "the only … who.", "the only girl in her class who can.", "Bạn ấy là nữ sinh duy nhất trong lớp biết lái máy cày."),
 """• have just V3. • The reason … is to V. • so that. • should be reused. • the only … who.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
