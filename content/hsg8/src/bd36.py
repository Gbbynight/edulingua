from kit8 import *

mcq = (
 mc(G, "The old teacher was poor ___ always happy.", "but|so|because|however", "but: nhưng.", "poor ↔ happy → but.", ("so: nên.", "because: vì.", "however cần dấu ngắt câu."), "Thầy giáo già nghèo nhưng luôn vui vẻ."),
 mc(G, "My grandmother can't stand ___ in crowded buses.", "travelling|to travelling|travel|travelled", "can't stand + V-ing.", "can't stand travelling.", ("Thừa to.", "Cần V-ing.", "Cần V-ing."), "Bà tôi không chịu nổi việc đi xe buýt đông."),
 mc(G, "You ___ open the door before the lift stops. It's very dangerous.", "mustn't|must|don't have to|needn't", "mustn't: cấm.", "dangerous → mustn't.", ("must: phải.", "không cần.", "không cần."), "Không được mở cửa trước khi thang máy dừng. Rất nguy hiểm."),
 mc(G, "Spanish is a ___ easy language to learn.", "comparatively|comparative|comparable|compared", "Trạng từ bổ nghĩa cho tính từ easy.", "comparatively easy.", ("Tính từ.", "Tính từ.", "V3."), "Tiếng Tây Ban Nha tương đối dễ học."),
 mc(G, "Let's sit somewhere else. There's ___ smoke here.", "too much|too many|too|much too", "too much + không đếm được.", "smoke không đếm được.", ("too many + đếm được.", "too + tính từ.", "much too + tính từ."), "Ta ngồi chỗ khác đi. Ở đây nhiều khói quá."),
 mc(G, "Nobody has touched my painting, ___?", "have they|haven't they|has he|hasn't he", "Nobody → they, phần đuôi khẳng định.", "Nobody has touched → have they.", ("Nobody đã phủ định.", "Thay bằng they.", "Sai cả hai."), "Không ai chạm vào bức tranh của mình chứ?"),
 mc(V, "The customer made a ___ about the cold soup.", "complaint|contact|period|agreement", "make a complaint: khiếu nại.", "made a complaint about.", ("contact: liên lạc.", "period: giai đoạn.", "agreement: thỏa thuận."), "Khách hàng phàn nàn về món súp nguội."),
 mc(V, "Let's take ___ of the sunshine and dry the blankets.", "advantage|attention|effect|care", "take advantage of: tận dụng.", "take advantage of the sunshine.", ("pay attention to.", "have an effect on.", "take care of: chăm sóc."), "Ta tranh thủ nắng phơi chăn đi."),
 mc(G, "This is the funniest film ___ I have ever seen.", "that|where|whose|what", "so sánh nhất + that.", "the funniest film that.", ("Chỉ nơi chốn.", "Chỉ sở hữu.", "what không làm đại từ quan hệ."), "Đây là bộ phim hài nhất tôi từng xem."),
 mc(C, "“Let's go to the swimming pool this afternoon.” – “___”", "Good idea! What time?|Yes, I went.|No, I'm not.|You're welcome.", "Đáp lời rủ: Good idea!", "Đồng ý lời rủ.", ("Sai thì.", "Không hợp cấu trúc.", "Đáp lời cảm ơn."), "“Chiều nay đi bơi đi.” – “Hay đấy! Mấy giờ?”"),
 """• but. • can't stand V-ing. • mustn't. • trạng từ + tính từ. • too much. • Nobody has …, have they. • make a complaint. • take advantage of. • the funniest … that.""")

verbs = (
 vb("The coffee was so hot that I ___ (can / not / drink) it.", "couldn't drink || could not drink", "so … that + couldn't.", "was → couldn't.", "Cà phê nóng đến mức tôi không uống được."),
 vb("Nam and I ___ (know) each other since 2019.", "have known", "since → hiện tại hoàn thành; know không dùng tiếp diễn.", "since 2019 → have known.", "Nam và mình quen nhau từ 2019."),
 vb("It is pointless ___ (have) that old radio repaired.", "having || to have", "It is pointless + V-ing/to V.", "pointless having.", "Sửa chiếc đài cũ đó chẳng ích gì."),
 vb("After a long talk they managed ___ (come) to an agreement.", "to come", "manage + to V.", "managed to come.", "Sau cuộc nói chuyện dài họ đã đạt được thỏa thuận."),
 vb("My sister ___ (talk) on the phone for an hour, and she still hasn't finished.", "has been talking || has talked", "for + chưa xong → hiện tại hoàn thành tiếp diễn.", "still hasn't finished → has been talking.", "Chị mình nói điện thoại cả tiếng mà vẫn chưa xong."),
 """• so … that couldn't. • have known since. • pointless V-ing. • manage to V. • has been talking for.""")

wfs = (
 fw("There are twenty ___ in the final of the singing contest. (COMPETE)", "competitors", "compete → competitor: thí sinh.", "twenty + danh từ số nhiều.", "Có hai mươi thí sinh ở chung kết cuộc thi hát.", ["competitor|kəmˈpetɪtə(r)|người thi đấu"]),
 fw("It was very ___ of you to leave the gas on. (THINK)", "thoughtless", "think → thoughtless: vô ý.", "Hành động nguy hiểm → nghĩa xấu.", "Bạn thật vô ý khi quên tắt ga.", ["thoughtless|ˈθɔːtləs|vô ý"]),
 fw("The view from the top of the tower is absolutely ___. (BREATH)", "breathtaking", "breath → breathtaking: đẹp ngoạn mục.", "be + tính từ.", "Cảnh nhìn từ đỉnh tháp đẹp đến nghẹt thở.", ["breathtaking|ˈbreθteɪkɪŋ|ngoạn mục"]),
 fw("My grandparents' ___ lasted for sixty years. (MARRY)", "marriage", "marry → marriage: hôn nhân.", "'s + danh từ.", "Cuộc hôn nhân của ông bà tôi kéo dài sáu mươi năm.", ["marriage|ˈmærɪdʒ|hôn nhân"]),
 fw("Your sleeping bag is too ___ for a hot night like this. (WARMTH)", "warm", "warmth → warm: ấm.", "too + tính từ.", "Túi ngủ của bạn quá ấm cho đêm nóng thế này.", ["sleeping bag|ˈsliːpɪŋ bæɡ|túi ngủ"]),
 """• competitors. • thoughtless. • breathtaking. • marriage. • warm.""")

errors = (
 fix("This is the [less] interesting concert that I've ever been to.", "least", "the least + adj: ít … nhất.", "less → least.", "Đây là buổi hòa nhạc kém thú vị nhất tôi từng dự."),
 fix("Lots of charities can make use [with] old clothes.", "of", "make use of: tận dụng.", "with → of.", "Nhiều tổ chức từ thiện có thể tận dụng quần áo cũ."),
 fix("I had a stupid [argue] with my brother about the television.", "argument", "a + danh từ.", "argue → argument.", "Mình cãi nhau ngớ ngẩn với anh về cái ti vi."),
 fix("The strong sun has a terrible [affect] on my skin.", "effect", "have an effect on: có tác động đến.", "affect (v) → effect (n).", "Nắng gắt có tác động xấu đến da tôi."),
 fix("Pay attention [for] the road signs when you ride a bike.", "to", "pay attention to.", "for → to.", "Hãy chú ý biển báo khi đi xe đạp."),
 """• the least. • make use of. • argument. • effect on. • pay attention to.""")

preps = (
 pp("Lan has finally made contact ___ her old classmates.", "with", "make contact with: liên lạc với.", "contact + with.", "Lan cuối cùng đã liên lạc được với bạn học cũ."),
 pp("The house was built ___ three months.", "in|within", "in + khoảng thời gian: trong vòng.", "in three months.", "Ngôi nhà được xây trong ba tháng."),
 pp("I prefer going by train ___ flying.", "to", "prefer A to B.", "prefer … to.", "Tôi thích đi tàu hơn đi máy bay."),
 pp("The secret of good health is ___ our own hands.", "in", "in our hands: nằm trong tay ta.", "in our own hands.", "Bí quyết sức khỏe tốt nằm trong tay chính ta."),
 pp("She burst ___ tears when she read the letter.", "into", "burst into tears: òa khóc.", "burst + into.", "Cô ấy òa khóc khi đọc thư."),
 """• make contact with. • in three months. • prefer A to B. • in our hands. • burst into tears.""")

cl = ("""Every November something unusual happens on Christmas Island, an Australian island south of Indonesia. About a hundred million red crabs leave the forest and walk to the sea {1} the same time.

They start after the first heavy rain. The whole journey {2} about a week, and nothing can stop them. They cross gardens, golf courses and school playgrounds. They even walk through houses if somebody has forgotten to close the door.

In the past cars killed thousands of crabs every day, and their sharp shells made holes in the tyres. Now the islanders look {3} the crabs. Some roads are closed for weeks. On others there is a special bridge, five metres high, and the crabs have learnt to climb over it. Drivers carry a rake to clear the road gently in {4} of them.

On the beach the crabs dig holes. At night, just before the sun rises, every female shakes her eggs into the water. A month later, if the sea has been kind, millions of baby crabs as {5} as a fingernail come out of the waves and turn the rocks red. Then they walk home.""", [
 ("at", "at the same time: cùng lúc.", "at the same time."),
 ("takes|lasts", "take/last + thời gian: kéo dài.", "takes about a week."),
 ("after", "look after: chăm sóc, bảo vệ.", "look after the crabs."),
 ("front", "in front of: phía trước.", "in front of them."),
 ("small|tiny|little", "as small as: nhỏ bằng.", "nhỏ bằng móng tay."),
], """• at the same time. • take + thời gian. • look after. • in front of. • as small as.""",
"""Tháng Mười một hằng năm có chuyện lạ trên đảo Christmas, một hòn đảo của Úc ở phía nam Indonesia. Khoảng một trăm triệu con cua đỏ rời rừng đi ra biển {1} cùng một lúc.

Chúng khởi hành sau trận mưa lớn đầu tiên. Cả hành trình {2} kéo dài khoảng một tuần, và không gì cản được. Chúng băng qua vườn, sân gôn và sân trường. Chúng đi cả xuyên qua nhà nếu có người quên đóng cửa.

Trước đây mỗi ngày ô tô cán chết hàng nghìn con, và mai cua sắc làm thủng lốp xe. Nay dân đảo {3} chăm lo cho cua. Vài con đường đóng hàng tuần liền. Trên đường khác có cây cầu đặc biệt cao năm mét, và cua đã học cách trèo qua. Tài xế mang theo cái cào để nhẹ nhàng dọn đường phía {4} trước.

Trên bãi biển, cua đào hố. Ban đêm, ngay trước bình minh, mỗi con cái rũ trứng xuống nước. Một tháng sau, nếu biển hiền hòa, hàng triệu cua con {5} nhỏ bằng móng tay bò ra khỏi sóng và nhuộm đỏ bãi đá. Rồi chúng đi bộ về nhà.""")

reading = ("""Grandma Tu is eighty-one, and last year she sent her first text message. It said: “hHhhh”.

Her grandson Vinh had given her a smartphone because he was moving to Canada to study. She put it in the glass cupboard next to the best teacups. “It's too beautiful to use,” she told everybody. For a month Vinh called, and the cupboard rang.

The girl next door, Ngan, was thirteen, and she needed help with her cooking project for school. They made a deal. On Tuesdays Grandma Tu taught Ngan a dish, and on Thursdays Ngan gave Grandma Tu a telephone lesson. The dishes were easy. The phone was not. Grandma Tu's fingers were rough from sixty years in the fields, and the screen didn't always feel them. She talked to it politely, and then less politely. Ngan wrote the steps in big letters on the back of a calendar: 1. Press the green picture. 2. Wait. 3. Don't shout, he can hear you.

One Thursday in March Vinh was sitting in his cold room in Montreal, eating bread, when his phone rang. On the screen he saw a ceiling, then an ear, and then his grandmother's whole face, very close. She was laughing. Behind her, steam was rising from a pot. “Have you eaten yet?” she asked.

Ngan got nine out of ten for her project. Now Grandma Tu has forty followers, and she sends them a photo of her lunch every day. The cupboard is empty again, except for the teacups.""", [
 ask("Why did nobody answer when Vinh called at first?", "The phone was kept in a cupboard.|The number was wrong.|Grandma Tu was angry.|The phone was broken.", "Đọc đoạn 2.", "For a month Vinh called, and the cupboard rang.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao lúc đầu không ai nghe máy? – Điện thoại cất trong tủ."),
 ask("What was the deal between Ngan and Grandma Tu?", "Cooking lessons for phone lessons|Money for food|English lessons for cooking|A calendar for a phone", "Đọc đoạn 3.", "On Tuesdays Grandma Tu taught Ngan a dish, and on Thursdays Ngan gave a telephone lesson.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Hai bà cháu thỏa thuận gì? – Dạy nấu ăn đổi dạy điện thoại."),
 ask("Why was the phone difficult for Grandma Tu?", "The screen didn't react well to her fingers.|She couldn't hear anything.|Ngan's writing was too small.|The phone was very old.", "Đọc đoạn 3.", "Her fingers were rough …, and the screen didn't always feel them.", ("Bài không nói vậy.", "Chữ viết to.", "Điện thoại mới."), "Vì sao bà khó dùng điện thoại? – Màn hình không nhận ngón tay."),
 ask("What did Vinh see first in the video call?", "The ceiling|His grandmother's face|A pot|An ear", "Đọc đoạn 4.", "he saw a ceiling, then an ear, and then … face.", ("Thấy sau cùng.", "Thấy phía sau bà.", "Thấy thứ hai."), "Vinh thấy gì đầu tiên? – Trần nhà."),
 ask("What is the main idea of the story?", "People of different ages can learn from each other.|Old people shouldn't use phones.|Studying abroad is lonely.|School projects are too difficult.", "Chọn ý bao trùm.", "Hai người ở hai thế hệ dạy nhau.", ("Trái ý.", "Chỉ là chi tiết.", "Bài không nói vậy."), "Ý chính? – Người ở các lứa tuổi học được từ nhau."),
], """Bà Tư học dùng điện thoại: chi tiết, trình tự, ý chính.""",
"""Bà Tư tám mươi mốt tuổi, năm ngoái bà gửi tin nhắn đầu tiên. Tin viết: “hHhhh”.

Cháu trai Vinh tặng bà điện thoại thông minh vì sắp sang Canada học. Bà đặt nó trong tủ kính cạnh bộ tách trà đẹp nhất. “Đẹp quá không dám dùng,” bà kể với mọi người. Suốt một tháng Vinh gọi, còn cái tủ thì reo.

Ngân, cô bé nhà bên, mười ba tuổi, cần giúp bài dự án nấu ăn ở trường. Hai bà cháu thỏa thuận. Thứ Ba bà Tư dạy Ngân một món, thứ Năm Ngân dạy bà dùng điện thoại. Món ăn thì dễ. Điện thoại thì không. Ngón tay bà chai sần vì sáu mươi năm làm đồng, màn hình không phải lúc nào cũng nhận ra. Bà nói với nó thật lịch sự, rồi bớt lịch sự dần. Ngân viết các bước bằng chữ to sau tờ lịch: 1. Bấm hình màu xanh. 2. Đợi. 3. Đừng hét, anh ấy nghe được.

Một thứ Năm tháng Ba, Vinh đang ngồi trong căn phòng lạnh ở Montreal ăn bánh mì thì điện thoại reo. Trên màn hình cậu thấy trần nhà, rồi một cái tai, rồi cả gương mặt bà, rất gần. Bà đang cười. Sau lưng bà hơi nước bốc lên từ nồi. “Ăn gì chưa con?” bà hỏi.

Ngân được chín điểm. Nay bà Tư có bốn mươi người theo dõi, ngày nào bà cũng gửi ảnh bữa trưa. Tủ kính lại trống, chỉ còn bộ tách trà.""")

rws = (
 rw("It's the best meal I've ever eaten.", "I've never", "eaten {such a good|a better} meal (before) || eaten a better meal than this {one|} || eaten a meal as good as this {one|} || had a better meal {before|} || had such a good meal {before|}", "never … a better / such a good.", "the best ever → never … a better.", "Tôi chưa từng ăn bữa nào ngon hơn."),
 rw("The box was too heavy for Bao to lift.", "The box was so", "heavy that Bao {couldn't|could not} lift it || heavy that Bao {wasn't|was not} able to lift it", "so … that.", "too … to → so … that couldn't.", "Cái hộp nặng đến mức Bảo không nhấc nổi."),
 rw("“Would you like to come to my party, Nga?” said Khoa.", "Khoa invited", "Nga to {come to|go to} his party", "invite sb to V.", "Would you like → invited.", "Khoa mời Nga đến dự tiệc."),
 rw("It isn't necessary for you to wash the car today.", "You don't", "{have|need} to wash the car today", "don't have to / don't need to.", "isn't necessary → don't have to.", "Hôm nay bạn không cần rửa xe."),
 rw("Someone stole my bicycle while I was in the shop.", "My bicycle", "was stolen while I was in the shop", "Bị động quá khứ.", "stole → was stolen.", "Xe đạp của tôi bị lấy cắp khi tôi ở trong cửa hàng."),
 """• never … a better. • so … that. • invite sb to V. • don't have to. • was stolen.""")

cues = (
 cu("The two sides / finally / come / an agreement / last week.", "The two sides finally came to an agreement last week", "come to an agreement: đạt thỏa thuận.", "came to an agreement.", "Tuần trước hai bên cuối cùng đã đạt thỏa thuận."),
 cu("I / have / long conversation / my aunt / the phone / yesterday.", "I had a long conversation with my aunt on the phone yesterday || I had a long conversation with my aunt over the phone yesterday", "have a conversation with; on the phone.", "had a long conversation with … on the phone.", "Hôm qua mình nói chuyện điện thoại rất lâu với dì."),
 cu("Those years / be / the most exciting / period / her life.", "Those years were the most exciting period of her life || Those years were the most exciting period in her life", "so sánh nhất + of.", "the most exciting period of.", "Những năm đó là giai đoạn thú vị nhất đời cô ấy."),
 cu("You / must / not / touch / the wild animals / this park.", "You {mustn't|must not} touch the wild animals in this park", "mustn't + V.", "mustn't touch.", "Không được chạm vào thú hoang trong vườn quốc gia này."),
 cu("How / long / it / take / you / learn / ride a bike?", "How long did it take you to learn to ride a bike || How long did it take you to learn how to ride a bike || How long does it take you to learn {how |}to ride a bike", "How long did it take sb to V.", "did it take you to learn.", "Bạn mất bao lâu để học đi xe đạp?"),
 """• come to an agreement. • have a conversation with. • the most … of. • mustn't. • How long did it take.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
