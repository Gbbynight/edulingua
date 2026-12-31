from kit7 import *

mcq = (
 mc(G, "Angkor Wat is one of the ___ temples in the world.", "largest|larger|large|most large", "one of the + so sánh nhất.", "one of the largest.", ("Cần so sánh nhất.", "Cần so sánh nhất.", "large dùng -est."), "Angkor Wat là một trong những ngôi đền lớn nhất thế giới."),
 mc(G, "Cool the burn with water at once ___ the pain.", "to ease|ease|easing|eased", "to V: để.", "to ease the pain.", ("Thiếu to.", "Cần to V chỉ mục đích.", "Cần to V chỉ mục đích."), "Hãy làm mát vết bỏng bằng nước ngay để giảm đau.", ["ease|iːz|làm dịu"]),
 mc(G, "Oanh promises that she ___ back before dinner.", "will be|be|has been|was", "promise that + will.", "promises … will be back.", ("Thiếu trợ động từ.", "Không hợp nghĩa tương lai.", "Không phải quá khứ."), "Oanh hứa sẽ về trước bữa tối."),
 mc(G, "“I've bought a robot cleaner.” – “That ___ interesting. How does it work?”", "sounds|hears|listens|says", "sound + tính từ: nghe có vẻ.", "That sounds interesting.", ("hear: nghe thấy.", "listen: lắng nghe.", "say: nói."), "“Mình mua rô-bốt lau nhà.” – “Nghe thú vị đấy. Nó hoạt động thế nào?”"),
 mc(G, "It isn't good for children ___ too late at night.", "to stay up|stay up|stayed up|stays up", "It isn't good for sb + to V.", "good for children to stay up.", ("Thiếu to.", "Cần to V.", "Cần to V."), "Trẻ em thức quá khuya là không tốt."),
 mc(G, "There were ___ people on the beach that we couldn't find a place to sit.", "so many|so much|such a|too many", "so many + N số nhiều + that.", "people đếm được → so many.", ("much + danh từ không đếm được.", "such a + danh từ số ít.", "too many không đi với that."), "Trên bãi biển đông người đến mức chúng tôi không tìm được chỗ ngồi."),
 mc(G, "I saw the boys ___ on the ice as I walked past.", "sliding|to slide|slides|are sliding", "see sb + V-ing.", "saw the boys sliding.", ("see sb không đi với to V.", "Sau tân ngữ không chia động từ.", "Sau tân ngữ không chia động từ."), "Tôi thấy bọn trẻ trượt trên băng khi đi ngang qua."),
 mc(V, "In some countries people make a fire by ___ two pieces of wood together.", "rubbing|cutting|cooking|drying", "rub: cọ xát.", "Cọ hai mảnh gỗ tạo lửa.", ("cut: cắt.", "cook: nấu.", "dry: làm khô."), "Ở một số nước người ta tạo lửa bằng cách cọ hai mảnh gỗ.", ["rub|rʌb|cọ xát"]),
 mc(G, "This path is quite different from ___ we took yesterday.", "the one|one|this|it", "the one: cái (đã xác định).", "the one we took yesterday.", ("Đã xác định nên cần the.", "this không đứng trước mệnh đề.", "it không đứng trước mệnh đề."), "Lối này khá khác lối hôm qua chúng ta đi."),
 mc(C, "“Which would you prefer, juice or milk?” – “___”", "Milk, please.|Yes, please.|No, I don't.|I like to.", "Câu hỏi chọn lựa: trả lời một thứ.", "Milk, please.", ("Không trả lời Yes/No.", "Không trả lời Yes/No.", "Không trả lời câu hỏi."), "“Bạn thích nước quả hay sữa?” – “Cho mình sữa.”"),
 """• one of the largest. • to V: để. • promise … will. • sound + adj. • good for sb to V. • so many … that. • see sb V-ing. • the one.""")

verbs = (
 vb("My uncle isn't used to ___ (eat) breakfast so early.", "eating", "be used to + V-ing.", "used to → eating.", "Chú tôi không quen ăn sáng sớm thế."),
 vb("The project ___ (carry) out by Grade 7 students next month.", "will be carried || is going to be carried || is being carried", "Bị động tương lai đơn.", "next month → will be carried out.", "Dự án sẽ do học sinh khối 7 thực hiện tháng tới."),
 vb("Tim saw his cousin while he ___ (cross) the street.", "was crossing", "while + quá khứ tiếp diễn.", "saw → was crossing.", "Tim thấy em họ khi đang băng qua đường."),
 vb("The guide asked us ___ (follow) him quietly.", "to follow", "ask sb to V.", "asked us → to follow.", "Hướng dẫn viên yêu cầu chúng tôi đi theo thật khẽ."),
 vb("I wish I ___ (have) more time to read.", "had", "wish + quá khứ đơn.", "wish → had.", "Ước gì tôi có nhiều thời gian đọc sách hơn."),
 """• be used to V-ing. • will be carried out. • while + was V-ing. • ask sb to V. • wish + quá khứ đơn.""")

wfs = (
 fw("There has been a big ___ in the school since the new head teacher came. (IMPROVE)", "improvement", "improve → improvement: sự cải thiện.", "a big + danh từ.", "Trường học tiến bộ nhiều từ khi có hiệu trưởng mới.", ["improvement|ɪmˈpruːvmənt|sự cải thiện"]),
 fw("The nurse covered the wound with a clean ___. (BAND)", "bandage", "band → bandage: băng gạc.", "a clean + danh từ.", "Y tá băng vết thương bằng băng sạch.", ["bandage|ˈbændɪdʒ|băng gạc"]),
 fw("I am ___ sorry for the trouble I have caused. (EXTREME)", "extremely", "extreme → extremely: vô cùng.", "trạng từ + tính từ.", "Tôi vô cùng xin lỗi vì rắc rối đã gây ra.", ["extremely|ɪkˈstriːmli|vô cùng"]),
 fw("This is a ___ park, so everybody can use it free of charge. (NATION)", "national", "nation → national: thuộc quốc gia.", "national park: vườn quốc gia.", "Đây là vườn quốc gia nên ai cũng vào được miễn phí.", ["national|ˈnæʃnəl|thuộc quốc gia"]),
 fw("Look at the time! We are going to miss the ___ of the film. (BEGIN)", "beginning", "begin → beginning: phần đầu.", "the + danh từ + of.", "Xem giờ kìa! Chúng ta sắp lỡ đoạn đầu phim.", ["beginning|bɪˈɡɪnɪŋ|phần đầu"]),
 """• improve → improvement. • bandage. • extremely. • national. • beginning.""")

errors = (
 fix("My mother is [very] tired to cook tonight.", "too", "too + adj + to V.", "very → too.", "Tối nay mẹ quá mệt không nấu ăn được."),
 fix("He turned off the TV so [as] his baby sister could sleep.", "that", "so that + mệnh đề.", "as → that.", "Cậu ấy tắt ti-vi để em gái ngủ được."),
 fix("Hoa told me that she [is] hungry, so I gave her some bread.", "was", "told → lùi thì.", "is → was.", "Hoa nói bạn ấy đói nên tôi cho bạn ấy ít bánh mì."),
 fix("Would you like [seeing] my stamp collection?", "to see", "would like + to V.", "seeing → to see.", "Bạn có muốn xem bộ sưu tập tem của mình không?"),
 fix("[This] trousers are the same as mine.", "These", "trousers số nhiều → These.", "This → These.", "Chiếc quần này giống hệt quần của tôi."),
 """• too … to V. • so that. • told … was. • would like to V. • these trousers.""")

preps = (
 pp("My brother is mad ___ basketball. He plays it every day.", "about|on", "mad about: mê mẩn.", "mad + about.", "Anh tôi mê bóng rổ. Ngày nào anh cũng chơi."),
 pp("I haven't been swimming ___ the end of August.", "since", "since + mốc.", "the end of August → since.", "Từ cuối tháng Tám tôi chưa đi bơi."),
 pp("The road goes ___ a tunnel under the mountain.", "through|into", "through: xuyên qua.", "through a tunnel.", "Con đường đi xuyên qua đường hầm dưới núi."),
 pp("She gave the money back ___ the man who had lost it.", "to", "give sth back to sb.", "back to the man.", "Cô ấy trả lại tiền cho người đánh mất."),
 pp("They were surprised ___ the size of the cave.", "at|by", "surprised at/by.", "surprised at the size.", "Họ ngạc nhiên về độ lớn của hang."),
 """• mad about • since • through • give back to • surprised at""")

cl = ("""In 1666 a small fire started in a baker's shop in London. It was one o'clock on a Sunday morning, and most people were {1}. The houses in those days were made of wood and stood very close {2} each other, so the fire jumped easily from roof to roof. There were no modern fire engines. People carried water from the river in leather buckets.

The fire burned for four days and {3} more than thirteen thousand houses. A man called Samuel Pepys wrote about it in his diary. He tells us that he buried his wine and his cheese in the garden {4} keep them safe!

Surprisingly, only a few people lost their lives. Afterwards the king ordered that new houses {5} be built of brick and that the streets must be wider.""", [
 ("asleep|sleepy|sleep|slept", "asleep: đang ngủ.", "Một giờ sáng → đang ngủ.", ("sleepy: buồn ngủ.", "Cần tính từ.", "Sai cấu trúc.")),
 ("to|from|with|by", "close to: gần.", "close to each other.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("destroyed|destroy|was destroyed|destroying", "Quá khứ đơn, chủ động.", "burned … and destroyed.", ("Câu ở quá khứ.", "Lửa phá, không bị phá.", "Cần động từ chia thì.")),
 ("to|for|so|that", "to V: để.", "to keep them safe.", ("Cần to V.", "Sai cấu trúc.", "Sai cấu trúc.")),
 ("must|may|can|might", "must: phải (mệnh lệnh).", "ordered that new houses must be built.", ("Mệnh lệnh không dùng may.", "can: có thể.", "might: có lẽ.")),
], """• asleep. • close to. • destroyed. • to keep. • must be built.""",
"""Năm 1666, một đám cháy nhỏ bùng lên ở tiệm bánh tại Luân Đôn. Lúc đó là một giờ sáng Chủ nhật, và hầu hết mọi người {1} đang ngủ. Nhà thời đó làm bằng gỗ và đứng rất gần {2} nhau, nên lửa dễ dàng lan từ mái này sang mái khác. Chưa có xe cứu hỏa hiện đại. Người ta xách nước sông bằng xô da.

Đám cháy kéo dài bốn ngày và {3} phá hủy hơn mười ba nghìn ngôi nhà. Một người tên Samuel Pepys viết về nó trong nhật kí. Ông kể đã chôn rượu và pho mát trong vườn {4} để giữ an toàn!

Đáng ngạc nhiên là chỉ ít người thiệt mạng. Sau đó nhà vua ra lệnh nhà mới {5} phải xây bằng gạch và đường phố phải rộng hơn.""")

reading = ("""Quang and his father were walking home from the football stadium when they saw an old man sitting on the pavement. A bicycle was lying next to him, and there were oranges all over the road. Blood was running down his arm.

“Dad, call 115,” said Quang. He had learnt first aid at school only two weeks before. He asked the man to sit still. Then he took off his clean football shirt, folded it and pressed it hard on the cut. “Please hold your arm up, Grandpa,” he said. “Higher than your heart.”

A motorbike driver stopped and offered to take the man to hospital at once. Quang shook his head. “He hit his head, too,” he explained. “We shouldn't move him before the doctor comes.” To keep the old man awake, he asked him about his grandchildren and the names of his chickens.

The ambulance came in eleven minutes. The nurse looked at the arm and then at Quang, who was shaking a little because of the cold wind. “You did everything right,” she said. A week later somebody left a big bag at Quang's door. There were twenty oranges in it and a new football shirt.""", [
 ask("What had happened to the old man?", "He had fallen off his bicycle.|He had been robbed.|He had lost his way.|He had eaten too many oranges.", "Suy luận từ chi tiết đoạn 1.", "Xe đạp nằm cạnh, cam lăn khắp đường, tay chảy máu.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Chuyện gì xảy ra với ông cụ? – Ông bị ngã xe đạp."),
 ask("Why did Quang press his shirt on the man's arm?", "To stop the bleeding|To keep the man warm|To clean the road|To hide the cut", "Tìm pressed it hard on the cut.", "Ép vết thương để cầm máu.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Quang ấn áo lên tay ông? – Để cầm máu."),
 ask("Why didn't Quang accept the driver's offer?", "It might be dangerous to move the man.|The driver was a stranger.|The hospital was too near.|The motorbike was too old.", "Tìm We shouldn't move him.", "He hit his head, too.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Quang không nhận lời người lái xe? – Di chuyển ông có thể nguy hiểm."),
 ask("Why did Quang ask about chickens?", "He wanted the man to stay awake.|He loved animals.|He wanted to buy one.|He was bored.", "Tìm To keep the old man awake.", "To keep the old man awake, he asked …", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Quang hỏi về đàn gà? – Để ông cụ tỉnh táo."),
 ask("Who most probably left the bag?", "The old man or his family|The nurse|The motorbike driver|Quang's father", "Suy luận từ cam và áo mới.", "Cam và áo mới thay chiếc áo Quang đã dùng.", ("Không có chi tiết nào gợi ý y tá.", "Không có chi tiết nào gợi ý.", "Không có chi tiết nào gợi ý."), "Ai có lẽ đã để lại chiếc túi? – Ông cụ hoặc gia đình ông."),
], """Câu chuyện về Quang sơ cứu một ông cụ bị ngã xe.""",
"""Quang và bố đang đi bộ từ sân bóng về thì thấy một ông cụ ngồi trên vỉa hè. Chiếc xe đạp nằm bên cạnh, cam lăn khắp đường. Máu chảy xuống cánh tay ông.

“Bố ơi, gọi 115 đi,” Quang nói. Bạn ấy vừa học sơ cứu ở trường hai tuần trước. Bạn ấy bảo ông ngồi yên. Rồi bạn ấy cởi chiếc áo bóng đá sạch, gấp lại và ấn mạnh lên vết cắt. “Ông giơ tay lên giúp cháu,” bạn ấy nói. “Cao hơn tim ạ.”

Một người đi xe máy dừng lại, đề nghị đưa ông đến bệnh viện ngay. Quang lắc đầu. “Ông còn bị đập đầu nữa,” bạn ấy giải thích. “Không nên di chuyển ông trước khi bác sĩ đến.” Để ông tỉnh táo, bạn ấy hỏi về các cháu và tên mấy con gà của ông.

Mười một phút sau xe cứu thương đến. Cô y tá nhìn cánh tay rồi nhìn Quang, lúc đó đang hơi run vì gió lạnh. “Cháu làm đúng hết rồi,” cô nói. Một tuần sau có ai đó để lại chiếc túi lớn trước cửa nhà Quang. Trong đó có hai mươi quả cam và một chiếc áo bóng đá mới.""")

rws = (
 rw("The river was so cold that nobody could swim in it.", "The river was too", "cold {for anybody|for anyone} to swim in || cold to swim in", "so … that couldn't = too … to V.", "Bỏ it.", "Sông quá lạnh không ai bơi được."),
 rw("We started building our house in May.", "We have", "{been building|built} our house since May", "started in = have been V-ing since.", "in May → since May.", "Chúng tôi xây nhà từ tháng Năm."),
 rw("My sister will wash the dishes after dinner.", "The dishes", "will be washed {by my sister after dinner|after dinner by my sister|after dinner}", "Bị động tương lai đơn.", "→ will be washed.", "Chị tôi sẽ rửa bát sau bữa tối."),
 rw("Hue is not as noisy as Ho Chi Minh City.", "Ho Chi Minh City is", "noisier than Hue || more noisy than Hue", "not as … as → so sánh hơn.", "noisy → noisier.", "Thành phố Hồ Chí Minh ồn ào hơn Huế."),
 rw("“Did you feed the cat, Long?” his mother asked.", "Long's mother asked him", "{if|whether} he had fed the cat || {if|whether} he fed the cat", "Gián tiếp: did → had V3.", "Did you feed → if he had fed.", "Mẹ hỏi Long đã cho mèo ăn chưa."),
 """• too … to V. • have been V-ing since. • will be V3. • noisier than. • asked if he had V3.""")

cues = (
 cu("People / used / believe / the earth / be / flat.", "People used to believe {that |}the earth was flat", "used to V; believe that.", "used to believe the earth was.", "Ngày xưa người ta tin trái đất phẳng."),
 cu("Could / you / show / me / how / use / this machine?", "Could you show me how to use this machine", "show sb how to V.", "show me how to use.", "Bạn chỉ mình cách dùng máy này được không?"),
 cu("My father / not drink / coffee / as much / he / used to.", "My father {does not|doesn't} drink as much coffee as he used to || My father {does not|doesn't} drink coffee as much as he used to", "as much … as he used to.", "doesn't drink as much coffee as.", "Bố tôi không uống nhiều cà phê như trước."),
 cu("Mount Everest / be / the highest / mountain / the world.", "Mount Everest is the highest mountain in the world", "the + so sánh nhất + in the world.", "the highest mountain in.", "Everest là ngọn núi cao nhất thế giới."),
 cu("I / be / sorry / I / break / your cup / yesterday.", "I am sorry {that |}I broke your cup yesterday || I'm sorry {that |}I broke your cup yesterday", "sorry (that) + mệnh đề; yesterday → quá khứ.", "sorry I broke.", "Xin lỗi, hôm qua mình làm vỡ cốc của bạn."),
 """• used to believe. • show sb how to V. • as much as he used to. • the highest … in the world. • sorry that.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
