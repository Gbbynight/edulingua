from kit7 import *

mcq = (
 mc(G, "The more vegetables you eat, ___ you will feel.", "the healthier|healthier|the healthiest|the more healthily", "The + so sánh hơn, the + so sánh hơn.", "The more …, the healthier ….", ("Thiếu the.", "Không dùng so sánh nhất.", "feel + tính từ."), "Bạn càng ăn nhiều rau thì càng thấy khỏe."),
 mc(G, "Is there ___ interesting on television tonight?", "anything|anyone|everyone|anywhere", "anything trong câu hỏi.", "anything interesting.", ("anyone chỉ người.", "everyone chỉ người.", "anywhere chỉ nơi chốn."), "Tối nay trên ti-vi có gì hay không?"),
 mc(V, "My brother is ___ of losing the race because he hasn't trained enough.", "afraid|bored|proud|fond", "afraid of: sợ.", "Chưa tập đủ → sợ thua.", ("bored of/with: chán.", "proud of: tự hào.", "fond of: thích."), "Anh tôi sợ thua cuộc đua vì tập chưa đủ."),
 mc(G, "I'd like ___ information about boat trips, please.", "some|an|many|a few", "information không đếm được → some.", "some information.", ("Không dùng an.", "many + đếm được.", "a few + đếm được."), "Cho tôi ít thông tin về các chuyến đi thuyền."),
 mc(G, "Jane has been learning Vietnamese ___ she came to Hue.", "since|for|when|until", "since + mệnh đề quá khứ.", "has been learning since.", ("for + khoảng thời gian.", "when không đi với hoàn thành ở đây.", "Không hợp nghĩa."), "Jane học tiếng Việt từ khi đến Huế."),
 mc(G, "It's cold in here. Would you mind ___ the window?", "closing|to close|close|closed", "mind + V-ing.", "Would you mind closing.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Trong này lạnh quá. Bạn đóng cửa sổ giúp được không?"),
 mc(G, "That's the hospital ___ I was born.", "where|which|that|when", "where = in which.", "the hospital where I was born.", ("Thiếu in.", "Thiếu in.", "when chỉ thời gian."), "Đó là bệnh viện nơi tôi sinh ra."),
 mc(G, "She ___ go to the party because she had a bad cold.", "couldn't|can't|mustn't|needn't", "could not: đã không thể.", "had a bad cold → couldn't.", ("Câu ở quá khứ.", "mustn't: cấm.", "needn't: không cần."), "Cô ấy không đi dự tiệc được vì bị cảm nặng."),
 mc(V, "My parents have been ___ for twenty years.", "married|marry|marriage|marrying", "be married: đã kết hôn.", "have been married for.", ("Cần tính từ/V3.", "marriage là danh từ.", "Sai dạng."), "Bố mẹ tôi kết hôn được hai mươi năm."),
 mc(C, "“I passed the exam!” – “___”", "Congratulations!|Bad luck!|Good luck!|That's a pity.", "Chúc mừng khi có tin vui.", "Congratulations!", ("Dùng khi không may.", "Chúc trước khi thi.", "Dùng khi có tin buồn."), "“Mình thi đỗ rồi!” – “Chúc mừng bạn!”"),
 """• The more, the healthier. • anything + adj. • afraid of. • some information. • since + quá khứ. • mind V-ing. • where = in which. • couldn't. • be married for. • Congratulations!""")

verbs = (
 vb("The Red River ___ (flow) into the East Sea.", "flows", "Sự thật → hiện tại đơn.", "The river → flows.", "Sông Hồng chảy ra Biển Đông."),
 vb("I ___ (read) this book three times, and I still enjoy it.", "have read || 've read", "three times → hiện tại hoàn thành.", "have read.", "Tôi đã đọc cuốn này ba lần và vẫn thích."),
 vb("Tuan fell off the ladder while he ___ (pick) apples.", "was picking", "while + quá khứ tiếp diễn.", "fell → was picking.", "Tuấn ngã thang trong lúc hái táo."),
 vb("The guide asked us ___ (not feed) the monkeys.", "not to feed", "ask sb not to V.", "asked us → not to feed.", "Hướng dẫn viên yêu cầu chúng tôi không cho khỉ ăn."),
 vb("Unless you ___ (hurry), you will miss the bus.", "hurry", "Unless + hiện tại đơn khẳng định.", "Unless đã mang nghĩa phủ định.", "Nếu không nhanh lên, bạn sẽ lỡ xe buýt."),
 """• flows. • have read three times. • was picking while. • ask sb not to V. • Unless + khẳng định.""")

wfs = (
 fw("We were surprised at the ___ of the old bridge. (STRONG)", "strength", "strong → strength: sức bền.", "the + danh từ + of.", "Chúng tôi ngạc nhiên vì sự vững chắc của cây cầu cũ.", ["strength|streŋθ|sức mạnh, độ bền"]),
 fw("Nga speaks ___, so everybody understands her. (CLEAR)", "clearly", "clear → clearly: rõ ràng.", "speaks + trạng từ.", "Nga nói rõ ràng nên ai cũng hiểu.", ["clearly|ˈklɪəli|rõ ràng"]),
 fw("My grandfather is a keen ___. He grows orchids. (GARDEN)", "gardener", "garden → gardener: người làm vườn.", "a keen + danh từ chỉ người.", "Ông tôi mê làm vườn. Ông trồng hoa lan.", ["gardener|ˈɡɑːdnə(r)|người làm vườn"]),
 fw("The roads were ___, so many cars couldn't stop in time. (ICE)", "icy", "ice → icy: phủ băng.", "were + tính từ.", "Đường phủ băng nên nhiều xe không dừng kịp.", ["icy|ˈaɪsi|phủ băng"]),
 fw("You will never learn if you are ___ with your work. (CARE)", "careless", "care → careless: cẩu thả.", "never learn → nghĩa tiêu cực.", "Bạn sẽ chẳng học được gì nếu cẩu thả trong công việc.", ["careless|ˈkeələs|cẩu thả"]),
 """• strong → strength. • clearly. • gardener. • icy. • careless.""")

errors = (
 fix("Each of the children [have] a small present.", "has", "Each of + động từ số ít.", "have → has.", "Mỗi đứa trẻ có một món quà nhỏ."),
 fix("My mother told me [don't] open the oven.", "not to", "tell sb not to V.", "don't → not to.", "Mẹ dặn tôi không mở lò nướng."),
 fix("He asked me [did I like] his painting.", "if I liked|whether I liked", "ask if + S + V lùi thì.", "did I like → if I liked.", "Anh ấy hỏi tôi có thích bức tranh của anh không."),
 fix("There [was] three birds on the roof this morning.", "were", "three birds → were.", "was → were.", "Sáng nay có ba con chim trên mái nhà."),
 fix("Vietnamese people eat rice more [often as] Americans.", "often than", "more often than.", "as → than.", "Người Việt ăn cơm thường xuyên hơn người Mỹ."),
 """• Each of … has. • tell sb not to V. • asked if I liked. • There were three. • more often than.""")

preps = (
 pp("She keeps a photo of her family ___ her desk.", "on", "on: trên bề mặt.", "on her desk.", "Cô ấy để ảnh gia đình trên bàn làm việc."),
 pp("The first train leaves ___ dawn.", "at|before", "at dawn: lúc bình minh.", "Cụm at dawn.", "Chuyến tàu đầu chạy lúc bình minh."),
 pp("My best friend is allergic ___ cats.", "to", "allergic to: dị ứng.", "allergic + to.", "Bạn thân tôi dị ứng với mèo."),
 pp("There was a long queue ___ front of the ice cream shop.", "in", "in front of: phía trước.", "Cụm in front of.", "Trước tiệm kem có hàng dài."),
 pp("Somebody threw a snowball ___ our teacher!", "at", "throw at: ném vào.", "threw a snowball at.", "Có ai đó ném bóng tuyết vào thầy giáo!"),
 """• on the desk • at dawn • allergic to • in front of • throw at""")

cl = ("""It was one o'clock in the morning when Mrs. Dao's phone rang. A woman said in an angry voice, “Your dog is barking so loudly {1} I can't sleep!” Then she put the phone down.

The next night, at exactly one o'clock, the woman's own phone rang. She got out of bed and answered {2}. It was Mrs. Dao. “Good evening,” she said politely. “I'm calling to tell you that I haven't {3} a dog.”

The next morning the woman could not help laughing. She baked a cake, walked across the street and knocked on the door to say {4}. While they were drinking tea, they heard the barking again. It came from the empty house at the corner. A small brown dog was shut in the garden, with no food and no water.

They got it out together. Nobody ever came to look {5} it. Now it sleeps one week in one house and one week in the other, and it has not barked at night since.""", [
 ("that|which|because|as", "so + adv + that: đến mức.", "so loudly that.", ("which không đi với so.", "Sai cấu trúc.", "Sai cấu trúc.")),
 ("it|her|them|one", "answer the phone → it.", "answered it.", ("Điện thoại là vật.", "Số ít.", "Đã xác định nên dùng it.")),
 ("got|get|getting|gets", "haven't got: không có.", "I haven't got a dog.", ("Cần V3.", "Cần V3.", "Cần V3.")),
 ("sorry|excuse|forgive|afraid", "say sorry: xin lỗi.", "Cụm say sorry.", ("Sai cụm.", "Sai cụm.", "Sai nghĩa.")),
 ("for|at|up|out", "look for: tìm.", "Không ai đến tìm.", ("look at: nhìn.", "look up: tra cứu.", "look out: coi chừng.")),
], """• so … that. • answer it. • haven't got. • say sorry. • look for.""",
"""Một giờ sáng thì điện thoại nhà bà Đào reo. Một người phụ nữ nói giọng tức giận: “Chó nhà bà sủa to {1} đến mức tôi không ngủ được!” Rồi bà ta dập máy.

Đêm hôm sau, đúng một giờ, điện thoại của chính người phụ nữ ấy reo. Bà ra khỏi giường và {2} nghe máy. Là bà Đào. “Chào bà,” bà Đào lịch sự nói. “Tôi gọi để báo rằng tôi {3} không có con chó nào.”

Sáng hôm sau người phụ nữ không nhịn được cười. Bà nướng một chiếc bánh, sang đường và gõ cửa để {4} xin lỗi. Đang uống trà thì họ lại nghe tiếng sủa. Nó phát ra từ ngôi nhà trống ở góc phố. Một con chó nâu nhỏ bị nhốt trong vườn, không thức ăn, không nước.

Hai người cùng đưa nó ra. Không ai đến {5} tìm nó. Giờ nó ngủ một tuần ở nhà này, một tuần ở nhà kia, và từ đó không sủa đêm nữa.""")

reading = ("""If you are lost in a forest and need to know which way is north, look for a termite nest – but only in Australia. In the far north of that country there are thousands of tall grey walls that look like old gravestones. All of them point north and south.

They were built by termites, insects that are smaller than a grain of rice and cannot see. Each wall may be three metres high. For people, that would be like a building of more than a kilometre!

Why do they all point the same way? The answer is temperature. In the morning and the evening the sun shines on the wide sides and warms the nest. At noon, when the sun is strongest, it shines only on the thin top edge, so the nest does not get too hot. Inside, the temperature hardly changes from day to night.

Other termites build round nests with long chimneys. Hot air goes up and out, and cool air comes in at the bottom. In 1996 an architect in Zimbabwe used this idea for a big shopping centre. The building stays cool without ordinary air conditioning, and it uses much less energy than the buildings around it. Sometimes the best teachers are very small indeed.""", [
 ask("How can the nests help a traveller?", "They show the direction.|They give water.|They protect people from the sun.|They are a place to sleep.", "Đọc đoạn 1.", "All of them point north and south.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Tổ mối giúp người đi đường thế nào? – Cho biết phương hướng."),
 ask("What is surprising about the builders?", "They are blind and tiny.|They work only at night.|They are as big as rice bowls.|They live alone.", "Tìm cannot see.", "smaller than a grain of rice and cannot see.", ("Bài không nói vậy.", "Chúng nhỏ hơn hạt gạo.", "Bài không nói vậy."), "Những kẻ xây tổ có gì bất ngờ? – Chúng mù và bé xíu."),
 ask("What happens at midday?", "Only a small part of the nest is in the strong sun.|The termites leave the nest.|The nest falls down.|The wide sides get very hot.", "Tìm At noon ở đoạn 3.", "it shines only on the thin top edge.", ("Bài không nói vậy.", "Bài không nói vậy.", "Mặt rộng được sưởi vào sáng và chiều."), "Giữa trưa xảy ra chuyện gì? – Chỉ một phần nhỏ của tổ bị nắng gắt chiếu."),
 ask("How does the shopping centre in Zimbabwe stay cool?", "Air moves through it as in a termite nest.|It is built under the ground.|It is made of grey stone.|It closes at noon.", "Đọc đoạn cuối.", "Hot air goes up and out; an architect used this idea.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Trung tâm mua sắm ở Zimbabwe mát nhờ gì? – Không khí lưu thông như trong tổ mối."),
 ask("What is the main idea of the last sentence?", "People can learn from small animals.|Teachers should be small.|Termites are dangerous.|Buildings should be smaller.", "Suy luận câu cuối.", "Người học cách làm mát từ con mối nhỏ.", ("Không phải nghĩa đen.", "Bài không nói vậy.", "Bài không nói vậy."), "Ý chính câu cuối là gì? – Con người có thể học từ những con vật nhỏ."),
], """Bài đọc về tổ mối và điều con người học được.""",
"""Nếu lạc trong rừng và cần biết hướng bắc, hãy tìm tổ mối – nhưng chỉ ở Úc thôi. Ở cực bắc nước này có hàng nghìn bức tường xám cao trông như bia mộ cũ. Tất cả đều chỉ hướng bắc và nam.

Chúng do mối xây, loài côn trùng nhỏ hơn hạt gạo và không nhìn thấy gì. Mỗi bức tường có thể cao ba mét. Với con người, như thế chẳng khác nào tòa nhà cao hơn một cây số!

Vì sao tất cả cùng chỉ một hướng? Câu trả lời là nhiệt độ. Buổi sáng và chiều, nắng chiếu vào mặt rộng và sưởi ấm tổ. Giữa trưa, khi nắng gắt nhất, nắng chỉ chiếu vào mép mỏng phía trên, nên tổ không quá nóng. Bên trong, nhiệt độ hầu như không đổi suốt ngày đêm.

Loài mối khác xây tổ tròn có ống khói dài. Khí nóng bay lên và thoát ra, khí mát vào từ dưới. Năm 1996 một kiến trúc sư ở Zimbabwe dùng ý tưởng này cho một trung tâm mua sắm lớn. Tòa nhà luôn mát mà không cần điều hòa thông thường, và dùng ít năng lượng hơn nhiều so với các tòa nhà xung quanh. Đôi khi những người thầy giỏi nhất lại rất nhỏ bé.""")

rws = (
 rw("This box is too heavy for me to carry.", "This box isn't", "light enough for me to carry", "too heavy = not light enough.", "→ isn't light enough.", "Chiếc hộp này không đủ nhẹ để tôi bê."),
 rw("My favourite sport is volleyball.", "I like volleyball", "{best|most|more than any other sport|better than any other sport} || {the best|the most}", "favourite = like best.", "→ like volleyball best.", "Tôi thích bóng chuyền nhất."),
 rw("You mustn't use a phone in the exam room.", "You are not", "{allowed|permitted} to use a phone in the exam room", "mustn't = be not allowed to V.", "→ are not allowed to use.", "Bạn không được dùng điện thoại trong phòng thi."),
 rw("They sell fresh fish in this market.", "Fresh fish", "is sold in this market", "Bị động hiện tại đơn; fish không đếm được.", "sell → is sold.", "Cá tươi được bán ở chợ này."),
 rw("Quan is ill, so he can't take part in the match.", "Because of his", "{illness|being ill}, Quan can't take part in the match", "Because of + danh từ.", "ill → illness.", "Vì ốm, Quân không tham gia trận đấu được."),
 """• light enough. • like … best. • not allowed to V. • is sold. • Because of + N.""")

cues = (
 cu("My brother / be / keen / play / the guitar.", "My brother {is|was} keen on playing the guitar", "keen on + V-ing.", "is keen on playing.", "Anh tôi rất thích chơi đàn ghi-ta."),
 cu("How many / player / there / be / a football team?", "How many players are there {in|on} a football team", "How many + N số nhiều + are there?", "How many players are there.", "Một đội bóng đá có bao nhiêu cầu thủ?"),
 cu("She / already / finish / her homework, / so / she / can / go out.", "She has already finished her homework, so she can go out", "already → hiện tại hoàn thành.", "has already finished.", "Cô ấy đã làm xong bài tập nên có thể ra ngoài chơi."),
 cu("Hanoi / be / one / big / cities / Viet Nam.", "Hanoi is one of the biggest cities in Viet Nam", "one of the + so sánh nhất + N số nhiều.", "one of the biggest cities.", "Hà Nội là một trong những thành phố lớn nhất Việt Nam."),
 cu("I / not / see / Hung / since / he / move / Da Nang.", "I {have not|haven't} seen Hung since he moved to Da Nang", "have not V3 since + quá khứ đơn.", "haven't seen … since he moved.", "Tôi chưa gặp Hùng từ khi cậu ấy chuyển vào Đà Nẵng."),
 """• keen on V-ing. • How many … are there. • has already finished. • one of the biggest. • haven't seen since.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
