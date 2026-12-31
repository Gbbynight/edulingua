from kit8 import *

mcq = (
 mc(G, "“Do you mind if I open the window?” – “I'd rather you ___. It's cold.”", "didn't|don't|won't|not", "I'd rather sb + quá khứ đơn.", "I'd rather you didn't.", ("Cần quá khứ.", "Cần quá khứ.", "Thiếu trợ động từ."), "“Mình mở cửa sổ nhé?” – “Đừng thì hơn. Lạnh lắm.”"),
 mc(G, "The film was ___ exciting that nobody noticed the time.", "so|such|too|very", "so + adj + that.", "so exciting that.", ("such + danh từ.", "too … to.", "very không đi với that."), "Phim hấp dẫn đến mức không ai để ý thời gian."),
 mc(G, "“I hear you've bought a new house.” – “Yes, we ___ next week.”", "are moving in|move in|moved in|have moved in", "Kế hoạch đã định → hiện tại tiếp diễn.", "next week → are moving in.", ("Không phải lịch trình cố định.", "Sai thì.", "Sai thì."), "“Nghe nói nhà bạn mua nhà mới.” – “Ừ, tuần sau chuyển vào.”"),
 mc(G, "Petrol is becoming ___ these days.", "more and more expensive|more expensive and expensive|the more expensive|expensive and expensive", "more and more + tính từ dài.", "more and more expensive.", ("Sai cấu trúc.", "Thừa the.", "Thiếu more."), "Dạo này xăng ngày càng đắt."),
 mc(V, "Tuan's parents died when he was three, so he grew up in an ___.", "orphanage|office|apartment for|army", "orphanage: trại trẻ mồ côi.", "Bố mẹ mất → orphanage.", ("office: văn phòng.", "Thừa for.", "army: quân đội."), "Bố mẹ Tuấn mất khi cậu ba tuổi nên cậu lớn lên ở trại trẻ mồ côi."),
 mc(G, "How long is it ___ you two became close friends?", "since|when|for|ago", "How long is it since + quá khứ đơn.", "How long is it since.", ("Không đi với How long is it.", "for + khoảng thời gian.", "ago đứng cuối."), "Hai bạn thành bạn thân bao lâu rồi?"),
 mc(G, "My brother can drive, ___ he hasn't got a licence yet.", "but|so|because|or", "but: nhưng.", "Đối lập → but.", ("so: nên.", "because: vì.", "or: hoặc."), "Anh tôi biết lái xe nhưng chưa có bằng."),
 mc(V, "Steam the fish ___ about fifteen minutes and serve it with ginger.", "for|since|during|until", "for + khoảng thời gian.", "for fifteen minutes.", ("since + mốc.", "during + danh từ sự kiện.", "until + mốc."), "Hấp cá khoảng mười lăm phút rồi dọn với gừng."),
 mc(G, "Football is played all over the world, but baseball is ___ popular in Vietnam.", "less|fewer|least|little", "less + tính từ: kém hơn.", "less popular (than football).", ("fewer + N đếm được.", "the least.", "Sai cấu trúc."), "Bóng đá được chơi khắp thế giới, còn bóng chày kém phổ biến hơn ở Việt Nam."),
 mc(C, "“Hello. Could I speak to Nga, please?” – “___”", "Speaking.|I'm speaking to you.|Yes, she can speak.|Who are you?", "Điện thoại: Speaking = tôi nghe đây.", "Nga đang nghe máy.", ("Không dùng.", "Không hợp nghĩa.", "Bất lịch sự."), "“A lô. Cho mình gặp Nga với.” – “Nga nghe đây.”"),
 """• I'd rather you didn't. • so … that. • are moving in. • more and more. • orphanage. • How long is it since. • but. • for + khoảng thời gian. • less popular. • Speaking.""")

verbs = (
 vb("What time ___ (the film / begin) this evening, at 7.30 or 8.00?", "does the film begin || will the film begin", "Lịch chiếu → hiện tại đơn.", "does the film begin.", "Tối nay phim bắt đầu lúc mấy giờ, 7.30 hay 8.00?"),
 vb("Mai ___ (telephone) you as soon as she comes back.", "will telephone || 'll telephone", "Mệnh đề chính → will.", "as soon as she comes → will telephone.", "Mai sẽ gọi cho bạn ngay khi về."),
 vb("My mother is too tired ___ (cook) tonight.", "to cook", "too + adj + to V.", "too tired to cook.", "Tối nay mẹ mệt quá không nấu ăn được."),
 vb("The pens ___ (produce) by that small company are cheap and good.", "produced", "Rút gọn bị động: V3.", "pens produced by.", "Bút do công ti nhỏ đó sản xuất vừa rẻ vừa tốt."),
 vb("We ___ (know) each other for a long time, so she tells me everything.", "have known || 've known", "for a long time → hiện tại hoàn thành.", "have known.", "Chúng mình quen nhau lâu rồi nên chuyện gì bạn ấy cũng kể."),
 """• lịch chiếu: hiện tại đơn. • will telephone. • too … to. • V3 rút gọn. • have known for.""")

wfs = (
 fw("Bell found a way of sending human ___ over a long distance. (SPEAK)", "speech", "speak → speech: lời nói.", "human + danh từ.", "Bell tìm ra cách truyền tiếng nói con người đi xa.", ["speech|spiːtʃ|lời nói"]),
 fw("In the story the tiger wanted to see the farmer's ___. (WISE)", "wisdom", "wise → wisdom: trí khôn.", "'s + danh từ.", "Trong truyện, con hổ muốn xem trí khôn của bác nông dân.", ["wisdom|ˈwɪzdəm|trí khôn"]),
 fw("Scouting is now popular ___. (WORLD)", "worldwide", "world → worldwide: trên toàn thế giới.", "popular + trạng từ.", "Hướng đạo nay phổ biến khắp thế giới.", ["worldwide|ˌwɜːldˈwaɪd|toàn thế giới"]),
 fw("The scouts do a lot of ___ work in hospitals. (VOLUNTEER)", "voluntary|volunteer", "volunteer → voluntary: tình nguyện.", "Tính từ trước work.", "Các hướng đạo sinh làm nhiều việc tình nguyện ở bệnh viện.", ["voluntary|ˈvɒləntri|tình nguyện"]),
 fw("My aunt plays the guitar ___. (BEAUTY)", "beautifully", "beauty → beautifully: hay.", "plays + trạng từ.", "Dì tôi chơi ghi-ta rất hay.", ["beautifully|ˈbjuːtɪfli|một cách đẹp đẽ"]),
 """• speech. • wisdom. • worldwide. • voluntary. • beautifully.""")

errors = (
 fix("The Eiffel Tower is one of the tallest [building] in Paris.", "buildings", "one of the + N số nhiều.", "building → buildings.", "Tháp Eiffel là một trong những công trình cao nhất Paris."),
 fix("Of the three boys, Duc runs the [faster].", "fastest", "Trong ba người → so sánh nhất.", "faster → fastest.", "Trong ba bạn nam, Đức chạy nhanh nhất."),
 fix("I have never [flew] in a helicopter.", "flown", "have + V3: fly – flew – flown.", "flew → flown.", "Mình chưa từng đi trực thăng."),
 fix("There is a famous statue [on] the centre of the square.", "in|at", "in the centre of.", "on → in.", "Có bức tượng nổi tiếng ở giữa quảng trường."),
 fix("My uncle took his doctor's advice and gave [out] smoking.", "up", "give up: từ bỏ.", "out → up.", "Chú tôi nghe lời bác sĩ bỏ thuốc lá."),
 """• one of the + Ns. • the fastest. • have flown. • in the centre of. • give up.""")

preps = (
 pp("The statue was built ___ order to honour the soldiers.", "in", "in order to: để.", "in + order to.", "Bức tượng được dựng để tôn vinh những người lính."),
 pp("Would you like to go ___ a walk after dinner?", "for", "go for a walk.", "go + for a walk.", "Sau bữa tối bạn muốn đi dạo không?"),
 pp("Turn left ___ the traffic lights.", "at", "at the traffic lights.", "at + điểm.", "Rẽ trái ở đèn giao thông."),
 pp("Bell worked ___ deaf people at the university.", "with|for", "work with sb.", "worked + with.", "Bell làm việc với người khiếm thính ở trường đại học."),
 pp("I'll pick you ___ from the station at six.", "up", "pick sb up: đón.", "pick + up.", "Sáu giờ mình đón bạn ở ga."),
 """• in order to. • go for a walk. • at the traffic lights. • work with. • pick up.""")

cl = ("""Every Tuesday at three o'clock a dog called Bim goes to school. He is seven years old, he weighs forty kilos, and he is the best {1} in the school: he never says a word.

The children who read to Bim are eight or nine. They have one thing in common: they hate {2} aloud. In the classroom somebody always laughs when they make a mistake. In Bim's room there are two cushions, a pile of books and the dog. He never corrects anybody. If a word is too long, he simply waits.

His owner, Mrs. Thuan, used to be a nurse. She got the idea {3} a library in America, where such a programme has existed since 1999. At first some parents were worried. What if the dog bit someone? So Bim had to pass a test. A stranger dropped a metal tray behind him, pulled his ears and took his food {4}. Bim yawned.

After one term the children were reading faster. But the teachers noticed something else, too. A boy named Tien, who had hardly spoken to anybody, read a whole story to his class. {5} he had finished, he looked at the empty place next to him and said, “He likes the part with the bone.”""", [
 ("listener", "listener: người nghe.", "Trẻ đọc cho Bim nghe → listener."),
 ("reading", "hate + V-ing.", "hate reading aloud."),
 ("from|in|at", "get the idea from.", "got the idea from."),
 ("away", "take away: lấy đi.", "took away his food."),
 ("When|After|Once", "When/After + had V3.", "When he had finished."),
], """• listener. • hate V-ing. • idea from. • take away. • when he had finished.""",
"""Thứ Ba hằng tuần lúc ba giờ, chú chó Bim đến trường. Chú bảy tuổi, nặng bốn mươi cân, và là {1} người nghe giỏi nhất trường: chú chẳng bao giờ nói một lời.

Bọn trẻ đọc cho Bim tám, chín tuổi. Các em có điểm chung: ghét {2} đọc thành tiếng. Trong lớp luôn có người cười khi các em đọc sai. Trong phòng của Bim có hai cái đệm, một chồng sách và chú chó. Chú không bao giờ sửa ai. Từ nào dài quá, chú chỉ đợi.

Chủ của Bim, cô Thuận, từng là y tá. Cô lấy ý tưởng {3} từ một thư viện ở Mĩ, nơi có chương trình như vậy từ năm 1999. Lúc đầu vài phụ huynh lo. Nhỡ chó cắn thì sao? Vì thế Bim phải qua bài kiểm tra. Một người lạ thả khay kim loại phía sau, kéo tai và lấy thức ăn của chú {4} đi. Bim ngáp.

Sau một học kì bọn trẻ đọc nhanh hơn. Nhưng các cô còn nhận ra điều khác. Một cậu bé tên Tiến, trước hầu như chẳng nói với ai, đã đọc cả câu chuyện cho lớp nghe. {5} Khi đọc xong, em nhìn chỗ trống bên cạnh và nói: “Bạn ấy thích đoạn có khúc xương.”""")

reading = ("""Everybody knows the Eiffel Tower, but few people know that it was supposed to be taken down after twenty years.

It was built for the World's Fair of 1889, and it was ready in just over two years. A group of famous artists wrote an angry letter to the newspapers. They called it a “gigantic black factory chimney”. It is said that one of them, the writer Guy de Maupassant, often had lunch in the tower's restaurant afterwards, because that was the only place in Paris from which he couldn't see it.

Gustave Eiffel, the engineer whose company built it, knew that the agreement ended in 1909. He had to find a reason for the city to keep his tower. Beauty was not going to help him; science might. He put a weather station at the top, and he dropped objects from the second floor to study the wind. Finally, he paid for experiments with radio out of his own pocket. By 1909 the army needed the tower as an antenna, and nobody spoke of pulling it down any more. During the First World War messages caught by the tower helped to save the city.

The tower is still changing. In summer the iron gets warmer and grows by up to fifteen centimetres. It is repainted by hand about every seven years, and sixty tons of paint are used. In 1925 a clever thief even “sold” it to a dealer in old metal. The man was so ashamed that he didn't go to the police – so the thief came back and tried to sell it again.""", [
 ask("What did many artists think of the tower at first?", "It was ugly.|It was too low.|It was dangerous.|It was too expensive.", "Đọc đoạn 2.", "They called it a “gigantic black factory chimney”.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Lúc đầu nhiều nghệ sĩ nghĩ gì? – Nó xấu."),
 ask("Why did Maupassant eat in the tower, according to the story?", "He didn't want to see the tower.|The food was cheap.|He was a friend of Eiffel's.|He wanted to write about it.", "Đọc đoạn 2.", "the only place in Paris from which he couldn't see it.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Maupassant ăn ở tháp? – Để khỏi nhìn thấy nó."),
 ask("What saved the tower in 1909?", "It was useful for radio.|It was beautiful.|It was popular with tourists.|It was needed as a restaurant.", "Đọc đoạn 3.", "the army needed the tower as an antenna.", ("Vẻ đẹp không giúp được.", "Bài không nói vậy.", "Bài không nói vậy."), "Điều gì cứu tháp năm 1909? – Hữu ích cho vô tuyến."),
 ask("What happens to the tower in hot weather?", "It becomes a little taller.|It changes colour.|It is closed.|It has to be repainted.", "Đọc đoạn cuối.", "the iron gets warmer and grows.", ("Bài không nói vậy.", "Bài không nói vậy.", "Sơn lại bảy năm một lần."), "Trời nóng tháp thế nào? – Cao thêm một chút."),
 ask("Why could the thief try the same trick again?", "His victim had told nobody.|The police helped him.|The tower was really for sale.|He had bought it.", "Đọc câu cuối.", "The man was so ashamed that he didn't go to the police.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao tên trộm lừa lại được? – Nạn nhân không báo ai."),
], """Tháp Eiffel: lịch sử, lí do được giữ lại, chuyện lạ.""",
"""Ai cũng biết tháp Eiffel, nhưng ít người biết nó đáng ra bị dỡ sau hai mươi năm.

Tháp được xây cho Triển lãm Thế giới 1889 và hoàn thành trong hơn hai năm. Một nhóm nghệ sĩ nổi tiếng viết thư giận dữ gửi báo. Họ gọi nó là “ống khói nhà máy đen khổng lồ”. Người ta kể một người trong số đó, nhà văn Guy de Maupassant, sau này hay ăn trưa ở nhà hàng trên tháp, vì đó là nơi duy nhất ở Paris ông không phải nhìn thấy nó.

Gustave Eiffel, kĩ sư chủ công ti xây tháp, biết thỏa thuận hết hạn năm 1909. Ông phải tìm lí do để thành phố giữ tháp. Vẻ đẹp không giúp được; khoa học thì có thể. Ông đặt trạm thời tiết trên đỉnh và thả đồ vật từ tầng hai để nghiên cứu gió. Cuối cùng ông tự bỏ tiền làm thí nghiệm vô tuyến. Đến 1909 quân đội cần tháp làm ăng-ten, và không ai nói đến chuyện dỡ bỏ nữa. Trong Thế chiến thứ nhất, những tin nhắn tháp bắt được đã giúp cứu thành phố.

Tháp vẫn thay đổi. Mùa hè sắt nóng lên và dài thêm đến mười lăm xăng-ti-mét. Khoảng bảy năm một lần tháp được sơn lại bằng tay, tốn sáu mươi tấn sơn. Năm 1925 một tên trộm ranh ma còn “bán” tháp cho người buôn sắt vụn. Ông này xấu hổ đến mức không báo cảnh sát – nên tên trộm quay lại định bán lần nữa.""")

rws = (
 rw("It's a long time since I last went to the cinema.", "I haven't", "been to the cinema for a long time || gone to the cinema for a long time || been to the cinema {in a long time|for ages} || gone to the cinema {in a long time|for ages}", "haven't V3 for.", "It's … since → haven't been for.", "Lâu rồi mình chưa đi xem phim."),
 rw("The teacher said to us, “Don't make noise in class.”", "The teacher told us", "not to make noise in class", "tell sb not to V.", "Don't make → not to make.", "Cô bảo chúng tôi đừng làm ồn trong lớp."),
 rw("Nga plays the piano better than her sister.", "Nga's sister doesn't", "play the piano {as|so} well as Nga || play the piano {as|so} well as Nga does || play the piano {as|so} well as she does", "not as + trạng từ + as.", "better than → not as well as.", "Chị của Nga chơi piano không hay bằng Nga."),
 rw("Someone has taken my pencil case.", "My pencil case", "has been taken (by someone)", "Bị động hiện tại hoàn thành.", "has taken → has been taken.", "Hộp bút của mình bị ai đó lấy mất."),
 rw("Is it possible for you to finish the work today?", "Can", "you finish the work today", "can + V.", "Is it possible → Can.", "Hôm nay bạn làm xong được không?"),
 """• haven't been for. • tell sb not to V. • not as well as. • has been taken. • can.""")

cues = (
 cu("The Eiffel Tower / design / Gustave Eiffel's company / and / open / 1889.", "The Eiffel Tower was designed by Gustave Eiffel's company and (was) opened in 1889", "Bị động quá khứ.", "was designed by … opened in.", "Tháp Eiffel do công ti của Gustave Eiffel thiết kế và khánh thành năm 1889."),
 cu("Will / you / wait / a minute / while / I / look / through / the text?", "Will you wait a minute while I look through the text", "while + hiện tại.", "while I look through.", "Bạn đợi một phút để mình xem qua bài nhé?"),
 cu("My friend / Binh / never / ride / a horse / so / he / be / nervous.", "My friend Binh has never ridden a horse, so he is nervous || My friend Binh had never ridden a horse, so he was nervous", "has never V3.", "has never ridden.", "Bạn Bình chưa từng cưỡi ngựa nên hồi hộp."),
 cu("Look / those black clouds! / It / go / rain.", "Look at those black clouds! {It is|It's} going to rain", "be going to: có dấu hiệu.", "is going to rain.", "Nhìn mây đen kìa! Trời sắp mưa."),
 cu("How / many / people / speak / English / their first language?", "How many people speak English as their first language", "How many + N làm chủ ngữ; as.", "speak English as.", "Bao nhiêu người nói tiếng Anh như tiếng mẹ đẻ?"),
 """• was designed by. • while + hiện tại. • has never ridden. • be going to. • How many people speak.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
