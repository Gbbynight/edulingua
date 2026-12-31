from kit8 import *

mcq = (
 mc(V, "Only a few stones ___ of the castle that once stood here.", "remain|leave|keep|rest", "remain: còn lại.", "stones remain.", ("leave: rời.", "keep: giữ.", "rest: nghỉ."), "Tòa lâu đài từng ở đây chỉ còn vài phiến đá."),
 mc(V, "My grandparents live on the ___ of the town, near the rice fields.", "outskirts|outsides|outlines|outcomes", "on the outskirts: ở ngoại ô.", "near the rice fields → outskirts.", ("outside: bên ngoài.", "outline: đề cương.", "outcome: kết quả."), "Ông bà tôi sống ở ngoại ô thị trấn, gần đồng lúa."),
 mc(V, "Nobody believed the witness because her story was not ___.", "credible|edible|incredible|creditable of", "credible: đáng tin.", "Nobody believed → not credible.", ("edible: ăn được.", "incredible: khó tin.", "Thừa of."), "Không ai tin nhân chứng vì câu chuyện không đáng tin."),
 mc(V, "I had to help him. He is my own flesh and ___.", "blood|bone|skin|heart", "flesh and blood: ruột thịt.", "Thành ngữ cố định.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Tôi phải giúp nó. Nó là ruột thịt của tôi mà."),
 mc(G, "___ they not left so early, they would have met the actor.", "Had|If|Have|Did", "Had + S + (not) V3: đảo ngữ loại 3.", "Had they not left.", ("If they had not left.", "Sai thì.", "Sai cấu trúc."), "Nếu họ không về sớm thế thì đã gặp diễn viên."),
 mc(G, "I'd rather you ___ the truth, even if it hurts.", "told me|tell me|will tell me|telling me", "I'd rather sb + quá khứ đơn.", "I'd rather you told me.", ("Cần quá khứ.", "Sai cấu trúc.", "Sai cấu trúc."), "Mình muốn bạn nói thật, dù có đau lòng."),
 mc(G, "Much ___ our regret, the old theatre has to close.", "to|in|with|at", "(much) to one's regret: thật đáng tiếc.", "Much to our regret.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Thật đáng tiếc, nhà hát cũ phải đóng cửa."),
 mc(V, "It is ___ to expect a child of six to sit still for three hours.", "unreasonable|unreasoning of|reasonably|reason", "unreasonable: vô lí.", "It is + tính từ.", ("Sai cấu trúc.", "Trạng từ.", "Danh từ."), "Bắt trẻ sáu tuổi ngồi yên ba tiếng là vô lí."),
 mc(G, "It was because of the noise ___ we moved to another flat.", "that|which|why|so", "Câu chẻ: It was … that.", "It was because of … that.", ("Cần that.", "Thừa nghĩa lí do.", "Sai cấu trúc."), "Chính vì tiếng ồn mà chúng tôi chuyển nhà."),
 mc(C, "“I've broken your cup. I'm terribly sorry.” – “___”", "Never mind. It was an old one.|You're welcome.|With pleasure.|Yes, please.", "Đáp lời xin lỗi.", "Never mind: không sao đâu.", ("Đáp lời cảm ơn.", "Nhận lời giúp.", "Nhận lời mời."), "“Mình làm vỡ cốc của bạn rồi. Xin lỗi nhé.” – “Không sao. Cốc cũ mà.”"),
 """• remain. • outskirts. • credible. • flesh and blood. • Had they not. • I'd rather you told. • to our regret. • unreasonable. • It was … that. • Never mind.""")

verbs = (
 vb("If I had known about the show, I ___ (book) two tickets.", "would have booked || could have booked", "Điều kiện loại 3.", "had known → would have booked.", "Nếu biết có buổi diễn tôi đã đặt hai vé."),
 vb("The theatre ___ (build) in 1936, so it is one of the oldest in the region.", "was built", "Bị động quá khứ đơn.", "in 1936 → was built.", "Nhà hát xây năm 1936 nên là một trong những nhà hát cổ nhất vùng."),
 vb("It has been raining for days, ___ (cause) floods in many streets.", "causing", "V-ing chỉ kết quả.", "raining, causing floods.", "Trời mưa liên tục nhiều ngày, gây ngập nhiều phố."),
 vb("He denied ___ (take) the money from the drawer.", "taking || having taken", "deny + V-ing.", "denied taking.", "Anh ta chối đã lấy tiền trong ngăn kéo."),
 vb("By the time the curtain went up, every seat ___ (sell).", "had been sold", "Quá khứ hoàn thành bị động.", "By the time … went → had been sold.", "Khi màn kéo lên thì mọi chỗ đã bán hết."),
 """• would have booked. • was built. • V-ing kết quả. • deny V-ing. • had been sold.""")

wfs = (
 fw("___ of the club costs fifty thousand dong a year. (MEMBER)", "Membership", "member → membership: tư cách thành viên.", "Chủ ngữ là danh từ không đếm được.", "Phí thành viên câu lạc bộ là năm mươi nghìn đồng một năm.", ["membership|ˈmembəʃɪp|tư cách thành viên"]),
 fw("Our guide was very ___ about the history of the town. (KNOW)", "knowledgeable", "know → knowledgeable: am hiểu.", "very + tính từ + about.", "Hướng dẫn viên rất am hiểu lịch sử thị trấn.", ["knowledgeable|ˈnɒlɪdʒəbl|am hiểu"]),
 fw("Two swimmers were ___ for jumping in before the signal. (QUALIFY)", "disqualified", "qualify → disqualified: bị loại.", "were + V3, nghĩa phủ định.", "Hai vận động viên bơi bị loại vì nhảy trước hiệu lệnh.", ["disqualified|dɪsˈkwɒlɪfaɪd|bị loại"]),
 fw("The weather in the mountains is ___. It can change in ten minutes. (PREDICT)", "unpredictable", "predict → unpredictable: khó đoán.", "is + tính từ, nghĩa phủ định.", "Thời tiết trên núi khó đoán. Mười phút là thay đổi.", ["unpredictable|ˌʌnprɪˈdɪktəbl|khó lường"]),
 fw("Her ___ to win kept her going to the end. (DETERMINE)", "determination", "determine → determination: quyết tâm.", "Her + danh từ + to V.", "Quyết tâm chiến thắng giúp cô ấy đi đến cùng.", ["determination|dɪˌtɜːmɪˈneɪʃn|quyết tâm"]),
 """• membership. • knowledgeable. • disqualified. • unpredictable. • determination.""")

errors = (
 fix("He behaved very [irresponsible] when he left the fire burning.", "irresponsibly", "behave + trạng từ.", "irresponsible → irresponsibly.", "Anh ấy cư xử rất vô trách nhiệm khi để lửa cháy."),
 fix("Put on your raincoat; [although] you will get wet.", "otherwise|or", "otherwise: nếu không.", "although → otherwise.", "Mặc áo mưa vào, không thì ướt đấy."),
 fix("Were I in your shoes, I [will] accept the offer.", "would", "Were I …, I would V.", "will → would.", "Nếu ở vào hoàn cảnh bạn, mình sẽ nhận lời."),
 fix("Those old chairs [are belonged] to the theatre. They must be returned.", "belong", "belong to: không dùng bị động.", "are belonged → belong.", "Mấy cái ghế cũ kia là của nhà hát. Phải trả lại."),
 fix("There were so [much] people that some had to stand.", "many", "many + danh từ đếm được.", "much → many.", "Đông người đến mức vài người phải đứng."),
 """• irresponsibly. • otherwise. • Were I … would. • belong to. • so many people.""")

preps = (
 pp("The actors were ___ the point of leaving when the lights came on again.", "on|at", "on the point of: sắp.", "on the point of leaving.", "Các diễn viên sắp về thì đèn sáng lại."),
 pp("She burst ___ tears when she heard the news.", "into", "burst into tears: òa khóc.", "burst + into.", "Nghe tin, cô ấy òa khóc."),
 pp("The road was blocked, so we had to turn ___.", "back|round|around", "turn back: quay lại.", "turn + back.", "Đường bị chặn nên chúng tôi phải quay lại."),
 pp("He is an expert ___ old musical instruments.", "on|in", "an expert on/in.", "expert + on.", "Ông ấy là chuyên gia về nhạc cụ cổ."),
 pp("The play is based ___ a true story.", "on|upon", "based on: dựa trên.", "based + on.", "Vở kịch dựa trên chuyện có thật."),
 """• on the point of. • burst into tears. • turn back. • an expert on. • based on.""")

cl = ("""Do woodpeckers get headaches? Why does spaghetti hardly ever break into exactly two pieces? How do you make a frog fly? If you can answer such questions, you may {1} an Ig Nobel Prize.

The prizes have been given every autumn {2} 1991 for research that first makes people laugh and then makes them think. Real Nobel winners hand them over. The audience throws paper planes at the stage, and the speeches must be very short. If a speaker talks too long, a little girl walks up and says, “Please stop, I'm bored,” again and again {3} he gives up.

It sounds like nothing but a joke, yet the work is serious. The woodpecker study may be useful for people {4} design safer helmets. The flying frog was part of an experiment with strong magnets, and the frog was not hurt.

One of the men who made it fly was Andre Geim. Ten years later he won a real Nobel Prize in Physics, for work that had begun as {5} game with pencil lead and sticky tape. He was the first person to win both prizes for his own work, and he says that he is proud of the frog, too.""", [
 ("win|receive|get", "win a prize: đoạt giải.", "win an Ig Nobel Prize."),
 ("since", "have been given + since.", "since 1991."),
 ("until|till", "until: cho đến khi.", "until he gives up."),
 ("who|that", "who chỉ người.", "people who design."),
 ("a", "a game: danh từ đếm được số ít.", "as a game."),
], """• win a prize. • since. • until. • who. • a game.""",
"""Chim gõ kiến có đau đầu không? Vì sao sợi mì Ý hiếm khi gãy đúng làm hai? Làm sao cho ếch bay? Trả lời được những câu như thế, bạn có thể {1} đoạt giải Ig Nobel.

Giải được trao mỗi mùa thu {2} từ năm 1991 cho những nghiên cứu trước hết làm người ta cười, sau đó làm người ta nghĩ. Người đoạt giải Nobel thật trao giải. Khán giả ném máy bay giấy lên sân khấu, và bài phát biểu phải rất ngắn. Nếu diễn giả nói quá dài, một cô bé bước lên nói “Làm ơn dừng lại, cháu chán rồi”, lặp đi lặp lại {3} cho đến khi ông ấy chịu thua.

Nghe như chỉ là trò đùa, nhưng công trình đều nghiêm túc. Nghiên cứu về chim gõ kiến có thể hữu ích cho {4} những người thiết kế mũ bảo hiểm an toàn hơn. Con ếch bay nằm trong thí nghiệm với nam châm mạnh, và ếch không bị đau.

Một trong hai người làm ếch bay là Andre Geim. Mười năm sau ông đoạt giải Nobel Vật lí thật, nhờ công trình khởi đầu như {5} một trò chơi với ruột bút chì và băng dính. Ông là người đầu tiên đoạt cả hai giải nhờ công trình của chính mình, và nói rằng mình cũng tự hào về con ếch.""")

reading = ("""The Thang Long Cinema and Theatre in our town had two hundred and twelve seats, nine lamps, one cat and Mr. Vinh. He had sold tickets, cleaned the floor and pulled the curtain for forty-one years. Last spring the owner put a sign on the door: CLOSING ON 30 JUNE. A company was going to build a car park.

Our drama club had always practised there for nothing. We wrote letters, and we got polite answers. Then Thuy An, who is the smallest of us but not the quietest, had an idea. “People don't miss a place until it's gone,” she said. “So let's show them what they will miss.”

We asked everyone over fifty in our street one question: “What happened to you in that theatre?” The answers filled three notebooks. A dentist had got lost there as a child and been found asleep behind the stage. A couple had met there because they had been sold the same seat. A bus driver had seen the sea for the first time in his life, on the screen, and had decided to go there. He took his whole family the next summer.

We made a play out of it. There was no scenery, only seat numbers. On the last Saturday in June all the seats were taken, and people stood along the walls. When An, as the little dentist, fell asleep behind the stage, the real dentist in row F laughed so loudly that we had to wait.

At the end Mr. Vinh was supposed to pull the curtain. He didn't. He stood there with the rope in his hand, and nobody moved. Then a man in a grey suit got up. It was the owner. “Seat C7,” he said slowly. “My mother used to bring me every Sunday.”

The car park is going to be built behind the station now. On Mondays we help Mr. Vinh with the floor.""", [
 ask("Why was the theatre going to be closed?", "To make room for cars|Because Mr. Vinh was too old|Because the roof had fallen in|Because the club didn't pay", "Đọc đoạn 1.", "A company was going to build a car park.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao nhà hát sắp đóng cửa? – Để xây bãi đỗ xe."),
 ask("What was Thuy An's idea?", "To remind people of their memories of the theatre|To collect money for new seats|To write more letters|To find a new place to practise", "Đọc đoạn 2, 3.", "let's show them what they will miss.", ("Bài không nói vậy.", "Đã viết rồi.", "Bài không nói vậy."), "Ý tưởng của Thúy An là gì? – Gợi lại kỉ niệm của mọi người."),
 ask("How did the couple meet?", "They were given the same seat.|They worked on the stage.|They got lost together.|They drove the same bus.", "Đọc đoạn 3.", "they had been sold the same seat.", ("Bài không nói vậy.", "Đó là nha sĩ.", "Bài không nói vậy."), "Đôi vợ chồng gặp nhau thế nào? – Bị bán trùng ghế."),
 ask("Why did the actors have to wait during the play?", "Someone in the audience was laughing.|The curtain was stuck.|An had really fallen asleep.|There weren't enough seats.", "Đọc đoạn 4.", "the real dentist in row F laughed so loudly that we had to wait.", ("Bài không nói vậy.", "Chỉ là vai diễn.", "Bài không nói vậy."), "Vì sao diễn viên phải đợi? – Có khán giả cười to."),
 ask("What happened in the end?", "The theatre was saved.|The theatre became a car park.|Mr. Vinh left his job.|The owner sold his seat.", "Suy luận.", "The car park is going to be built behind the station now.", ("Bãi xe xây chỗ khác.", "Bác vẫn làm.", "Bài không nói vậy."), "Cuối cùng thế nào? – Nhà hát được giữ lại."),
], """Câu chuyện cứu nhà hát cũ: nguyên nhân, ý tưởng, kết quả.""",
"""Rạp Thăng Long ở thị trấn tôi có hai trăm mười hai ghế, chín ngọn đèn, một con mèo và bác Vinh. Bác bán vé, lau sàn, kéo màn suốt bốn mươi mốt năm. Mùa xuân vừa rồi chủ rạp dán biển lên cửa: ĐÓNG CỬA NGÀY 30 THÁNG 6. Một công ty sẽ xây bãi đỗ xe.

Câu lạc bộ kịch chúng tôi lâu nay tập ở đó miễn phí. Chúng tôi viết thư và nhận được những câu trả lời lịch sự. Rồi Thúy An, đứa bé nhất nhưng không phải trầm nhất, nảy ra ý. “Người ta chỉ nhớ một nơi khi nó mất rồi,” bạn nói. “Vậy cho họ thấy họ sẽ nhớ gì đi.”

Chúng tôi hỏi mọi người trên năm mươi tuổi trong phố một câu: “Chuyện gì đã xảy ra với bác ở rạp ấy?” Câu trả lời kín ba quyển vở. Một nha sĩ hồi nhỏ bị lạc ở đó và được tìm thấy đang ngủ sau sân khấu. Một đôi vợ chồng quen nhau vì bị bán trùng ghế. Một bác tài xe buýt lần đầu trong đời thấy biển, trên màn ảnh, và quyết định đến đó. Hè sau bác đưa cả nhà đi.

Chúng tôi dựng thành vở kịch. Không phông cảnh, chỉ có số ghế. Thứ Bảy cuối tháng Sáu, ghế nào cũng có người, và người ta đứng dọc tường. Khi An, đóng cô nha sĩ bé, ngủ sau sân khấu, vị nha sĩ thật ở hàng F cười to đến mức chúng tôi phải đợi.

Cuối vở bác Vinh phải kéo màn. Bác không kéo. Bác đứng đó tay cầm dây, không ai nhúc nhích. Rồi một người đàn ông mặc bộ đồ xám đứng lên. Đó là chủ rạp. “Ghế C7,” ông chậm rãi nói. “Mẹ tôi từng đưa tôi đến mỗi Chủ nhật.”

Giờ bãi đỗ xe sẽ được xây sau nhà ga. Thứ Hai chúng tôi giúp bác Vinh lau sàn.""")

rws = (
 rw("We missed the beginning because the bus was late.", "It was because the bus", "was late that we missed the beginning", "Câu chẻ: It was because … that.", "→ It was because the bus was late that.", "Chính vì xe buýt trễ mà chúng tôi lỡ phần đầu."),
 rw("If they hadn't helped us, we would have lost everything.", "Had they", "not helped us, we would have lost everything", "Đảo ngữ loại 3.", "If they hadn't → Had they not.", "Nếu họ không giúp thì chúng tôi đã mất hết."),
 rw("Please don't smoke in the car.", "I'd rather you", "{didn't|did not} smoke in the car", "I'd rather sb + quá khứ đơn.", "Please don't → I'd rather you didn't.", "Mong bạn đừng hút thuốc trong xe."),
 rw("We were sorry that the show had been cancelled.", "Much to our", "regret, the show {had been|was} {cancelled|canceled}", "Much to our regret.", "were sorry → Much to our regret.", "Thật đáng tiếc, buổi diễn đã bị hủy."),
 rw("He was determined to finish the race, and that impressed everybody.", "His determination", "to finish the race impressed everybody", "determined → determination.", "→ His determination to finish.", "Quyết tâm hoàn thành cuộc đua của anh ấy làm ai cũng nể."),
 """• It was because … that. • Had they not. • I'd rather you didn't. • Much to our regret. • determination to V.""")

cues = (
 cu("The old theatre / used / be / full / people / every weekend.", "The old theatre used to be full of people every weekend", "used to V; full of.", "used to be full of.", "Nhà hát cũ từng đông kín người mỗi cuối tuần."),
 cu("Not only / the play / be / funny, / but / it / also / teach / us / a lot.", "Not only was the play funny, but it also taught us a lot || Not only is the play funny, but it also teaches us a lot", "Not only + đảo ngữ … but also.", "Not only was the play funny.", "Vở kịch không chỉ vui mà còn dạy ta nhiều điều."),
 cu("I / wish / I / not / say / that / to her / yesterday.", "I wish I {hadn't|had not} said that to her yesterday", "wish + quá khứ hoàn thành.", "I wish I hadn't said.", "Ước gì hôm qua mình không nói thế với bạn ấy."),
 cu("The man / whose / car / steal / call / the police.", "The man whose car was stolen called the police || The man whose car had been stolen called the police", "whose; bị động.", "whose car was stolen called.", "Người đàn ông bị mất xe gọi cảnh sát."),
 cu("Without / your support, / we / cannot / save / the theatre / last year.", "Without your support, we {couldn't|could not} have saved the theatre last year", "Without …, could not have V3.", "couldn't have saved.", "Không có các bạn ủng hộ, năm ngoái chúng tôi không thể cứu nhà hát."),
 """• used to be full of. • Not only was. • wish + had V3. • whose. • couldn't have V3.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
