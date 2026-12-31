from kit8 import *

mcq = (
 mc(G, "He left the shop without ___ for the newspaper.", "paying|pay|to pay|paid", "without + V-ing.", "without paying.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Ông ấy rời cửa hàng mà chưa trả tiền báo."),
 mc(G, "___ well your sister plays the violin!", "How|What|So|Such", "How + trạng từ + S + V!", "How well …!", ("What + danh từ.", "Không mở đầu câu cảm này.", "Such + danh từ."), "Chị bạn chơi vi-ô-lông hay quá!"),
 mc(G, "There aren't ___ chairs for everybody, so some of us will sit on the floor.", "enough|too|such|so", "enough + danh từ.", "enough chairs.", ("too + tính từ.", "such + danh từ (câu cảm).", "so + tính từ."), "Không đủ ghế cho mọi người nên vài người sẽ ngồi dưới sàn."),
 mc(G, "The old market is quite ___ the new one: they both sell the same things.", "similar to|different from|like as|the same", "similar to: giống với.", "bán cùng thứ → similar to.", ("Trái nghĩa.", "Sai cấu trúc.", "the same as."), "Chợ cũ khá giống chợ mới: cả hai bán cùng loại hàng."),
 mc(V, "A nurse measured my ___ and weight before I saw the doctor.", "height|high|tall|highly", "height: chiều cao.", "my + danh từ.", ("Tính từ.", "Tính từ.", "Trạng từ."), "Y tá đo chiều cao cân nặng trước khi tôi gặp bác sĩ."),
 mc(G, "He speaks slowly ___ everybody can understand him.", "so that|such that|in order to|as that", "so that + mệnh đề: để.", "so that everybody can.", ("such + danh từ + that.", "in order to + V.", "Sai cấu trúc."), "Ông ấy nói chậm để ai cũng hiểu."),
 mc(G, "My daughter dislikes ___ by coach because she gets carsick.", "travelling|travel|to be travelled|travelled", "dislike + V-ing.", "dislikes travelling.", ("Cần V-ing.", "Bị động, sai nghĩa.", "Cần V-ing."), "Con gái tôi không thích đi xe khách vì say xe."),
 mc(V, "Tuan is ___ of the danger of swimming here, so he never goes in alone.", "aware|afraid to|careless|sure that", "aware of: ý thức được.", "aware + of.", ("Thừa to.", "careless: bất cẩn.", "Thừa that."), "Tuấn ý thức được nguy hiểm khi bơi ở đây nên không bao giờ xuống một mình."),
 mc(G, "Hoa burnt her hand while she ___ dinner.", "was cooking|cooks|has cooked|is cooking", "while + quá khứ tiếp diễn.", "burnt … while … was cooking.", ("Sai thì.", "Sai thì.", "Sai thì."), "Hoa bị bỏng tay khi đang nấu bữa tối."),
 mc(C, "“May I speak to Mr. Ha, please?” – “___”", "Hold on, please.|He speaks well.|Yes, you may go.|I'm Ha's friend.", "Nói chuyện điện thoại: Hold on = giữ máy.", "Đề nghị chờ máy.", ("Không hợp nghĩa.", "Không hợp nghĩa.", "Không trả lời."), "“Cho tôi gặp ông Hà.” – “Xin giữ máy.”"),
 """• without V-ing. • How well! • enough + N. • similar to. • height. • so that. • dislike V-ing. • aware of. • Hold on, please.""")

verbs = (
 vb("The waste paper ___ (recycle) at the local factory next week.", "will be recycled || is going to be recycled", "Bị động tương lai.", "next week → will be recycled.", "Giấy vụn sẽ được tái chế ở nhà máy địa phương tuần tới."),
 vb("Would you mind if I ___ (turn) on the television?", "turned", "Would you mind if I + quá khứ đơn.", "if I turned.", "Mình bật ti vi có phiền bạn không?"),
 vb("I ___ (not / see) our old postman since he retired.", "haven't seen || have not seen", "since → hiện tại hoàn thành.", "since → haven't seen.", "Tôi chưa gặp lại bác đưa thư cũ từ khi bác nghỉ hưu."),
 vb("The tourist asked me if I ___ (know) how to speak English.", "knew", "Câu gián tiếp lùi thì.", "asked → knew.", "Du khách hỏi tôi có biết nói tiếng Anh không."),
 vb("She's never ___ (wear) that dress before.", "worn", "have never + V3.", "wear – wore – worn.", "Cô ấy chưa mặc chiếc váy đó bao giờ."),
 """• will be recycled. • Would you mind if I + quá khứ. • haven't seen since. • asked if … knew. • wear – wore – worn.""")

wfs = (
 fw("Fruit is an ___ part of our diet. (ESSENCE)", "essential", "essence → essential: thiết yếu.", "an + tính từ + danh từ.", "Trái cây là phần thiết yếu trong chế độ ăn.", ["essential|ɪˈsenʃl|thiết yếu"]),
 fw("Mr. Hung drove ___ and hit a tree. (CARE)", "carelessly", "care → carelessly: ẩu.", "drove + trạng từ, hậu quả xấu.", "Ông Hùng lái xe ẩu và đâm vào cây.", ["hit|hɪt|đâm"]),
 fw("This is the most ___ painting in the museum. (VALUE)", "valuable", "value → valuable: có giá trị.", "the most + tính từ.", "Đây là bức tranh giá trị nhất bảo tàng.", ["valuable|ˈvæljuəbl|quý giá"]),
 fw("The ___ of the light bulb in the nineteenth century changed people's lives. (INVENT)", "invention", "invent → invention: phát minh.", "The + danh từ + of.", "Việc phát minh bóng đèn vào thế kỉ mười chín đã thay đổi cuộc sống con người.", ["invention|ɪnˈvenʃn|phát minh"]),
 fw("Thank you for your ___. We had a great time at your house. (FRIENDLY)", "friendliness", "friendly → friendliness: sự thân thiện.", "your + danh từ.", "Cảm ơn sự thân thiện của bạn. Chúng tôi đã rất vui ở nhà bạn.", ["friendliness|ˈfrendlinəs|sự thân thiện"]),
 """• essential. • carelessly. • valuable. • invention. • friendliness.""")

errors = (
 fix("The film was so [bored] that she fell asleep.", "boring", "Tính chất của phim → boring.", "bored → boring.", "Phim chán đến mức cô ấy ngủ quên."),
 fix("The furniture [were] too expensive for me to buy.", "was|is", "furniture không đếm được → số ít.", "were → was.", "Đồ đạc quá đắt, tôi không mua nổi."),
 fix("He is [enough tall] to touch the light.", "tall enough", "adj + enough.", "enough tall → tall enough.", "Cậu ấy đủ cao để chạm vào đèn."),
 fix("Last year I [spend] a week in Tam Dao.", "spent", "Last year → quá khứ đơn.", "spend → spent.", "Năm ngoái tôi ở Tam Đảo một tuần."),
 fix("He is said [be] the most intelligent boy in the class.", "to be", "be said + to V.", "be → to be.", "Người ta nói cậu ấy thông minh nhất lớp."),
 """• boring. • furniture was. • tall enough. • spent. • be said to be.""")

preps = (
 pp("Mrs. Loan isn't here ___ the moment. Can I take a message?", "at", "at the moment: lúc này.", "Cụm at the moment.", "Lúc này cô Loan không có ở đây. Tôi nhắn lại được không?"),
 pp("Warm clothes protect us ___ the cold.", "from|against", "protect sb from.", "protect + from.", "Quần áo ấm bảo vệ ta khỏi cái lạnh."),
 pp("He was regarded ___ the best doctor in the district.", "as", "regard as: coi là.", "regarded + as.", "Ông được coi là bác sĩ giỏi nhất huyện."),
 pp("She borrowed a pair of gloves ___ her aunt.", "from", "borrow sth from sb.", "borrowed + from.", "Cô ấy mượn dì đôi găng tay."),
 pp("The injured boy was taken ___ hospital at once.", "to", "take sb to hospital.", "taken + to.", "Cậu bé bị thương được đưa đến bệnh viện ngay."),
 """• at the moment. • protect from. • regard as. • borrow from. • take to hospital.""")

cl = ("""Do you know what a “blue zone” is? It is one of the few places on earth {1} people often live to be a hundred. Okinawa, a group of islands in the south of Japan, is one of them.

Doctors who visited the islands expected to find a special fruit or medicine. Instead, they found simple habits. Old people there eat a lot of sweet potatoes and beans but very {2} meat. They stop eating when they are eighty per cent {3}. They also have no word for “retire”: Mr. Oshiro, who is ninety-seven, still goes fishing three times a week.

Perhaps the most important thing is friendship. When children are five years old, they are put in groups of five, and each group promises to {4} its members for the rest of their lives. One group of women has been meeting every afternoon for ninety-seven years! “It is much {5} to grow old,” one of them says, “when somebody would notice that your curtains are still closed.”""", [
 ("where|which|when|who", "where: nơi mà.", "places where people live.", ("which cần giới từ.", "Chỉ thời gian.", "Chỉ người.")),
 ("little|few|many|less", "little + không đếm được.", "very little meat.", ("few + đếm được.", "many + đếm được.", "very không đi với less.")),
 ("full|empty|hungry|thirsty", "full: no.", "no tám phần thì dừng.", ("empty: rỗng.", "hungry: đói.", "thirsty: khát.")),
 ("support|avoid|forget|punish", "support: giúp đỡ.", "Tình bạn → giúp đỡ nhau.", ("avoid: tránh.", "forget: quên.", "punish: phạt.")),
 ("easier|easy|easily|easiest", "much + so sánh hơn.", "much easier.", ("much cần so sánh hơn.", "Trạng từ.", "Không đi với much.")),
], """• where. • little meat. • full. • support. • much easier.""",
"""Bạn có biết “vùng xanh” là gì không? Đó là một trong số ít nơi trên trái đất {1} mà con người thường sống đến trăm tuổi. Okinawa, một nhóm đảo ở miền nam Nhật Bản, là một trong số đó.

Các bác sĩ đến thăm đảo tưởng sẽ tìm thấy loại quả hay thuốc đặc biệt. Thay vào đó họ thấy những thói quen giản dị. Người già ở đó ăn nhiều khoai lang và đậu nhưng rất {2} ít thịt. Họ ngừng ăn khi mới {3} no tám mươi phần trăm. Họ cũng không có từ “nghỉ hưu”: ông Oshiro, chín mươi bảy tuổi, vẫn đi câu cá ba lần một tuần.

Có lẽ điều quan trọng nhất là tình bạn. Khi trẻ lên năm, các em được xếp thành nhóm năm người, và mỗi nhóm hứa sẽ {4} giúp đỡ các thành viên đến hết đời. Một nhóm phụ nữ đã gặp nhau mỗi chiều suốt chín mươi bảy năm! “Già đi sẽ {5} dễ dàng hơn nhiều,” một bà nói, “khi có người để ý rằng rèm nhà bạn vẫn còn đóng.”""")

reading = ("""A blind date is a meeting between two people who don't know each other. The city library in Da Nang has started something similar – with books.

On a table near the door there are twenty parcels in brown paper. You can't see the title, the writer or the picture on the cover. There are only a few words written by the librarian, for example: “A dog, a long road and a boy who lies” or “Don't read this one on a train – people will ask why you are crying.” You choose a parcel, take it home and unwrap it.

The idea came from Ms. Nhung, the youngest librarian. She had noticed that readers always asked for the same thirty titles while thousands of good books stood on the shelves for years without moving. “People judge a book by its cover,” she says. “So I took the cover away.”

In the first month two hundred parcels were borrowed. Not everybody was happy. One man brought his book back after an hour because he had written it himself! But most readers were surprised in a good way. Phuong, a fifteen-year-old football fan, got a love story. “I would never have picked it up,” she says. “I read it in one night. Please don't tell my team.”""", [
 ask("What do readers know before they choose a parcel?", "A short hint about the story|The writer's name|The title|The price", "Đọc đoạn 2.", "There are only a few words written by the librarian.", ("You can't see … the writer.", "You can't see the title.", "Bài không nói vậy."), "Người đọc biết gì trước khi chọn? – Một gợi ý ngắn."),
 ask("Which problem did Ms. Nhung want to solve?", "Many good books were never borrowed.|The library had too few books.|Books were often stolen.|Readers talked too loudly.", "Đọc đoạn 3.", "thousands of good books stood on the shelves for years.", ("Thư viện có hàng nghìn cuốn.", "Bài không nói vậy.", "Bài không nói vậy."), "Cô Nhung muốn giải quyết vấn đề gì? – Nhiều sách hay không ai mượn."),
 ask("Why did one man return his book so quickly?", "It was his own book.|He couldn't read it.|It was too sad.|He didn't like dogs.", "Đọc đoạn 4.", "because he had written it himself.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao một người trả sách nhanh thế? – Đó là sách ông ấy viết."),
 ask("What does Phuong mean by “Please don't tell my team”?", "She is a little embarrassed.|She has lost the book.|She has left the team.|She is angry with them.", "Suy luận: fan bóng đá đọc truyện tình.", "Bạn ấy hơi ngượng vì thích truyện tình.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Phương có ý gì? – Hơi ngượng."),
 ask("What is the best title for the passage?", "Books with No Names|A Famous Writer|How to Repair Books|Football and Reading", "Chọn ý bao trùm.", "Sách bọc giấy, không tên.", ("Bài không về nhà văn.", "Bài không nói vậy.", "Chỉ là chi tiết."), "Tiêu đề hay nhất? – Những cuốn sách không tên."),
], """Hẹn hò với sách: mục đích, cách làm, phản hồi.""",
"""“Cuộc hẹn bí mật” là cuộc gặp giữa hai người chưa quen nhau. Thư viện thành phố Đà Nẵng đã bắt đầu một việc tương tự – với sách.

Trên chiếc bàn gần cửa có hai mươi gói bọc giấy nâu. Bạn không thấy tên sách, tác giả hay hình bìa. Chỉ có vài lời cô thủ thư viết, chẳng hạn: “Một chú chó, một con đường dài và một cậu bé nói dối” hoặc “Đừng đọc cuốn này trên tàu – người ta sẽ hỏi vì sao bạn khóc.” Bạn chọn một gói, mang về và mở ra.

Ý tưởng là của cô Nhung, thủ thư trẻ nhất. Cô nhận thấy độc giả cứ hỏi mãi ba mươi tựa sách, trong khi hàng nghìn cuốn hay nằm trên kệ nhiều năm không nhúc nhích. “Người ta đánh giá sách qua bìa,” cô nói. “Nên tôi bỏ bìa đi.”

Tháng đầu có hai trăm gói được mượn. Không phải ai cũng vui. Một ông mang trả sau một tiếng vì chính ông là tác giả! Nhưng phần lớn độc giả bất ngờ thú vị. Phương, mười lăm tuổi, mê bóng đá, nhận được một truyện tình. “Em sẽ chẳng bao giờ tự chọn nó,” bạn nói. “Em đọc một mạch trong đêm. Đừng kể với đội bóng của em nhé.”""")

rws = (
 rw("Hung learns more slowly than his brother.", "Hung's brother", "learns {faster|more quickly} than {Hung|Hung does|he does|him} || is a {faster|quicker} learner than Hung", "So sánh hơn trái nghĩa.", "more slowly → faster.", "Anh của Hùng học nhanh hơn cậu ấy."),
 rw("It is a good idea to have a holiday abroad.", "Having", "a holiday abroad is a good idea", "V-ing làm chủ ngữ.", "It is … to have → Having … is.", "Đi nghỉ ở nước ngoài là ý hay."),
 rw("They have to cancel the picnic because of the rain.", "The picnic", "has to be cancelled because of the rain || has to be canceled because of the rain", "Bị động với have to.", "have to cancel → has to be cancelled.", "Chuyến dã ngoại phải hủy vì mưa."),
 rw("The weather is fine, so we can go for a picnic.", "The weather is fine enough", "for us to go for a picnic", "adj + enough + for sb + to V.", "so we can go → enough for us to go.", "Thời tiết đủ đẹp để chúng tôi đi dã ngoại."),
 rw("“Do you know how to use this camera, Lan?” he said.", "He asked Lan", "{if|whether} she knew how to use {that|this} camera", "Câu hỏi gián tiếp Yes/No.", "Do you know → if she knew.", "Anh ấy hỏi Lan có biết dùng máy ảnh đó không."),
 """• faster than. • V-ing chủ ngữ. • has to be V3. • enough for sb to V. • asked if.""")

cues = (
 cu("Old car tires / can / recycle / make / shoes / and / sandals.", "Old car {tires|tyres} can be recycled to make shoes and sandals", "can be V3 + to V.", "can be recycled to make.", "Lốp xe cũ có thể được tái chế để làm giày dép."),
 cu("I / be / used / walk / school / so / I / not / need / a bike.", "I am used to walking to school, so I {do not|don't} need a bike", "be used to V-ing.", "am used to walking.", "Tôi quen đi bộ đến trường nên không cần xe đạp."),
 cu("Two of / my friends / born / the same day.", "Two of my friends were born on the same day", "were born on.", "were born on the same day.", "Hai người bạn của tôi sinh cùng ngày."),
 cu("It / be / nearly / ten years / since / my grandparents / leave / their village.", "It is nearly ten years since my grandparents left their village || {It's|It has} been nearly ten years since my grandparents left their village", "It is … since + quá khứ đơn.", "since … left.", "Gần mười năm từ khi ông bà tôi rời làng."),
 cu("What time / you / like / us / come / tomorrow evening?", "What time would you like us to come tomorrow evening", "would like sb to V.", "would you like us to come.", "Tối mai bạn muốn chúng mình đến lúc mấy giờ?"),
 """• can be recycled. • be used to V-ing. • were born on. • It is … since. • would like sb to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
