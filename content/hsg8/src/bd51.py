from kit8 import *

mcq = (
 mc(G, "___ ask the neighbours for a ladder? They have two.", "Why not|Why don't|How about|Let's", "Why not + V?: sao không …?", "Why not ask.", ("Thiếu you.", "How about + V-ing.", "Let's không dùng dấu hỏi như vậy."), "Sao không hỏi mượn thang hàng xóm? Họ có hai cái."),
 mc(G, "She was very tired. ___, she finished the race.", "However|Although|So|Therefore", "However: tuy nhiên.", "Đối lập, đầu câu mới → However.", ("Although + mệnh đề phụ.", "so: nên.", "Therefore: vì vậy."), "Cô ấy rất mệt. Tuy vậy, cô vẫn về đích."),
 mc(G, "A bath uses twice ___ a shower.", "as much water as|as many water as|more water|so much water than", "twice as much … as.", "twice as much water as.", ("water không đếm được.", "Thiếu than.", "Sai cấu trúc."), "Tắm bồn tốn nước gấp đôi tắm vòi sen."),
 mc(G, "My sister never goes to school late, ___?", "does she|doesn't she|is she|has she", "never phủ định → đuôi khẳng định.", "goes → does she.", ("never đã phủ định.", "Dùng does.", "Dùng does."), "Chị mình chẳng bao giờ đi học muộn, phải không?"),
 mc(V, "A huge earthquake ___ the city early in the morning.", "struck|beat|knocked|kicked", "earthquake strikes: động đất xảy ra.", "strike – struck.", ("beat: đánh, thắng.", "knock: gõ.", "kick: đá."), "Một trận động đất lớn xảy ra ở thành phố lúc sáng sớm."),
 mc(G, "My aunt spent six years ___ her first novel.", "writing|to write|wrote|on write", "spend time V-ing.", "spent six years writing.", ("Cần V-ing.", "Cần V-ing.", "Sai cấu trúc."), "Dì tôi mất sáu năm viết tiểu thuyết đầu tay."),
 mc(G, "___ the room, he said hello to everyone.", "Entering|Enter|Entered|To entering", "V-ing chỉ hành động đồng thời.", "Entering the room, he …", ("Cần V-ing.", "Bị động, sai nghĩa.", "Sai cấu trúc."), "Bước vào phòng, anh ấy chào mọi người."),
 mc(G, "Loan said that she ___ an English exam the following week.", "would have|will have|has had|have", "Câu gián tiếp: will → would.", "the following week → would have.", ("Chưa lùi thì.", "Sai thì.", "Sai thì."), "Loan nói tuần sau đó sẽ có bài thi tiếng Anh."),
 mc(V, "To save electricity, use energy-___ light bulbs.", "saving|saved|saver of|save", "energy-saving: tiết kiệm năng lượng.", "Tính từ ghép N + V-ing.", ("Bị động.", "Sai cấu trúc.", "Cần V-ing."), "Để tiết kiệm điện hãy dùng bóng đèn tiết kiệm năng lượng."),
 mc(C, "“Shall we go out for dinner tonight?” – “___”", "I'd love to, but I have to study.|Yes, we went.|No, you shan't.|It's my dinner.", "Từ chối lịch sự lời rủ.", "I'd love to, but …", ("Sai thì.", "Không lịch sự.", "Không hợp nghĩa."), "“Tối nay ra ngoài ăn nhé?” – “Thích lắm, nhưng mình phải học.”"),
 """• Why not + V? • However. • twice as much as. • never …, does she. • strike. • spend time V-ing. • V-ing đầu câu. • would have. • energy-saving. • I'd love to, but.""")

verbs = (
 vb("The little girl ___ (often / take) to the zoo by her brother on Sundays.", "is often taken", "Bị động hiện tại đơn.", "by her brother → is often taken.", "Cô bé thường được anh trai đưa đi sở thú vào Chủ nhật."),
 vb("If it ___ (not / snow) tomorrow, we'll climb the mountain.", "doesn't snow || does not snow", "Điều kiện loại 1.", "we'll climb → doesn't snow.", "Nếu mai không có tuyết, chúng mình sẽ leo núi."),
 vb("My sister advised me ___ (read) this book.", "to read", "advise sb to V.", "advised me to read.", "Chị khuyên mình đọc cuốn sách này."),
 vb("What were you ___ (do) when I called you last night? You sounded sleepy.", "doing", "Quá khứ tiếp diễn.", "were you doing.", "Tối qua lúc mình gọi bạn đang làm gì? Nghe giọng buồn ngủ thế."),
 vb("Water pollution ___ (become) worse in recent years.", "has become || has been becoming", "in recent years → hiện tại hoàn thành.", "has become.", "Ô nhiễm nước trở nên tệ hơn những năm gần đây."),
 """• is often taken. • Điều kiện loại 1. • advise sb to V. • were you doing. • has become.""")

wfs = (
 fw("Malaysia is ___ divided into two parts by the sea. (NATURE)", "naturally", "nature → naturally: tự nhiên.", "Trạng từ bổ nghĩa cho divided.", "Malaysia được biển chia tự nhiên thành hai phần.", ["divide|dɪˈvaɪd|chia"]),
 fw("My sister is a good ___. She sings in a band. (SING)", "singer", "sing → singer: ca sĩ.", "a good + danh từ chỉ người.", "Chị tôi hát hay. Chị hát trong một ban nhạc.", ["band|bænd|ban nhạc"]),
 fw("This old car is too ___. It uses a lot of petrol. (ECONOMY)", "uneconomical", "economy → uneconomical: tốn kém.", "uses a lot of petrol → nghĩa phủ định.", "Chiếc xe cũ này quá tốn. Nó ngốn nhiều xăng.", ["petrol|ˈpetrəl|xăng"]),
 fw("The book gives a detailed ___ of life in the desert. (DESCRIBE)", "description", "describe → description: sự mô tả.", "a detailed + danh từ.", "Cuốn sách mô tả chi tiết cuộc sống trên sa mạc.", ["detailed|ˈdiːteɪld|chi tiết"]),
 fw("Reading helps you to increase your ___ of the world. (KNOW)", "knowledge", "know → knowledge: kiến thức.", "your + danh từ + of.", "Đọc sách giúp tăng hiểu biết về thế giới.", ["knowledge|ˈnɒlɪdʒ|kiến thức"]),
 """• naturally. • singer. • uneconomical. • description. • knowledge.""")

errors = (
 fix("I suggest [to use] public transport to reduce pollution.", "using|we use|that we use|we should use|that we should use", "suggest + V-ing.", "to use → using.", "Tôi đề nghị dùng phương tiện công cộng để giảm ô nhiễm."),
 fix("The cake [who] my mother made was delicious.", "which|that", "which/that chỉ vật.", "who → which.", "Chiếc bánh mẹ làm rất ngon."),
 fix("It is getting [hot] and hotter these days.", "hotter", "càng ngày càng: hotter and hotter.", "hot → hotter.", "Dạo này trời càng ngày càng nóng."),
 fix("She is not used to [get] up so early.", "getting", "be used to V-ing.", "get → getting.", "Cô ấy không quen dậy sớm thế."),
 fix("My friend has learnt French [since] five years.", "for", "for + khoảng thời gian.", "since → for.", "Bạn tôi học tiếng Pháp được năm năm."),
 """• suggest V-ing. • which/that. • hotter and hotter. • be used to V-ing. • for five years.""")

preps = (
 pp("We had sticky rice and eggs ___ breakfast this morning.", "for", "for breakfast: cho bữa sáng.", "have sth for breakfast.", "Sáng nay chúng tôi ăn xôi với trứng."),
 pp("He still keeps in touch ___ his old teachers.", "with", "keep in touch with: giữ liên lạc.", "in touch + with.", "Anh ấy vẫn giữ liên lạc với thầy cô cũ."),
 pp("The match ___ our school and Le Quy Don ended in a draw.", "between", "between A and B.", "between … and.", "Trận giữa trường mình và Lê Quý Đôn hòa."),
 pp("We can save water ___ repairing the taps.", "by", "by + V-ing: bằng cách.", "by repairing.", "Ta có thể tiết kiệm nước bằng cách sửa vòi."),
 pp("The village is ___ the foot of the mountain.", "at", "at the foot of: dưới chân.", "at the foot of.", "Ngôi làng ở dưới chân núi."),
 """• for breakfast. • keep in touch with. • between. • by V-ing. • at the foot of.""")

cl = ("""For fourteen hundred years nobody on earth could read the writing of ancient Egypt. The walls of the temples were covered {1} birds, eyes and snakes, and people thought that they were magic pictures.

In July 1799 some French soldiers were repairing a fort near the town of Rosetta when they found a broken black stone. The same text had been cut into it three {2}: in picture writing, in everyday Egyptian and in Greek. Scholars could read Greek, so the stone was the key.

It was still not easy. In France a boy {3} Jean-François Champollion heard about the stone. He was so good at languages that he had learnt about ten of them before he was twenty. He looked first for the names of kings, {4} they sounded the same in every language. In September 1822 he suddenly saw how it worked: some pictures stood for sounds and others for whole words. He ran to his brother's office, shouted “I've got it!” and fell to the floor.

And what does the famous stone say? Nothing very exciting. It is a list of good things that a thirteen-year-old king has done, and it explains how much {5} the priests have to pay.""", [
 ("with|in", "covered with: phủ đầy.", "covered with birds."),
 ("times", "three times: ba lần.", "cut three times."),
 ("called|named", "called: tên là.", "a boy called Jean-François."),
 ("because|as|since|for", "because: vì.", "Lí do tìm tên vua."),
 ("tax|money", "pay tax: đóng thuế.", "how much tax to pay."),
], """• covered with. • three times. • called. • because. • pay tax.""",
"""Suốt một nghìn bốn trăm năm không ai trên đời đọc được chữ Ai Cập cổ đại. Tường các đền phủ đầy {1} những hình chim, mắt, rắn, và người ta tưởng đó là hình vẽ phép thuật.

Tháng 7 năm 1799 vài lính Pháp đang sửa pháo đài gần thị trấn Rosetta thì thấy một phiến đá đen vỡ. Cùng một văn bản được khắc trên đó ba {2} lần: bằng chữ tượng hình, bằng tiếng Ai Cập thường ngày và bằng tiếng Hi Lạp. Các học giả đọc được tiếng Hi Lạp, nên phiến đá là chìa khóa.

Vẫn không dễ. Ở Pháp một cậu bé {3} tên Jean-François Champollion nghe về phiến đá. Cậu giỏi ngoại ngữ đến mức chưa hai mươi tuổi đã học khoảng mười thứ tiếng. Trước tiên anh tìm tên các vị vua, {4} vì tên nghe giống nhau trong mọi ngôn ngữ. Tháng 9 năm 1822 anh bỗng hiểu ra: có hình chỉ âm thanh, có hình chỉ cả từ. Anh chạy đến văn phòng anh trai, hét “Em tìm ra rồi!” và ngã ra sàn.

Vậy phiến đá nổi tiếng viết gì? Chẳng có gì hấp dẫn. Đó là danh sách việc tốt mà ông vua mười ba tuổi đã làm, và giải thích các thầy tế phải đóng bao nhiêu {5} thuế.""")

reading = ("""At twenty past seven last Thursday evening the lights went out in our whole district. I remember the time because my sister was one minute away from winning a game, and I have never heard anyone scream like that.

First there was silence. Then doors opened. On our floor there are eight flats, and in the three years that we had lived there I had learnt only one name. Now everybody stood in the corridor with torches and telephones. Mrs. Lam from 5C had a problem: her ice cream was melting. She makes it herself and sells it at the school gate, and there were six kilos of it in her freezer. “Spoons!” she shouted. “Bring spoons!”

So we sat down on the stairs and ate. An old man from 5F, who had always looked angry in the lift, turned out to know the names of the stars. He took us up to the roof. Without the street lamps there were hundreds of them. My father, who usually answers emails until eleven, lay on his back on the concrete and said nothing for ten minutes. Someone sang. The baby from 5A fell asleep on my sister's shoulder, and she forgot all about her game.

At five to ten the lights came back, and there was a long “Oh”. It wasn't a happy “Oh”.

The next day there was a piece of paper in the lift. It said: “Every last Thursday of the month, 7.20 p.m. Switch everything off. Bring a spoon.” I don't know who wrote it. All eight families have signed.""", [
 ask("Why did the writer's sister scream?", "She couldn't finish her game.|She was afraid of the dark.|She had hurt herself.|She had seen a stranger.", "Đọc đoạn 1.", "my sister was one minute away from winning a game.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao em gái hét? – Dở ván chơi."),
 ask("Why did Mrs. Lam ask for spoons?", "She wanted people to eat her ice cream.|She had lost her own.|She wanted to make some noise.|She was selling them.", "Đọc đoạn 2.", "her ice cream was melting.", ("Bài không nói vậy.", "Bài không nói vậy.", "Cô bán kem, không bán thìa."), "Vì sao cô Lâm xin thìa? – Mời mọi người ăn kem."),
 ask("What did the writer learn about the old man?", "He was interesting and friendly.|He was always angry.|He lived on the roof.|He sold lamps.", "Đọc đoạn 3.", "had always looked angry …, turned out to know the names of the stars.", ("Chỉ là vẻ ngoài.", "Bài không nói vậy.", "Bài không nói vậy."), "Người viết nhận ra gì về ông cụ? – Thú vị, thân thiện."),
 ask("How did people feel when the lights came back?", "Rather disappointed|Very happy|Frightened|Angry with Mrs. Lam", "Đọc đoạn 4.", "It wasn't a happy “Oh”.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Khi có điện lại mọi người thấy sao? – Hơi tiếc."),
 ask("What do the neighbours plan to do?", "Spend an evening without electricity every month|Buy new lamps for the street|Complain about the lift|Move to another building", "Đọc đoạn cuối.", "Every last Thursday of the month … Switch everything off.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Hàng xóm định làm gì? – Mỗi tháng một tối không dùng điện."),
], """Tối mất điện: trình tự, cảm xúc, thay đổi quan hệ.""",
"""Bảy giờ hai mươi tối thứ Năm tuần trước cả khu tôi mất điện. Tôi nhớ giờ vì em gái tôi chỉ còn một phút nữa là thắng ván chơi, và tôi chưa từng nghe ai hét to đến thế.

Đầu tiên là im lặng. Rồi các cửa mở ra. Tầng tôi có tám căn hộ, và trong ba năm sống ở đó tôi chỉ biết một cái tên. Giờ mọi người đứng ngoài hành lang với đèn pin và điện thoại. Cô Lâm ở 5C gặp rắc rối: kem của cô đang chảy. Cô tự làm kem bán ở cổng trường, và trong tủ đông có sáu cân. “Thìa!” cô kêu. “Mang thìa ra đây!”

Thế là chúng tôi ngồi xuống cầu thang ăn kem. Ông cụ 5F, người lúc nào trong thang máy cũng có vẻ giận dữ, hóa ra biết tên các vì sao. Ông dẫn cả bọn lên mái. Không có đèn đường, sao có đến hàng trăm. Bố tôi, người thường trả lời thư điện tử đến mười một giờ, nằm ngửa trên nền xi măng, mười phút không nói gì. Có người hát. Em bé 5A ngủ trên vai em gái tôi, và nó quên bẵng ván chơi.

Mười giờ kém năm có điện, và một tiếng “Ồ” kéo dài. Không phải tiếng “Ồ” vui.

Hôm sau trong thang máy có tờ giấy: “Thứ Năm cuối cùng mỗi tháng, 7 giờ 20 tối. Tắt hết. Mang theo thìa.” Tôi không biết ai viết. Cả tám nhà đã kí tên.""")

rws = (
 rw("Hue is not as crowded as Hanoi.", "Hanoi is", "more crowded than Hue", "So sánh hơn.", "not as … as → more … than.", "Hà Nội đông hơn Huế."),
 rw("I advise you to turn off the lights before going to bed.", "You had", "better turn off the lights before going to bed || better turn the lights off before going to bed", "had better + V.", "I advise you → You had better.", "Bạn nên tắt đèn trước khi đi ngủ."),
 rw("He asked, “Can you help me with this box, Hai?”", "He asked", "Hai to help him with that box || Hai {if|whether} he could help him with that box || Hai to help him with this box", "ask sb to V.", "Can you help me → asked Hai to help him.", "Anh ấy nhờ Hải giúp bê cái hộp."),
 rw("Someone is cleaning the windows now.", "The windows", "are being cleaned (by someone) now || are now being cleaned || are being cleaned", "Bị động hiện tại tiếp diễn.", "is cleaning → are being cleaned.", "Cửa sổ đang được lau."),
 rw("This is the tallest tree that I have ever seen.", "I have never", "seen {such a tall|a taller} tree (before) || seen a tree (that is) taller than this || seen a taller tree than this {one|} || seen a tree taller than this one || seen a tree as tall as this {one|}", "never … such a / a taller.", "the tallest ever → never … a taller.", "Tôi chưa từng thấy cây nào cao hơn."),
 """• more … than. • had better. • ask sb to V. • are being cleaned. • never … a taller.""")

cues = (
 cu("I / very impressed / the friendliness / the people / Hue.", "I was very impressed by the friendliness of the people in Hue || I am very impressed by the friendliness of the people in Hue || I was very impressed with the friendliness of the people in Hue || {I am|I'm} very impressed with the friendliness of the people in Hue", "impressed by.", "impressed by the friendliness of.", "Tôi rất ấn tượng với sự thân thiện của người Huế."),
 cu("Tet / be / a time / families / clean / and / decorate / their homes.", "Tet is a time when families clean and decorate their homes || Tet is a time for families to clean and decorate their homes", "a time when.", "a time when families clean.", "Tết là lúc các gia đình dọn dẹp, trang trí nhà cửa."),
 cu("If / I / be / you, / I / take / a shower / instead / a bath.", "If I were you, I would take a shower instead of a bath || If I were you, I'd take a shower instead of a bath", "If I were you; instead of.", "were … would take … instead of.", "Nếu là bạn mình sẽ tắm vòi sen thay vì tắm bồn."),
 cu("The Internet / help / people / get / information / quickly.", "The Internet helps people (to) get information quickly", "help sb (to) V.", "helps people get.", "Internet giúp mọi người lấy thông tin nhanh."),
 cu("Why / the lights / go out / last night?", "Why did the lights go out last night", "Câu hỏi quá khứ đơn; go out: tắt.", "Why did the lights go out.", "Vì sao tối qua mất điện?"),
 """• impressed by. • a time when. • If I were you. • help sb V. • go out.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
