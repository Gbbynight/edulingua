from kit8 import *

mcq = (
 mc(G, "It's at least three years since I ___ Mr. Huy.", "last saw|have last seen|last see|had last seen", "It's … since + quá khứ đơn.", "since I last saw.", ("Sai thì.", "Sai thì.", "Sai thì."), "Ít nhất ba năm rồi tôi chưa gặp ông Huy."),
 mc(G, "I'll tell Grandma the good news when I ___ her tomorrow.", "see|will see|saw|am going to see", "when + hiện tại (tương lai).", "when I see.", ("Không dùng will.", "Sai thì.", "Không dùng be going to."), "Mai gặp bà mình sẽ kể tin vui."),
 mc(G, "My grandfather is very ___ on old cowboy films.", "keen|fond|interested|eager", "keen on: thích.", "keen + on.", ("fond of.", "interested in.", "eager for/to V."), "Ông tôi rất thích phim cao bồi cũ."),
 mc(G, "The young man kindly offered to ___ me the way to the harbour.", "show|explain|describe|direct", "show sb the way.", "show me the way.", ("explain sth to sb.", "describe sth to sb.", "direct sb to."), "Chàng trai tốt bụng đề nghị chỉ đường ra cảng cho tôi."),
 mc(G, "Tam took an umbrella with her ___ she wouldn't get wet.", "so that|in order to|so as to|because of", "so that + mệnh đề.", "so that she wouldn't.", ("in order to + V.", "so as to + V.", "because of + N."), "Tâm mang ô để khỏi bị ướt."),
 mc(V, "I think Egypt is a ___ country with a long history.", "fascinating|fascinated|fascinate|fascination", "fascinating: hấp dẫn.", "a + tính từ + country.", ("Chỉ cảm giác.", "Động từ.", "Danh từ."), "Mình nghĩ Ai Cập là đất nước hấp dẫn có lịch sử lâu đời."),
 mc(G, "We had a party last Saturday, so I ___ spend the next morning cleaning the house.", "had to|must|have to|must have", "had to: đã phải.", "Quá khứ → had to.", ("Hiện tại.", "Hiện tại.", "Suy đoán."), "Thứ Bảy trước nhà có tiệc nên cả sáng hôm sau tôi phải dọn nhà."),
 mc(V, "These trainers don't ___ me. I need a size 38.", "fit|suit|match|agree", "fit: vừa cỡ.", "size 38 → fit.", ("suit: hợp màu, kiểu.", "match: tiệp màu.", "agree with."), "Đôi giày này không vừa. Mình cần cỡ 38."),
 mc(G, "Two hundred thousand dong ___ enough for a ticket and a snack.", "is|are|have|were", "Số tiền → động từ số ít.", "Two hundred thousand dong is.", ("Số tiền coi là một khối.", "Sai cấu trúc.", "Số nhiều."), "Hai trăm nghìn đồng đủ mua vé và đồ ăn nhẹ."),
 mc(C, "“How far is it to the nearest petrol station?” – “___”", "About two kilometres.|About two litres.|Since two o'clock.|Twice a week.", "How far → khoảng cách.", "About two kilometres.", ("Trả lời How much.", "Trả lời thời điểm.", "Trả lời How often."), "“Trạm xăng gần nhất cách bao xa?” – “Khoảng hai cây số.”"),
 """• It's … since I last saw. • when + hiện tại. • keen on. • show sb the way. • so that. • fascinating. • had to. • fit. • số tiền + is. • How far.""")

verbs = (
 vb("I found it hard to eat with a fork, but now I am used to ___ (use) one.", "using", "be used to + V-ing.", "am used to using.", "Mình từng thấy khó ăn bằng dĩa nhưng giờ quen rồi."),
 vb("Every day two boats ___ (leave) for the island, one at seven and one at noon.", "leave", "Lịch trình → hiện tại đơn.", "two boats leave.", "Mỗi ngày có hai chuyến tàu ra đảo, bảy giờ và mười hai giờ."),
 vb("My brother was made ___ (apologise) to the teacher.", "to apologise || to apologize", "be made + to V.", "was made to apologise.", "Anh tôi bị bắt xin lỗi cô giáo."),
 vb("The match had already begun when we ___ (find) our seats.", "found", "had V3 … when + quá khứ đơn.", "when we found.", "Trận đấu đã bắt đầu khi chúng tôi tìm được chỗ ngồi."),
 vb("This letter ___ (must / send) before Friday, or it will be too late.", "must be sent", "must be V3.", "must be sent.", "Lá thư này phải được gửi trước thứ Sáu, không thì muộn."),
 """• be used to V-ing. • Lịch trình. • be made to V. • when we found. • must be sent.""")

wfs = (
 fw("Dat makes friends easily because he is very ___. (SOCIETY)", "sociable", "society → sociable: hòa đồng.", "very + tính từ.", "Đạt dễ kết bạn vì rất hòa đồng.", ["sociable|ˈsəʊʃəbl|hòa đồng"]),
 fw("There are two ___ a day from Hanoi to Phu Quoc. (FLY)", "flights", "fly → flight: chuyến bay.", "two + danh từ số nhiều.", "Mỗi ngày có hai chuyến bay từ Hà Nội đến Phú Quốc.", ["flight|flaɪt|chuyến bay"]),
 fw("Thank you for your ___. I'll never forget it. (KIND)", "kindness", "kind → kindness: lòng tốt.", "your + danh từ.", "Cảm ơn lòng tốt của bạn. Mình sẽ không bao giờ quên.", ["kindness|ˈkaɪndnəs|lòng tốt"]),
 fw("Bell ___ demonstrated his telephone at an exhibition. (SUCCESS)", "successfully", "success → successfully: thành công.", "Trạng từ bổ nghĩa cho demonstrated.", "Bell trình diễn thành công chiếc điện thoại ở một triển lãm.", ["successfully|səkˈsesfəli|một cách thành công"]),
 fw("The most important festival for ___ people is Tet. (VIETNAM)", "Vietnamese", "Vietnam → Vietnamese: thuộc Việt Nam.", "Tính từ trước people.", "Lễ hội quan trọng nhất với người Việt là Tết.", ["festival|ˈfestɪvl|lễ hội"]),
 """• sociable. • flights. • kindness. • successfully. • Vietnamese.""")

errors = (
 fix("Do you know what time [does the shop open]?", "the shop opens", "Câu hỏi gián tiếp không đảo ngữ.", "→ the shop opens.", "Bạn có biết cửa hàng mở lúc mấy giờ không?"),
 fix("She has worked here [for] 2015.", "since", "since + mốc thời gian.", "for → since.", "Cô ấy làm ở đây từ năm 2015."),
 fix("My luggage [are] still at the airport.", "is", "luggage không đếm được.", "are → is.", "Hành lí của tôi vẫn ở sân bay."),
 fix("Let's go to the beach, [will] we?", "shall", "Let's …, shall we?", "will → shall.", "Ta đi biển nhé?"),
 fix("They have [such many] books that they need another room.", "so many|such a lot of", "so many + N + that.", "such many → so many.", "Họ có nhiều sách đến mức cần thêm một phòng."),
 """• Câu hỏi gián tiếp. • since 2015. • luggage is. • Let's …, shall we? • so many … that.""")

preps = (
 pp("Thank you very much ___ the birthday present.", "for", "thank sb for.", "Thank you + for.", "Cảm ơn bạn nhiều vì món quà sinh nhật."),
 pp("There was a fly ___ the ceiling right above my bed.", "on", "on the ceiling.", "on the ceiling.", "Có con ruồi trên trần nhà ngay trên giường mình."),
 pp("The bus leaves ___ ten minutes, so we must hurry.", "in", "in + khoảng thời gian: … nữa.", "in ten minutes.", "Mười phút nữa xe buýt chạy, ta phải nhanh lên."),
 pp("He translated the poem ___ French into Vietnamese.", "from", "translate from … into.", "from French into Vietnamese.", "Ông ấy dịch bài thơ từ tiếng Pháp sang tiếng Việt."),
 pp("The villagers live ___ growing coffee and pepper.", "by", "live by V-ing: sống bằng nghề.", "live + by.", "Dân làng sống bằng nghề trồng cà phê và hồ tiêu."),
 """• thank for. • on the ceiling. • in ten minutes. • translate from. • live by.""")

cl = ("""In front of Shibuya Station in Tokyo there is a bronze statue of a dog. It is the most popular meeting place in the city, and the dog's name {1} Hachiko.

Hachiko belonged to a professor called Ueno. Every morning the two of them walked to the station together, and every afternoon the dog went back to meet his master's train. One day in May 1925 the professor did not get off. He {2} died suddenly at work.

Hachiko was given to another family, but he ran away and returned to the station. He came back the next day at the same time, and the next. At first some of the station workers were unkind to {3}. Then a newspaper told his story, and people began to bring him food. He waited for almost ten years, in rain and in snow, {4} he died on a street near the station in 1935.

Scientists have wondered whether he was really waiting or just enjoyed the chicken from the food stalls. Perhaps both are true. In 2015 a second statue was put up at the university {5} the professor had worked. This one shows the dog jumping up at a man who has just come home.""", [
 ("is|was", "name số ít → is/was.", "the dog's name is Hachiko."),
 ("had", "Xảy ra trước → had died.", "He had died."),
 ("him|it|Hachiko", "him = Hachiko.", "unkind to him."),
 ("until|till", "until: cho đến khi.", "waited until he died."),
 ("where", "where: nơi mà.", "the university where he had worked."),
], """• is. • had died. • him. • until. • where.""",
"""Trước ga Shibuya ở Tokyo có bức tượng đồng một chú chó. Đó là nơi hẹn gặp được ưa thích nhất thành phố, và tên chú chó {1} là Hachiko.

Hachiko là chó của giáo sư Ueno. Mỗi sáng hai thầy trò cùng đi bộ ra ga, và mỗi chiều chú quay lại đón chuyến tàu của chủ. Một ngày tháng 5 năm 1925 giáo sư không xuống tàu. Ông {2} đã đột ngột qua đời ở chỗ làm.

Hachiko được giao cho gia đình khác, nhưng chú bỏ trốn về ga. Hôm sau chú lại đến đúng giờ, hôm sau nữa cũng vậy. Lúc đầu vài nhân viên nhà ga không tốt với {3} chú. Rồi một tờ báo kể chuyện của chú, và người ta bắt đầu mang thức ăn đến. Chú đợi gần mười năm, dưới mưa, dưới tuyết, {4} cho đến khi chết trên con phố gần ga năm 1935.

Các nhà khoa học tự hỏi chú thật sự đợi hay chỉ thích thịt gà ở quầy hàng. Có lẽ cả hai đều đúng. Năm 2015 bức tượng thứ hai được dựng ở trường đại học {5} nơi giáo sư từng làm việc. Tượng này tạc chú chó nhảy chồm lên một người đàn ông vừa về đến nhà.""")

reading = ("""In 1914 Ernest Shackleton wanted to be the first man to cross the Antarctic on foot. He failed completely. He never even began to walk. And yet people still study what he did.

His ship, the Endurance, got stuck in the ice before it reached land. For ten months twenty-eight men lived on board and waited for the ice to melt. Instead, it slowly crushed the ship. They had to jump out with three small boats, some food and a banjo. Shackleton had told them to leave everything heavy behind, but he made them keep the banjo. “It is medicine for the mind,” he said.

They camped on the floating ice for five months. When it broke up, they rowed for a week to a lonely island where no ship ever passed. Somebody had to get help. Shackleton chose five men, among them the two who complained most. He was afraid that they would spoil the mood of the others.

In a boat seven metres long, the six men sailed thirteen hundred kilometres through the worst sea in the world. They reached South Georgia, but on the wrong side. So Shackleton and two others climbed over mountains that had never been crossed. When they walked into the whaling station, children ran away from them, and the manager asked, “Who are you?”

It took him four attempts to get back to the men on the island. As his ship came near, he counted the figures on the beach through his glasses. Twenty-two. They were all there.""", [
 ask("What was Shackleton's plan in 1914?", "To walk across the Antarctic|To save a lost ship|To hunt whales|To live on an island", "Đọc đoạn 1.", "wanted to be the first man to cross the Antarctic on foot.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Kế hoạch của Shackleton? – Đi bộ băng qua Nam Cực."),
 ask("Why did the men keep the banjo?", "Music would keep them cheerful.|It wasn't heavy.|It was worth a lot of money.|They could burn it.", "Đọc đoạn 2.", "“It is medicine for the mind.”", ("Nó nặng nhưng vẫn giữ.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao giữ đàn banjo? – Nhạc giữ tinh thần vui."),
 ask("Why did he take the two men who complained most?", "So that they wouldn't make the others unhappy|Because they were the best sailors|Because they were ill|So that they could carry the food", "Đọc đoạn 3.", "He was afraid that they would spoil the mood of the others.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ông mang theo hai người hay than? – Để không ảnh hưởng người khác."),
 ask("Why did the children at the station run away?", "The men looked terrible.|There was a storm.|The men were shouting.|A whale had come.", "Suy luận.", "Sau nhiều tháng gian khổ, trông họ đáng sợ.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao trẻ con bỏ chạy? – Trông họ khủng khiếp."),
 ask("What was Shackleton's real success?", "He brought all his men home alive.|He crossed the Antarctic.|He saved the ship.|He found a new island.", "Đọc câu cuối.", "Twenty-two. They were all there.", ("Ông thất bại.", "Con tàu bị nghiền nát.", "Bài không nói vậy."), "Thành công thật sự? – Đưa mọi người trở về an toàn."),
], """Shackleton: thất bại về mục tiêu, thành công về con người.""",
"""Năm 1914 Ernest Shackleton muốn là người đầu tiên đi bộ băng qua Nam Cực. Ông thất bại hoàn toàn. Ông thậm chí chưa bắt đầu đi. Vậy mà người ta vẫn nghiên cứu việc ông làm.

Con tàu Endurance kẹt trong băng trước khi tới đất liền. Suốt mười tháng hai mươi tám người sống trên tàu đợi băng tan. Nhưng băng từ từ nghiền nát tàu. Họ phải nhảy ra với ba chiếc thuyền nhỏ, ít thức ăn và một cây đàn banjo. Shackleton bảo bỏ lại mọi thứ nặng, nhưng bắt giữ cây đàn. “Đó là thuốc cho tinh thần,” ông nói.

Họ cắm trại trên băng trôi năm tháng. Khi băng vỡ, họ chèo thuyền một tuần đến hòn đảo hoang không tàu nào đi qua. Phải có người đi tìm cứu trợ. Shackleton chọn năm người, trong đó có hai người hay than nhất. Ông sợ họ làm hỏng tinh thần những người khác.

Trên chiếc thuyền dài bảy mét, sáu người vượt một nghìn ba trăm ki-lô-mét qua vùng biển dữ nhất thế giới. Họ đến South Georgia nhưng nhầm phía. Shackleton và hai người nữa phải leo qua dãy núi chưa ai từng vượt. Khi họ bước vào trạm săn cá voi, trẻ con bỏ chạy, và người quản lí hỏi: “Các anh là ai?”

Phải đến lần thứ tư ông mới quay lại được với những người trên đảo. Khi tàu đến gần, ông đếm bóng người trên bãi qua ống nhòm. Hai mươi hai. Đủ cả.""")

rws = (
 rw("Although it was raining heavily, they finished the match.", "In spite of", "the heavy rain, they finished the match || the fact that it was raining heavily, they finished the match || the rain, they finished the match || heavy rain, they finished the match", "in spite of + N.", "raining heavily → the heavy rain.", "Dù mưa to họ vẫn đá xong trận."),
 rw("She started to play the violin when she was five.", "She has", "{played|been playing} the violin since she was five || {played|been playing} the violin since the age of five", "has V3 since.", "started when → has played since.", "Cô ấy chơi vi-ô-lông từ năm tuổi."),
 rw("“You should drink more water, Bac,” the doctor said.", "The doctor advised", "Bac to drink more water", "advise sb to V.", "You should → advised to.", "Bác sĩ khuyên Bắc uống thêm nước."),
 rw("No river in the world is longer than the Nile.", "The Nile is", "the longest river in the world || longer than any other river in the world", "So sánh nhất.", "No river … longer → the longest.", "Sông Nin là sông dài nhất thế giới."),
 rw("The guide spoke clearly. Everyone could understand her.", "The guide spoke clearly enough", "for everyone to understand (her)", "adv + enough + for sb + to V.", "→ clearly enough for everyone to.", "Hướng dẫn viên nói đủ rõ để ai cũng hiểu."),
 """• in spite of. • has played since. • advise sb to V. • the longest. • enough for sb to V.""")

cues = (
 cu("I / be / fond / listen / stories / my grandmother / tell.", "I am fond of listening to (the) stories {that |which |}my grandmother tells || I am fond of listening to (the) stories told by my grandmother || I'm fond of listening to (the) stories {that |which |}my grandmother tells", "fond of V-ing.", "fond of listening to.", "Mình thích nghe chuyện bà kể."),
 cu("The tiger / tie / a tree / while / the farmer / go / home.", "The tiger was tied to a tree while the farmer went home || The tiger was tied to a tree while the farmer was going home", "Bị động quá khứ; tie to.", "was tied to a tree.", "Con hổ bị trói vào gốc cây trong khi bác nông dân về nhà."),
 cu("You / ever / see / a film / 3D?", "Have you ever seen a film in 3D", "Have you ever V3.", "Have you ever seen … in 3D.", "Bạn đã bao giờ xem phim 3D chưa?"),
 cu("My grandfather / used / get up / early / feed / the buffaloes.", "My grandfather used to get up early to feed the buffaloes", "used to V; to V mục đích.", "used to get up … to feed.", "Ông tôi từng dậy sớm cho trâu ăn."),
 cu("Remember / turn off / the lights / before / leave / the classroom.", "Remember to turn off the lights before leaving the classroom || Remember to turn off the lights before you leave the classroom || Remember to turn the lights off before leaving the classroom || Remember to turn the lights off before you leave the classroom", "remember to V; before V-ing.", "Remember to turn off … before leaving.", "Nhớ tắt đèn trước khi rời lớp."),
 """• fond of V-ing. • was tied to. • Have you ever. • used to V. • remember to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
