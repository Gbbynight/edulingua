from kit8 import *

mcq = (
 mc(V, "If you have a blister, you can open it with a very clean ___.", "needle|brush|string|button", "needle: cây kim.", "chích vết phồng → needle.", ("brush: bàn chải.", "string: sợi dây.", "button: cúc áo."), "Nếu bị phồng rộp, bạn có thể chích bằng kim thật sạch."),
 mc(V, "Trucks carry farm ___ such as eggs and vegetables to the city.", "products|producers|production of|cottages", "farm products: nông sản.", "eggs, vegetables → products.", ("producer: nhà sản xuất.", "Thừa of.", "cottage: nhà tranh."), "Xe tải chở nông sản như trứng, rau vào thành phố."),
 mc(G, "Most of the shoes ___ in this factory are sold abroad.", "made|making|are made|to make", "Rút gọn bị động: V3.", "shoes (which are) made.", ("Chủ động.", "Thừa động từ chính.", "Sai nghĩa."), "Phần lớn giày sản xuất ở nhà máy này bán ra nước ngoài."),
 mc(V, "Some of the new horror films are really ___.", "frightening|frightened|frighten|fright", "frightening: đáng sợ.", "Tính chất phim → -ing.", ("Chỉ cảm giác.", "Động từ.", "Danh từ."), "Vài phim kinh dị mới thật sự đáng sợ."),
 mc(G, "There were three buses ___ in front of the museum when we got there.", "parked|parks|to park|were parked", "Rút gọn bị động: V3.", "buses parked in front of.", ("Thừa động từ chính.", "Sai nghĩa.", "Thiếu which."), "Khi chúng tôi đến có ba xe buýt đỗ trước bảo tàng."),
 mc(G, "After reading the rules, Dung decided ___ for the competition.", "not to enter|not entering|to not entering|don't enter", "decide (not) to V.", "decided not to enter.", ("Cần to V.", "Sai cấu trúc.", "Sai cấu trúc."), "Sau khi đọc luật, Dung quyết định không dự thi."),
 mc(G, "The teacher was so strict that nobody dared ___ during his lessons.", "to talk|talking|talked|for talking", "dare to V: dám.", "dared to talk.", ("Cần (to) V.", "Cần (to) V.", "Sai cấu trúc."), "Thầy nghiêm đến mức không ai dám nói chuyện trong giờ."),
 mc(G, "Soft duck feathers ___ to make pillows.", "are used|use|are using|used to", "Bị động: be used to V.", "are used to make.", ("Chủ động, sai nghĩa.", "Chủ động, sai nghĩa.", "used to V: đã từng."), "Lông vịt mềm được dùng làm gối."),
 mc(G, "We spent the whole week ___ our bathroom.", "repainting|repaint|to repaint|repainted", "spend time V-ing.", "spent … repainting.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Chúng tôi mất cả tuần sơn lại phòng tắm."),
 mc(C, "“Do you have time to help me, Hai?” – “___”", "Sure. Just give me a second.|Yes, it's half past two.|No, I'm not.|You're too kind.", "Nhận lời giúp: Sure.", "Đồng ý giúp.", ("Trả lời What time.", "Sai trợ động từ.", "Lời cảm ơn."), "“Hải có thời gian giúp mình không?” – “Có. Đợi mình chút.”"),
 """• needle. • farm products. • V3 rút gọn. • frightening. • decide not to V. • dare to V. • be used to V. • spend time V-ing. • Sure.""")

verbs = (
 vb("Several questions ___ (raise) at the meeting yesterday.", "were raised", "Bị động quá khứ đơn.", "yesterday → were raised.", "Vài câu hỏi được nêu ở cuộc họp hôm qua."),
 vb("Harry asked Mary if she ___ (have) any free time that evening.", "had", "Câu gián tiếp lùi thì.", "asked → had.", "Harry hỏi Mary tối đó có rảnh không."),
 vb("My grandparents ___ (live) in the same house since they got married.", "have lived || have been living", "since → hiện tại hoàn thành.", "have lived.", "Ông bà tôi sống trong cùng ngôi nhà từ khi cưới."),
 vb("Would you like me ___ (carry) that bag for you?", "to carry", "would like sb to V.", "like me to carry.", "Bạn có muốn mình xách túi hộ không?"),
 vb("He can't come to the phone because he ___ (have) a shower.", "is having || 's having", "Đang diễn ra.", "is having a shower.", "Anh ấy không nghe điện thoại được vì đang tắm."),
 """• were raised. • asked if … had. • have lived since. • would like sb to V. • is having.""")

wfs = (
 fw("Life in the mountains can be a ___ with nature. (STRUGGLING)", "struggle", "struggling → struggle: cuộc vật lộn.", "a + danh từ + with.", "Cuộc sống trên núi có thể là cuộc vật lộn với thiên nhiên.", ["struggle|ˈstrʌɡl|cuộc đấu tranh"]),
 fw("Thank you for your ___ to the wedding. (INVITE)", "invitation", "invite → invitation: lời mời.", "your + danh từ + to.", "Cảm ơn lời mời dự đám cưới của bạn.", ["invitation|ˌɪnvɪˈteɪʃn|lời mời"]),
 fw("Farmers are happy because of the good ___ this year. (PRODUCTIVE)", "production|produce|productivity", "productive → production: sản lượng.", "the good + danh từ.", "Nông dân vui vì năm nay sản lượng tốt.", ["production|prəˈdʌkʃn|sản lượng"]),
 fw("There have been many ___ in the village since the road was built. (IMPROVE)", "improvements", "improve → improvement: cải thiện.", "many + danh từ số nhiều.", "Làng có nhiều cải thiện từ khi có đường.", ["improvement|ɪmˈpruːvmənt|sự cải thiện"]),
 fw("The two brothers are complete ___. One is noisy, and the other never talks. (OPPOSE)", "opposites", "oppose → opposite: sự đối lập.", "complete + danh từ số nhiều.", "Hai anh em trái ngược hoàn toàn. Một người ồn ào, người kia chẳng nói gì.", ["opposite|ˈɒpəzɪt|trái ngược"]),
 """• struggle. • invitation. • production. • improvements. • opposites.""")

errors = (
 fix("Many people have left their villages to look [after] work in the city.", "for", "look for: tìm.", "after → for.", "Nhiều người rời làng tìm việc ở thành phố."),
 fix("My cousin, [that] lives in Dong Ha, is visiting us.", "who", "Mệnh đề không xác định → who.", "that → who.", "Chị họ tôi, sống ở Đông Hà, đang đến chơi."),
 fix("The rice is taken home on trucks when it has been [harvest].", "harvested", "has been + V3.", "harvest → harvested.", "Lúa được chở về bằng xe tải khi đã gặt."),
 fix("The baby bird hasn't got [some] feathers yet.", "any", "Phủ định → any.", "some → any.", "Con chim non chưa có cái lông nào."),
 fix("It took us four hours [getting] there by boat.", "to get", "It takes sb time to V.", "getting → to get.", "Chúng tôi đi thuyền đến đó mất bốn tiếng."),
 """• look for. • who. • has been harvested. • not … any. • It took us … to V.""")

preps = (
 pp("He went to England in order ___ learn English.", "to", "in order to V.", "in order + to.", "Anh ấy sang Anh để học tiếng Anh."),
 pp("When I don't know a word, I look it ___ in the dictionary.", "up", "look up: tra cứu.", "look it up.", "Khi không biết từ nào, mình tra từ điển."),
 pp("The old man lives ___ his own in a house by the lake.", "on", "on one's own: một mình.", "on his own.", "Ông cụ sống một mình trong ngôi nhà bên hồ."),
 pp("There is a small island ___ the middle of the lake.", "in", "in the middle of.", "in the middle of.", "Có hòn đảo nhỏ ở giữa hồ."),
 pp("They have been friends ___ childhood.", "since|from", "since + mốc: từ thời thơ ấu.", "since childhood.", "Họ là bạn từ thời thơ ấu."),
 """• in order to. • look up. • on his own. • in the middle of. • since childhood.""")

cl = ("""You have probably heard that the Great Wall of China is the only human building that can be seen from the moon. It is a wonderful sentence. Unfortunately, it is {1}.

The wall is very long, but it is only about as wide as a road, and it has nearly the same colour as the ground beside it. From the moon the {2} earth looks no bigger than a coin held at the end of your arm. The astronauts who went there saw white clouds, blue oceans and brown land, but no walls.

The strange thing is the age of the story. It appeared in books long {3} anyone had travelled into space. An American cartoon printed it in 1932. For decades teachers taught it, and nobody could check.

Then, in 2003, Yang Liwei became China's first astronaut. When he came home, journalists asked him {4} he had seen the wall. He could have said yes. He said no. Some people were disappointed, but schoolbooks were {5} soon afterwards. A fact that everybody knows is still worth checking.""", [
 ("false|true|truth|falsely", "false: sai.", "Unfortunately → câu đó sai.", ("Trái nghĩa.", "Danh từ, sai nghĩa.", "Trạng từ.")),
 ("whole|all|every|complete of", "the whole earth: cả Trái Đất.", "the whole + N.", ("all the earth.", "every + N đếm được, không the.", "Sai cấu trúc.")),
 ("before|after|since|until", "long before: rất lâu trước khi.", "before anyone had travelled.", ("Trái nghĩa.", "since: từ khi.", "until: cho đến khi.")),
 ("if|that|what|unless", "ask if: hỏi có … không.", "asked him if.", ("Không đi với ask.", "Sai cấu trúc.", "unless: trừ khi.")),
 ("changed|changing|change|changes", "Bị động: were + V3.", "were changed.", ("Chủ động.", "Cần V3.", "Cần V3.")),
], """• false. • the whole. • long before. • asked if. • were changed.""",
"""Chắc bạn từng nghe Vạn Lí Trường Thành là công trình duy nhất của con người nhìn thấy được từ mặt trăng. Câu nói thật tuyệt. Tiếc là nó {1} sai.

Tường rất dài nhưng chỉ rộng chừng một con đường, và gần như cùng màu với đất bên cạnh. Từ mặt trăng, {2} cả Trái Đất trông không to hơn đồng xu cầm ở đầu cánh tay. Các phi hành gia đến đó thấy mây trắng, biển xanh, đất nâu, chứ không thấy bức tường nào.

Điều lạ là tuổi của câu chuyện. Nó xuất hiện trong sách rất lâu {3} trước khi có người bay vào vũ trụ. Một tranh vui Mĩ in nó năm 1932. Hàng chục năm giáo viên dạy điều đó mà chẳng ai kiểm tra được.

Rồi năm 2003 Dương Lợi Vĩ thành phi hành gia đầu tiên của Trung Quốc. Khi ông về, nhà báo hỏi ông {4} có thấy bức tường không. Ông có thể nói có. Ông nói không. Vài người thất vọng, nhưng không lâu sau sách giáo khoa {5} đã được sửa. Điều ai cũng biết vẫn đáng kiểm tra lại.""")

reading = ("""INTERVIEW WITH A BEEKEEPER
Our reporter Gia Han (8D) talked to Mr. Thach, who has forty boxes of bees in the longan gardens of Hung Yen.

How often are you stung?
Every day. After the first five hundred you stop counting. It still hurts, but you learn that it is usually your own fault. You moved too fast, or you were wearing too much perfume.

What do bees do in winter?
They stay in the box and make a ball around the queen. They shake their muscles to keep her warm, and they take turns: those on the outside slowly move in, and those on the inside move out. Nobody gives orders. I wish my children did the washing-up like that.

Is it true that they dance?
Yes. When a bee has found flowers, she comes home and dances in the dark. The direction of the dance shows the direction of the flowers, and the longer she shakes, the farther away they are. The others touch her to understand. It's a map made of movement.

How much honey does one bee make in her life?
Guess.
A bottle?
About a twelfth of a teaspoon.

Oh.
That's what everybody says. Think of it the next time you leave some in the glass.

What is the biggest problem for you?
Chemicals. If a farmer sprays his trees while they are in flower, I can lose ten boxes in a morning. So I go from house to house and ask the neighbours to spray at night, when the bees are at home. I always take a jar with me. Nobody has ever said no to the jar.""", [
 ask("According to Mr. Thach, why do people get stung?", "They do something wrong.|Bees like fighting.|Bees hate reporters.|The boxes are too small.", "Đọc câu trả lời 1.", "it is usually your own fault.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Theo ông Thạch vì sao người ta bị đốt? – Do mình làm sai."),
 ask("How do bees keep their queen warm?", "By shaking their bodies around her|By making a fire|By covering her with honey|By flying to a warmer place", "Đọc câu trả lời 2.", "make a ball around the queen. They shake their muscles.", ("Bài không nói vậy.", "Bài không nói vậy.", "Chúng ở trong hộp."), "Ong giữ ấm cho chúa thế nào? – Rung cơ thể quanh chúa."),
 ask("What does a long dance mean?", "The flowers are far away.|There are many flowers.|The bee is tired.|The queen is hungry.", "Đọc câu trả lời 3.", "the longer she shakes, the farther away they are.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Điệu nhảy dài nghĩa là gì? – Hoa ở xa."),
 ask("Why does the reporter say “Oh”?", "The amount is surprisingly small.|The honey tastes bad.|A bee has stung her.|The bottle is empty.", "Suy luận.", "Đoán một chai, thật ra một phần mười hai thìa cà phê.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao phóng viên nói “Ồ”? – Lượng mật quá ít."),
 ask("What does Mr. Thach want his neighbours to do?", "Use chemicals only when the bees are inside|Buy more honey|Keep bees, too|Cut down their trees", "Đọc câu trả lời cuối.", "ask the neighbours to spray at night, when the bees are at home.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Ông Thạch muốn hàng xóm làm gì? – Phun thuốc khi ong đã về tổ."),
], """Phỏng vấn người nuôi ong: sự thật về ong, giọng hài hước.""",
"""PHỎNG VẤN NGƯỜI NUÔI ONG
Phóng viên Gia Hân (8D) trò chuyện với ông Thạch, người có bốn mươi thùng ong trong vườn nhãn Hưng Yên.

Ông bị đốt thường xuyên không ạ?
Ngày nào cũng bị. Qua năm trăm lần thì thôi đếm. Vẫn đau, nhưng cháu sẽ hiểu thường là lỗi của mình. Mình cử động nhanh quá, hoặc xức nhiều nước hoa quá.

Mùa đông ong làm gì ạ?
Chúng ở trong thùng, quây thành khối quanh ong chúa. Chúng rung cơ để giữ ấm cho chúa và thay phiên nhau: con ở ngoài dần vào trong, con ở trong ra ngoài. Chẳng ai ra lệnh. Ước gì các con tôi rửa bát được như thế.

Có thật là ong nhảy múa không ạ?
Thật. Khi tìm được hoa, ong về tổ nhảy trong bóng tối. Hướng nhảy chỉ hướng hoa, và rung càng lâu thì hoa càng xa. Những con khác chạm vào để hiểu. Đó là bản đồ bằng chuyển động.

Cả đời một con ong làm được bao nhiêu mật ạ?
Đoán xem.
Một chai ạ?
Khoảng một phần mười hai thìa cà phê.

Ồ.
Ai cũng nói thế. Lần sau bỏ thừa mật trong cốc thì nhớ nhé.

Khó khăn lớn nhất của ông là gì ạ?
Hóa chất. Nếu nhà vườn phun thuốc khi cây đang ra hoa, một buổi sáng tôi có thể mất mười thùng. Nên tôi đi từng nhà nhờ hàng xóm phun ban đêm, khi ong đã về. Lúc nào tôi cũng mang theo một hũ mật. Chưa ai từ chối hũ mật bao giờ.""")

rws = (
 rw("The film about the war was interesting. We saw it last week.", "The film about the war which", "we saw last week was interesting", "Mệnh đề quan hệ which.", "it → which.", "Bộ phim chiến tranh chúng tôi xem tuần trước rất hay."),
 rw("I started learning to cook when I was ten.", "I have", "{learnt|learned|been learning} to cook since I was ten", "have V3 since.", "started when → have been learning since.", "Mình học nấu ăn từ năm mười tuổi."),
 rw("“Where have you put my glasses, Mai?” Grandpa asked.", "Grandpa asked Mai", "where she had put his glasses", "Câu hỏi gián tiếp wh-.", "have you put → she had put.", "Ông hỏi Mai để kính của ông ở đâu."),
 rw("Life in the city is more expensive than life in the country.", "Life in the country", "is cheaper than life in the city || is less expensive than life in the city || {isn't|is not} {as|so} expensive as life in the city", "So sánh trái nghĩa.", "more expensive → cheaper.", "Sống ở quê rẻ hơn ở thành phố."),
 rw("We can't go to the concert because we have no tickets.", "If we", "had tickets, we could go to the concert || had some tickets, we could go to the concert || had tickets, we would {go|be able to go} to the concert", "Điều kiện loại 2.", "can't, have no → had … could.", "Nếu có vé thì chúng mình đã đi nghe hòa nhạc được."),
 """• which. • have learnt since. • asked where. • cheaper than. • Điều kiện loại 2.""")

cues = (
 cu("Many young people / leave / the countryside / find / better jobs.", "Many young people leave the countryside to find better jobs || Many young people have left the countryside to find better jobs || Many young people are leaving the countryside to find better jobs", "to V chỉ mục đích.", "leave … to find.", "Nhiều người trẻ rời quê tìm việc tốt hơn."),
 cu("The kitchen / clean / and / the floor / wash / every day.", "The kitchen is cleaned and the floor is washed every day || The kitchen is cleaned, and the floor washed every day", "Bị động hiện tại đơn.", "is cleaned … is washed.", "Bếp được dọn và sàn được lau mỗi ngày."),
 cu("Would you like / join / us / a trip / the bee farm?", "Would you like to join us on a trip to the bee farm || Would you like to join us for a trip to the bee farm", "would like to V; join sb on a trip.", "to join us on a trip to.", "Bạn muốn đi thăm trại ong cùng chúng mình không?"),
 cu("My father / not / drink / coffee / as much / he / used.", "My father {doesn't|does not} drink as much coffee as he used to || My father {doesn't|does not} drink coffee as much as he used to", "as much as he used to.", "as much coffee as he used to.", "Bố tôi không uống cà phê nhiều như trước."),
 cu("Nobody / know / when / the old bridge / build.", "Nobody knows when the old bridge was built || Nobody knew when the old bridge was built", "Câu hỏi gián tiếp; bị động.", "when the old bridge was built.", "Không ai biết cây cầu cổ được xây khi nào."),
 """• to V mục đích. • is cleaned. • would like to V. • as he used to. • when … was built.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
