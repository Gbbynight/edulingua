from kit8 import *

mcq = (
 mc(G, "But for the heavy traffic, we ___ at the station in time.", "would have arrived|will arrive|arrived|had arrived", "But for + N = nếu không có …: loại 3.", "would have arrived.", ("Sai loại.", "Trái nghĩa.", "Sai cấu trúc."), "Nếu không vì kẹt xe, chúng tôi đã đến ga kịp giờ."),
 mc(G, "I was offered fish or chicken, ___ I like.", "neither of which|neither of them|none of that|which neither", "Mệnh đề quan hệ: neither of which.", "neither of which I like.", ("Thiếu từ nối.", "Sai cấu trúc.", "Sai trật tự."), "Người ta mời tôi cá hoặc gà, tôi chẳng thích món nào."),
 mc(C, "“What a beautiful garden you have!” – “___”", "Thank you. I'm glad you like it.|No, it isn't yours.|I'm sure you are.|Yes, you do.", "Đáp lời khen: Thank you.", "Cảm ơn lời khen.", ("Không lịch sự.", "Không hợp nghĩa.", "Không hợp nghĩa."), "“Vườn nhà bạn đẹp quá!” – “Cảm ơn. Mình vui vì bạn thích.”"),
 mc(G, "Minh had a high temperature. ___, he stayed in bed all day.", "Therefore|However|But|Although", "Therefore: vì vậy.", "Kết quả → Therefore.", ("However: tuy nhiên.", "But không có dấu phẩy sau.", "Although + mệnh đề phụ."), "Minh sốt cao. Vì vậy cậu ấy nằm cả ngày."),
 mc(G, "Don't let me disturb you. Please get ___ with your work.", "on|in|off|up", "get on with: tiếp tục.", "get on with your work.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Đừng để mình làm phiền. Bạn cứ làm tiếp đi."),
 mc(V, "She has great talent, but she suffers from a ___ of confidence.", "lack|shortage to|limit|less", "a lack of: sự thiếu.", "a lack of confidence.", ("Thừa to.", "limit: giới hạn.", "less không đứng sau a."), "Cô ấy rất tài nhưng thiếu tự tin."),
 mc(G, "Don't open the oven ___ the bell rings, or the cake will sink.", "until|while|since|as", "not … until: chưa … cho đến khi.", "Don't open … until.", ("while: trong khi.", "since: từ khi.", "as: khi, vì."), "Đừng mở lò cho đến khi chuông reo, không thì bánh xẹp."),
 mc(G, "Only twenty people turned ___ for the meeting because of the storm.", "up|round|back|in", "turn up: có mặt.", "turned up.", ("turn round: quay lại.", "turn back: quay về.", "turn in: nộp."), "Vì bão chỉ có hai mươi người đến họp."),
 mc(G, "He drives ___ than anyone else in his family.", "more carefully|most carefully|more careful|carefuller", "So sánh hơn của trạng từ.", "drives more carefully than.", ("So sánh nhất.", "Cần trạng từ.", "Không có dạng này."), "Anh ấy lái xe cẩn thận hơn mọi người trong nhà."),
 mc(V, "The government has promised to take ___ to protect the turtles.", "action|act|activity|active", "take action: hành động.", "Cụm take action.", ("Sai cụm.", "activity: hoạt động.", "Tính từ."), "Chính phủ hứa sẽ hành động để bảo vệ rùa biển."),
 """• But for. • neither of which. • Therefore. • get on with. • a lack of. • not … until. • turn up. • more carefully. • take action.""")

verbs = (
 vb("So far I ___ (write) ten pages of my report.", "have written", "so far → hiện tại hoàn thành.", "So far → have written.", "Đến giờ mình viết được mười trang báo cáo."),
 vb("Before these machines ___ (invent), people had to wash everything by hand.", "were invented || had been invented", "Bị động quá khứ đơn.", "Before … were invented.", "Trước khi máy này được phát minh, người ta phải giặt tay mọi thứ."),
 vb("Is this the first time you ___ (use) chopsticks?", "have used || 've used", "This is the first time + hiện tại hoàn thành.", "the first time → have used.", "Đây là lần đầu bạn dùng đũa à?"),
 vb("As soon as we ___ (receive) your letter, we'll send you the books.", "receive || have received", "as soon as + hiện tại.", "Không dùng will sau as soon as.", "Nhận được thư của bạn, chúng tôi sẽ gửi sách ngay."),
 vb("It was not until midnight that he ___ (leave) the office.", "left", "It was not until … that + quá khứ đơn.", "that he left.", "Mãi đến nửa đêm ông ấy mới rời văn phòng."),
 """• so far. • were invented. • the first time + have V3. • as soon as + hiện tại. • It was not until … that.""")

wfs = (
 fw("We must protect animals that are in danger of ___. (EXTINCT)", "extinction", "extinct → extinction: sự tuyệt chủng.", "in danger of + danh từ.", "Ta phải bảo vệ các loài có nguy cơ tuyệt chủng.", ["extinction|ɪkˈstɪŋkʃn|sự tuyệt chủng"]),
 fw("Many children dream of a ___ world without wars. (PEACE)", "peaceful", "peace → peaceful: hòa bình.", "a + tính từ + world.", "Nhiều trẻ em mơ về thế giới hòa bình không chiến tranh.", ["peaceful|ˈpiːsfl|yên bình"]),
 fw("There is too much ___ in some computer games. (VIOLENT)", "violence", "violent → violence: bạo lực.", "too much + danh từ.", "Một số trò chơi điện tử có quá nhiều bạo lực.", ["violence|ˈvaɪələns|bạo lực"]),
 fw("A good ___ can help young people out of poverty. (EMPLOY)", "employer", "employ → employer: chủ sử dụng lao động.", "A good + danh từ chỉ người, giúp người trẻ.", "Một người chủ tốt có thể giúp người trẻ thoát nghèo.", ["employer|ɪmˈplɔɪə(r)|chủ lao động"]),
 fw("His ___ of the accident was very clear. (DESCRIBE)", "description", "describe → description: sự mô tả.", "His + danh từ + of.", "Lời mô tả tai nạn của anh ấy rất rõ ràng.", ["description|dɪˈskrɪpʃn|sự mô tả"]),
 """• extinction. • peaceful. • violence. • employer. • description.""")

errors = (
 fix("[Since] I was waiting for the bus, I saw an old friend.", "While|When|As", "while: trong khi.", "Since → While.", "Khi đang đợi xe buýt, mình gặp một người bạn cũ."),
 fix("Fish is not always more expensive [as] meat.", "than", "more … than.", "as → than.", "Cá không phải lúc nào cũng đắt hơn thịt."),
 fix("My parents don't let me [to stay] out after nine.", "stay", "let sb V.", "to stay → stay.", "Bố mẹ không cho mình đi chơi quá chín giờ."),
 fix("Two of the three brothers [works] in the same factory.", "work", "Two of + N số nhiều → động từ số nhiều.", "works → work.", "Hai trong ba anh em làm cùng nhà máy."),
 fix("The man [what] lives next door plays the drums at night.", "who|that", "who chỉ người.", "what → who.", "Người đàn ông nhà bên chơi trống ban đêm."),
 """• while. • more … than. • let sb V. • Two of … work. • the man who.""")

preps = (
 pp("Contrary ___ what you think, bats are not blind.", "to", "contrary to: trái với.", "Contrary + to.", "Trái với điều bạn nghĩ, dơi không mù."),
 pp("Mr. Duc is responsible ___ the school garden.", "for", "responsible for.", "responsible + for.", "Thầy Đức phụ trách vườn trường."),
 pp("The children were very excited ___ the trip to the zoo.", "about|by|at", "excited about.", "excited + about.", "Bọn trẻ rất háo hức về chuyến đi sở thú."),
 pp("Have you ever suffered ___ a bad headache before an exam?", "from", "suffer from.", "suffered + from.", "Bạn đã bao giờ bị đau đầu nặng trước kì thi chưa?"),
 pp("She said goodbye and drove ___ without looking back.", "off|away", "drive off/away: lái đi mất.", "drove + off.", "Cô ấy chào tạm biệt rồi lái đi không ngoảnh lại."),
 """• contrary to. • responsible for. • excited about. • suffer from. • drive off.""")

cl = ("""Imagine that your plane has crashed in the jungle and you are the only one who can walk. That is what happened to Juliane Koepcke on Christmas Eve 1971. She was seventeen, and she had {1} three thousand metres, still tied to her seat.

She had lost her glasses and one shoe. All she had to eat was a bag of sweets. But her parents were scientists who worked in the rainforest, and she remembered something her father {2} told her: “If you are lost, find a stream and follow it downhill. Water leads to people.”

She walked in the water for ten days, because snakes are harder to see {3} land. She pushed a stick into the mud in front of her to frighten stingrays. At night it was cold, and it rained so hard {4} she could not sleep.

On the tenth day she found a hut with a boat beside it. She did not take the boat, because she did not want to steal. The next day three men came back and found her there. Juliane later became a scientist {5} her parents. She runs their old research station, not far from the place where she fell.""", [
 ("fallen|dropped", "had + V3: fall – fell – fallen.", "had fallen three thousand metres."),
 ("had|once|often|always", "had V3 trước quá khứ.", "her father had told her."),
 ("on", "on land: trên cạn.", "on land."),
 ("that", "so … that.", "so hard that."),
 ("like", "like + N: giống như.", "a scientist like her parents."),
], """• had fallen. • had told. • on land. • so … that. • like her parents.""",
"""Hãy tưởng tượng máy bay của bạn rơi trong rừng rậm và bạn là người duy nhất đi được. Đó là chuyện xảy ra với Juliane Koepcke đêm trước Giáng sinh 1971. Cô mười bảy tuổi, và đã {1} rơi ba nghìn mét khi vẫn còn buộc vào ghế.

Cô mất kính và một chiếc giày. Thức ăn chỉ có một túi kẹo. Nhưng bố mẹ cô là nhà khoa học làm việc trong rừng mưa, và cô nhớ điều bố {2} đã dặn: “Nếu lạc, hãy tìm con suối và đi xuôi dòng. Nước dẫn đến con người.”

Cô lội dưới nước mười ngày, vì {3} trên cạn khó thấy rắn hơn. Cô chọc gậy xuống bùn phía trước để xua cá đuối. Đêm lạnh, mưa to {4} đến mức cô không ngủ được.

Ngày thứ mười cô thấy một túp lều có chiếc thuyền bên cạnh. Cô không lấy thuyền vì không muốn ăn trộm. Hôm sau ba người đàn ông trở về và thấy cô ở đó. Juliane sau này thành nhà khoa học {5} như bố mẹ. Bà điều hành trạm nghiên cứu cũ của họ, không xa nơi bà rơi xuống.""")

reading = ("""People often ask me what I think about when I'm standing on a corner in a panda costume.

I'm Quan, I'm nineteen, and I give out leaflets for a toy shop on Saturdays. The costume weighs seven kilos. In June it is about forty-five degrees inside, so I'm allowed to work for only twenty minutes at a time. Then I take off the head, drink a litre of water and become a person again.

Here is what I've learnt in two summers. First, nobody says no to a panda. When I gave out leaflets in my own clothes, eight people out of ten looked at their phones and walked past me. Now they stop, they smile, they ask for a photo. I'm the same boy. It makes you think.

Second, children tell a panda things that they don't tell adults. One little girl whispered to me that her parents were arguing and that she was scared. I didn't know what to say, and I'm not allowed to talk in the costume anyway, so I just sat down on the pavement next to her. After a while she patted my head and said, “It's OK, panda.” Then she went back to her mother.

The pay isn't great, and I'll stop when I go to university in September. But I'll miss it. Under that head nobody knows who you are or whether you're having a bad day. You only have one job: to be pleased to see everybody. I'm trying to do that without the costume now. It's a lot harder.""", [
 ask("Why does Quan work for only twenty minutes at a time?", "It is too hot in the costume.|He gets bored quickly.|The shop is very small.|People take too many photos.", "Đọc đoạn 2.", "it is about forty-five degrees inside.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Quân chỉ làm mỗi lần 20 phút? – Trong bộ đồ quá nóng."),
 ask("What does “It makes you think” suggest?", "People judge others by how they look.|Pandas are clever animals.|Leaflets are useless.|Phones are dangerous.", "Suy luận đoạn 3.", "Cùng một người nhưng mặc khác thì được đối xử khác.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu đó gợi ý gì? – Người ta đánh giá qua vẻ ngoài."),
 ask("What did Quan do for the little girl?", "He kept her company.|He talked to her parents.|He gave her some advice.|He took off the panda head.", "Đọc đoạn 4.", "I just sat down on the pavement next to her.", ("Bài không nói vậy.", "Anh không được nói.", "Bài không nói vậy."), "Quân làm gì cho cô bé? – Ngồi cạnh em."),
 ask("Why will Quan leave the job?", "He is starting university.|He is badly paid.|He is too old.|The shop is closing.", "Đọc đoạn cuối.", "I'll stop when I go to university in September.", ("Lương thấp nhưng không phải lí do.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Quân nghỉ việc? – Vào đại học."),
 ask("What is Quan trying to do now?", "To be friendly to everybody in real life|To find a lighter costume|To earn more money|To become an actor", "Đọc hai câu cuối.", "to be pleased to see everybody … without the costume.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Giờ Quân đang cố làm gì? – Thân thiện với mọi người ngoài đời."),
], """Công việc mặc đồ gấu trúc: chi tiết, ẩn ý, bài học.""",
"""Mọi người hay hỏi tôi nghĩ gì khi đứng ở góc phố trong bộ đồ gấu trúc.

Tôi là Quân, mười chín tuổi, thứ Bảy đi phát tờ rơi cho một cửa hàng đồ chơi. Bộ đồ nặng bảy cân. Tháng Sáu bên trong nóng khoảng bốn mươi lăm độ, nên tôi chỉ được làm mỗi lần hai mươi phút. Rồi tôi tháo đầu gấu, uống một lít nước và trở lại làm người.

Đây là điều tôi học được sau hai mùa hè. Thứ nhất, không ai từ chối gấu trúc. Khi tôi mặc quần áo thường phát tờ rơi, mười người thì tám người nhìn điện thoại và đi qua. Giờ họ dừng lại, mỉm cười, xin chụp ảnh. Vẫn là tôi đấy thôi. Đáng suy nghĩ thật.

Thứ hai, trẻ con kể với gấu trúc những điều chúng không kể với người lớn. Một cô bé thì thầm rằng bố mẹ đang cãi nhau và em sợ. Tôi không biết nói gì, mà mặc bộ đồ cũng không được nói, nên tôi chỉ ngồi xuống vỉa hè cạnh em. Một lúc sau em vỗ đầu tôi: “Không sao đâu, gấu ạ.” Rồi em quay lại với mẹ.

Lương không cao, và tôi sẽ nghỉ khi vào đại học tháng Chín. Nhưng tôi sẽ nhớ việc này. Dưới cái đầu gấu, không ai biết bạn là ai hay hôm nay bạn có buồn không. Bạn chỉ có một nhiệm vụ: vui khi gặp mọi người. Giờ tôi đang cố làm điều đó mà không cần bộ đồ. Khó hơn nhiều.""")

rws = (
 rw("“How do you like my new haircut, Dung?” said Thao.", "Thao asked Dung", "how {she|he} liked her new haircut || how {she|he} liked his new haircut", "Câu hỏi gián tiếp với wh-.", "do you like → liked; my → her.", "Thảo hỏi Dung thấy kiểu tóc mới của mình thế nào."),
 rw("The rain stopped and then we went out.", "We didn't", "go out until the rain (had) stopped || go out before the rain (had) stopped || go out until it stopped raining || go out until it had stopped raining", "not … until.", "stopped and then → didn't go out until.", "Mưa tạnh chúng tôi mới ra ngoài."),
 rw("Nobody in our team swims as fast as Tuan.", "Tuan is", "the fastest swimmer in our team || the best swimmer in our team", "So sánh nhất.", "Nobody … as fast as → the fastest swimmer.", "Tuấn bơi nhanh nhất đội."),
 rw("He was ill, but he finished the race.", "In spite", "of being ill, he finished the race || of his illness, he finished the race || of the fact that he was ill, he finished the race", "in spite of + V-ing/N.", "was ill but → In spite of being ill.", "Dù ốm anh ấy vẫn hoàn thành cuộc đua."),
 rw("Without your help, I would have lost my way.", "If you", "{hadn't|had not} helped me, I would have lost my way", "Điều kiện loại 3.", "Without your help → If you hadn't helped.", "Không có bạn giúp thì mình đã lạc đường."),
 """• asked how. • not … until. • the fastest swimmer. • in spite of V-ing. • Điều kiện loại 3.""")

cues = (
 cu("Contrary / your opinion, / tall people / not / always / strong.", "Contrary to your opinion, tall people are not always strong", "contrary to; be.", "Contrary to … are not always.", "Trái với ý kiến của bạn, người cao không phải lúc nào cũng khỏe."),
 cu("My aunt / live / alone / since / her children / go / abroad.", "My aunt has lived alone since her children went abroad || My aunt has been living alone since her children went abroad", "has lived since + quá khứ đơn.", "has lived … since … went.", "Dì tôi sống một mình từ khi các con ra nước ngoài."),
 cu("Wild animals / should / protect / so that / they / not / disappear.", "Wild animals should be protected so that they {will not|won't|do not|don't} disappear", "should be V3; so that.", "should be protected so that.", "Cần bảo vệ động vật hoang dã để chúng không biến mất."),
 cu("It / be / the first time / she / speak / front / so many people.", "It is the first time she has spoken in front of so many people || It was the first time she had spoken in front of so many people", "It is the first time + have V3.", "has spoken in front of.", "Đây là lần đầu bạn ấy nói trước nhiều người như vậy."),
 cu("Everyone / ought / have / a job / and / a clean place / live.", "Everyone ought to have a job and a clean place to live (in)", "ought to V; place to live.", "ought to have … to live.", "Mọi người nên có việc làm và một nơi ở sạch sẽ."),
 """• contrary to. • has lived since. • should be V3 so that. • the first time + have V3. • ought to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
