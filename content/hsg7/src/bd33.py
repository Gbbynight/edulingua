from kit7 import *

mcq = (
 mc(G, "If they left earlier, they ___ stuck in the traffic every day.", "wouldn't get|won't get|don't get|didn't get", "Điều kiện loại 2: would + V.", "left → wouldn't get.", ("Đi với loại 1.", "Đi với hiện tại.", "Cần would ở mệnh đề chính."), "Nếu đi sớm hơn, họ sẽ không bị kẹt xe mỗi ngày."),
 mc(G, "You really ___ see a doctor. That cut looks very bad.", "must|might|may|can", "must: phải (lời khuyên mạnh).", "really must see.", ("might: có lẽ.", "may: có thể.", "can: có thể."), "Bạn thật sự phải đi khám. Vết cắt trông rất nặng."),
 mc(G, "___ you mind if I borrowed your dictionary for a day?", "Would|Do|Will|Can", "Would you mind if + quá khứ đơn.", "borrowed → Would.", ("Do you mind if + hiện tại.", "Không dùng Will với cấu trúc này.", "Không dùng Can với cấu trúc này."), "Mình mượn từ điển của bạn một ngày có được không?"),
 mc(G, "Hans Christian Andersen, ___ wrote “The Little Mermaid”, was born in Denmark.", "who|that|whom|whose", "Mệnh đề không xác định: who.", ", who wrote.", ("Sau dấu phẩy không dùng that.", "whom là tân ngữ.", "whose + danh từ."), "Hans Christian Andersen, người viết “Nàng tiên cá”, sinh ở Đan Mạch."),
 mc(G, "I love ___ stars, so I often lie on the roof at night.", "watching|watch|watched|watches", "love + V-ing.", "love watching.", ("Cần V-ing hoặc to V.", "Cần V-ing hoặc to V.", "Cần V-ing hoặc to V."), "Tôi thích ngắm sao nên ban đêm hay nằm trên mái nhà."),
 mc(V, "She has been in bed for two days with a bad ___.", "cold|hot|weather|sneeze", "a bad cold: cảm nặng.", "in bed → ốm.", ("hot: nóng.", "weather: thời tiết.", "sneeze: cái hắt hơi."), "Cô ấy nằm trên giường hai ngày vì cảm nặng."),
 mc(V, "Can you ___ me a favour and post this letter?", "do|make|give|take", "do sb a favour: giúp ai.", "do me a favour.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Bạn giúp mình gửi lá thư này được không?"),
 mc(G, "Not until I got home ___ that I had left my bag on the bus.", "did I realise|I realised|I did realise|realised I", "Not until … + đảo ngữ.", "Not until I got home did I realise.", ("Thiếu đảo ngữ.", "Thiếu đảo ngữ.", "Sai cách đảo ngữ."), "Mãi đến khi về nhà tôi mới nhận ra đã để quên túi trên xe buýt."),
 mc(G, "The children are very excited ___ going to the circus.", "about|with|on|for", "excited about + V-ing.", "excited about going.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Bọn trẻ rất háo hức được đi xem xiếc."),
 mc(C, "“I think summer is the best season.” – “___”", "So do I.|So I am.|Neither do I.|I am, too.", "So do I: tôi cũng vậy.", "think → do.", ("Cần trợ động từ do và đảo ngữ.", "Dùng cho câu phủ định.", "Động từ là think, không phải be."), "“Mình nghĩ mùa hè là mùa tuyệt nhất.” – “Mình cũng vậy.”"),
 """• If loại 2. • must: phải. • Would you mind if + quá khứ. • , who …. • love V-ing. • a bad cold. • do sb a favour. • Not until + đảo ngữ. • So do I.""")

verbs = (
 vb("Tuan was made ___ (pay) back the money he had borrowed.", "to pay", "be made + to V.", "was made → to pay.", "Tuấn bị buộc trả lại số tiền đã mượn."),
 vb("My uncle ___ (roll) up the old carpet when he found a gold ring.", "was rolling", "Quá khứ tiếp diễn + when + quá khứ đơn.", "found → was rolling.", "Chú tôi đang cuộn tấm thảm cũ thì tìm thấy chiếc nhẫn vàng."),
 vb("If you ___ (win) the prize, what will you do with the money?", "win", "Điều kiện loại 1: If + hiện tại đơn.", "will → win.", "Nếu đoạt giải, bạn sẽ làm gì với số tiền?"),
 vb("Penguins ___ (not live) at the North Pole.", "{do not|don't} live", "Sự thật → hiện tại đơn.", "Penguins số nhiều → don't live.", "Chim cánh cụt không sống ở Bắc Cực."),
 vb("Listen! The new song ___ (play) on the radio.", "is being played || {is|'s} playing", "Bị động hiện tại tiếp diễn.", "Listen! → is being played.", "Nghe kìa! Bài hát mới đang được phát trên đài."),
 """• be made to V. • was rolling when. • If + hiện tại đơn. • don't live. • is being V3.""")

wfs = (
 fw("Our neighbours are always ___ when we need something. (HELP)", "helpful", "help → helpful: hay giúp đỡ.", "are always + tính từ.", "Hàng xóm luôn giúp đỡ khi chúng tôi cần.", ["helpful|ˈhelpfl|hay giúp đỡ"]),
 fw("The ___ of the airport will create thousands of jobs. (CONSTRUCT)", "construction", "construct → construction: việc xây dựng.", "The + danh từ + of.", "Việc xây sân bay sẽ tạo hàng nghìn việc làm.", ["construction|kənˈstrʌkʃn|việc xây dựng"]),
 fw("He spoke so ___ that nobody could follow him. (FAST)", "fast", "fast vừa là tính từ vừa là trạng từ.", "spoke + trạng từ; không có fastly.", "Anh ấy nói nhanh đến mức không ai theo kịp.", ["fast|fɑːst|nhanh"]),
 fw("My sister wants to be a ___ and write for a newspaper. (JOURNAL)", "journalist", "journal → journalist: nhà báo.", "a + danh từ chỉ người.", "Chị tôi muốn làm nhà báo và viết cho tờ báo.", ["journalist|ˈdʒɜːnəlɪst|nhà báo"]),
 fw("The museum has a ___ of toys from many countries. (VARIOUS)", "variety", "various → variety: sự đa dạng.", "a variety of: nhiều loại.", "Bảo tàng có nhiều loại đồ chơi từ nhiều nước.", ["variety|vəˈraɪəti|sự đa dạng"]),
 """• helpful. • construction. • fast (adj/adv). • journalist. • various → variety.""")

errors = (
 fix("The cat has hurt [it's] paw.", "its", "its: của nó; it's = it is/has.", "it's → its.", "Con mèo bị đau chân."),
 fix("My grandmother is [seventy-years-old].", "seventy years old", "Tuổi sau be: không gạch nối.", "is seventy years old.", "Bà tôi bảy mươi tuổi."),
 fix("I didn't know that the shop [closes] at five yesterday.", "closed|had closed", "Sự hòa hợp thì với didn't know.", "closes → closed.", "Tôi không biết hôm qua cửa hàng đóng cửa lúc năm giờ."),
 fix("Hardly anyone in my class [don't like] pizza.", "likes", "Hardly anyone đã mang nghĩa phủ định; động từ số ít.", "→ likes.", "Hầu như không ai trong lớp tôi thích pizza."),
 fix("It was a [three-hours] journey.", "three-hour", "Danh từ ghép làm tính từ: không có s.", "three-hours → three-hour.", "Đó là chuyến đi ba tiếng."),
 """• its paw. • seventy years old. • hòa hợp thì. • Hardly anyone likes. • a three-hour journey.""")

preps = (
 pp("We usually go to my grandparents' house ___ Christmas Eve.", "on", "on + ngày cụ thể.", "on Christmas Eve.", "Chúng tôi thường đến nhà ông bà vào đêm Giáng sinh."),
 pp("The horse jumped ___ the fence and ran away.", "over", "over: qua (phía trên).", "jumped over the fence.", "Con ngựa nhảy qua hàng rào và chạy mất."),
 pp("This road leads ___ the old market.", "to", "lead to: dẫn đến.", "leads + to.", "Con đường này dẫn đến khu chợ cũ."),
 pp("What's the matter ___ your bicycle?", "with", "What's the matter with …?: có vấn đề gì.", "matter + with.", "Xe đạp của bạn bị làm sao thế?"),
 pp("Mr. Loc is responsible ___ the school garden.", "for", "responsible for: chịu trách nhiệm.", "responsible + for.", "Thầy Lộc phụ trách vườn trường."),
 """• on Christmas Eve • jump over • lead to • What's the matter with • responsible for""")

cl = ("""When we hear the word “desert”, most of us think of sand and camels. But a desert is simply a place {1} it hardly ever rains. The largest one on earth is not in Africa. It is Antarctica, which is covered with ice!

Life in a hot desert is hard, but many animals have learnt to live there. The fennec fox has enormous ears that help it {2} stay cool. Some beetles stand on their heads in the morning fog and let drops of water {3} down their backs into their mouths. A camel can go for two weeks {4} drinking, and then drink a hundred litres in ten minutes. By the way, there is no water in its hump. It is full of fat, which gives the animal {5} when food is hard to find.""", [
 ("where", "where thay cho nơi chốn.", "a place where it hardly ever rains."),
 ("to", "help sb to V.", "help it to stay cool."),
 ("run|roll|fall|slide|drip|flow|trickle|go", "let + O + V.", "let drops of water run down."),
 ("without", "without + V-ing.", "hai tuần không uống nước."),
 ("energy|strength|power", "give energy: cung cấp năng lượng.", "Mỡ cho năng lượng khi thiếu thức ăn."),
], """• a place where. • help sb to V. • let sth V. • without V-ing. • energy.""",
"""Khi nghe từ “sa mạc”, hầu hết chúng ta nghĩ đến cát và lạc đà. Nhưng sa mạc chỉ đơn giản là nơi {1} mà hầu như không bao giờ mưa. Sa mạc lớn nhất trái đất không ở châu Phi. Đó là Nam Cực, nơi phủ đầy băng!

Cuộc sống ở sa mạc nóng rất khắc nghiệt, nhưng nhiều loài vật đã học được cách sống ở đó. Cáo fennec có đôi tai khổng lồ giúp nó {2} giữ mát. Một số loài bọ cánh cứng chổng ngược, đầu chúc xuống đất trong sương sớm và để giọt nước {3} chảy dọc lưng vào miệng. Lạc đà có thể đi hai tuần {4} mà không uống nước, rồi uống một trăm lít trong mười phút. Nhân tiện, trong bướu lạc đà không có nước. Nó chứa đầy mỡ, cho con vật {5} năng lượng khi khó tìm thức ăn.""")

reading = ("""Should students wear uniforms? We asked four people.

Mrs. Huong, parent: “I have three children, and uniforms save me time and money. In the morning nobody asks, ‘Mum, what shall I wear?’ Two white shirts and one pair of trousers are enough.”

Dat, 14: “I don't mind the uniform in autumn, but in June it is far too hot. The trousers are made of thick cloth. If the school wants us to wear it, somebody should ask us about the design.”

Mr. Kien, teacher: “On school trips I can count my students quickly because they look the same. More important, you cannot tell who is rich and who is poor. I grew up in a school without uniforms, and I remember how it felt to have only one sweater.”

Yen, 12: “I like clothes and I like drawing them. I think it would be fun to have one free day a week. We could wear what we want on Fridays. People would learn something about each other.”

Our school has decided to try Yen's idea for one term. Dat's idea is being discussed, too: students can send in their drawings for a lighter summer uniform until the end of March.""", [
 ask("Why does Mrs. Huong like uniforms?", "They make mornings easier.|They look fashionable.|They keep her children warm.|She makes them herself.", "Đọc lời bà Hương.", "uniforms save me time and money.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao bà Hương thích đồng phục? – Buổi sáng dễ dàng hơn."),
 ask("What is Dat's problem with the uniform?", "It is uncomfortable in summer.|It is too expensive.|It is an ugly colour.|It is too thin for winter.", "Đọc lời Đạt.", "in June it is far too hot … thick cloth.", ("Bài không nói vậy.", "Bài không nói vậy.", "Vải dày, không mỏng."), "Đạt gặp vấn đề gì với đồng phục? – Mặc mùa hè không thoải mái."),
 ask("What did Mr. Kien probably feel when he was a student?", "Embarrassed about having few clothes|Proud of his uniform|Happy to be different|Bored with his lessons", "Tìm only one sweater.", "I remember how it felt to have only one sweater.", ("Trường thầy không có đồng phục.", "Bài không gợi ý vậy.", "Bài không nói vậy."), "Hồi đi học thầy Kiên có lẽ thấy thế nào? – Ngại vì ít quần áo."),
 ask("What will happen on Fridays this term?", "Students can wear their own clothes.|Students must wear summer uniforms.|There will be no lessons.|There will be a drawing competition.", "Ý của Yến được thử.", "We could wear what we want on Fridays.", ("Đồng phục hè đang được bàn.", "Bài không nói vậy.", "Gửi bản vẽ là ý của Đạt."), "Thứ Sáu học kì này có gì? – Học sinh được mặc đồ của mình."),
 ask("What can students do until the end of March?", "Suggest a new design|Buy a new uniform|Choose a new teacher|Vote for Yen", "Đọc câu cuối.", "students can send in their drawings.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Đến cuối tháng Ba học sinh có thể làm gì? – Đề xuất mẫu mới."),
], """Bài đọc nêu bốn ý kiến về đồng phục học sinh.""",
"""Học sinh có nên mặc đồng phục không? Chúng tôi hỏi bốn người.

Bà Hương, phụ huynh: “Tôi có ba con, và đồng phục giúp tôi tiết kiệm thời gian và tiền. Buổi sáng không ai hỏi: ‘Mẹ ơi, con mặc gì?’ Hai áo sơ mi trắng và một chiếc quần là đủ.”

Đạt, 14 tuổi: “Mùa thu em không ngại mặc đồng phục, nhưng tháng Sáu thì quá nóng. Quần may bằng vải dày. Nếu trường muốn chúng em mặc, nên có người hỏi ý kiến chúng em về kiểu dáng.”

Thầy Kiên, giáo viên: “Khi đi tham quan tôi đếm học sinh rất nhanh vì các em trông giống nhau. Quan trọng hơn, bạn không thể biết ai giàu ai nghèo. Tôi lớn lên ở ngôi trường không có đồng phục, và tôi nhớ cảm giác chỉ có một chiếc áo len.”

Yến, 12 tuổi: “Em thích quần áo và thích vẽ chúng. Em nghĩ mỗi tuần có một ngày tự do sẽ rất vui. Chúng em có thể mặc đồ mình thích vào thứ Sáu. Mọi người sẽ hiểu nhau hơn.”

Trường chúng tôi quyết định thử ý tưởng của Yến một học kì. Ý tưởng của Đạt cũng đang được bàn: học sinh có thể gửi bản vẽ đồng phục hè mỏng nhẹ hơn đến hết tháng Ba.""")

rws = (
 rw("Hardly had she closed the door when the baby woke up.", "No sooner", "had she closed the door than the baby woke up", "Hardly … when = No sooner … than.", "→ No sooner had she closed … than.", "Cô ấy vừa đóng cửa thì em bé thức giấc."),
 rw("I have never tasted better coffee than this.", "This is", "the best coffee {|that }I have ever tasted || the best coffee {|that }I've ever tasted", "never … better than = the best … ever.", "→ the best coffee I have ever tasted.", "Đây là cà phê ngon nhất tôi từng nếm."),
 rw("He didn't tell me the truth. He didn't tell my parents the truth, either.", "He told", "neither me nor my parents the truth || neither my parents nor me the truth", "neither … nor ….", "Hai câu phủ định → neither … nor.", "Cậu ấy không nói sự thật với cả tôi lẫn bố mẹ."),
 rw("They were repairing the road when I drove past.", "The road", "was being repaired when I drove past", "Bị động quá khứ tiếp diễn: was being V3.", "were repairing → was being repaired.", "Con đường đang được sửa khi tôi lái xe qua."),
 rw("“You must not touch the paintings,” the guard said to them.", "The guard told", "them not to touch the paintings || them {that |}they {must not|mustn't} touch the paintings", "must not → told sb not to V.", "→ told them not to touch.", "Bảo vệ bảo họ không được chạm vào tranh."),
 """• No sooner … than. • the best … ever. • neither … nor. • was being V3. • told sb not to V.""")

cues = (
 cu("There / be / no / milk / left / the fridge.", "There is no milk left in the fridge || There was no milk left in the fridge", "There is no … left: không còn.", "no milk left in the fridge.", "Trong tủ lạnh không còn sữa."),
 cu("My house / build / fifty years ago / my grandfather.", "My house was built fifty years ago by my grandfather || My house was built by my grandfather fifty years ago", "Bị động quá khứ đơn.", "was built … ago by.", "Nhà tôi được ông xây cách đây năm mươi năm."),
 cu("I / prefer / go / by train / go / by plane.", "I prefer going by train to going by plane || I prefer to go by train rather than {go|to go} by plane", "prefer V-ing to V-ing.", "prefer going … to going.", "Tôi thích đi tàu hơn đi máy bay."),
 cu("The girl / wear / a red hat / be / my sister.", "The girl wearing a red hat is my sister || The girl {who|that} {is wearing|wears} a red hat is my sister", "V-ing rút gọn mệnh đề quan hệ.", "The girl wearing.", "Cô gái đội mũ đỏ là chị tôi."),
 cu("Why / not / we / organise / a farewell party / our teacher?", "Why don't we organise a farewell party for our teacher", "Why don't we + V?: gợi ý.", "organise … for our teacher.", "Sao chúng ta không tổ chức tiệc chia tay cho thầy nhỉ?"),
 """• no … left. • was built by. • prefer V-ing to V-ing. • the girl wearing. • Why don't we V?""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
