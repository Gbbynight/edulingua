from kit10 import *
seed(34)

phon = ([
 p("l**a**zy|ˈleɪzi|eɪ|lười", "h**a**ppen|ˈhæpən|æ|xảy ra", "tr**a**vel|ˈtrævl|æ|du lịch", "f**a**mily|ˈfæməli|æ|gia đình"),
 p("rel**y**|rɪˈlaɪ|aɪ|dựa vào", "quickl**y**|ˈkwɪkli|i|nhanh", "stor**y**|ˈstɔːri|i|câu chuyện", "memor**y**|ˈmeməri|i|trí nhớ"),
 p("sn**ow**|snəʊ|əʊ|tuyết", "fl**ow**er|ˈflaʊə|aʊ|hoa", "cr**ow**d|kraʊd|aʊ|đám đông", "d**ow**n|daʊn|aʊ|xuống"),
 p("t**ur**n|tɜːn|ɜː|rẽ, lượt", "s**u**ddenly|ˈsʌdənli|ʌ|đột nhiên", "b**u**tter|ˈbʌtə|ʌ|bơ", "disc**u**ss|dɪˈskʌs|ʌ|thảo luận"),
 p("me**ch**anic|məˈkænɪk|k|thợ máy", "**ch**ild|tʃaɪld|tʃ|đứa trẻ", "tea**ch**er|ˈtiːtʃə|tʃ|giáo viên", "ex**ch**ange|ɪksˈtʃeɪndʒ|tʃ|trao đổi"),
], """• a trong happen, travel, family đọc /æ/; lazy đọc /eɪ/. • y cuối rely có trọng âm đọc /aɪ/; không trọng âm đọc /i/.
• ow trong flower, crowd, down đọc /aʊ/; snow đọc /əʊ/. • u trong suddenly, butter, discuss đọc /ʌ/; ur trong turn đọc /ɜː/. • ch trong mechanic đọc /k/; còn lại /tʃ/.""")

mcq = ([
 mc(G, "Mr Quan usually teaches Physics, but this week he ___ Maths as well.", "is teaching|teaches usually|taught|teach", "this week trái với usually → hiện tại tiếp diễn.", "việc tạm thời tuần này → is teaching.", ("Sai trật tự và không diễn tả việc tạm thời.", "Quá khứ không hợp với this week đang diễn ra.", "Sai ngôi."), "Thầy Quân thường dạy Vật lí, nhưng tuần này thầy dạy cả Toán."),
 mc(G, "Hoa prefers films ___ have happy endings.", "which|who|whose|where", "which thay cho vật, làm chủ ngữ.", "films … have → which.", ("who thay cho người.", "whose + danh từ.", "where thay cho nơi chốn."), "Hoa thích phim có kết thúc vui."),
 mc(G, "If the sofa ___ smaller, it would fit in our living room.", "were|is|will be|had been", "Điều kiện loại 2: were.", "would fit → were.", ("is dùng trong câu loại 1.", "Không dùng will sau if.", "had been dùng trong câu loại 3."), "Nếu chiếc sô-pha nhỏ hơn, nó sẽ vừa phòng khách nhà tôi."),
 mc(G, "The concert will take place ___ the evening of 25 December.", "on|in|at|for", "on + buổi của một ngày cụ thể.", "the evening of 25 December → on.", ("in the evening, nhưng có ngày cụ thể thì dùng on.", "at + giờ.", "for + khoảng thời gian."), "Buổi hòa nhạc sẽ diễn ra vào tối 25 tháng Mười Hai."),
 mc(G, "The lift was out of order, ___ we had to climb six floors.", "so|because|although|since", "so: vì vậy.", "Thang máy hỏng → phải leo bộ: so.", ("because nêu lí do.", "although: mặc dù.", "since nêu lí do."), "Thang máy hỏng nên chúng tôi phải leo sáu tầng."),
 mc(G, "Our class suggested ___ warm clothes for children in the mountains.", "collecting|to collect|collect|collected", "suggest + V-ing.", "suggested collecting.", ("suggest không đi với to V.", "Thiếu -ing.", "Sai dạng."), "Lớp tôi gợi ý quyên góp quần áo ấm cho trẻ em vùng cao."),
 mc(V, "I like that jacket. The size is right and the colour ___ you.", "suits|agrees|matches with|goes", "suit sb: hợp với ai (kiểu, màu sắc).", "màu hợp với bạn → suits.", ("agree with, không nói agrees you.", "Không nói matches with you ở nghĩa này.", "go with + đồ vật, thiếu with."), "Tôi thích chiếc áo đó. Cỡ vừa và màu rất hợp với bạn."),
 mc(V, "The Lim ___ takes place in Bac Ninh on the thirteenth day of the first lunar month.", "Festival|Meeting|Lesson|Match", "festival: lễ hội.", "Hội Lim → the Lim Festival.", ("meeting: cuộc họp.", "lesson: bài học.", "match: trận đấu."), "Hội Lim diễn ra ở Bắc Ninh vào ngày mười ba tháng Giêng.", ["festival|ˈfestɪvl|lễ hội"]),
 mc(V, "He wears a suit at the office, but at weekends he prefers ___ clothes such as jeans and T-shirts.", "casual|formal|official|national", "casual: thường ngày, thoải mái.", "jeans and T-shirts → casual.", ("formal: trang trọng, trái nghĩa.", "official: chính thức.", "national: thuộc quốc gia."), "Ở cơ quan anh ấy mặc com-lê, nhưng cuối tuần thích mặc đồ thoải mái như quần bò, áo phông."),
 mc(C, "Peter: “Would you like to go to the cinema tonight?” – Lan: “___ I have to look after my little brother.”", "I'm afraid I can't.|Yes, I'd love to.|That's a great idea!|Not at all.", "Từ chối lịch sự: I'm afraid I can't.", "Có lí do bận → từ chối.", ("Nhận lời, trái với câu sau.", "Đồng ý, trái với câu sau.", "Đáp lại lời cảm ơn."), "Peter: “Tối nay cậu đi xem phim không?” – Lan: “Tiếc là mình không đi được. Mình phải trông em.”"),
], """• this week + hiện tại tiếp diễn. • which. • điều kiện loại 2. • on the evening of. • so. • suggest + V-ing. • suit. • festival. • casual. • I'm afraid I can't.""")

wfs = ([
 fw("The accident happened because the driver was ___. (CARE)", "careless", "care → careless (tính từ): bất cẩn.", "Gây tai nạn → nghĩa xấu: careless.", "Tai nạn xảy ra vì người lái xe bất cẩn.", ["careless|ˈkeələs|bất cẩn"]),
 fw("Hue has a rich ___ and a long history. (CULTURAL)", "culture", "cultural → culture (danh từ): văn hóa.", "a rich + danh từ → culture.", "Huế có nền văn hóa phong phú và lịch sử lâu đời.", ["culture|ˈkʌltʃə|văn hóa"]),
 fw("___ is one of the reasons why floods are getting worse. (FOREST)", "Deforestation", "forest → deforestation (danh từ): nạn phá rừng.", "Lí do lũ lụt nặng hơn → phá rừng.", "Nạn phá rừng là một trong những lí do khiến lũ lụt nghiêm trọng hơn.", ["deforestation|ˌdiːˌfɒrɪˈsteɪʃn|nạn phá rừng"]),
 fw("I will give him your message as soon as he ___ me. (PHONE)", "phones|has phoned", "as soon as (tương lai) + hiện tại đơn.", "he là ngôi thứ ba số ít → phones.", "Tôi sẽ chuyển lời của bạn ngay khi anh ấy gọi cho tôi."),
 fw("My grandparents ___ vegetables when I arrived at their farm yesterday. (PLANT)", "were planting", "Quá khứ tiếp diễn: hành động đang xảy ra khi hành động khác xen vào.", "when I arrived → were planting.", "Khi tôi đến trang trại hôm qua, ông bà đang trồng rau."),
], """• -less: không có. • a rich culture. • de-…-ation. • as soon as + hiện tại đơn. • was/were V-ing when + V2.""")

cl = ("""Mrs Lien runs a homestay in Mai Chau. The wooden house on stilts once {1} to her grandparents, and the family has looked after it for more than sixty years. She and her husband also {2} chickens and ducks behind the house.

They don't employ anybody. Their two daughters help after school: the older one cooks, and the younger one, who speaks English best, talks to the guests. In spring and autumn the house is full, and the family can earn some {3} money by selling scarves that Mrs Lien weaves herself.

In the rainy months, however, very few visitors come. Last year Mrs Lien nearly {4} up the business, but her daughters asked her to go on. The older girl will leave home {5} Hanoi next year to study tourism. She has promised to come back with new ideas, a website and, she says, a bigger kitchen.""", [
 ("belonged|owned|has belonged|depended", "belong to: thuộc về; once + quá khứ đơn.", "once belonged to her grandparents.", ("own không đi với to.", "once (đã từng) cần quá khứ đơn.", "depend on, không phải depend to.")),
 ("raise|grow|rise|plant", "raise chickens: nuôi gà.", "raise + vật nuôi.", ("grow + cây trồng.", "rise: tăng lên, không có tân ngữ.", "plant + cây.")),
 ("extra|much of|any|many", "extra money: tiền thêm.", "Bán khăn để có thêm tiền.", ("Sai cấu trúc.", "any không đi sau some.", "many đi với danh từ đếm được.")),
 ("gave|turned|got|grew", "give up: từ bỏ.", "Vắng khách → suýt bỏ nghề: gave up.", ("turn up: xuất hiện.", "get up: thức dậy.", "grow up: lớn lên.")),
 ("for|at|in|of", "leave + nơi A + for + nơi B: rời A để đến B.", "leave home for Hanoi.", ("Không nói leave … at.", "Không nói leave … in.", "Không nói leave … of.")),
], """• belong to. • raise + vật nuôi. • extra money. • give up. • leave A for B.""",
"""Bà Liên mở một homestay ở Mai Châu. Ngôi nhà sàn gỗ từng {1} thuộc về ông bà của bà, và gia đình đã giữ gìn nó hơn sáu mươi năm. Bà và chồng còn {2} nuôi gà, vịt sau nhà.

Họ không thuê ai. Hai con gái giúp sau giờ học: cô chị nấu ăn, còn cô em, người nói tiếng Anh giỏi nhất, trò chuyện với khách. Mùa xuân và mùa thu nhà kín khách, và gia đình có thể kiếm {3} thêm tiền nhờ bán những chiếc khăn bà Liên tự dệt.

Tuy nhiên, vào những tháng mưa, rất ít khách đến. Năm ngoái bà Liên suýt {4} bỏ nghề, nhưng các con gái xin bà tiếp tục. Năm tới cô chị sẽ rời nhà {5} ra Hà Nội học ngành du lịch. Cô hứa sẽ trở về với những ý tưởng mới, một trang web và, cô nói, một căn bếp rộng hơn.""")

reading = ("""What do you do when your lamp stops working or your favourite jacket gets a hole in it? Most people throw the old thing away and buy a new one. In 2009, a Dutch journalist called Martine Postma had a better idea. She invited people in Amsterdam to bring their broken things to a “repair café”.

The idea is simple. Once or twice a month, volunteers who are good at fixing things meet in a school, a library or a community hall. Visitors bring toasters, bikes, clothes or toys. They don't leave them there and go home. Instead, they sit down with a volunteer and learn how to mend them. The help is free, and there is tea or coffee while you wait.

Today there are more than two thousand repair cafés around the world. They keep a lot of rubbish out of the ground, but that is not their only purpose. Neighbours who have never spoken before get to know each other over a broken radio. Older people can pass on skills that many young people have never learnt.

Not everything can be repaired, of course. But the volunteers say that about six out of ten things leave the café in working order. The other four at least get a second look before they are thrown away.""", [
 ask("What is a repair café?", "A place where people learn to mend broken things.|A shop that sells old furniture.|A restaurant for volunteers.|A school for young journalists.", "Đọc đoạn 1 và đoạn 2.", "Đoạn 2: sit down with a volunteer and learn how to mend them.", ("Bài không nói bán đồ.", "Có trà, cà phê nhưng không phải nhà hàng.", "Nhà báo là người lập ra."), "Repair café là gì? – Nơi mọi người học sửa đồ hỏng."),
 ask("Which of the following statements is NOT true?", "Visitors have to pay the volunteers.|The first repair café was in Amsterdam.|People can bring clothes and toys.|Repair cafés may take place in a library.", "Đối chiếu từng phương án với bài.", "Đoạn 2: The help is free.", ("Có trong đoạn 1.", "Có trong đoạn 2.", "Có trong đoạn 2."), "Điều nào KHÔNG đúng? – Khách phải trả tiền cho tình nguyện viên."),
 ask("About how many of the things are repaired successfully?", "Six out of ten|Four out of ten|All of them|Two out of ten", "Tìm con số ở đoạn cuối.", "Đoạn 4: about six out of ten things leave the café in working order.", ("Bốn là số không sửa được.", "Not everything can be repaired.", "Bài không nêu số này."), "Khoảng bao nhiêu đồ được sửa thành công? – Sáu trên mười."),
 ask("According to paragraph 3, repair cafés also ___.", "help neighbours to meet|sell cheap radios|find jobs for old people|teach foreign languages", "Tìm that is not their only purpose ở đoạn 3.", "Đoạn 3: Neighbours … get to know each other.", ("Bài không nói bán radio.", "Bài chỉ nói người lớn tuổi truyền kĩ năng.", "Bài không nói vậy."), "Theo đoạn 3, repair café còn giúp hàng xóm làm quen."),
 ask("What does the word “They” in the sentence “They don't leave them there and go home.” refer to?", "Visitors|Volunteers|Toasters and bikes|Libraries", "Xem chủ ngữ của câu ngay trước.", "Visitors bring toasters … They don't leave them there.", ("Tình nguyện viên là người giúp sửa.", "Đồ vật là them.", "Thư viện là nơi tổ chức."), "Từ “They” chỉ khách đến."),
], """Bài đọc giới thiệu mô hình quán sửa đồ. Câu NOT true: đối chiếu từng ý. Câu đại từ: xem câu trước.""",
"""Bạn làm gì khi đèn hỏng hay chiếc áo khoác yêu thích bị thủng? Phần lớn mọi người vứt đồ cũ đi và mua đồ mới. Năm 2009, một nhà báo Hà Lan tên Martine Postma có ý hay hơn. Bà mời người dân Amsterdam mang đồ hỏng đến một “quán sửa đồ”.

Ý tưởng rất đơn giản. Mỗi tháng một hai lần, các tình nguyện viên giỏi sửa chữa gặp nhau ở trường học, thư viện hoặc nhà cộng đồng. Khách mang theo máy nướng bánh mì, xe đạp, quần áo hoặc đồ chơi. Họ không để đồ lại rồi về nhà. Thay vào đó, họ ngồi cùng tình nguyện viên và học cách sửa. Việc giúp đỡ là miễn phí, và có trà hoặc cà phê trong lúc chờ.

Ngày nay có hơn hai nghìn quán sửa đồ trên thế giới. Chúng giúp bớt chôn lấp rất nhiều rác, nhưng đó không phải mục đích duy nhất. Những người hàng xóm chưa từng nói chuyện làm quen với nhau bên chiếc radio hỏng. Người lớn tuổi có thể truyền lại những kĩ năng mà nhiều người trẻ chưa từng học.

Tất nhiên không phải thứ gì cũng sửa được. Nhưng các tình nguyện viên nói khoảng sáu trên mười món đồ rời quán trong tình trạng dùng tốt. Bốn món còn lại ít nhất cũng được xem lại trước khi bị vứt đi.""")

rws = ([
 rw("We don't live near the sea.", "We wish", "{that |}we {lived|could live} near the sea", "wish + quá khứ đơn.", "don't live → lived.", "Chúng tôi ước được sống gần biển."),
 rw("People grow coffee in the Central Highlands.", "Coffee", "is grown in the Central Highlands {|by people} || is grown by people in the Central Highlands", "Bị động hiện tại đơn: is + V3.", "grow → is grown.", "Cà phê được trồng ở Tây Nguyên."),
 rw("“I want to be a nurse,” Thuy said.", "Thuy said", "{that |}she {wanted|wants} to be a nurse", "Tường thuật: hiện tại đơn → quá khứ đơn.", "I want → she wanted.", "Thủy nói bạn ấy muốn làm y tá."),
 rw("If you don't hurry, you will miss the train.", "Unless", "you hurry, you {will|'ll} miss the train", "Unless = If … not.", "If you don't hurry → Unless you hurry.", "Trừ khi nhanh lên, bạn sẽ lỡ tàu."),
 rw("Despite living far from school, Son is never late.", "Although", "{he|Son} lives far from school, {he|Son} is never late", "Despite + V-ing = Although + mệnh đề.", "living → he lives.", "Mặc dù sống xa trường, Sơn không bao giờ đi muộn."),
], """• wish + quá khứ đơn. • is + V3. • said + lùi thì. • Unless. • Although + mệnh đề.""")

cues = ([
 cu("If / it / be / sunny / this Saturday, / we / have / a picnic / our teacher.", "If it {is|'s} sunny this Saturday, we {will|'ll} have a picnic with our teacher", "Điều kiện loại 1; with: cùng với.", "is sunny → will have.", "Nếu thứ Bảy này trời nắng, chúng tôi sẽ đi dã ngoại cùng cô giáo."),
 cu("If / I / meet / a famous footballer, / I / ask / him / a photo.", "If I met a famous footballer, I {would|'d} ask him for a photo || If I meet a famous footballer, I {will|'ll} ask him for a photo", "Điều kiện loại 2 (loại 1 nếu có thể xảy ra); ask sb for sth.", "met → would ask him for.", "Nếu gặp một cầu thủ nổi tiếng, tôi sẽ xin anh ấy một tấm ảnh."),
 cu("My grandmother / never / travel / abroad / before.", "My grandmother has never {travelled|traveled} abroad before", "never: chưa từng → hiện tại hoàn thành.", "has never travelled.", "Bà tôi trước đây chưa bao giờ đi nước ngoài."),
 cu("The children / practise / the lion dance / the school yard / now.", "The children are {practising|practicing} the lion dance in the {school yard|schoolyard} now", "now → hiện tại tiếp diễn.", "are practising … in the school yard.", "Bây giờ bọn trẻ đang tập múa lân ở sân trường."),
 cu("It / be / important / children / drink / enough water / every day.", "{It is|It's} important for children to drink enough water every day || {It is|It's} important that children {should |}drink enough water every day", "It is + tính từ + for sb + to V.", "important for children to drink.", "Điều quan trọng là trẻ em uống đủ nước hằng ngày."),
], """• If + is, will. • ask sb for sth. • has never V3. • now + V-ing. • important for sb to V.""")

build(34, Y21, phon, mcq, wfs, cl, reading, rws, cues)
