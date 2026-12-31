from kit10 import *
seed(32)

phon = ([
 p("w**or**ker|ˈwɜːkə|ɜː|công nhân", "sh**or**t|ʃɔːt|ɔː|ngắn", "n**or**mal|ˈnɔːml|ɔː|bình thường", "st**or**m|stɔːm|ɔː|cơn bão"),
 p("y**ou**th|juːθ|uː|tuổi trẻ", "m**ou**se|maʊs|aʊ|con chuột", "s**ou**nd|saʊnd|aʊ|âm thanh", "ab**ou**t|əˈbaʊt|aʊ|về, khoảng"),
 p("p**a**per|ˈpeɪpə|eɪ|giấy", "lugg**a**ge|ˈlʌɡɪdʒ|ɪ|hành lí", "cott**a**ge|ˈkɒtɪdʒ|ɪ|nhà tranh", "langu**a**ge|ˈlæŋɡwɪdʒ|ɪ|ngôn ngữ"),
 p("s**o**ft|sɒft|ɒ|mềm", "h**o**tel|həʊˈtel|əʊ|khách sạn", "ph**o**ne|fəʊn|əʊ|điện thoại", "pr**o**gramme|ˈprəʊɡræm|əʊ|chương trình"),
 p("f**i**nger|ˈfɪŋɡə|ɪ|ngón tay", "surv**i**ve|səˈvaɪv|aɪ|sống sót", "wr**i**ter|ˈraɪtə|aɪ|nhà văn", "k**i**nd|kaɪnd|aɪ|tốt bụng"),
], """• or trong short, normal, storm đọc /ɔː/; sau w thường đọc /ɜː/: worker. • ou trong mouse, sound, about đọc /aʊ/; youth đọc /uː/.
• -age cuối từ thường đọc /ɪdʒ/: luggage, cottage, language. • o trong hotel, phone, programme đọc /əʊ/; soft đọc /ɒ/. • i trong survive, writer, kind đọc /aɪ/; finger đọc /ɪ/.""")

mcq = ([
 mc(G, "We ___ our grandparents in Can Tho two weeks ago.", "visited|visit|have visited|will visit", "ago → quá khứ đơn.", "two weeks ago → visited.", ("ago không đi với hiện tại đơn.", "ago không đi với hiện tại hoàn thành.", "ago không đi với tương lai."), "Chúng tôi thăm ông bà ở Cần Thơ hai tuần trước."),
 mc(G, "The doctor asked me if I ___ enough sleep every night.", "got|get to|am getting to|getting", "Câu gián tiếp: get → got.", "asked … if I got.", ("get to: đến, sai nghĩa.", "Sai cấu trúc.", "Thiếu động từ chia."), "Bác sĩ hỏi tôi mỗi đêm có ngủ đủ không."),
 mc(G, "___ Monday mornings, all the students salute the flag.", "On|In|At|From", "on + thứ + buổi.", "Monday mornings → On.", ("in the morning, nhưng on Monday mornings.", "at + giờ.", "from cần nêu mốc kết thúc."), "Sáng thứ Hai hằng tuần, toàn thể học sinh chào cờ."),
 mc(G, "The window was broken by the wind last night, ___?", "wasn't it|didn't it|was it|did it", "was broken → wasn't it.", "Câu bị động với was → wasn't it?", ("Động từ be không lấy didn't.", "Vế trước khẳng định, đuôi phải phủ định.", "Sai trợ động từ và không phủ định."), "Tối qua cửa sổ bị gió làm vỡ, đúng không?"),
 mc(G, "The shop was very crowded, ___ we decided to come back later.", "so|because|since|but", "so: vì vậy.", "Đông quá → quyết định quay lại sau: so.", ("because nêu lí do.", "since nêu lí do.", "but nêu ý trái ngược."), "Cửa hàng quá đông nên chúng tôi quyết định quay lại sau."),
 mc(G, "If our house ___ nearer the school, I would walk there every day.", "were|is|will be|had been", "Điều kiện loại 2: were.", "would walk → were.", ("is dùng trong câu loại 1.", "Không dùng will sau if.", "had been dùng trong câu loại 3."), "Nếu nhà mình gần trường hơn, ngày nào tôi cũng đi bộ."),
 mc(G, "The bag ___ was left on the bus belongs to a German tourist.", "which|who|whose|where", "which thay cho vật, làm chủ ngữ.", "The bag … was left → which.", ("who thay cho người.", "whose + danh từ.", "where thay cho nơi chốn."), "Chiếc túi bị bỏ quên trên xe buýt là của một du khách Đức."),
 mc(G, "Do you fancy ___ to the beach this weekend?", "going|to go|go|gone", "fancy + V-ing: thích, muốn làm gì.", "fancy going.", ("fancy không đi với to V.", "Thiếu -ing.", "Sai dạng."), "Cuối tuần này bạn có thích đi biển không?"),
 mc(G, "___ the soup was very hot, Tim finished it in two minutes.", "Although|Because|If|So", "Although: mặc dù.", "Súp rất nóng mà vẫn ăn hết nhanh → Although.", ("Because nêu lí do, sai nghĩa.", "If: nếu, sai nghĩa.", "So không đứng đầu mệnh đề phụ."), "Mặc dù súp rất nóng, Tim ăn hết trong hai phút."),
 mc(C, "Mum: “Can you take out the rubbish, please?” – Son: “___”", "Yes, of course.|No, thanks.|You're welcome.|The same to you.", "Nhận lời nhờ: Yes, of course.", "Can you …, please? là lời nhờ → Yes, of course.", ("Từ chối đồ mời.", "Đáp lại lời cảm ơn.", "Đáp lại lời chúc."), "Mẹ: “Con đổ rác giúp mẹ nhé?” – Con trai: “Vâng ạ.”"),
], """• ago + quá khứ đơn. • asked if + lùi thì. • on Monday mornings. • câu đuôi bị động. • so. • điều kiện loại 2. • which. • fancy + V-ing. • Although. • Yes, of course.""")

wfs = ([
 fw("Our new flat is ___ from the old one: it has a balcony. (DIFFER)", "different", "differ → different (tính từ): khác.", "be different from: khác với.", "Căn hộ mới khác căn cũ: nó có ban công.", ["different|ˈdɪfrənt|khác"]),
 fw("Listening to English songs is a good way to ___ your pronunciation. (IMPROVEMENT)", "improve", "improvement → improve (động từ): cải thiện.", "a way to + động từ nguyên thể → improve.", "Nghe bài hát tiếng Anh là cách tốt để cải thiện phát âm.", ["improve|ɪmˈpruːv|cải thiện"]),
 fw("Everybody should have the chance to get a good ___. (EDUCATE)", "education", "educate → education (danh từ): sự giáo dục.", "a good + danh từ → education.", "Ai cũng nên có cơ hội được học hành tốt.", ["education|ˌedʒuˈkeɪʃn|sự giáo dục"]),
 fw("If you make a plan, you will work more ___. (EFFECTIVE)", "effectively", "effective → effectively (trạng từ): hiệu quả.", "Bổ nghĩa cho work → trạng từ.", "Nếu lập kế hoạch, bạn sẽ làm việc hiệu quả hơn.", ["effectively|ɪˈfektɪvli|một cách hiệu quả"]),
 fw("A warm bath can be very ___ after a long day. (RELAX)", "relaxing", "relax → relaxing (tính từ): giúp thư giãn (tả vật, việc).", "A warm bath là vật → đuôi -ing.", "Tắm nước ấm rất thư giãn sau một ngày dài.", ["relaxing|rɪˈlæksɪŋ|giúp thư giãn"]),
], """• different from. • a way to + V. • -ation danh từ. • -ly trạng từ. • -ing tả vật.""")

cl = ("""Every evening at six o'clock, a quiet street in Bac Ha turns into a night market. The first one {1} held there about ten years ago, with only twelve stalls. Now there are more than eighty.

The night market is different {2} the day market. In the daytime, people come to buy vegetables and meat. At night, most of the {3} are tourists and young couples. They walk slowly, listen to music and try grilled corn or sweet potatoes. Some stalls sell things made by hand; {4} example, you can find cloth bags, bamboo flutes and silver rings.

The sellers {5} come from villages far away have to leave home early in the afternoon. It is hard work, but many of them enjoy it. “I sell honey,” says one woman, “but I also practise my English for free!”""", [
 ("was|is|has been|were", "Bị động quá khứ đơn: was + V3; the first one là số ít.", "about ten years ago → was held.", ("ago cần quá khứ.", "ago không đi với hiện tại hoàn thành.", "The first one là số ít.")),
 ("from|of|than|with", "different from: khác với.", "Cụm cố định different from.", ("Không nói different of.", "than đi với so sánh hơn.", "Không nói different with.")),
 ("customers|farmers|sellers|cooks", "customer: khách hàng.", "Khách du lịch và các cặp đôi đi chợ → customers.", ("farmer: nông dân.", "seller: người bán.", "cook: người nấu ăn.")),
 ("for|with|as|by", "for example: ví dụ.", "Cụm cố định for example.", ("Không nói with example.", "Không nói as example.", "Không nói by example ở nghĩa này.")),
 ("who|which|whom|whose", "who thay cho người, làm chủ ngữ.", "The sellers who come from.", ("which thay cho vật.", "whom làm tân ngữ.", "whose + danh từ.")),
], """• was + V3 với ago. • different from. • customer. • for example. • who.""",
"""Mỗi tối lúc sáu giờ, một con phố yên tĩnh ở Bắc Hà biến thành chợ đêm. Phiên chợ đầu tiên {1} được tổ chức khoảng mười năm trước, chỉ có mười hai quầy hàng. Nay có hơn tám mươi quầy.

Chợ đêm khác {2} với chợ ban ngày. Ban ngày, người ta đến mua rau và thịt. Ban đêm, phần lớn {3} khách hàng là du khách và các đôi bạn trẻ. Họ đi chậm rãi, nghe nhạc và ăn thử ngô nướng hoặc khoai lang. Một số quầy bán đồ làm bằng tay; {4} ví dụ, bạn có thể tìm thấy túi vải, sáo trúc và nhẫn bạc.

Những người bán hàng {5} đến từ các làng xa phải rời nhà từ đầu giờ chiều. Công việc vất vả, nhưng nhiều người thích. “Tôi bán mật ong,” một chị nói, “mà còn được luyện tiếng Anh miễn phí!”""")

reading = ("""Four hundred kilometres above our heads, a few men and women are living in space. Their home is the International Space Station, which flies around the Earth once every ninety minutes. This means that the crew can see sixteen sunrises and sixteen sunsets in one day!

People have lived on the station since November 2000. Most of them stay for about six months. They do experiments, repair machines and take photographs of our planet.

Everyday life is not easy when everything floats. The astronauts sleep in bags that are fixed to the wall, so that they do not hit anything during the night. They cannot have a shower, so they clean themselves with wet towels. Salt and pepper come as liquids, because tiny grains would fly around and get into the machines.

The human body changes in space, too. Without weight to carry, muscles and bones become weaker. To stay strong, every astronaut has to exercise for about two hours a day. When they come back to Earth, some of them cannot walk well at first, and a few let go of a cup in the air, forgetting that here it will fall!""", [
 ask("The passage is mainly about ___.", "daily life on the space station|how the space station was built|the first people on the moon|the history of photography", "Hỏi ý chính: các đoạn kể việc ăn, ngủ, tập luyện.", "Bài kể cuộc sống hằng ngày trên trạm vũ trụ.", ("Bài không kể việc xây dựng.", "Bài không nhắc mặt trăng.", "Chụp ảnh chỉ là một chi tiết."), "Bài chủ yếu nói về cuộc sống hằng ngày trên trạm vũ trụ."),
 ask("How long does the station take to go around the Earth once?", "Ninety minutes|Six months|Two hours|One day", "Tìm around the Earth once ở đoạn 1.", "Đoạn 1: once every ninety minutes.", ("Sáu tháng là thời gian mỗi người ở lại.", "Hai tiếng là thời gian tập thể dục.", "Một ngày có mười sáu lần mặt trời mọc."), "Trạm bay một vòng quanh Trái Đất mất bao lâu? – Chín mươi phút."),
 ask("Why do astronauts sleep in bags fixed to the wall?", "So that they do not hit things.|So that they keep warm.|So that they can see the Earth.|So that they save water.", "Tìm sleep in bags ở đoạn 3.", "Đoạn 3: so that they do not hit anything during the night.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao phi hành gia ngủ trong túi gắn vào tường? – Để không va vào đồ vật."),
 ask("What happens to the body in space?", "Muscles and bones get weaker.|People become heavier.|People need no exercise.|People cannot sleep at all.", "Tìm The human body ở đoạn 4.", "Đoạn 4: muscles and bones become weaker.", ("Trong không gian không có trọng lượng.", "Trái với bài: tập hai tiếng mỗi ngày.", "Bài kể họ ngủ trong túi."), "Cơ thể thay đổi thế nào trong không gian? – Cơ và xương yếu đi."),
 ask("Why might an astronaut let go of a cup after coming home?", "They are used to things floating.|They are too weak to hold it.|They do not like the drink.|They want to do an experiment.", "Suy luận từ câu cuối.", "Đoạn 4: forgetting that here it will fall → quen với đồ vật lơ lửng.", ("Bài không nêu lí do này.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao phi hành gia có thể buông cốc giữa không trung khi về nhà? – Vì quen với việc đồ vật lơ lửng."),
], """Bài đọc kể cuộc sống trên Trạm Vũ trụ Quốc tế. Câu Why: tìm so that, because. Câu cuối là câu suy luận.""",
"""Cách đầu chúng ta bốn trăm ki-lô-mét, vài người đàn ông và phụ nữ đang sống trong không gian. Nhà của họ là Trạm Vũ trụ Quốc tế, cứ chín mươi phút lại bay một vòng quanh Trái Đất. Nghĩa là phi hành đoàn có thể ngắm mười sáu lần mặt trời mọc và mười sáu lần mặt trời lặn trong một ngày!

Con người đã sống trên trạm từ tháng Mười Một năm 2000. Phần lớn ở lại khoảng sáu tháng. Họ làm thí nghiệm, sửa máy móc và chụp ảnh hành tinh của chúng ta.

Cuộc sống hằng ngày không dễ khi mọi thứ đều lơ lửng. Phi hành gia ngủ trong những chiếc túi gắn vào tường, để ban đêm không va vào thứ gì. Họ không thể tắm vòi sen, nên lau người bằng khăn ướt. Muối và hạt tiêu ở dạng lỏng, vì các hạt nhỏ sẽ bay khắp nơi và lọt vào máy móc.

Cơ thể con người cũng thay đổi trong không gian. Không phải mang trọng lượng, cơ và xương yếu đi. Để giữ sức khỏe, mỗi phi hành gia phải tập khoảng hai tiếng một ngày. Khi về Trái Đất, lúc đầu một số người đi lại chưa vững, và vài người buông chiếc cốc giữa không trung mà quên rằng ở đây nó sẽ rơi!""")

rws = ([
 rw("In spite of being tired, Mr Hai kept working.", "Although", "{he|Mr Hai} was {|very }tired, {he|Mr Hai} kept working", "In spite of + V-ing = Although + mệnh đề.", "being tired → he was tired.", "Mặc dù mệt, ông Hải vẫn tiếp tục làm việc."),
 rw("I don't know how to swim.", "I wish", "{that |}I {knew how to|could} swim", "wish + quá khứ đơn.", "don't know → knew.", "Ước gì mình biết bơi."),
 rw("“I must finish this report today,” said Mrs Thu.", "Mrs Thu said", "{that |}she {had to|must} finish {that|the|this} report {that day|today}", "Tường thuật: must → had to; today → that day.", "I must → she had to.", "Bà Thu nói bà phải làm xong báo cáo hôm đó."),
 rw("Lan spends thirty minutes a day tidying her room.", "It takes", "Lan {thirty|30} minutes {a|every|each|per} day to tidy her room || Lan {thirty|30} minutes to tidy her room {a|every|each|per} day || {thirty|30} minutes {a|every|each|per} day for Lan to tidy her room", "spend + thời gian + V-ing = It takes sb + thời gian + to V.", "spends … tidying → takes … to tidy.", "Mỗi ngày Lan mất ba mươi phút dọn phòng."),
 rw("We stayed at home because the weather was bad.", "Because of", "the bad weather, we stayed {|at }home || bad weather, we stayed {|at }home", "because + mệnh đề = because of + cụm danh từ.", "the weather was bad → the bad weather.", "Vì thời tiết xấu, chúng tôi ở nhà."),
], """• Although + mệnh đề. • wish + quá khứ đơn. • must → had to. • It takes sb … to V. • because of + cụm danh từ.""")

cues = ([
 cu("Our teacher / often / come / school / motorbike.", "Our teacher often comes to school by motorbike", "by + phương tiện; hiện tại đơn ngôi thứ ba số ít.", "comes to school by motorbike.", "Thầy giáo chúng tôi thường đến trường bằng xe máy."),
 cu("They / not write / each other / for / a long time.", "They {haven't|have not} written to each other for a long time", "Hiện tại hoàn thành với for; write to sb.", "haven't written to each other.", "Đã lâu họ không viết thư cho nhau."),
 cu("What / you / buy / if / you / win / the first prize / ?", "What would you buy if you won the first prize? || What will you buy if you win the first prize?", "Câu hỏi điều kiện loại 2: What would you + V if + quá khứ đơn?", "would you buy … if you won.", "Bạn sẽ mua gì nếu trúng giải nhất?"),
 cu("My father / used / play / volleyball / when / he / a student.", "My father used to play volleyball when he was a student", "used to + V.", "used to play; was a student.", "Hồi là sinh viên, bố tôi từng chơi bóng chuyền."),
 cu("Next month / we / visit / Hue, / which / famous / its palaces.", "Next month{|,} we {will|are going to} visit Hue, which is famous for its palaces || Next month{|,} we are visiting Hue, which is famous for its palaces || Next month{|,} we'll visit Hue, which is famous for its palaces || Next month{|,} we're {going to visit|visiting} Hue, which is famous for its palaces", "Mệnh đề quan hệ which; famous for: nổi tiếng về.", "will visit Hue, which is famous for.", "Tháng tới chúng tôi sẽ thăm Huế, nơi nổi tiếng về cung điện."),
], """• by motorbike. • haven't written to. • What would you … if. • used to V. • which is famous for.""")

build(32, Y21, phon, mcq, wfs, cl, reading, rws, cues)
