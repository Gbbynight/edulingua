from kit8 import *

mcq = (
 mc(G, "Before the road was built, ___ was very hard in these mountains.", "life|the life|a life|lives", "Danh từ nói chung không dùng mạo từ.", "Life (nói chung) không có mạo từ.", ("Thừa the.", "Thừa a.", "lives số nhiều không đi với was."), "Trước khi có đường, cuộc sống ở vùng núi này rất vất vả."),
 mc(G, "If people drove more slowly on this road, there ___ so many accidents.", "wouldn't be|won't be|aren't|weren't being", "Điều kiện loại 2.", "drove → wouldn't be.", ("Dùng cho loại 1.", "Sai thì.", "Sai thì."), "Nếu người ta lái chậm hơn trên đường này thì sẽ không có nhiều tai nạn đến thế."),
 mc(G, "He ___ to the stadium when it suddenly began to pour.", "was going|goes|has gone|is going", "Quá khứ tiếp diễn + when + quá khứ đơn.", "began → was going.", ("Sai thì.", "Sai thì.", "Sai thì."), "Cậu ấy đang tới sân vận động thì trời đột ngột mưa như trút."),
 mc(G, "Dr. Ton That Tung, ___ was a famous surgeon, taught at Hanoi Medical University.", "who|that|whom|whose", "Mệnh đề không xác định chỉ người làm chủ ngữ: who.", ", who was.", ("Không dùng that sau dấu phẩy.", "whom làm tân ngữ.", "whose + danh từ."), "Bác sĩ Tôn Thất Tùng, một nhà phẫu thuật nổi tiếng, từng dạy ở Đại học Y Hà Nội."),
 mc(G, "All those broken chairs will have to be ___ of before the party.", "got rid|get rid|getting rid|rid", "get rid of; bị động: be got rid of.", "be + V3 → got rid of.", ("Cần V3.", "Cần V3.", "Thiếu got."), "Phải bỏ hết đống ghế gãy đó trước bữa tiệc."),
 mc(V, "I sold my old bike because it was too ___ for me.", "small|short|little|low", "small: nhỏ (cỡ).", "Xe nhỏ so với người.", ("short: ngắn, thấp (người).", "little không dùng sau too với nghĩa này.", "low: thấp."), "Mình bán xe cũ vì nó quá nhỏ so với mình."),
 mc(V, "The firemen ___ the flames in less than an hour.", "put out|put on|put off|put up", "put out: dập tắt.", "flames → put out.", ("put on: mặc.", "put off: hoãn.", "put up: dựng lên."), "Lính cứu hỏa dập tắt ngọn lửa trong chưa đầy một giờ."),
 mc(G, "You ___ wash those apples. Grandma has already washed them.", "needn't|mustn't|can't|shouldn't have", "needn't: không cần.", "Đã rửa rồi → không cần.", ("mustn't: cấm.", "can't: không thể.", "shouldn't have + V3."), "Con không cần rửa táo đâu. Bà rửa rồi."),
 mc(G, "Neither the teacher nor the students ___ ready when the bell rang.", "were|was|is|has been", "Neither A nor B: động từ theo B.", "students → were.", ("Theo students phải là were.", "Sai thì và số.", "Sai số."), "Khi chuông reo, cả cô lẫn trò đều chưa sẵn sàng."),
 mc(C, "“Do you mind if I sit on your suitcase for a minute?” – “___”", "No, go ahead.|Yes, of course.|Yes, please do.|I don't, either.", "Đồng ý với Do you mind: No, go ahead.", "No = không phiền.", ("Yes = có phiền.", "Yes = có phiền.", "Không hợp nghĩa."), "“Mình ngồi lên va li của bạn một lát nhé?” – “Ừ, cứ tự nhiên.”"),
 """• Life không dùng the. • Điều kiện loại 2. • , who. • be got rid of. • put out. • needn't ≠ mustn't. • neither … nor.""")

verbs = (
 vb("My cousin was made ___ (pay) for the broken window.", "to pay", "be made to V.", "was made to pay.", "Anh họ tôi bị bắt đền cái cửa sổ vỡ."),
 vb("Hardly had he opened the book when the phone ___ (ring).", "rang", "Hardly had S V3 when + quá khứ đơn.", "when → rang.", "Anh ấy vừa mở sách thì điện thoại reo."),
 vb("Can you imagine ___ (live) on the moon?", "living", "imagine + V-ing.", "imagine living.", "Bạn có tưởng tượng được sống trên mặt trăng không?"),
 vb("She hates ___ (tell) what to do.", "being told || to be told", "hate being + V3: ghét bị.", "being told.", "Cô ấy ghét bị sai bảo."),
 vb("The oil ___ (cover) the beach slowly when we arrived this morning.", "was covering", "Quá khứ tiếp diễn.", "when we arrived → was covering.", "Khi chúng tôi đến sáng nay, dầu đang dần phủ kín bãi biển."),
 """• be made to V. • Hardly … when. • imagine V-ing. • hate being V3. • quá khứ tiếp diễn + when.""")

wfs = (
 fw("Fairy tales are good for a child's ___. (IMAGINE)", "imagination", "imagine → imagination: trí tưởng tượng.", "a child's + danh từ.", "Truyện cổ tích tốt cho trí tưởng tượng của trẻ.", ["imagination|ɪˌmædʒɪˈneɪʃn|trí tưởng tượng"]),
 fw("A small car is more ___ than a big one because it uses less petrol. (ECONOMY)", "economical", "economy → economical: tiết kiệm.", "Tốn ít xăng → economical.", "Xe nhỏ tiết kiệm hơn xe lớn vì tốn ít xăng hơn.", ["economical|ˌiːkəˈnɒmɪkl|tiết kiệm"]),
 fw("My grandfather has a large ___ of stamps. (COLLECT)", "collection", "collect → collection: bộ sưu tập.", "a large + danh từ + of.", "Ông tôi có bộ sưu tập tem lớn.", ["collection|kəˈlekʃn|bộ sưu tập"]),
 fw("___ is one of the causes of floods in the area. (FOREST)", "Deforestation", "forest → deforestation: nạn phá rừng.", "Danh từ làm chủ ngữ.", "Phá rừng là một nguyên nhân gây lũ ở vùng này.", ["deforestation|ˌdiːˌfɒrɪˈsteɪʃn|nạn phá rừng"]),
 fw("The new law should stop the ___ of the river. (POLLUTE)", "pollution", "pollute → pollution: sự ô nhiễm.", "the + danh từ + of.", "Luật mới sẽ chấm dứt việc làm ô nhiễm dòng sông.", ["pollution|pəˈluːʃn|sự ô nhiễm"]),
 """• imagination. • economical. • collection. • deforestation. • pollution.""")

errors = (
 fix("I wish they [don't close] the shops at lunch time.", "didn't close|wouldn't close|did not close|would not close", "wish + quá khứ đơn/would.", "don't close → didn't close.", "Ước gì họ không đóng cửa hàng vào giờ trưa."),
 fix("Mrs. Smith asked me where [was the car park].", "the car park was", "Câu hỏi gián tiếp không đảo ngữ.", "was the car park → the car park was.", "Bà Smith hỏi tôi bãi đỗ xe ở đâu."),
 fix("[Despite] the shop is tiny, it sells almost everything.", "Although|Though|Even though|Despite the fact that|In spite of the fact that|While", "although + mệnh đề; despite + danh từ.", "Despite → Although.", "Tuy cửa hàng bé xíu, nó bán gần như mọi thứ."),
 fix("The nurse was [enough kind] to help him walk.", "kind enough", "adj + enough + to V.", "enough kind → kind enough.", "Cô y tá tốt bụng giúp ông ấy đi lại."),
 fix("He speaks as if he [knows] everything, but he doesn't.", "knew", "as if + quá khứ đơn (không có thật).", "knows → knew.", "Anh ta nói như thể biết mọi thứ, nhưng thực ra không."),
 """• wish + quá khứ. • Câu hỏi gián tiếp. • although + mệnh đề. • kind enough. • as if he knew.""")

preps = (
 pp("I prefer football ___ tennis because I like playing in a team.", "to", "prefer A to B.", "football to tennis.", "Mình thích bóng đá hơn quần vợt vì thích chơi theo đội."),
 pp("The mountain was named ___ a brave young climber.", "after|for", "name after: đặt theo tên.", "named after.", "Ngọn núi được đặt theo tên một nhà leo núi trẻ dũng cảm."),
 pp("We have just come back ___ a visit to Japan.", "from", "come back from.", "back from a visit.", "Chúng tôi vừa đi thăm Nhật về."),
 pp("He apologized to her ___ being late.", "for", "apologize to sb for V-ing.", "apologized … for.", "Anh ấy xin lỗi cô vì đến muộn."),
 pp("Turn left ___ the next corner and you'll see the bank.", "at", "at the corner.", "at + điểm.", "Rẽ trái ở góc đường tới là thấy ngân hàng."),
 """• prefer A to B. • name after. • come back from. • apologize for. • at the corner.""")

cl = ("""Street sellers have been part of Vietnamese cities for hundreds of years. Long before there were supermarkets, women walked from street to street with two baskets on a bamboo pole and called {1} the names of the things they were selling.

Each seller had her own song. People who lived in the Old Quarter of Hanoi could tell the time {2} listening: sticky rice at six in the morning, tofu at ten, and hot corn after dark. Even on cold winter nights somebody would {3} a window and let down a basket on a string to buy bread.

Today many sellers use a loudspeaker instead of their own {4}, and the same recording is played again and again. Some people find it annoying. {5}, a musician in Hanoi has started to collect the old songs on his phone, because he is afraid that one day nobody will remember them.""", [
 ("out", "call out: rao to, gọi to.", "called out the names."),
 ("by", "by + V-ing: bằng cách.", "tell the time by listening."),
 ("open", "would + V: open a window.", "would open a window."),
 ("voice|voices", "their own voice: giọng của mình.", "Loa thay cho giọng nói."),
 ("However|Nevertheless|Still|Nonetheless|Meanwhile", "However: tuy nhiên.", "Đối lập hai câu, sau có dấu phẩy."),
], """• call out. • by V-ing. • would open. • their own voice. • However,.""",
"""Người bán hàng rong gắn với các thành phố Việt Nam hàng trăm năm. Từ rất lâu trước khi có siêu thị, các bà các cô gánh hai cái thúng trên đòn tre đi từ phố này sang phố khác và rao {1} to tên món hàng của mình.

Mỗi người có một điệu rao riêng. Dân phố cổ Hà Nội có thể biết giờ {2} bằng cách lắng nghe: xôi lúc sáu giờ sáng, đậu phụ lúc mười giờ, ngô nóng khi trời tối. Ngay cả những đêm đông lạnh cũng có người {3} mở cửa sổ, thả cái giỏ buộc dây xuống mua bánh mì.

Ngày nay nhiều người bán dùng loa thay cho {4} giọng của mình, và một đoạn ghi âm cứ phát đi phát lại. Một số người thấy khó chịu. {5} Tuy nhiên, một nhạc sĩ Hà Nội đã bắt đầu thu lại những điệu rao cũ bằng điện thoại, vì sợ một ngày không ai còn nhớ chúng.""")

reading = ("""Vo Thi Sau Street, 7.15 a.m. The traffic is as bad as usual. Suddenly a boy on a bicycle falls in front of a bus. Before anybody can move, a girl in a white school uniform runs into the road, holds up both hands and shouts “Stop!” The bus does.

The girl's name is Dieu, and she is fourteen. She knew what to do because she had finished a first-aid course a month earlier. She did not pull the boy up. “If someone hurts their neck, moving them can make it worse,” she explains. She asked him his name, kept him still and told a man in the crowd to call 115. “I pointed at him,” she says. “If you just shout 'Call an ambulance!', everyone thinks that somebody else will do it.”

The boy, Quang, had a broken arm and a cut on his leg. Dieu pressed her clean scarf on the cut until the ambulance came nine minutes later. Then she walked to school with blood on her uniform and was told off for being late.

The next day the bus driver came to the school with a bunch of flowers and told the whole story. Now the school has a first-aid club with sixty members. Its first rule is written on the door: “Don't be the crowd.”""", [
 ask("Why did Dieu run into the road?", "To stop the bus|To catch the bus|To look for her scarf|To talk to the driver", "Đọc đoạn 1.", "holds up both hands and shouts “Stop!”", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Diệu chạy ra đường? – Để chặn xe buýt."),
 ask("Why didn't she help the boy to stand up?", "It could be dangerous for him.|He was too heavy.|He didn't want to.|The driver told her not to.", "Đọc đoạn 2.", "moving them can make it worse.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao em không đỡ cậu bé dậy? – Có thể nguy hiểm cho cậu."),
 ask("Why did she point at one man?", "So that one person would really call|Because she knew him|Because he had a phone in his hand|So that he would leave", "Đọc cuối đoạn 2.", "everyone thinks that somebody else will do it.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao em chỉ vào một người? – Để chắc chắn có người gọi."),
 ask("What happened when Dieu got to school?", "She was in trouble.|She received flowers.|She joined a club.|She was sent to hospital.", "Tìm told off.", "was told off for being late.", ("Hoa đến vào hôm sau.", "Câu lạc bộ lập sau.", "Bài không nói vậy."), "Khi đến trường Diệu gặp chuyện gì? – Bị mắng."),
 ask("What does “Don't be the crowd” mean?", "Do something to help.|Stay away from streets.|Don't make noise.|Always walk alone.", "Suy từ cả câu chuyện.", "Đám đông chỉ đứng nhìn; hãy hành động.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "“Đừng là đám đông” nghĩa là gì? – Hãy ra tay giúp."),
], """Sơ cứu tai nạn: đọc kĩ hành động và lí do của Diệu.""",
"""Đường Võ Thị Sáu, 7 giờ 15 sáng. Giao thông tệ như thường lệ. Bỗng một cậu bé đi xe đạp ngã ngay trước xe buýt. Chưa ai kịp động đậy, một cô bé mặc đồng phục trắng chạy ra đường, giơ hai tay và hét “Dừng lại!” Xe buýt dừng.

Cô bé tên Diệu, mười bốn tuổi. Em biết phải làm gì vì đã học xong khóa sơ cứu một tháng trước. Em không kéo cậu bé dậy. “Nếu ai đó bị thương ở cổ, di chuyển họ có thể làm nặng thêm,” em giải thích. Em hỏi tên cậu, giữ cậu nằm yên và bảo một người đàn ông trong đám đông gọi 115. “Em chỉ thẳng vào chú ấy,” em nói. “Nếu chỉ hét 'Gọi cấp cứu đi!', ai cũng nghĩ người khác sẽ gọi.”

Cậu bé, tên Quang, bị gãy tay và một vết cắt ở chân. Diệu ấn chiếc khăn sạch lên vết cắt đến khi xe cấp cứu tới sau chín phút. Rồi em đi bộ đến trường với vết máu trên áo và bị mắng vì đi muộn.

Hôm sau bác tài xế mang bó hoa đến trường và kể lại mọi chuyện. Giờ trường có câu lạc bộ sơ cứu với sáu mươi thành viên. Quy tắc đầu tiên viết trên cửa: “Đừng là đám đông.”""")

rws = (
 rw("Although the sea was cold, they went swimming.", "In spite of", "the cold sea, they went swimming || the sea being cold, they went swimming || the fact that the sea was cold, they went swimming || the coldness of the sea, they went swimming", "in spite of + cụm danh từ.", "The sea was cold → the cold sea.", "Dù biển lạnh, họ vẫn đi bơi."),
 rw("When did your aunt start teaching at this school?", "How long", "has your aunt {been teaching|taught} at this school || ago did your aunt start teaching at this school || is it since your aunt started teaching at this school || has it been since your aunt started teaching at this school", "How long + hiện tại hoàn thành.", "When did … start → How long has … been.", "Dì bạn dạy ở trường này bao lâu rồi?"),
 rw("He was sorry that he hadn't said goodbye to her.", "He regretted", "not {saying|having said} goodbye to her || that he {hadn't|had not} said goodbye to her", "regret + not V-ing.", "sorry that he hadn't → regretted not saying.", "Anh hối tiếc vì đã không chào tạm biệt cô ấy."),
 rw("If you don't water this plant, it will die.", "Unless", "you water this plant, it will die || you water it, this plant {will|'ll} die || you water this plant, it'll die", "Unless = if … not.", "If you don't → Unless you.", "Nếu bạn không tưới, cái cây này sẽ chết."),
 rw("He prefers spending his holidays on a farm to going to the seaside.", "He would rather", "spend his holidays on a farm than go to the seaside", "would rather V than V.", "prefers V-ing to V-ing → would rather V than V.", "Anh ấy thích nghỉ ở trang trại hơn là ra biển."),
 """• in spite of. • How long have you. • regret not V-ing. • Unless. • would rather … than.""")

cues = (
 cu("I / not / able / do / my homework / unless / I / have / a quiet room.", "I {will not|won't} be able to do my homework unless I have a quiet room || I am not able to do my homework unless I have a quiet room || I'm not able to do my homework unless I have a quiet room", "unless + hiện tại đơn.", "won't be able to … unless I have.", "Mình không làm được bài tập nếu không có phòng yên tĩnh."),
 cu("My father / suggest / plant / more trees / front / our house.", "My father {suggested|suggests} planting more trees in front of our house", "suggest V-ing; in front of.", "suggested planting.", "Bố tôi đề nghị trồng thêm cây trước nhà."),
 cu("The boy / whose / bike / steal / go / the police station.", "The boy whose bike was stolen went to the police station || The boy whose bike has been stolen {went|has gone|is going} to the police station || The boy whose bike had been stolen went to the police station", "whose + danh từ; bị động.", "whose bike was stolen went.", "Cậu bé bị mất xe đạp đã đến đồn công an."),
 cu("It / be / the first time / she / see / the sea.", "It is the first time she has seen the sea || It was the first time she had seen the sea || It is the first time that she has seen the sea || It was the first time that she had seen the sea || It's the first time she's seen the sea", "It is the first time + hoàn thành.", "is … has seen.", "Đây là lần đầu tiên cô bé thấy biển."),
 cu("Many people / be / made / homeless / the flood / last month.", "Many people were made homeless by the flood last month || Many people were made homeless {because of|in} the flood last month", "Bị động + by.", "were made homeless by.", "Nhiều người mất nhà cửa vì trận lụt tháng trước."),
 """• unless. • suggest V-ing. • whose. • the first time + hoàn thành. • were made homeless by.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
