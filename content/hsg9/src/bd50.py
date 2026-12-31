from kit9 import *

mcq = ([
 mc(G, "Our headmaster is ___ my grandmother would call a real gentleman.", "what|that|which|whom", "what = the thing/person that.", "would call … → what.", ("that không đứng ngay sau is như vậy vì thiếu danh từ.", "which cần danh từ đứng trước.", "whom cần danh từ đứng trước."), "Thầy hiệu trưởng là người mà bà tôi hẳn sẽ gọi là một quý ông đích thực."),
 mc(G, "It's no use ___ over the broken vase. Let's buy a new one.", "crying|to cry|cry|cried", "It's no use + V-ing: vô ích.", "→ crying.", ("Không dùng to V.", "Không dùng V nguyên mẫu.", "Không dùng quá khứ."), "Khóc lóc vì chiếc bình vỡ cũng vô ích. Hãy mua cái mới."),
 mc(G, "The shelf was so high that I could ___ reach it.", "barely|merely|nearly not|almost never of", "barely: vừa đủ, hầu như không.", "so high → barely reach.", ("merely: chỉ, đơn thuần.", "Sai trật tự.", "Sai cụm từ."), "Cái kệ cao đến mức tôi hầu như không với tới."),
 mc(G, "This is the first time our school ___ the singing contest.", "has won|wins|had won|is winning", "This is the first time + hiện tại hoàn thành.", "→ has won.", ("Không dùng hiện tại đơn.", "It was the first time + had won.", "Không dùng tiếp diễn."), "Đây là lần đầu tiên trường tôi thắng cuộc thi hát."),
 mc(G, "The coach insisted that all the players ___ to bed by ten.", "go|to go|going|will go", "insist that + S + V nguyên mẫu.", "→ go to bed.", ("Không dùng to V sau that + S.", "Không dùng V-ing.", "Không dùng will."), "Huấn luyện viên yêu cầu tất cả cầu thủ đi ngủ trước mười giờ."),
 mc(G, "Regardless ___ the rain, the parade began at nine.", "of|to|with|from", "regardless of: bất chấp.", "→ Regardless of.", ("Không nói regardless to.", "Không nói regardless with.", "Không nói regardless from."), "Bất chấp trời mưa, cuộc diễu hành bắt đầu lúc chín giờ."),
 mc(V, "Schools were closed because of an ___ of flu.", "outbreak|outcome|output|outline", "outbreak: sự bùng phát (dịch).", "of flu → outbreak.", ("outcome: kết quả.", "output: sản lượng.", "outline: dàn ý."), "Các trường đóng cửa vì dịch cúm bùng phát.", ["outbreak|ˈaʊtbreɪk|sự bùng phát"]),
 mc(V, "Stop ___ excuses and start your homework!", "making|doing|saying|having", "make excuses: viện cớ.", "→ making excuses.", ("Không nói do excuses.", "Không nói say excuses.", "Không nói have excuses theo nghĩa này."), "Đừng viện cớ nữa và làm bài tập đi!"),
 mc(V, "Our team has won three ___ matches: in March, April and May.", "successive|successful|succeeding of|success", "successive: liên tiếp.", "in March, April and May → liên tiếp.", ("successful: thành công.", "Sai cụm từ.", "Danh từ."), "Đội tôi đã thắng ba trận liên tiếp: tháng Ba, tháng Tư và tháng Năm.", ["successive|səkˈsesɪv|liên tiếp"]),
 mc(V, "There's nothing out of the ___ about the house, except that it is upside down.", "ordinary|usually|normally|common", "out of the ordinary: khác thường.", "Cụm cố định → ordinary.", ("Trạng từ, không đứng sau the.", "Trạng từ, không đứng sau the.", "Không nói out of the common theo cụm thông dụng."), "Ngôi nhà chẳng có gì khác thường, trừ việc nó lộn ngược."),
 mc(V, "It was the proudest day of his life when he saw his name in ___.", "print|press|paper|page", "in print: được in ra.", "→ in print.", ("Nói in the press.", "Nói in the paper.", "Nói on the page."), "Ngày thấy tên mình được in ra là ngày ông tự hào nhất đời."),
 mc(C, "“Don't forget to lock the back door.” – “___”", "No, I won't.|Yes, I will.|No, I don't.|I don't think it.", "Đáp lại Don't forget: No, I won't (forget).", "won't = won't forget.", ("Yes, I will = tôi sẽ quên, ngược nghĩa.", "Sai trợ động từ, việc ở tương lai.", "Không hợp tình huống."), "“Đừng quên khóa cửa sau nhé.” – “Mình không quên đâu.”"),
], """• what my grandmother would call. • It's no use V-ing. • barely. • This is the first time + has V3. • insist that + S + V nguyên mẫu. • regardless of. • outbreak; make excuses; successive; out of the ordinary; in print; No, I won't.""")

wfs = ([
 fw("The nurse says that the cat is ___ and needs less food. (WEIGHT)", "overweight", "weight → overweight: thừa cân.", "is + tính từ; needs less food.", "Y tá nói con mèo bị thừa cân và cần ăn ít đi.", ["overweight|ˌəʊvəˈweɪt|thừa cân"]),
 fw("The crowd cheered ___ when the old singer came back on stage. (ENTHUSIASM)", "enthusiastically", "enthusiasm → enthusiastic → enthusiastically: nhiệt tình.", "Bổ nghĩa cho cheered → trạng từ.", "Đám đông reo hò nhiệt liệt khi ca sĩ già trở lại sân khấu.", ["enthusiastically|ɪnˌθjuːziˈæstɪkli|nhiệt tình"]),
 fw("The dog looked ___ at the strange brown parcel. (SUSPECT)", "suspiciously", "suspect → suspicious → suspiciously: ngờ vực.", "Bổ nghĩa cho looked at → trạng từ.", "Con chó nhìn gói hàng nâu lạ với vẻ ngờ vực.", ["suspiciously|səˈspɪʃəsli|ngờ vực"]),
 fw("Wind and sun are ___ sources of energy. (RENEW)", "renewable", "renew → renewable: tái tạo được.", "Trước sources cần tính từ.", "Gió và mặt trời là những nguồn năng lượng tái tạo.", ["renewable|rɪˈnjuːəbl|tái tạo được"]),
 fw("There was general ___ with the new timetable. Nobody liked it. (SATISFY)", "dissatisfaction", "satisfy → satisfaction → dissatisfaction: sự không hài lòng.", "general + danh từ; không ai thích → phủ định.", "Mọi người đều không hài lòng với thời khóa biểu mới. Chẳng ai thích nó.", ["dissatisfaction|ˌdɪsˌsætɪsˈfækʃn|sự không hài lòng"]),
 fw("She took up ___ after her uncle gave her an old camera. (PHOTOGRAPH)", "photography", "photograph → photography: môn nhiếp ảnh.", "took up + tên sở thích.", "Cô bắt đầu chụp ảnh sau khi được chú tặng chiếc máy ảnh cũ.", ["photography|fəˈtɒɡrəfi|nhiếp ảnh"]),
 fw("The rebels planned to ___ the king. (THROW)", "overthrow", "throw → overthrow: lật đổ.", "planned to + động từ.", "Quân nổi dậy lên kế hoạch lật đổ nhà vua.", ["overthrow|ˌəʊvəˈθrəʊ|lật đổ"]),
 fw("Thousands of ___ use this train every morning. (COMMUTE)", "commuters", "commute → commuter → commuters: người đi làm xa hằng ngày.", "Thousands of + danh từ số nhiều.", "Mỗi sáng có hàng nghìn người đi làm bằng chuyến tàu này.", ["commuter|kəˈmjuːtə|người đi làm xa hằng ngày"]),
], """• overweight, renewable. • enthusiastically, suspiciously. • dissatisfaction, photography, commuters. • overthrow.""")

errors = ([
 fix("Our dog ate the whole cake, [that] made my sister cry.", "which", "Thay cho cả mệnh đề trước, sau dấu phẩy → which.", "→ , which made.", "Con chó ăn hết cả cái bánh, khiến em gái tôi khóc."),
 fix("It was [so] an interesting museum that we stayed all day.", "such", "such a/an + adj + N + that.", "→ such an interesting museum.", "Bảo tàng thú vị đến mức chúng tôi ở lại cả ngày."),
 fix("The thief left the house without [touch] the silver.", "touching", "without + V-ing.", "→ without touching.", "Tên trộm rời khỏi nhà mà không đụng tới đồ bạc."),
 fix("[Million] of birds fly south every autumn.", "Millions", "Millions of + danh từ.", "→ Millions of birds.", "Hàng triệu con chim bay về phương nam mỗi mùa thu."),
 fix("The idea that cats have nine lives [come] from old stories.", "comes", "Chủ ngữ chính The idea: số ít.", "→ The idea … comes.", "Ý nghĩ mèo có chín mạng bắt nguồn từ truyện cổ."),
], """• , which + V. • such an + adj + N. • without V-ing. • Millions of. • The idea that … + V số ít.""")

preps = ([
 pp("We just managed to get ___ the last bus.", "on|onto", "get on: lên xe.", "→ get on the bus.", "Chúng tôi vừa kịp lên chuyến xe buýt cuối."),
 pp("There has been a steady increase ___ the number of electric cars.", "in", "an increase in: sự tăng về.", "→ increase in.", "Số ô tô điện tăng đều."),
 pp("Everybody says that I take ___ my grandfather.", "after", "take after: giống (người thân).", "→ take after.", "Ai cũng bảo tôi giống ông."),
 pp("He is learning Korean ___ a view to working in Seoul.", "with", "with a view to V-ing: với ý định.", "→ with a view to.", "Anh ấy học tiếng Hàn với ý định làm việc ở Seoul."),
 pp("The sailors had complete confidence ___ their old captain.", "in", "confidence in: tin tưởng vào.", "→ confidence in.", "Các thủy thủ hoàn toàn tin tưởng vào vị thuyền trưởng già."),
], """• get on; an increase in; take after; with a view to V-ing; confidence in.""")

cl = ("Đọc bài về tên của các cơn bão và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Why do storms have names? The answer is that people make fewer mistakes with a name {1} with a number. If there are two storms at sea at the same time, a radio message about “the one in the east” can be very dangerous.

In the 1950s American weather offices began to use women's names. Many women were not amused. They asked why a storm that destroyed houses should always be {2} after somebody's aunt. {3} the end of the 1970s, men's names were being used as well.

In our part of the world, fourteen countries and territories make the list {4}. Each of them has suggested ten names, and the names do not have to be people. Vietnam has given names {5} rivers, mountains and flowers. Others have chosen animals, food or gods. When the last name has been used, the list starts again {6} the beginning.

If a storm does terrible damage, however, its name is never used again, {7} of respect for the people who suffered. The country which had suggested it must think of a new one. So, strangely enough, for a storm it is better to be {8}.""",
[
 ("than|as|then|of", "fewer … than: so sánh hơn.", "→ than with a number.", ("as đi với so sánh bằng.", "then: sau đó.", "of dùng với so sánh nhất.")),
 ("named|name|calling|told", "be named after: được đặt theo tên.", "+ after → named.", ("Cần V3 sau be.", "Chủ động; call after ít dùng ở dạng này.", "tell: bảo.")),
 ("By|Until|Since|Within", "By + mốc: tính đến lúc.", "By the end of the 1970s.", ("until: cho tới khi (rồi dừng), sai nghĩa.", "since đi với hiện tại hoàn thành.", "within + khoảng thời gian.")),
 ("together|each other|altogether of|one another", "make the list together: cùng nhau lập.", "→ together.", ("each other là tân ngữ, thừa ở đây.", "Sai cụm từ.", "one another là tân ngữ, thừa ở đây.")),
 ("of|for|by|from it", "names of rivers: tên sông.", "→ names of rivers.", ("names for: tên dùng cho, sai nghĩa.", "by: bởi.", "Thừa it.")),
 ("from|since|in|of", "from the beginning: từ đầu.", "start again from the beginning.", ("since + mốc thời gian, với hoàn thành.", "in the beginning: lúc đầu.", "Sai giới từ.")),
 ("out|spite|in case|instead", "out of respect for: vì tôn trọng.", "→ out of respect.", ("Nói in spite of, mà cũng sai nghĩa.", "in case of: phòng khi.", "instead of: thay vì.")),
 ("forgotten|forget|forgetting|forgot", "to be + V3: bị lãng quên.", "→ to be forgotten.", ("Cần V3.", "Chủ động, sai nghĩa.", "V3 của forget là forgotten.")),
],
"""• fewer … than; be named after; By the end of; together; names of; from the beginning; out of respect for; to be forgotten.""",
"""Vì sao các cơn bão có tên? {1}Câu trả lời là người ta ít nhầm hơn khi dùng tên so với khi dùng số. Nếu cùng lúc có hai cơn bão trên biển, một tin radio về “cơn bão ở phía đông” có thể rất nguy hiểm.

Vào những năm 1950, các cơ quan thời tiết Mỹ bắt đầu dùng tên phụ nữ. Nhiều phụ nữ không thấy vui chút nào. {2}Họ hỏi vì sao một cơn bão phá nhà cửa lúc nào cũng phải đặt theo tên bà cô của ai đó. {3}Đến cuối những năm 1970, tên đàn ông cũng được dùng.

{4}Ở khu vực của chúng ta, mười bốn quốc gia và vùng lãnh thổ cùng nhau lập danh sách. Mỗi nơi đề xuất mười cái tên, và không nhất thiết phải là tên người. {5}Việt Nam đã đưa ra tên sông, núi và hoa. Những nơi khác chọn động vật, món ăn hoặc các vị thần. {6}Khi cái tên cuối cùng đã được dùng, danh sách bắt đầu lại từ đầu.

{7}Tuy nhiên, nếu một cơn bão gây thiệt hại khủng khiếp, tên của nó không bao giờ được dùng lại, vì tôn trọng những người chịu nạn. Nước đã đề xuất cái tên đó phải nghĩ ra tên mới. {8}Vì vậy, lạ thay, với một cơn bão thì bị lãng quên lại tốt hơn.""")

reading = ("Đọc bài về một căn phòng rất yên tĩnh và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""I live above a karaoke bar, so when a friend who works at an engineering university offered to show me the quietest room in the city, I was at her door before she had finished the sentence.

The room is used for testing microphones and other machines. It is built like a box inside a box, and it stands on springs, so that not even a passing lorry can shake it. The walls, the ceiling and the floor are covered with long, soft, pointed shapes that swallow sound. You walk on a net made of steel wire. When the heavy door closed behind us, my friend said something, and her voice seemed to stop a few centimetres from her mouth.

"I'll leave you here for twenty minutes," she said. "Most people come out sooner."

For the first minute I was in heaven. No motorbikes, no love songs, no neighbours. Then I began to hear things. There was a low, steady beat, which was my heart. There was a high, thin note that I could not explain. When I turned my head, my neck made a noise like an old door. I had come to hear nothing at all, and instead I had discovered that I am a rather noisy person.

After about ten minutes something else happened. I started to lose my balance. I learned later that we use our ears for this more than we realise: small echoes from the walls help to tell us where we are. In that room there are no echoes, so I sat down on the net and waited. When the door opened, the fan in the corridor sounded like a waterfall, and it was beautiful.

That night the bar was full. Somebody was singing an old song very badly, and everybody else was helping. I lay in bed and listened to the end. Then, I admit, I put in my earplugs. One cannot change completely in twenty minutes.""",
[
 ask("Why was the writer so eager to see the room?", "The writer's home is very noisy.|The writer is an engineer.|The writer wanted to test a microphone.|The writer's friend was leaving the city.", "Suy luận: “I live above a karaoke bar”.", "Nhà ở trên quán karaoke nên rất thèm yên tĩnh.", ("Người bạn mới làm ở trường kĩ thuật.", "Đó là công dụng của căn phòng.", "Bài không nói vậy."), "Vì sao người viết háo hức xem căn phòng? – Nhà của người viết rất ồn."),
 ask("What is the purpose of the springs?", "To stop movement from reaching the room|To make the floor softer|To open the heavy door|To hold up the ceiling", "Tìm ý: “not even a passing lorry can shake it”.", "Lò xo chống rung từ bên ngoài.", ("Sàn là lưới thép.", "Bài không nói vậy.", "Bài không nói vậy."), "Lò xo dùng để làm gì? – Để rung động không truyền vào phòng."),
 ask("What did the writer hear in the room?", "Sounds from the writer's own body|Traffic in the street|Voices from the corridor|A machine being tested", "Tìm ý: tiếng tim, tiếng cổ.", "“I am a rather noisy person.”", ("“No motorbikes”", "Hành lang chỉ nghe thấy khi cửa mở.", "Bài không nói có máy nào chạy."), "Người viết nghe thấy gì trong phòng? – Âm thanh từ chính cơ thể mình."),
 ask("Why did the writer sit down?", "It was difficult to stay upright without echoes.|The writer was tired after work.|There was a comfortable chair.|The friend had said so.", "Tìm ý: “I started to lose my balance”; “there are no echoes”.", "Không có tiếng vọng thì khó giữ thăng bằng.", ("Bài không nói vậy.", "Người viết ngồi lên lưới.", "Bài không nói vậy."), "Vì sao người viết ngồi xuống? – Không có tiếng vọng nên khó giữ thăng bằng."),
 ask("How did the visit change the writer?", "The writer became a little more patient with noise.|The writer decided to move house.|The writer started singing in the bar.|The writer never used earplugs again.", "Suy luận: “listened to the end” rồi mới đeo nút tai.", "Người viết nghe hết bài hát, thay đổi một chút.", ("Bài không nói vậy.", "Người viết nằm trên giường nghe.", "Cuối cùng vẫn đeo nút tai."), "Chuyến thăm thay đổi người viết thế nào? – Dễ chịu hơn một chút với tiếng ồn."),
], """• spring: lò xo. • swallow: nuốt. • steel wire: dây thép. • steady: đều đặn. • balance: thăng bằng. • echo: tiếng vọng. • corridor: hành lang. • earplugs: nút tai.
Mẹo làm bài: “I had come to hear nothing … instead I had discovered …” – sau instead là điều thật sự xảy ra.""",
"""Tôi sống phía trên một quán karaoke, nên khi một người bạn làm ở trường đại học kĩ thuật ngỏ ý cho tôi xem căn phòng yên tĩnh nhất thành phố, bạn ấy chưa nói hết câu tôi đã có mặt trước cửa.

Căn phòng được dùng để thử micrô và các loại máy khác. Nó được xây như một chiếc hộp nằm trong một chiếc hộp, và đặt trên lò xo, để ngay cả xe tải chạy qua cũng không làm nó rung. Tường, trần và sàn phủ đầy những khối mềm, dài và nhọn, nuốt hết âm thanh. Bạn đi trên một tấm lưới bằng dây thép. Khi cánh cửa nặng đóng lại sau lưng, bạn tôi nói gì đó, và giọng bạn ấy như dừng lại cách miệng vài xăng-ti-mét.

"Mình để bạn ở đây hai mươi phút nhé," bạn ấy nói. "Hầu hết mọi người ra sớm hơn."

Phút đầu tiên, tôi như ở thiên đường. Không xe máy, không tình ca, không hàng xóm. Rồi tôi bắt đầu nghe thấy nhiều thứ. Có một nhịp trầm, đều, là tim tôi. Có một nốt cao và mảnh mà tôi không giải thích được. Khi tôi quay đầu, cổ tôi kêu như cánh cửa cũ. Tôi đến để không nghe thấy gì, vậy mà lại phát hiện ra mình là một người khá ồn ào.

Sau khoảng mười phút, một chuyện khác xảy ra. Tôi bắt đầu mất thăng bằng. Sau này tôi mới biết rằng ta dùng tai vào việc này nhiều hơn ta tưởng: những tiếng vọng nhỏ từ các bức tường giúp ta biết mình đang ở đâu. Trong căn phòng ấy không có tiếng vọng, nên tôi ngồi xuống lưới và chờ. Khi cửa mở, chiếc quạt ngoài hành lang nghe như thác nước, và nghe thật đẹp.

Đêm đó quán chật khách. Ai đó đang hát một bài cũ rất dở, còn tất cả những người khác thì phụ họa. Tôi nằm trên giường và nghe đến hết. Rồi, tôi thú nhận, tôi đeo nút tai vào. Người ta không thể thay đổi hoàn toàn trong hai mươi phút.""")

op = ("Đọc bài về con mèo trên tàu và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""My uncle works on a big ship {1} carries rice from Vietnam to Africa. There are twenty-one sailors on it, and one cat. Her name is Captain. She walked onto the ship in Hai Phong one night, and by the {2} anybody noticed her, the land was fifty kilometres behind them.

At first the real captain was not pleased. Animals are {3} allowed on board, he said. But there were mice in the kitchen, and after a week there were none. He never spoke {4} it again.

Captain has her own life jacket, {5} the cook made from an old pillow. When the sea is rough, she sleeps in a box of ropes. When it is calm, she sits next to the wheel and looks straight {6}, as if she were looking for something.

Every time the ship comes into port, the sailors leave the door open {7} that she can go if she wants to. She walks down to the land, looks around, and comes back. My uncle has worked with a great {8} sailors. He says that she is the only one who has never complained about the food.""",
[
 ("which|that", "Mệnh đề quan hệ chỉ vật, làm chủ ngữ.", "a big ship which carries."),
 ("time", "by the time: đến lúc.", "→ by the time."),
 ("not|never", "Bị động phủ định: are not allowed.", "Thuyền trưởng không vui → not."),
 ("about|of", "speak about: nói về.", "→ spoke about it."),
 ("which", "Mệnh đề quan hệ sau dấu phẩy.", "→ , which the cook made."),
 ("ahead|forward", "look straight ahead: nhìn thẳng phía trước.", "→ straight ahead."),
 ("so", "so that: để cho.", "→ so that she can go."),
 ("many", "a great many + danh từ số nhiều.", "→ a great many sailors."),
],
"""• which/that; by the time; not allowed; speak about; , which; straight ahead; so that; a great many.""",
"""{1}Chú tôi làm việc trên một con tàu lớn chở gạo từ Việt Nam sang châu Phi. Trên tàu có hai mươi mốt thủy thủ và một con mèo. Tên nó là Thuyền Trưởng. {2}Một đêm nọ, nó đi lên tàu ở Hải Phòng, và đến lúc có người để ý thấy nó thì đất liền đã ở phía sau năm mươi ki-lô-mét.

Lúc đầu, thuyền trưởng thật không vui. {3}Ông nói động vật không được phép lên tàu. Nhưng trong bếp có chuột, và sau một tuần thì không còn con nào. {4}Ông không bao giờ nhắc lại chuyện đó nữa.

{5}Thuyền Trưởng có áo phao riêng, do bác đầu bếp làm từ một chiếc gối cũ. Khi biển động, nó ngủ trong một thùng dây thừng. {6}Khi biển lặng, nó ngồi cạnh bánh lái và nhìn thẳng phía trước, như thể đang tìm thứ gì.

{7}Mỗi lần tàu vào cảng, các thủy thủ để ngỏ cửa để nó có thể đi nếu muốn. Nó đi xuống đất liền, nhìn quanh rồi quay lại. {8}Chú tôi đã làm việc với rất nhiều thủy thủ. Chú nói nó là người duy nhất chưa từng phàn nàn về đồ ăn.""")

rws = ([
 re_("I understood the joke only when Dad explained it. → Only when Dad explained it ___ the joke.", ["did I understand"], "Only when … + đảo ngữ ở mệnh đề chính.", "→ did I understand.", "Chỉ khi bố giải thích tôi mới hiểu câu đùa."),
 re_("The soup was so cold that we couldn't eat it. → The soup wasn't ___ for us to eat.", ["hot enough", "warm enough"], "not + adj + enough + for somebody to V.", "so cold → not hot enough.", "Xúp không đủ nóng để chúng tôi ăn."),
 re_("Has Mai ever ridden a horse before? → Is this the first time ___ a horse?", ["Mai has ridden", "Mai has ever ridden", "that Mai has ridden", "Mai's ridden"], "the first time + S + has V3.", "→ Mai has ridden.", "Đây có phải lần đầu Mai cưỡi ngựa không?"),
 re_("If you changed your job, you would be happier. → Were ___ your job, you would be happier.", ["you to change"], "Were + S + to V: đảo ngữ điều kiện loại 2.", "→ you to change.", "Nếu đổi việc, bạn sẽ hạnh phúc hơn."),
 re_("“It is snowing in Sa Pa,” Loan said. → Loan said that ___ in Sa Pa.", ["it was snowing"], "Lùi thì: is V-ing → was V-ing.", "→ it was snowing.", "Loan nói rằng ở Sa Pa đang có tuyết."),
 re_("Bad weather stopped the climbers from reaching the top. → The climbers didn't ___ because of bad weather.", ["reach the top", "manage to reach the top", "get to the top"], "stop somebody from V-ing = didn't V.", "→ reach the top.", "Đoàn leo núi không lên được tới đỉnh vì thời tiết xấu."),
], """• Only when … did I. • not hot enough for us to V. • the first time + has V3. • Were you to V. • said that it was snowing. • stop … from V-ing.""")

kws = ([
 key("All the players respect their captain. (LOOK) → All the players ___ their captain.", ["look up to"], "look up to: kính trọng.", "→ look up to.", "Tất cả cầu thủ đều kính trọng đội trưởng."),
 key("I saw the famous actor for a second as he left the hotel. (GLIMPSE) → I ___ the famous actor as he left the hotel.", ["caught a glimpse of", "got a glimpse of", "had a glimpse of"], "catch a glimpse of: thoáng thấy.", "→ caught a glimpse of.", "Tôi thoáng thấy nam diễn viên nổi tiếng khi anh rời khách sạn."),
 key("It is not likely that the shop will open again. (LIKELIHOOD) → There is ___ the shop opening again.", ["little likelihood of", "a low likelihood of", "hardly any likelihood of", "not much likelihood of", "no likelihood of"], "little likelihood of V-ing: ít khả năng.", "not likely → little likelihood of.", "Ít có khả năng cửa hàng mở lại."),
 key("Phong is determined to become an astronaut. (HEART) → Phong has ___ becoming an astronaut.", ["set his heart on", "his heart set on", "got his heart set on"], "set one's heart on V-ing: quyết tâm.", "→ set his heart on.", "Phong quyết tâm trở thành phi hành gia."),
 key("I was very surprised by his rude answer. (ABACK) → I was ___ his rude answer.", ["taken aback by", "taken aback at", "completely taken aback by", "really taken aback by", "quite taken aback by", "very taken aback by"], "be taken aback by: sửng sốt vì.", "→ taken aback by.", "Tôi sửng sốt vì câu trả lời thô lỗ của anh ta."),
], """• look up to. • catch a glimpse of. • little likelihood of V-ing. • set one's heart on V-ing. • be taken aback by.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn với Nora về công việc làm vườn thuê của cô. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Nora, you run a gardening business. Have you always loved plants?
Nora: Not as a child! My father made us pull up weeds every Sunday. I hated it. But when I got married, our first flat was so grey that I bought a tomato plant. That was the beginning.
Host: And when did it become a job?
Nora: I worked in an office then. One day the office closed, and I was at home with nothing to do. I planted flowers in front of the house, and people started ringing the bell to ask who my gardener was.
Host: So finding customers was easy?
Nora: Yes, they all tell their friends. The hard part was the money. I never knew how much to ask for. My first customer paid me with a chicken.
Host: Who helps you with the heavy work?
Nora: My husband. He's got a bad back now, so he says that he's the manager.
Host: Do you want the business to get bigger?
Nora: No, thank you. I like to know every garden myself. If I had twenty workers, I'd be back in an office.
Host: And how is your own garden?
Nora: Terrible! I haven't had time to look at it since March.""",
[
 lq("When did Nora start to like gardening?", "After she got married|When she was a child|When she left school|After she bought a house", "“when I got married … I bought a tomato plant. That was the beginning.”", ("Hồi nhỏ cô rất ghét.", "Bài không nhắc tới.", "Họ ở một căn hộ."), "Nora bắt đầu thích làm vườn khi nào? – Sau khi lấy chồng."),
 lq("Why was she at home when the business began?", "She had lost her job.|She was ill.|She had a baby.|She was on holiday.", "“One day the office closed, and I was at home with nothing to do.”", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao cô ở nhà lúc bắt đầu kinh doanh? – Cô bị mất việc."),
 lq("What was difficult at the beginning?", "Deciding on prices|Finding customers|Growing the flowers|Keeping chickens", "“The hard part was the money. I never knew how much to ask for.”", ("Khách tự giới thiệu cho nhau.", "Hoa của cô khiến người ta hỏi thăm.", "Con gà là thứ khách trả công."), "Lúc đầu điều gì khó? – Định giá."),
 lq("What does Nora say about her husband?", "He can't do much heavy work now.|He works in an office.|He has twenty workers.|He never helps her.", "“He's got a bad back now, so he says that he's the manager.”", ("Chính Nora từng làm văn phòng.", "Đó chỉ là giả định.", "Anh từng giúp việc nặng."), "Nora nói gì về chồng? – Giờ anh không làm việc nặng được nhiều."),
 lq("What does she want for the future?", "To keep the business small|To take on more people|To go back to the office|To sell her garden", "“Do you want the business to get bigger?” – “No, thank you.”", ("Cô không muốn có hai mươi người làm.", "Cô không muốn quay lại văn phòng.", "Bài không nói vậy."), "Cô muốn gì trong tương lai? – Giữ quy mô nhỏ."),
], """• run a business: kinh doanh. • weed: cỏ dại. • ring the bell: bấm chuông. • ask for: đòi (giá). • a bad back: đau lưng.
Mẹo làm bài: câu trả lời “Not as a child!” loại ngay một phương án; đợi mốc thời gian đúng sau but.""")

lb = ("Nghe và điền từ", "Em sẽ nghe Harry gọi điện xin tham gia một chuyến thám hiểm. Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Joanna: Arctic Adventures, Joanna speaking.
Harry: Hello. I'd like to join your trip to the north of Greenland.
Joanna: Great! I need to ask you some questions. What's your name?
Harry: Harry Wells.
Joanna: And how old are you, Harry?
Harry: Twenty-seven.
Joanna: What do you do?
Harry: I'm a chef. I work in a hotel.
Joanna: Oh good! The last group lived on cold beans. Have you been on an expedition before?
Harry: Yes. I crossed a desert by camel, and last year I climbed a volcano in Iceland.
Joanna: Excellent. Do you speak any languages?
Harry: Some Danish. My grandmother was from Copenhagen.
Joanna: That's useful. And have you done a first aid course?
Harry: Yes, in September. I can fix a broken arm, but not a broken heart.
Joanna: Very funny. Now, is there anything that you're afraid of?
Harry: Well, there is one thing. I really don't like the cold.
Joanna: Harry, have you looked at a map?""",
[
 ln("Age of applicant: ___", "27|twenty-seven|twenty seven", "“Twenty-seven.”", "Tuổi: 27."),
 ln("Present job: ___", "chef|cook", "“I'm a chef. I work in a hotel.”", "Nghề nghiệp: đầu bếp."),
 ln("Has crossed a ___ by camel", "desert", "“I crossed a desert by camel”", "Đã băng qua sa mạc bằng lạc đà."),
 ln("Has climbed a ___ in Iceland", "volcano", "“I climbed a volcano in Iceland”", "Đã leo một ngọn núi lửa ở Iceland."),
 ln("Speaks some ___", "Danish", "“Some Danish.”", "Nói được một ít tiếng Đan Mạch."),
 ln("Did a first aid course in ___", "September", "“Yes, in September.”", "Học khóa sơ cứu vào tháng Chín."),
], """• expedition: chuyến thám hiểm. • desert: sa mạc. • camel: lạc đà. • volcano: núi lửa. • first aid: sơ cứu.
Mẹo làm bài: đừng nhầm desert (sa mạc, nhấn âm đầu) với dessert (món tráng miệng, nhấn âm hai).""")

build(50, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
