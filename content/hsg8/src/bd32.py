from kit8 import *

mcq = (
 mc(V, "This restaurant is ___ for its seafood. People come from other provinces to eat here.", "famous|popularity|fame|interested", "famous for: nổi tiếng về.", "is famous for.", ("Danh từ.", "Danh từ.", "interested in."), "Nhà hàng này nổi tiếng về hải sản. Người tỉnh khác cũng đến ăn."),
 mc(G, "It was foolish of him to drive so fast. He ___ more slowly.", "should have driven|should drive|must have driven|would drive", "should have V3: đáng lẽ nên.", "was → should have driven.", ("Hiện tại.", "Suy đoán.", "Sai nghĩa."), "Anh ta thật dại khi lái nhanh thế. Đáng lẽ phải lái chậm hơn."),
 mc(G, "We suggested that the old swing ___ before someone gets hurt.", "be repaired|repairs|is repairing|to repair", "suggest that + S + (should) V.", "Bị động: be repaired.", ("Chủ động.", "Sai cấu trúc.", "Sai cấu trúc."), "Chúng tôi đề nghị sửa chiếc xích đu cũ trước khi có người bị thương."),
 mc(G, "“Why didn't you ask me to come?” – “Sorry. I wish I ___.”", "had|have|did|would", "wish + had (V3): tiếc quá khứ.", "didn't ask → I wish I had (asked).", ("Hiện tại.", "Không khớp thì hoàn thành giả định.", "would: tương lai."), "“Sao bạn không rủ mình?” – “Xin lỗi. Ước gì mình đã rủ.”"),
 mc(G, "We stopped at a small café near the beach to ___.", "have lunch|have a lunch|have the lunch|having lunch", "have lunch: không mạo từ.", "Bữa ăn nói chung → không mạo từ.", ("Thừa a.", "Thừa the.", "to + V nguyên thể."), "Chúng tôi dừng ở quán nhỏ gần biển để ăn trưa."),
 mc(V, "While I was tidying the attic, I ___ my grandfather's old letters.", "came across|came round|came off|came down", "come across: tình cờ thấy.", "tình cờ thấy thư cũ.", ("come round: ghé thăm.", "come off: bong ra.", "come down: hạ xuống."), "Khi dọn gác xép, mình tình cờ thấy thư cũ của ông."),
 mc(G, "I've lost my key, so I can't ___ my flat.", "get into|get off|get on|get up", "get into: vào.", "vào căn hộ.", ("get off: xuống xe.", "get on: lên xe.", "get up: thức dậy."), "Mình mất chìa khóa nên không vào được nhà."),
 mc(G, "He won the prize for ___ best photograph of the year.", "the|a|an|–", "the + so sánh nhất.", "the best photograph.", ("Sai mạo từ.", "Sai mạo từ.", "Cần the."), "Anh ấy đoạt giải ảnh đẹp nhất năm."),
 mc(G, "A lot of people are waiting outside, ___?", "aren't they|isn't it|are they|don't they", "A lot of people are → aren't they.", "Chủ ngữ số nhiều.", ("Sai chủ ngữ.", "Phần đuôi phải phủ định.", "Dùng be."), "Nhiều người đang đợi bên ngoài, phải không?"),
 mc(C, "“I'm taking my driving test again tomorrow.” – “___”", "I'll keep my fingers crossed for you.|That was a pity.|Not at all.|It's my pleasure.", "Chúc may mắn: keep one's fingers crossed.", "Chúc trước kì thi.", ("Nói về việc đã qua.", "Đáp lời cảm ơn.", "Đáp lời cảm ơn."), "“Mai mình thi lại bằng lái.” – “Mình cầu may cho bạn.”"),
 """• famous for. • should have V3. • suggest that sth be V3. • I wish I had. • have lunch. • come across. • get into. • the + so sánh nhất. • fingers crossed.""")

verbs = (
 vb("If you ___ (take) your doctor's advice last month, you wouldn't be ill now.", "had taken", "Điều kiện hỗn hợp: if + had V3.", "last month … now → had taken.", "Nếu tháng trước bạn nghe lời bác sĩ thì giờ đã không ốm."),
 vb("He refused to admit that he ___ (steal) the bicycle.", "had stolen || stole", "Trước quá khứ → had V3.", "refused … had stolen.", "Anh ta không chịu nhận đã lấy trộm xe đạp."),
 vb("I could tell from her face that something terrible ___ (happen).", "had happened", "Xảy ra trước → had V3.", "had happened.", "Nhìn mặt cô ấy tôi biết chuyện khủng khiếp đã xảy ra."),
 vb("We're having a rest now, but this evening we ___ (go) to a concert. I've got the tickets.", "are going || 're going || are going to go || 're going to go", "Kế hoạch đã sắp xếp → hiện tại tiếp diễn.", "I've got the tickets → are going.", "Giờ chúng tôi đang nghỉ, tối nay sẽ đi nghe hòa nhạc. Có vé rồi."),
 vb("I'd rather you ___ (come) on Friday than on Thursday.", "came", "I'd rather sb + quá khứ đơn.", "would rather you came.", "Mình muốn bạn đến thứ Sáu hơn là thứ Năm."),
 """• Điều kiện hỗn hợp. • had stolen. • had happened. • are going (kế hoạch). • I'd rather you came.""")

wfs = (
 fw("My cousin is a third-year ___ student. She wants to work in a hospital. (MEDICINE)", "medical", "medicine → medical: thuộc y khoa.", "Tính từ trước student.", "Chị họ tôi là sinh viên y năm thứ ba. Chị muốn làm ở bệnh viện.", ["medical|ˈmedɪkl|thuộc y khoa"]),
 fw("She is a very ___ young tennis player. She may be a champion one day. (PROMISE)", "promising", "promise → promising: đầy triển vọng.", "very + tính từ.", "Cô ấy là tay vợt trẻ đầy triển vọng. Có thể một ngày sẽ vô địch.", ["promising|ˈprɒmɪsɪŋ|triển vọng"]),
 fw("When the lights went out, he ___ reached for his torch. (INSTANT)", "instantly", "instant → instantly: ngay lập tức.", "Trạng từ bổ nghĩa cho reached.", "Khi đèn tắt, anh ấy lập tức với lấy đèn pin.", ["instantly|ˈɪnstəntli|ngay lập tức"]),
 fw("Nobody doubts her ___ to lead the team. (ABLE)", "ability", "able → ability: khả năng.", "her + danh từ + to V.", "Không ai nghi ngờ khả năng dẫn dắt đội của cô ấy.", ["ability|əˈbɪləti|khả năng"]),
 fw("After eleven attempts, our robot finally ___ in climbing the stairs. (SUCCESS)", "succeeded", "success → succeed in: thành công.", "Động từ quá khứ + in.", "Sau mười một lần thử, rô-bốt của chúng tôi cuối cùng cũng leo được cầu thang.", ["succeed|səkˈsiːd|thành công"]),
 """• medical. • promising. • instantly. • ability. • succeeded in.""")

errors = (
 fix("Have you seen the new [advertise] for that shampoo?", "advertisement|advert|ad", "the new + danh từ.", "advertise → advertisement.", "Bạn xem quảng cáo mới của loại dầu gội đó chưa?"),
 fix("He offered [carrying] my suitcase for me.", "to carry", "offer + to V.", "carrying → to carry.", "Anh ấy đề nghị xách va li giúp tôi."),
 fix("My aunt [lives] in that house since 1989.", "has lived|has been living", "since → hiện tại hoàn thành.", "lives → has lived.", "Dì tôi sống ở ngôi nhà đó từ 1989."),
 fix("When we [will get] to the hotel, we'll have a shower.", "get", "Sau when không dùng will.", "will get → get.", "Khi đến khách sạn chúng tôi sẽ tắm."),
 fix("The exam made all the students [to feel] worried.", "feel", "make sb V.", "to feel → feel.", "Kì thi làm mọi học sinh lo lắng."),
 """• advertisement. • offer to V. • has lived since. • when + hiện tại. • make sb V.""")

preps = (
 pp("The concert begins ___ half past eight.", "at", "at + giờ.", "at half past eight.", "Buổi hòa nhạc bắt đầu lúc tám rưỡi."),
 pp("My brother got a new bike ___ the age of ten.", "at", "at the age of: năm … tuổi.", "at the age of.", "Anh tôi có xe đạp mới năm mười tuổi."),
 pp("He was fined ___ driving without a helmet.", "for", "fine sb for V-ing: phạt vì.", "fined + for.", "Anh ấy bị phạt vì đi xe không đội mũ bảo hiểm."),
 pp("She was so tired that she fell asleep ___ the middle of the film.", "in", "in the middle of: giữa.", "in the middle of.", "Cô ấy mệt đến mức ngủ quên giữa phim."),
 pp("In accordance ___ the rules, the team had to leave the competition.", "with", "in accordance with: theo.", "accordance + with.", "Theo luật, đội phải rời cuộc thi."),
 """• at + giờ. • at the age of. • fined for. • in the middle of. • in accordance with.""")

cl = ("""A famous boxer once went to a restaurant for dinner. He hung his new coat near the door, but he was worried that somebody {1} take it. So he wrote a note and pinned it to the coat: “This coat belongs to the strongest man in the city. I will be back in half {2} hour.”

He enjoyed his soup and ate a large steak. When he returned to the door, the coat had {3}. In its place there was another note. “Your coat is now with the fastest runner in the city,” it said. “He will not be back at {4}.”

My grandfather used to tell this story at weddings, and he always finished it in the same way. “There are many kinds of strength,” he said, “and somebody else is always better than you at one of {5}.” Then he looked for his own coat and counted his buttons.""", [
 ("would|might|could", "Lùi thì: would/might.", "was worried that somebody would take."),
 ("an", "half an hour: nửa tiếng.", "half an hour."),
 ("gone|disappeared|vanished", "had gone: đã biến mất.", "the coat had gone."),
 ("all", "not at all: không chút nào.", "will not be back at all."),
 ("them|these|those", "one of them.", "one of them (kinds)."),
], """• would/might. • half an hour. • had gone. • not … at all. • one of them.""",
"""Một võ sĩ nổi tiếng nọ đến nhà hàng ăn tối. Anh treo áo khoác mới gần cửa nhưng lo có người {1} sẽ lấy mất. Anh bèn viết mẩu giấy ghim lên áo: “Chiếc áo này là của người khỏe nhất thành phố. Nửa {2} tiếng nữa tôi quay lại.”

Anh thưởng thức món súp và ăn miếng bít tết lớn. Khi quay lại cửa, chiếc áo đã {3} biến mất. Thay vào đó là một mẩu giấy khác. “Áo của anh giờ ở với người chạy nhanh nhất thành phố,” giấy viết. “Anh ta sẽ không quay lại {4} đâu.”

Ông tôi hay kể chuyện này ở đám cưới, và lúc nào cũng kết thúc như nhau. “Có nhiều kiểu mạnh,” ông nói, “và luôn có người hơn mình ở một trong {5} những kiểu đó.” Rồi ông đi tìm áo khoác của mình và đếm cúc áo.""")

reading = ("""If you look at a photograph from the nineteenth century, you will hardly ever see a smile. Were people sadder in those days?

One explanation is time. The first cameras in the 1840s needed several minutes to take a picture, and nobody can hold a smile for so long. But by 1900 a photograph took less than a second, and the faces were still serious. There must be another reason.

Some historians say that teeth were the problem. Before modern dentists many people had bad ones, and they kept their mouths shut. That may be part of the truth. The best answer, however, seems to be habit. For centuries only rich people had their portraits painted, and in a painting a wide smile was a sign of a fool or a drunk. When ordinary families went to the photographer, often only once in their lives, they wanted to look like the people in the paintings. In the old days British photographers did not ask for “cheese”. They told people to say “prunes”, which makes the mouth small.

Then Kodak started to sell cheap cameras. The company didn't sell machines, it sold happiness: its advertisements showed laughing families on beaches and at birthday parties. People began to take pictures of the good moments instead of the solemn ones, and slowly the face for the camera changed.

So don't feel sorry for your great-grandparents. As soon as the photographer had packed up his things, they probably laughed as loudly as you do.""", [
 ask("Why isn't “time” the full explanation?", "People were still serious when cameras became fast.|Nobody had a watch.|Photographs always took minutes.|People smiled in the 1840s.", "Đọc đoạn 2.", "by 1900 a photograph took less than a second, and the faces were still serious.", ("Bài không nói vậy.", "Năm 1900 đã nhanh.", "Trái ý."), "Vì sao “thời gian” chưa đủ giải thích? – Máy nhanh rồi người ta vẫn nghiêm."),
 ask("What did a wide smile mean in old paintings?", "The person was foolish.|The person was rich.|The person was healthy.|The person was young.", "Đọc đoạn 3.", "a wide smile was a sign of a fool or a drunk.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Cười rộng trong tranh cổ nghĩa là gì? – Kẻ ngốc."),
 ask("Why did photographers tell people to say “prunes”?", "To keep their mouths small|To make them laugh|To check their teeth|To make them hungry", "Đọc cuối đoạn 3.", "“prunes”, which makes the mouth small.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao bảo người ta nói “prunes”? – Để miệng nhỏ lại."),
 ask("What does “it sold happiness” mean?", "Its advertisements connected photos with good times.|Its cameras were free.|It paid people to smile.|It opened parks on beaches.", "Hiểu câu.", "its advertisements showed laughing families.", ("Máy rẻ chứ không miễn phí.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu đó nghĩa là gì? – Quảng cáo gắn ảnh với khoảnh khắc vui."),
 ask("What does the writer think about people a hundred years ago?", "They were not sadder than we are.|They never laughed.|They hated cameras.|They were all rich.", "Đọc đoạn cuối.", "they probably laughed as loudly as you do.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Tác giả nghĩ gì về người trăm năm trước? – Họ không buồn hơn ta."),
], """Vì sao ảnh xưa không cười: các giả thuyết và lí do chính.""",
"""Nếu xem một bức ảnh từ thế kỉ mười chín, bạn hầu như không thấy nụ cười nào. Người ngày đó buồn hơn sao?

Một cách giải thích là thời gian. Máy ảnh đầu tiên những năm 1840 cần vài phút để chụp, và không ai giữ nụ cười lâu thế. Nhưng đến năm 1900 chụp ảnh chỉ mất chưa đến một giây mà mặt người vẫn nghiêm. Hẳn phải có lí do khác.

Vài nhà sử học nói vấn đề là hàm răng. Trước khi có nha sĩ hiện đại, nhiều người răng xấu nên ngậm miệng. Có thể đúng một phần. Nhưng câu trả lời hợp lí nhất có lẽ là thói quen. Hàng thế kỉ chỉ người giàu mới được vẽ chân dung, và trong tranh, cười rộng là dấu hiệu của kẻ ngốc hay say rượu. Khi gia đình bình thường đến tiệm ảnh, thường chỉ một lần trong đời, họ muốn trông giống người trong tranh. Ngày xưa thợ ảnh Anh không bảo nói “cheese”. Họ bảo nói “prunes”, từ làm miệng nhỏ lại.

Rồi Kodak bắt đầu bán máy ảnh rẻ. Công ti không bán máy, mà bán hạnh phúc: quảng cáo là những gia đình cười đùa trên bãi biển và tiệc sinh nhật. Người ta bắt đầu chụp những lúc vui thay vì lúc trang nghiêm, và gương mặt trước ống kính dần thay đổi.

Vậy đừng thương cho các cụ của bạn. Ngay khi thợ ảnh thu dọn đồ xong, có lẽ các cụ cười to chẳng kém gì bạn.""")

rws = (
 rw("Our next-door neighbour is really unfriendly.", "The man who", "lives next door is really unfriendly || lives next door to {us|me} is really unfriendly", "Mệnh đề quan hệ who.", "next-door neighbour → who lives next door.", "Người đàn ông nhà bên rất khó gần."),
 rw("I haven't seen my uncle for ten years.", "It's ten", "years since I (last) saw my uncle", "It's … since + quá khứ đơn.", "haven't seen for → It's … since I saw.", "Đã mười năm mình chưa gặp chú."),
 rw("“I'll carry your bag for you, Jane,” said John.", "John offered", "to carry Jane's bag (for her)", "offer + to V.", "I'll carry → offered to carry.", "John đề nghị xách túi giúp Jane."),
 rw("Because I missed the bus this morning, I was late.", "If I hadn't", "missed the bus this morning, I {wouldn't|would not} have been late", "Điều kiện loại 3.", "→ hadn't missed … wouldn't have been.", "Nếu sáng nay không lỡ xe buýt thì mình đã không muộn."),
 rw("The exam worried me.", "The exam made", "me (feel) worried || me worry", "make sb + adj / V.", "worried me → made me worried.", "Kì thi làm mình lo lắng."),
 """• who lives next door. • It's … since. • offer to V. • Điều kiện loại 3. • make sb feel.""")

cues = (
 cu("When / I / be / ten, / I / always / go / school / my best friend.", "When I was ten, I always went to school with my best friend", "Thói quen quá khứ → quá khứ đơn.", "was ten … always went.", "Năm mười tuổi tôi luôn đi học cùng bạn thân."),
 cu("She / regret / not / say / goodbye / her friends.", "She {regrets|regretted} not saying goodbye to her friends || She {regrets|regretted} not having said goodbye to her friends", "regret + not V-ing.", "regrets not saying.", "Cô ấy tiếc vì không chào tạm biệt bạn bè."),
 cu("I / really / wish / I / invite / Minh / my party / last week.", "I really wish I had invited Minh to my party last week", "wish + had V3.", "last week → had invited.", "Mình rất tiếc tuần trước không mời Minh dự tiệc."),
 cu("Tomorrow / we / hire / bikes / and / ride / round / the lake.", "Tomorrow we will hire bikes and ride round the lake || Tomorrow we are going to hire bikes and ride round the lake || Tomorrow we'll hire bikes and ride round the lake", "will / be going to; động từ song song.", "will hire … and ride.", "Ngày mai chúng tôi sẽ thuê xe đạp dạo quanh hồ."),
 cu("Which / shop / you / buy / that lovely jacket / from?", "Which shop did you buy that lovely jacket from", "Which + N + did … from?", "did you buy … from.", "Bạn mua chiếc áo khoác đẹp đó ở cửa hàng nào?"),
 """• always went. • regret not V-ing. • wish + had V3. • will hire and ride. • Which … from?""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
