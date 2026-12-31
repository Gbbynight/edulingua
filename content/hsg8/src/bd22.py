from kit8 import *

mcq = (
 mc(V, "___ these simple rules and you will stay safe in the water.", "Follow|Go|Do|Take", "follow rules: làm theo quy tắc.", "follow the rules.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Hãy làm theo những quy tắc đơn giản này và bạn sẽ an toàn dưới nước."),
 mc(G, "We know the land quite well, but we know very ___ about the deep sea.", "little|few|a little|a few", "little: rất ít, hầu như không.", "know very little.", ("few + đếm được.", "very không đi với a little.", "very không đi với a few."), "Ta biết khá rõ về đất liền nhưng biết rất ít về biển sâu."),
 mc(V, "I'd like to make an ___ to see the dentist, please.", "appointment|experiment|announcement|argument", "make an appointment: đặt lịch hẹn.", "gặp nha sĩ → appointment.", ("experiment: thí nghiệm.", "announcement: thông báo.", "argument: cuộc cãi vã."), "Tôi muốn đặt lịch hẹn khám răng."),
 mc(V, "There is always ___ traffic on this bridge at five o'clock.", "heavy|strong|full|high", "heavy traffic: giao thông đông đúc.", "Cụm heavy traffic.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Lúc năm giờ trên cầu này xe cộ luôn đông."),
 mc(G, "What time would you like ___ to your house?", "us to come|we come|that we come|us coming", "would like sb to V.", "would like us to come.", ("Sai cấu trúc.", "Sai cấu trúc.", "Cần to V."), "Bạn muốn chúng mình đến nhà lúc mấy giờ?"),
 mc(G, "___ of the people in this area work in tourism.", "Most|Almost|The most|Mostly", "Most of the + N: phần lớn.", "Most of the people.", ("almost all of.", "the most: so sánh nhất.", "mostly: chủ yếu (trạng từ)."), "Phần lớn người dân vùng này làm du lịch."),
 mc(V, "Dien Bien Phu is a popular tourist ___.", "destination|direction|decoration|description", "tourist destination: điểm du lịch.", "tourist destination.", ("direction: phương hướng.", "decoration: trang trí.", "description: mô tả."), "Điện Biên Phủ là điểm du lịch nổi tiếng."),
 mc(C, "“___ I open the gate for you?” – “Oh, yes, please. My hands are full.”", "Shall|Would|Do|Did", "Shall I …?: đề nghị giúp.", "Đề nghị giúp → Shall I.", ("Would you … mới là câu mời.", "Do I …? hỏi thói quen.", "Hỏi quá khứ."), "“Mình mở cổng giúp bạn nhé?” – “Ừ, nhờ bạn. Tay mình bận hết rồi.”"),
 mc(V, "My cousin is a ___. She writes for a daily newspaper.", "journalist|novelist|scientist|pianist", "journalist: nhà báo.", "newspaper → journalist.", ("novelist: tiểu thuyết gia.", "scientist: nhà khoa học.", "pianist: nghệ sĩ piano."), "Chị họ tôi là nhà báo. Chị viết cho một tờ nhật báo."),
 mc(G, "Teenagers always want to have the ___ phones.", "latest|later|last|lately", "the latest: mới nhất.", "điện thoại mới nhất.", ("later: muộn hơn, sau này.", "last: cuối cùng, vừa rồi.", "lately: gần đây (trạng từ)."), "Thanh thiếu niên luôn muốn có điện thoại mới nhất."),
 """• follow rules. • very little. • make an appointment. • heavy traffic. • would like sb to V. • Most of the. • Shall I? • the latest.""")

verbs = (
 vb("I couldn't go to school yesterday because I ___ (have) a bad cold.", "had", "have a cold không dùng tiếp diễn; quá khứ đơn.", "yesterday → had.", "Hôm qua tôi không đi học được vì bị cảm nặng."),
 vb("At break some students just sit and ___ (talk) with their friends.", "talk", "Hai động từ song song: sit and talk.", "sit → talk.", "Giờ ra chơi vài học sinh chỉ ngồi nói chuyện với bạn."),
 vb("Tom is good at ___ (make) model planes.", "making", "good at + V-ing.", "at → making.", "Tom giỏi làm mô hình máy bay."),
 vb("Brush your teeth twice a day ___ (keep) them healthy.", "to keep || in order to keep || so as to keep", "to V chỉ mục đích.", "to keep them healthy.", "Đánh răng hai lần mỗi ngày để răng khỏe."),
 vb("This song ___ (write) by a teenager two years ago.", "was written", "Bị động quá khứ đơn.", "two years ago → was written.", "Bài hát này do một thiếu niên viết hai năm trước."),
 """• had a cold. • sit and talk. • good at V-ing. • to V chỉ mục đích. • was written.""")

wfs = (
 fw("Computer games can be ___, so set a time limit. (ADDICT)", "addictive", "addict → addictive: gây nghiện.", "be + tính từ.", "Trò chơi điện tử có thể gây nghiện, nên hãy đặt giới hạn thời gian.", ["addictive|əˈdɪktɪv|gây nghiện"]),
 fw("The smell from the river was so ___ that we had to close the windows. (PLEASE)", "unpleasant", "please → unpleasant: khó chịu.", "Phải đóng cửa sổ → nghĩa xấu.", "Mùi từ con sông khó chịu đến mức chúng tôi phải đóng cửa sổ.", ["unpleasant|ʌnˈpleznt|khó chịu"]),
 fw("Children are usually more ___ than old people. (ENERGY)", "energetic", "energy → energetic: năng động.", "more + tính từ.", "Trẻ em thường năng động hơn người già.", ["energetic|ˌenəˈdʒetɪk|năng động"]),
 fw("In ___ to English, she speaks Thai and Korean. (ADD)", "addition", "add → in addition to: ngoài … ra.", "Cụm in addition to.", "Ngoài tiếng Anh, cô ấy còn nói tiếng Thái và tiếng Hàn.", ["addition|əˈdɪʃn|sự thêm vào"]),
 fw("My uncle is a ___. He painted our living room. (DECORATE)", "decorator", "decorate → decorator: thợ trang trí nhà.", "a + danh từ chỉ người.", "Chú tôi là thợ trang trí nhà. Chú sơn phòng khách cho nhà tôi.", ["decorator|ˈdekəreɪtə(r)|thợ trang trí"]),
 """• addictive. • unpleasant. • energetic. • in addition to. • decorator.""")

errors = (
 fix("My uncle drives more [slow] than my father.", "slowly", "drive + trạng từ.", "slow → slowly.", "Chú tôi lái xe chậm hơn bố tôi."),
 fix("They went on a [two-weeks] trip to Laos.", "two-week", "Tính từ ghép không thêm s.", "two-weeks → two-week.", "Họ đi Lào hai tuần."),
 fix("I couldn't find my gloves, so I [borrow] my brother's.", "borrowed", "couldn't → quá khứ đơn.", "borrow → borrowed.", "Mình không tìm thấy găng tay nên mượn của em trai."),
 fix("Hoa likes beef more [as] fish.", "than", "more … than.", "as → than.", "Hoa thích thịt bò hơn cá."),
 fix("Nam is a member [in] the school badminton team.", "of", "a member of.", "in → of.", "Nam là thành viên đội cầu lông của trường."),
 """• more slowly. • two-week trip. • couldn't → borrowed. • more than. • a member of.""")

preps = (
 pp("Smoking is not allowed ___ public places.", "in", "in public places.", "in + nơi chốn.", "Không được hút thuốc ở nơi công cộng."),
 pp("The restaurant is open ___ midnight, so there is no need to hurry.", "until|till|at|to|after|past", "until: đến tận.", "open until midnight.", "Nhà hàng mở đến nửa đêm nên không cần vội."),
 pp("I often chat with my foreign friends ___ English.", "in", "in + ngôn ngữ.", "in English.", "Mình thường trò chuyện với bạn nước ngoài bằng tiếng Anh."),
 pp("The clown took part ___ every show that weekend.", "in", "take part in.", "took part + in.", "Chú hề tham gia mọi buổi diễn cuối tuần đó."),
 pp("The school is within walking distance ___ my house.", "of|from", "within walking distance of.", "distance + of.", "Trường ở gần nhà tôi, đi bộ là tới."),
 """• in public places. • until. • in English. • take part in. • within walking distance of.""")

cl = ("""Most cities have rules about music in the street, but New York has gone further: it chooses the musicians. Every spring about two hundred of them come to a big hall in the central station and play {1} front of thirty judges for exactly five minutes. The best seventy get a card and may play in the busiest underground stations.

Susan, who plays the saw, has had her card {2} twenty years. Yes, a saw – the tool for cutting wood! She bends it, touches it with a violin bow, and it sings {3} a ghost.

Street musicians do not earn a fixed salary. On a good day they may take home a hundred dollars, but on a wet Monday they may get {4}. So why do they do it? “In a concert hall people come because they have a ticket,” says Susan. “Here nobody has to stop. {5} somebody does stop, I know that it is really for the music.”""", [
 ("in", "in front of: trước mặt.", "in front of thirty judges."),
 ("for", "have had … for + khoảng thời gian.", "for twenty years."),
 ("like", "like + N: giống như.", "sings like a ghost."),
 ("nothing|little|less", "nothing: chẳng được gì.", "ngày mưa → chẳng có đồng nào."),
 ("When|If|Whenever", "When/If: khi, nếu.", "When somebody does stop."),
], """• in front of. • for twenty years. • like a ghost. • nothing. • when.""",
"""Phần lớn thành phố có quy định về âm nhạc đường phố, nhưng New York còn đi xa hơn: thành phố tuyển nhạc công. Mỗi mùa xuân khoảng hai trăm người đến đại sảnh nhà ga trung tâm và chơi {1} trước mặt ba mươi giám khảo đúng năm phút. Bảy mươi người giỏi nhất được cấp thẻ và được chơi ở những ga tàu điện ngầm đông nhất.

Susan, người chơi cái cưa, đã có thẻ {2} trong hai mươi năm. Vâng, cái cưa – dụng cụ cưa gỗ! Bà uốn cong nó, kéo bằng vĩ đàn, và nó hát {3} như một hồn ma.

Nhạc công đường phố không có lương cố định. Ngày may mắn họ có thể mang về một trăm đô la, nhưng thứ Hai mưa gió có khi {4} chẳng được đồng nào. Vậy sao họ vẫn làm? “Ở phòng hòa nhạc người ta đến vì có vé,” Susan nói. “Ở đây chẳng ai phải dừng lại. {5} Khi có người dừng lại, tôi biết đó thật sự là vì âm nhạc.”""")

reading = ("""Hoang wanted to be a pilot, but when he was fifteen, an eye doctor told him that it was impossible. He could see well enough to read and to drive, but not to fly.

He was sad for months. His parents bought him books about other jobs, and he did not open them. Then his science teacher took the class to the airport. The other students looked at the planes. Hoang looked at a tall glass tower.

“Who works up there?” he asked.

A woman in headphones showed them the room at the top. There were no engines and no clouds, only screens with small green lights. Each light was a plane with two hundred people in it. The woman spoke quietly, one sentence after another, and the lights moved apart, turned and came down one behind the other. “I haven't left the ground for eleven years,” she told them, “but I bring four hundred planes home every day.”

Hoang is twenty-six now, and he sits in the same chair. Last month a new pilot was landing in a storm for the first time, and his voice was shaking. “Don't look at the rain,” said Hoang. “Just listen to me.” Seven minutes later the plane was on the ground. The pilot came up to the tower to shake his hand. “I always wanted your job,” said Hoang. “Tonight,” answered the pilot, “I wanted yours.”""", [
 ask("Why couldn't Hoang become a pilot?", "His eyes weren't good enough.|His parents were against it.|He was afraid of flying.|He was bad at science.", "Đọc đoạn 1.", "an eye doctor told him that it was impossible.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Hoàng không làm phi công được? – Mắt không đủ tốt."),
 ask("What was Hoang interested in at the airport?", "The control tower|The biggest plane|The shops|The pilots' uniforms", "Đọc đoạn 2.", "Hoang looked at a tall glass tower.", ("Các bạn khác nhìn máy bay.", "Bài không nói vậy.", "Bài không nói vậy."), "Hoàng chú ý gì ở sân bay? – Đài kiểm soát."),
 ask("What does the woman mean by “I haven't left the ground”?", "She doesn't fly herself.|She lives at the airport.|She never goes home.|She has been ill.", "Hiểu nghĩa bóng.", "Chị không bay, chỉ dẫn đường cho máy bay.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Chị ấy có ý gì? – Chị không tự mình bay."),
 ask("How did the new pilot feel during the storm?", "Nervous|Bored|Proud|Sleepy", "Tìm his voice was shaking.", "Giọng run → lo lắng.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Phi công mới cảm thấy thế nào trong bão? – Lo lắng."),
 ask("What does the pilot's last sentence show?", "He thinks Hoang's work is important.|He wants to stop flying for ever.|He is angry with Hoang.|He doesn't like the tower.", "Suy luận.", "“Tonight I wanted yours”: trong bão anh ước được ở vị trí của Hoàng, trân trọng việc Hoàng làm.", ("Chỉ nói về tối đó.", "Anh đến bắt tay cảm ơn.", "Bài không nói vậy."), "Câu cuối của phi công cho thấy gì? – Anh trân trọng việc của Hoàng."),
], """Giấc mơ bay theo cách khác: hiểu cảm xúc và lời nói ẩn ý.""",
"""Hoàng muốn làm phi công, nhưng năm cậu mười lăm tuổi, bác sĩ mắt nói điều đó là không thể. Mắt cậu đủ tốt để đọc và lái xe, nhưng không đủ để bay.

Cậu buồn suốt nhiều tháng. Bố mẹ mua sách về các nghề khác, cậu chẳng mở ra. Rồi thầy dạy khoa học đưa cả lớp ra sân bay. Các bạn khác ngắm máy bay. Hoàng nhìn một tòa tháp kính cao.

“Ai làm việc trên kia ạ?” cậu hỏi.

Một chị đeo tai nghe dẫn cả lớp xem căn phòng trên đỉnh tháp. Không có động cơ, không có mây, chỉ có màn hình với những đốm sáng xanh nhỏ. Mỗi đốm sáng là một máy bay chở hai trăm người. Chị nói khẽ, câu này nối câu kia, và các đốm sáng tách ra, đổi hướng rồi lần lượt hạ xuống. “Mười một năm nay tôi chưa rời mặt đất,” chị kể, “nhưng mỗi ngày tôi đưa bốn trăm máy bay về nhà.”

Nay Hoàng hai mươi sáu tuổi và ngồi đúng chiếc ghế đó. Tháng trước một phi công mới lần đầu hạ cánh trong bão, giọng anh run run. “Đừng nhìn mưa,” Hoàng nói. “Chỉ cần nghe tôi.” Bảy phút sau máy bay đã ở mặt đất. Phi công lên tháp bắt tay anh. “Tôi luôn mơ công việc của anh,” Hoàng nói. “Tối nay,” phi công đáp, “tôi lại mơ công việc của anh.”""")

rws = (
 rw("Khanh is a fluent speaker of English.", "Khanh speaks", "English fluently || fluent English", "speak + trạng từ.", "a fluent speaker → speaks fluently.", "Khánh nói tiếng Anh trôi chảy."),
 rw("Our village has only two wells.", "There", "are only two wells in our village", "There are … in.", "has → There are … in.", "Làng tôi chỉ có hai cái giếng."),
 rw("Lan likes chicken better than any other food.", "Chicken is", "Lan's favourite food || Lan's favorite food || the food {that |which |}Lan likes best || the food {that |which |}Lan likes most", "favourite: yêu thích nhất.", "likes … better than any other → favourite.", "Thịt gà là món Lan thích nhất."),
 rw("No other city in Viet Nam is as big as Ho Chi Minh City.", "Ho Chi Minh City is", "the {biggest|largest} city in {Viet Nam|Vietnam}", "So sánh nhất.", "No other … as big as → the biggest.", "Thành phố Hồ Chí Minh là thành phố lớn nhất Việt Nam."),
 rw("The boy fell asleep during the film.", "While the boy", "was watching the film, he fell asleep", "While + quá khứ tiếp diễn.", "during the film → While … was watching.", "Khi đang xem phim, cậu bé ngủ quên."),
 """• speak fluently. • There are … in. • favourite. • the biggest. • While + was V-ing.""")

cues = (
 cu("The best way / prevent / a cold / be / wash / your hands / often.", "The best way to prevent a cold is to wash your hands often || The best way to prevent a cold is washing your hands often", "the best way to V is to V.", "way to prevent … is to wash.", "Cách tốt nhất phòng cảm lạnh là rửa tay thường xuyên."),
 cu("This flat / be / suitable / us / because / it / be / cheap / and / near / the centre.", "This flat is suitable for us because it is cheap and near the centre", "suitable for.", "is suitable for us.", "Căn hộ này hợp với chúng tôi vì rẻ và gần trung tâm."),
 cu("How / long / you / be / member / the school choir?", "How long have you been a member of the school choir", "How long + hiện tại hoàn thành.", "have you been a member of.", "Bạn là thành viên đội hợp xướng của trường bao lâu rồi?"),
 cu("My cap / have / a picture / a buffalo / it.", "My cap {has|had} a picture of a buffalo on it", "a picture of … on it.", "has a picture of … on it.", "Mũ của tôi có hình con trâu."),
 cu("If / I / have / more time, / I / learn / play / chess.", "If I had more time, I {would|'d|could} learn {to play|how to play} chess || If I have more time, I will learn {to|how to} play chess", "Điều kiện loại 2.", "had … would learn to play.", "Nếu có nhiều thời gian hơn, tôi sẽ học chơi cờ."),
 """• the best way to V. • suitable for. • How long have you been. • a picture of … on it. • Điều kiện loại 2.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
