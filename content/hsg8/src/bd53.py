from kit8 import *

mcq = (
 mc(G, "Two boys were accused ___ breaking the shop window.", "of|for|with|about", "accuse sb of.", "accused + of.", ("blame sb for.", "charge sb with.", "Sai giới từ."), "Hai cậu bé bị buộc tội làm vỡ kính cửa hàng."),
 mc(G, "Not until midnight ___ that he had lost his passport.", "did he realise|he realised|he did realise|had he realise", "Not until + đảo ngữ.", "Not until … did he realise.", ("Thiếu đảo ngữ.", "Thiếu đảo ngữ.", "had + V3."), "Mãi đến nửa đêm anh ấy mới nhận ra mất hộ chiếu."),
 mc(G, "After ___ to the hospital, the child soon felt better.", "being taken|taking|taken|be taken", "after + being V3 (bị động).", "đứa trẻ được đưa đi.", ("Chủ động.", "Cần V-ing.", "Cần V-ing."), "Sau khi được đưa vào viện, đứa trẻ sớm khỏe hơn."),
 mc(V, "When Mr. Phuc retires, his daughter will take ___ the bakery.", "over|off|after|up with", "take over: tiếp quản.", "take over the bakery.", ("take off: cất cánh, cởi.", "take after: giống.", "Sai cụm."), "Khi ông Phúc nghỉ hưu, con gái sẽ tiếp quản tiệm bánh."),
 mc(G, "Please finish the work by Friday, ___.", "if possible|if you possible|possible|if it possibly", "if possible: nếu có thể.", "Rút gọn if it is possible.", ("Sai cấu trúc.", "Thiếu if.", "Thiếu is."), "Xin hoàn thành trước thứ Sáu nếu có thể."),
 mc(G, "___ he failed the driving test surprised all of us.", "That|What|Because|Which", "That + mệnh đề làm chủ ngữ.", "That he failed … surprised.", ("What cần thiếu thành phần.", "Không làm chủ ngữ.", "Sai nghĩa."), "Việc anh ấy trượt thi lái xe làm chúng tôi ngạc nhiên."),
 mc(G, "I didn't know you were ill; ___ I would have visited you.", "otherwise|therefore|moreover|although", "otherwise: nếu không thì.", "Nếu biết thì đã đến thăm.", ("therefore: vì vậy.", "moreover: hơn nữa.", "although: mặc dù."), "Mình không biết bạn ốm; nếu biết mình đã đến thăm."),
 mc(G, "Ninety minutes ___ long enough for a test like this.", "is|are|were|have been", "Khoảng thời gian coi là số ít.", "Ninety minutes is.", ("Số nhiều.", "Số nhiều.", "Số nhiều."), "Chín mươi phút là đủ cho một bài thi như thế."),
 mc(G, "This is ___ of the two bridges.", "the older|the oldest|older|the most old", "Hai vật: the + so sánh hơn.", "the older of the two.", ("Dùng cho từ ba vật.", "Thiếu the.", "Sai dạng."), "Đây là cây cầu cổ hơn trong hai cây."),
 mc(C, "“Do you think it'll rain on sports day?” – “___”", "I hope not.|I don't hope so.|I hope no.|I'm not hope.", "I hope not: mong là không.", "Phủ định của I hope so.", ("Không dùng như vậy.", "Cần not.", "Sai ngữ pháp."), "“Bạn nghĩ hội thao có mưa không?” – “Mong là không.”"),
 """• accuse of. • Not until … did. • after being V3. • take over. • if possible. • That + mệnh đề. • otherwise. • 90 minutes is. • the older of the two. • I hope not.""")

verbs = (
 vb("I heard someone ___ (break) glass in the next room, so I got up at once.", "breaking || break", "hear sb V-ing/V.", "heard someone breaking.", "Tôi nghe ai đó đập vỡ kính ở phòng bên nên dậy ngay."),
 vb("We saw a second-hand piano ___ (advertise) in the local paper.", "advertised", "see sth V3: thấy cái gì được …", "saw a piano advertised.", "Chúng tôi thấy cây đàn cũ được rao trên báo địa phương."),
 vb("The children, accompanied by their teacher, ___ (visit) the museum at the moment.", "are visiting", "at the moment; chủ ngữ The children.", "The children … are visiting.", "Bọn trẻ cùng cô giáo đang thăm bảo tàng."),
 vb("He drove off without ___ (say) goodbye to anyone.", "saying", "without + V-ing.", "without saying.", "Anh ấy lái xe đi không chào ai."),
 vb("The match ___ (put) off twice before it finally took place last Sunday.", "had been put || was put", "Quá khứ hoàn thành bị động.", "before it took place → had been put off.", "Trận đấu đã bị hoãn hai lần trước khi diễn ra Chủ nhật vừa rồi."),
 """• hear sb V-ing. • see sth V3. • are visiting. • without V-ing. • had been put off.""")

wfs = (
 fw("Judo was ___ developed in Japan in the 1880s. (ORIGIN)", "originally", "origin → originally: ban đầu.", "Trạng từ trước developed.", "Judo ban đầu được phát triển ở Nhật vào thập niên 1880.", ["originally|əˈrɪdʒənəli|ban đầu"]),
 fw("The sport quickly gained ___ all over the world. (POPULAR)", "popularity", "popular → popularity: sự phổ biến.", "gain + danh từ.", "Môn này nhanh chóng phổ biến khắp thế giới.", ["popularity|ˌpɒpjuˈlærəti|sự phổ biến"]),
 fw("Good fighters use ___ rather than force. (INTELLIGENT)", "intelligence", "intelligent → intelligence: trí thông minh.", "use + danh từ.", "Võ sĩ giỏi dùng trí hơn dùng sức.", ["intelligence|ɪnˈtelɪdʒəns|trí thông minh"]),
 fw("You must obey the rules, or you may be ___ injured. (SERIOUS)", "seriously", "serious → seriously: nghiêm trọng.", "Trạng từ trước injured.", "Phải theo luật, nếu không có thể bị thương nặng.", ["injured|ˈɪndʒəd|bị thương"]),
 fw("Judo is good for both physical and mental ___. (STRONG)", "strength", "strong → strength: sức mạnh.", "mental + danh từ.", "Judo tốt cho cả sức mạnh thể chất lẫn tinh thần.", ["strength|streŋθ|sức mạnh"]),
 """• originally. • popularity. • intelligence. • seriously. • strength.""")

errors = (
 fix("Exercise [taking] regularly keeps you in good shape.", "taken", "Rút gọn bị động: V3.", "taking → taken.", "Tập thể dục đều đặn giúp bạn giữ dáng."),
 fix("Never put [on] until tomorrow what you can do today.", "off", "put off: trì hoãn.", "on → off.", "Việc hôm nay chớ để ngày mai."),
 fix("He was charged [of] driving too fast near a school.", "with", "charge sb with.", "of → with.", "Ông ấy bị buộc tội lái quá nhanh gần trường học."),
 fix("Waving your hand is a way of [attract] someone's attention.", "attracting", "a way of V-ing.", "attract → attracting.", "Vẫy tay là cách thu hút chú ý của ai đó."),
 fix("Neither of the answers [are] correct, so try again.", "is", "Neither of + N → động từ số ít.", "are → is.", "Cả hai đáp án đều sai, thử lại đi."),
 """• taken. • put off. • charge with. • a way of V-ing. • Neither of … is.""")

preps = (
 pp("The minister arrived, accompanied ___ his wife.", "by", "accompanied by: cùng với.", "accompanied + by.", "Bộ trưởng đến cùng phu nhân."),
 pp("I'm not in favour ___ building a car park here.", "of", "in favour of: ủng hộ.", "in favour + of.", "Tôi không ủng hộ xây bãi đỗ xe ở đây."),
 pp("The plane took ___ an hour late because of the storm.", "off", "take off: cất cánh.", "took + off.", "Máy bay cất cánh trễ một tiếng vì bão."),
 pp("We can always rely ___ Minh to tell the truth.", "on|upon", "rely on: tin cậy.", "rely + on.", "Ta luôn có thể tin Minh nói thật."),
 pp("The thief got into the house ___ an open window.", "through|by", "through: qua.", "through a window.", "Tên trộm vào nhà qua cửa sổ mở."),
 """• accompanied by. • in favour of. • take off. • rely on. • through.""")

cl = ("""In 2007 a small metal key was sold in England {1} ninety thousand pounds. It opens a cupboard that has been at the bottom of the ocean for more than a century.

The key belonged to David Blair, an officer who was going to sail on the Titanic. A few days {2} the ship left in April 1912, the company gave his place to a man with more experience. Blair was very disappointed. In his hurry he left the ship with the key still in his pocket.

It is said that the cupboard contained the binoculars for the lookouts, the men {3} job was to watch the sea from high above the deck. As nobody could find any, they had to use only their eyes. When one of them finally saw the iceberg, it was too close.

Afterwards the lookout was asked whether binoculars would have made a {4}. He answered that they could have seen the ice a bit sooner. “How much sooner?” “Well, {5} to get out of the way.” Many experts do not agree, because binoculars are not very useful on a dark night. But it is hard to look at that little key without wondering.""", [
 ("for", "sold for + giá tiền.", "sold for ninety thousand pounds."),
 ("before", "before: trước khi.", "a few days before the ship left."),
 ("whose", "whose + N: sở hữu.", "the men whose job."),
 ("difference", "make a difference: tạo khác biệt.", "made a difference."),
 ("enough", "enough to V: đủ để.", "enough to get out of the way."),
], """• sold for. • before. • whose. • make a difference. • enough to V.""",
"""Năm 2007 một chiếc chìa khóa nhỏ bằng kim loại được bán ở Anh {1} với giá chín mươi nghìn bảng. Nó mở một cái tủ đã nằm dưới đáy đại dương hơn một thế kỉ.

Chìa khóa là của David Blair, sĩ quan định đi trên tàu Titanic. Vài ngày {2} trước khi tàu khởi hành tháng 4 năm 1912, công ty trao chỗ của ông cho người nhiều kinh nghiệm hơn. Blair rất thất vọng. Vội vàng, ông rời tàu mà chìa khóa vẫn trong túi.

Người ta kể rằng chiếc tủ đựng ống nhòm cho lính quan sát, những người {3} có nhiệm vụ canh biển từ trên cao. Vì không ai tìm được ống nhòm nào, họ chỉ có thể dùng mắt thường. Khi một người cuối cùng nhìn thấy tảng băng thì nó đã quá gần.

Sau đó người ta hỏi anh lính quan sát liệu ống nhòm có tạo ra {4} khác biệt không. Anh đáp họ có thể thấy băng sớm hơn chút. “Sớm hơn bao nhiêu?” “À, {5} đủ để tránh kịp.” Nhiều chuyên gia không đồng ý, vì ống nhòm không mấy hữu ích trong đêm tối. Nhưng khó mà nhìn chiếc chìa khóa nhỏ ấy mà không băn khoăn.""")

reading = ("""It has a wide mouth that seems to smile, six feathery arms on its head, and no wish to grow up. The axolotl, whose name comes from the language of the Aztecs, is one of the strangest animals in the world.

Most of its relatives begin life in water and later lose their gills, walk onto land and breathe air. The axolotl doesn't bother. It gets bigger and has babies, but it keeps its baby body and stays under water all its life.

What interests doctors is something else. If an axolotl loses a leg, it grows a new one, with bones, muscles and nerves, in a couple of months. It can also repair its tail, its heart and even parts of its brain, and there is no scar. Humans can do this only with the tip of a finger, and only when they are very young. In laboratories all over the world scientists are trying to find out how it works.

So there are hundreds of thousands of axolotls in glass tanks. In nature the story is sadder. They come from one place only, the lakes and canals around Mexico City. The water there has become dirty, and foreign fish eat the eggs. In 1998 researchers counted about six thousand animals in every square kilometre; by 2014 there were only about thirty-five.

Now some farmers are helping. On the old garden islands they have closed off small canals with plants and stones, so that the water gets cleaner and the big fish can't come in. They use no chemicals. In return, their vegetables carry a small picture of a smiling animal, and restaurants in the city pay a little more for them.""", [
 ask("How is the axolotl different from most of its relatives?", "It never leaves the water.|It can't have babies.|It never gets bigger.|It lives in the desert.", "Đọc đoạn 2.", "stays under water all its life.", ("Nó có con.", "Nó có lớn lên.", "Bài không nói vậy."), "Kì giông axolotl khác họ hàng ở điểm nào? – Không bao giờ lên cạn."),
 ask("Why are doctors interested in it?", "It can grow parts of its body again.|It can live without food.|It has six arms.|It is easy to catch.", "Đọc đoạn 3.", "If an axolotl loses a leg, it grows a new one.", ("Bài không nói vậy.", "“Arms” chỉ mang.", "Bài không nói vậy."), "Vì sao bác sĩ quan tâm? – Nó mọc lại được bộ phận cơ thể."),
 ask("What does the word “scar” in paragraph 3 mean?", "A mark left after an injury|A kind of pain|A new bone|A small animal", "Đoán nghĩa từ.", "Chữa lành mà không để lại sẹo.", ("Sai nghĩa.", "Sai nghĩa.", "Sai nghĩa."), "“scar” nghĩa là gì? – Vết sẹo."),
 ask("What happened between 1998 and 2014?", "The number of wild axolotls fell sharply.|The lakes became cleaner.|Scientists stopped their work.|Foreign fish disappeared.", "Đọc đoạn 4.", "six thousand … only about thirty-five.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Từ 1998 đến 2014 có chuyện gì? – Số axolotl hoang dã giảm mạnh."),
 ask("Why do the farmers put a picture on their vegetables?", "To show that they protect the animal|To sell axolotls as food|To keep the fish away|To make children laugh", "Đọc đoạn cuối.", "Nông dân làm sạch kênh, đổi lại rau có hình con vật.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao nông dân dán hình lên rau? – Cho thấy họ bảo vệ loài vật."),
], """Loài kì giông không chịu lớn: đặc điểm, y học, bảo tồn.""",
"""Nó có cái miệng rộng như đang cười, sáu nhánh như lông vũ trên đầu và không muốn lớn. Axolotl, cái tên lấy từ tiếng của người Aztec, là một trong những con vật lạ nhất thế giới.

Phần lớn họ hàng của nó bắt đầu đời sống dưới nước, sau đó mất mang, lên cạn và thở không khí. Axolotl chẳng buồn làm thế. Nó to lên và sinh con, nhưng giữ cơ thể trẻ con và ở dưới nước suốt đời.

Điều khiến bác sĩ quan tâm lại là chuyện khác. Nếu mất một chân, nó mọc chân mới, có xương, cơ và dây thần kinh, trong vài tháng. Nó còn chữa được đuôi, tim và cả một phần não, không để lại sẹo. Con người chỉ làm được vậy với đầu ngón tay, và chỉ khi còn rất nhỏ. Các phòng thí nghiệm khắp thế giới đang cố tìm hiểu cơ chế.

Thế nên có hàng trăm nghìn con axolotl trong bể kính. Ngoài tự nhiên thì chuyện buồn hơn. Chúng chỉ có ở một nơi: hồ và kênh quanh Thành phố Mexico. Nước ở đó đã bẩn, và cá ngoại lai ăn trứng. Năm 1998 các nhà nghiên cứu đếm được khoảng sáu nghìn con mỗi ki-lô-mét vuông; đến 2014 chỉ còn khoảng ba mươi lăm.

Giờ vài nông dân đang giúp. Trên những đảo vườn cổ, họ ngăn các con kênh nhỏ bằng cây và đá để nước sạch hơn và cá lớn không vào được. Họ không dùng hóa chất. Đổi lại, rau của họ mang hình con vật đang cười, và nhà hàng trong thành phố trả giá cao hơn chút.""")

rws = (
 rw("I didn't understand the rules until my brother explained them.", "Not until my brother", "explained the rules did I understand them || explained them did I understand the rules", "Not until + đảo ngữ.", "Not until … did I understand.", "Mãi đến khi anh giải thích mình mới hiểu luật."),
 rw("He failed the exam. This made his parents sad.", "That he", "failed the exam made his parents sad", "That + mệnh đề làm chủ ngữ.", "This → That he failed the exam.", "Việc anh ấy trượt khiến bố mẹ buồn."),
 rw("“You stole my wallet!” the woman said to him.", "The woman accused", "him of {stealing|having stolen} her wallet", "accuse sb of V-ing.", "→ accused him of stealing.", "Người phụ nữ buộc tội anh ta lấy cắp ví."),
 rw("The other bridge isn't as long as this one.", "This is the", "longer of the two bridges || longer bridge of the two || longer bridge || longer of the two || longer one", "the + so sánh hơn + of the two.", "→ the longer of the two.", "Đây là cây cầu dài hơn trong hai cây."),
 rw("They postponed the concert because of the heavy rain.", "The concert was", "{put off|postponed} because of the heavy rain", "Bị động; put off = postpone.", "→ was put off.", "Buổi hòa nhạc bị hoãn vì mưa to."),
 """• Not until … did. • That + mệnh đề. • accuse sb of. • the longer of the two. • put off.""")

cues = (
 cu("The boy / sleep / next room / wake up / by / the noise.", "The boy sleeping in the next room was woken up by the noise || The boy who was sleeping in the next room was woken up by the noise", "V-ing rút gọn; bị động.", "sleeping in … was woken up.", "Cậu bé ngủ phòng bên bị tiếng ồn đánh thức."),
 cu("Before / take / the test, / you / should / read / the questions / carefully.", "Before taking the test, you should read the questions carefully || Before you take the test, you should read the questions carefully", "before + V-ing.", "Before taking.", "Trước khi làm bài nên đọc kĩ câu hỏi."),
 cu("It / be / such / heavy / suitcase / I / cannot / lift / it.", "It was such a heavy suitcase that I {couldn't|could not} lift it || It is such a heavy suitcase that I {can't|cannot} lift it", "such a/an + adj + N + that.", "such a heavy suitcase that.", "Chiếc va li nặng đến mức mình không nhấc nổi."),
 cu("She / apologise / her teacher / hand in / her homework / late.", "She apologised to her teacher for handing in her homework late || She apologized to her teacher for handing in her homework late || She apologised to her teacher for handing her homework in late || She apologized to her teacher for handing her homework in late", "apologise to sb for V-ing.", "apologised to … for handing in.", "Bạn ấy xin lỗi cô vì nộp bài muộn."),
 cu("Two hours / be / long time / wait / a bus.", "Two hours is a long time to wait for a bus", "Khoảng thời gian số ít; wait for.", "Two hours is … to wait for.", "Hai tiếng là quá lâu để đợi xe buýt."),
 """• V-ing rút gọn. • before V-ing. • such … that. • apologise to … for. • Two hours is.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
