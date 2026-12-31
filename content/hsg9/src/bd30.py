from kit9 import *

mcq = ([
 mc(G, "The old painter is known ___ in this house for thirty years.", "to have lived|to live|living|that he lived", "be known to have V3: được biết là đã làm gì.", "Việc đã xảy ra trước → to have lived.", ("to live nói về hiện tại, tương lai.", "Không nói be known living.", "Phải là It is known that he lived."), "Người ta biết rằng họa sĩ già từng sống ở ngôi nhà này ba mươi năm."),
 mc(G, "___ you need any help during the exam, please raise your hand.", "Should|If should|Unless|Had", "Đảo ngữ điều kiện loại 1: Should + S + V = If you should ….", "→ Should you need.", ("Không dùng If trước should ở dạng đảo.", "Unless: trừ khi, trái nghĩa.", "Had + S + V3 là điều kiện loại 3."), "Nếu em cần giúp gì trong giờ thi, hãy giơ tay."),
 mc(G, "It is essential that every visitor ___ a helmet inside the mine.", "wear|to wear|wore|is wearing", "It is essential that + S + V nguyên mẫu (giả định).", "→ wear.", ("Sau that là mệnh đề, không dùng to V.", "Không lùi về quá khứ.", "Không dùng tiếp diễn."), "Điều thiết yếu là mọi khách tham quan phải đội mũ bảo hộ trong hầm mỏ."),
 mc(G, "Cats like to be alone, ___ dogs prefer company.", "whereas|because|unless|so that", "whereas: trong khi (đối lập).", "Mèo thích một mình >< chó thích có bạn → whereas.", ("because: vì.", "unless: trừ khi.", "so that: để mà."), "Mèo thích ở một mình, trong khi chó thích có bạn."),
 mc(G, "The taxi is twenty minutes late. It ___ by now.", "should have arrived|must have arrived|need arrive|had to arrive", "should have V3: đáng lẽ đã phải.", "Xe trễ → đáng lẽ đã tới.", ("must have V3: chắc đã đến, trái với late.", "Sai cấu trúc.", "had to: đã phải (và đã làm)."), "Taxi trễ hai mươi phút rồi. Đáng lẽ giờ nó phải tới rồi."),
 mc(V, "I missed three lessons last week, so I have a lot of work to ___.", "catch up on|come up with|get on with it|look up to", "catch up on: làm bù, học bù.", "Nghỉ ba buổi → học bù.", ("come up with: nghĩ ra.", "Thừa it.", "look up to: kính trọng."), "Tuần trước tôi nghỉ ba buổi nên có nhiều bài phải học bù."),
 mc(V, "You must learn to stand ___ people who try to push you around.", "up to|up for|by|out of", "stand up to: đương đầu với.", "people who push you around → stand up to.", ("stand up for: bênh vực.", "stand by: ủng hộ, ở bên.", "Không nói stand out of theo nghĩa này."), "Em phải học cách đương đầu với những người muốn bắt nạt mình."),
 mc(V, "The ___ of flu closed four schools in the district.", "outbreak|outcome|breakdown|output", "outbreak: sự bùng phát (dịch bệnh).", "flu → outbreak.", ("outcome: kết quả.", "breakdown: sự hỏng hóc.", "output: sản lượng."), "Đợt bùng phát cúm khiến bốn trường trong huyện phải đóng cửa.", ["outbreak|ˈaʊtbreɪk|sự bùng phát"]),
 mc(V, "Dinosaurs were probably ___ after a huge rock hit the Earth.", "wiped out|worn out|sold out|left out", "wipe out: xóa sổ, tiêu diệt.", "Khủng long biến mất → wiped out.", ("worn out: kiệt sức, sờn rách.", "sold out: bán hết.", "left out: bỏ sót, bỏ rơi."), "Khủng long có lẽ đã bị xóa sổ sau khi một tảng đá khổng lồ đâm vào Trái Đất."),
 mc(V, "We should make ___ for Tam; he has only been learning English for a month.", "allowances|permissions|excuse|differences", "make allowances for: châm chước cho.", "Tâm mới học → châm chước.", ("Không nói make permissions for.", "Phải là make excuses for: tìm cớ.", "Không nói make differences for."), "Chúng ta nên châm chước cho Tâm; bạn ấy mới học tiếng Anh một tháng.", ["allowance|əˈlaʊəns|sự châm chước"]),
 mc(C, "“You're not allowed to take photos in here, sir.” – “___”", "I'm sorry, I didn't see the sign.|Yes, I like photography.|No, thanks.|You're welcome.", "Đáp khi bị nhắc nhở: xin lỗi và giải thích.", "Bị nhắc không được chụp ảnh → xin lỗi.", ("Không trả lời đúng lời nhắc.", "Dùng khi từ chối lời mời.", "Dùng khi đáp lời cảm ơn."), "“Thưa ông, ở đây không được chụp ảnh.” – “Xin lỗi, tôi không thấy tấm biển.”"),
 mc(C, "“I know the ticket is expensive, but this band only comes once.” – “___”", "I understand, but I still can't afford it.|Yes, please do.|I'd rather you did.|Here you are.", "Nêu ý kiến trái chiều lịch sự: I understand, but ….", "→ I understand, but I still can't afford it.", ("Dùng khi cho phép.", "Dùng khi muốn ai làm gì.", "Dùng khi đưa đồ."), "“Tôi biết vé đắt, nhưng ban nhạc này chỉ tới một lần.” – “Tôi hiểu, nhưng tôi vẫn không đủ tiền mua.”"),
], """• be known to have V3. • Should you need = If you should need. • It is essential that + S + V. • whereas. • should have V3. • catch up on, stand up to, wipe out. • make allowances for.""")

wfs = ([
 fw("The actors have a final ___ this evening before the show opens. (REHEARSE)", "rehearsal", "rehearse → rehearsal: buổi diễn tập.", "Sau a final cần danh từ → rehearsal.", "Tối nay các diễn viên có buổi diễn tập cuối trước khi công diễn.", ["rehearsal|rɪˈhɜːsl|buổi diễn tập"]),
 fw("The new machine works with great ___; it does in one hour what used to take a day. (EFFICIENT)", "efficiency", "efficient → efficiency: hiệu suất.", "Sau great cần danh từ → efficiency.", "Cái máy mới làm việc rất hiệu quả; một tiếng nó làm xong việc trước đây mất cả ngày.", ["efficiency|ɪˈfɪʃnsi|sự hiệu quả"]),
 fw("The council has turned down a ___ to cut down the trees by the lake. (PROPOSE)", "proposal|proposition", "propose → proposal: đề xuất.", "Sau a cần danh từ → proposal.", "Hội đồng đã bác bỏ đề xuất chặt hàng cây ven hồ.", ["proposal|prəˈpəʊzl|đề xuất"]),
 fw("There is a ___ for a cook at the school canteen; you should apply. (VACANT)", "vacancy", "vacant → vacancy: vị trí còn trống.", "Sau a cần danh từ → vacancy.", "Căng tin trường đang cần một đầu bếp; bạn nên nộp đơn.", ["vacancy|ˈveɪkənsi|vị trí trống"]),
 fw("Long ___ to loud noise can damage your hearing. (EXPOSE)", "exposure", "expose → exposure: sự tiếp xúc, phơi nhiễm.", "Sau Long cần danh từ → exposure to.", "Tiếp xúc lâu với tiếng ồn lớn có thể hại thính giác.", ["exposure|ɪkˈspəʊʒə|sự tiếp xúc"]),
 fw("My uncle gets a lot of ___ from growing orchids. (ENJOY)", "enjoyment", "enjoy → enjoyment: niềm vui.", "a lot of + danh từ → enjoyment.", "Chú tôi có nhiều niềm vui từ việc trồng lan.", ["enjoyment|ɪnˈdʒɔɪmənt|niềm vui"]),
 fw("You must send your ___ before the end of June. (APPLY)", "application|applications", "apply → application: đơn xin.", "Sau your cần danh từ → application.", "Bạn phải gửi đơn trước cuối tháng Sáu.", ["application|ˌæplɪˈkeɪʃn|đơn xin"]),
 fw("Since its ___, the magazine has won three prizes. (PUBLISH)", "publication", "publish → publication: sự xuất bản.", "Sau its cần danh từ → publication.", "Từ khi được xuất bản, tạp chí đã giành ba giải thưởng.", ["publication|ˌpʌblɪˈkeɪʃn|sự xuất bản"]),
], """• -al: rehearsal, proposal. • -cy: efficiency, vacancy. • exposure, enjoyment. • -tion: application, publication.""")

errors = ([
 fix("Ho Chi Minh City is [larger] city in Vietnam.", "the largest", "So sánh nhất: the + tính từ-est + in.", "in Vietnam → the largest.", "Thành phố Hồ Chí Minh là thành phố lớn nhất Việt Nam."),
 fix("How much time do you [take] on your homework every evening?", "spend", "spend time on: dành thời gian cho.", "→ spend.", "Mỗi tối bạn dành bao nhiêu thời gian làm bài tập về nhà?"),
 fix("Traffic jams are one of the biggest [problem] in our city.", "problems", "one of the + danh từ số nhiều.", "→ problems.", "Tắc đường là một trong những vấn đề lớn nhất của thành phố chúng tôi."),
 fix("Somebody had opened the bottle [by] a knife.", "with|using", "with + công cụ.", "a knife là dụng cụ → with.", "Ai đó đã mở chai bằng dao."),
 fix("[Although] his broken arm, Dat finished the race.", "Despite|In spite of", "Despite + danh từ.", "his broken arm là cụm danh từ → Despite.", "Dù bị gãy tay, Đạt vẫn về đích."),
], """• the largest … in. • spend time on. • one of the + N số nhiều. • with + công cụ. • Despite + N.""")

preps = ([
 pp("Please write your name ___ full, not just the first letters.", "in", "in full: đầy đủ.", "→ in full.", "Hãy viết họ tên đầy đủ, đừng chỉ viết chữ cái đầu."),
 pp("Drop ___ and have a cup of tea with us if you're near our house.", "in|by|round|over|around", "drop in/by: ghé chơi.", "→ Drop in.", "Nếu ở gần nhà chúng tôi thì ghé vào uống chén trà nhé."),
 pp("Long left school early; he dropped ___ at the age of fourteen.", "out", "drop out: bỏ học.", "→ dropped out.", "Long nghỉ học sớm; cậu bỏ học năm mười bốn tuổi."),
 pp("I'm afraid your last essay was not ___ to your usual standard.", "up", "up to standard: đạt chuẩn.", "→ up to.", "Cô e rằng bài luận vừa rồi của em không đạt mức thường ngày."),
 pp("Apart ___ a small scratch, the car is in perfect condition.", "from", "apart from: ngoại trừ.", "→ Apart from.", "Ngoại trừ một vết xước nhỏ, chiếc xe trong tình trạng hoàn hảo."),
], """• in full; drop in; drop out; up to standard; apart from.""")

cl = ("Đọc bài về hạt giống trong kho lạnh trên đảo và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Deep inside a mountain on a cold Norwegian island, there is a room full of seeds. It is {1} to tourists, and most of the year nobody works there. Countries from all over the world send boxes of seeds to this place, just in {2} something terrible happens to the plants at home.

Plants can be lost in many ways. A war may destroy a seed bank, a new disease may spread, or farmers may simply stop {3} an old kind of rice because a new one sells better. When an old plant disappears, we also {4} useful things in it, such as the power to live without much rain.

The seeds are {5} at about eighteen degrees below zero. At this temperature some of them can {6} alive for hundreds of years. Even if the electricity failed, the frozen mountain would keep them cold for a long time.

In 2015 the seeds were needed for the first time. Scientists {7} had left their seed bank in Syria because of the war asked for some of their boxes {8}. They planted the seeds in two other countries, and later sent new ones to the island.""",
[
 ("closed|shut down of|far|unable for", "be closed: đóng cửa (với khách).", "Không ai làm việc ở đó, không mở cho khách → closed.", ("Sai cấu trúc.", "Phải là far from.", "unable + to V, không đi với for.")),
 ("case|time|fact|order", "just in case: phòng khi.", "just in case something happens.", ("in time: kịp lúc.", "in fact: thực ra.", "in order + to V.")),
 ("growing|to grow|grow|grown", "stop + V-ing: thôi không làm nữa.", "Nông dân thôi trồng → growing.", ("stop to V: dừng lại để làm việc khác.", "Cần V-ing sau stop.", "V3 không đứng sau stop.")),
 ("lose|miss|fail|waste", "lose: mất.", "Cây cũ biến mất thì ta mất luôn đặc tính quý.", ("miss: lỡ, nhớ.", "fail: thất bại.", "waste: lãng phí.")),
 ("kept|held on|taken|made", "keep: cất giữ.", "are kept at -18°C.", ("hold on: giữ máy, bám chặt.", "take: lấy.", "make: làm ra.")),
 ("stay|become|save|continue", "stay alive: sống tiếp.", "stay + tính từ.", ("become alive: trở nên sống, sai nghĩa.", "save cần tân ngữ.", "Không nói continue alive.")),
 ("who|which|whose|they", "who thay cho người, làm chủ ngữ.", "Scientists who had left.", ("which chỉ vật.", "whose + danh từ.", "Câu sẽ có hai động từ chính không nối.")),
 ("back|again and|return|behind", "ask for something back: xin lại.", "Xin lại các hộp đã gửi → back.", ("Thừa and.", "return là động từ, danh từ.", "behind: phía sau.")),
],
"""• closed to tourists; just in case; stop V-ing; lose; be kept at; stay alive; ask for … back.""",
"""Sâu trong một ngọn núi trên hòn đảo lạnh giá của Na Uy, có một căn phòng đầy hạt giống. {1}Nơi này không mở cho khách du lịch, và gần như quanh năm không có ai làm việc ở đó. {2}Các nước trên khắp thế giới gửi những hộp hạt giống tới đây, phòng khi có chuyện khủng khiếp xảy ra với cây trồng ở quê nhà.

Cây trồng có thể mất đi theo nhiều cách. {3}Chiến tranh có thể phá hủy một ngân hàng hạt giống, một bệnh mới có thể lan rộng, hoặc nông dân đơn giản là thôi trồng một giống lúa cũ vì giống mới bán chạy hơn. {4}Khi một giống cây cũ biến mất, ta cũng mất những đặc tính có ích của nó, chẳng hạn khả năng sống mà không cần nhiều mưa.

{5}Hạt giống được cất giữ ở khoảng âm mười tám độ. {6}Ở nhiệt độ này, một số hạt có thể sống hàng trăm năm. Kể cả khi mất điện, ngọn núi đóng băng vẫn giữ lạnh cho chúng trong thời gian dài.

Năm 2015, lần đầu tiên người ta cần đến các hạt giống. {7}{8}Các nhà khoa học đã rời ngân hàng hạt giống ở Syria vì chiến tranh xin lại một số hộp của mình. Họ gieo hạt ở hai nước khác, rồi sau đó gửi hạt mới tới đảo.""")

reading = ("Đọc bài về thói quen đoán tính cách qua vẻ ngoài và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Before our class visited a home for retired people last autumn, our teacher gave us a strange task. We had to write down what we expected. My list was short: quiet, slow, bored, always talking about their health. Most of my friends had written almost the same words. "Good," said Ms Quyen, and she put the papers in her bag.

The first person I met there was a man called Mr Tho. He was eighty-three, and he beat me at table tennis, twice. A woman who used to fly planes was teaching two others how to edit videos. In the corner a noisy group was arguing about football. Nobody said a word about health until one of my friends asked, and even then the answer was "Fine, thank you. And yours?"

Before we left, Mr Tho showed us a sheet of paper. The people at the home had been given a task, too. Under "Teenagers" they had written: rude, lazy, always on the phone, not interested in old people. We looked at one another. Nobody was holding a phone, and we had stayed an hour longer than planned.

On the bus Ms Quyen gave our lists back without a word. There was no need for her to explain. The strange thing is that nobody had lied to us about old people, and nobody had lied to them about us. We had simply never checked. I still have my list. Whenever I hear someone say "they are all like that", I take it out and read it again.""",
[
 ask("What did the students write before the visit?", "What they thought old people were like|Questions for the old people|Their own bad habits|The rules of the home", "Tìm ý: “We had to write down what we expected.”", "Danh sách gồm các từ tả người già → điều các em nghĩ về họ.", ("Bài không nói các em viết câu hỏi.", "Các từ đó nói về người già.", "Bài không nhắc tới nội quy."), "Học sinh viết gì trước chuyến thăm? – Các em nghĩ người già thế nào."),
 ask("Which description fits the people at the home?", "Active and lively|Quiet and slow|Bored and lonely|Worried about their health", "Suy luận từ đoạn 2.", "Chơi bóng bàn, dạy dựng phim, tranh luận bóng đá → năng động.", ("Đó là điều học sinh tưởng tượng trước.", "Không có chi tiết nào cho thấy họ buồn chán.", "“Nobody said a word about health until one of my friends asked”."), "Mô tả nào hợp với những người ở đó? – Năng động, sôi nổi."),
 ask("“And yours?” in paragraph 2 asks about ___.", "the student's health|the student's football team|the student's list|the student's age", "Đại từ yours thay cho danh từ vừa nhắc.", "Câu hỏi là về sức khỏe → yours = your health.", ("Bóng đá là chuyện của nhóm ở góc phòng.", "Danh sách chưa được nhắc tới lúc đó.", "Bài không nói tới tuổi của học sinh."), "“And yours?” hỏi về sức khỏe của bạn học sinh."),
 ask("How did the students probably feel when they read the old people's list?", "Surprised, because it was not true of them|Proud, because it was kind|Angry with their teacher|Bored, because it was too long", "Suy luận: “We looked at one another. Nobody was holding a phone…”", "Danh sách chê thiếu niên, nhưng các em không như vậy → ngạc nhiên.", ("Các từ đó là lời chê.", "Bài không nói các em giận cô.", "Danh sách ngắn."), "Học sinh có lẽ cảm thấy thế nào khi đọc danh sách của người già? – Ngạc nhiên, vì nó không đúng với mình."),
 ask("What lesson did the writer learn?", "We should not judge a group before we know its people.|Old people should play more sport.|Teenagers should use their phones less.|Teachers should explain things clearly.", "Tìm ý chính ở đoạn cuối: “We had simply never checked.”", "Không nên đánh giá cả một nhóm người khi chưa tìm hiểu.", ("Bài không khuyên người già chơi thể thao.", "Đó chỉ là định kiến trong danh sách.", "“There was no need for her to explain.”"), "Tác giả rút ra bài học gì? – Không nên đánh giá một nhóm người khi chưa hiểu họ."),
], """• retired: đã nghỉ hưu. • beat: thắng. • edit: biên tập, dựng (phim). • argue about: tranh cãi về. • without a word: không nói lời nào.
Mẹo làm bài: “what lesson” thường nằm ở đoạn cuối; chọn ý khái quát, tránh ý chỉ đúng với một chi tiết.""",
"""Mùa thu năm ngoái, trước khi lớp tôi tới thăm một nhà dưỡng lão, cô giáo giao cho chúng tôi một nhiệm vụ lạ. Chúng tôi phải viết ra những gì mình nghĩ sẽ gặp. Danh sách của tôi ngắn: trầm lặng, chậm chạp, buồn chán, lúc nào cũng nói về sức khỏe. Hầu hết bạn bè tôi viết gần như y hệt. "Tốt," cô Quyên nói rồi cất các tờ giấy vào túi.

Người đầu tiên tôi gặp ở đó là ông Thọ. Ông tám mươi ba tuổi, và ông thắng tôi hai ván bóng bàn. Một bà từng lái máy bay đang dạy hai người khác cách dựng phim. Ở góc phòng, một nhóm ồn ào đang tranh cãi về bóng đá. Không ai nói một lời nào về sức khỏe cho tới khi một bạn tôi hỏi, và ngay cả khi đó câu trả lời cũng là "Khỏe, cảm ơn cháu. Còn cháu?"

Trước khi chúng tôi về, ông Thọ cho chúng tôi xem một tờ giấy. Những người ở đây cũng được giao một nhiệm vụ. Dưới chữ "Thiếu niên", họ viết: thô lỗ, lười biếng, lúc nào cũng dán mắt vào điện thoại, không quan tâm tới người già. Chúng tôi nhìn nhau. Không ai cầm điện thoại, và chúng tôi đã ở lại lâu hơn dự định một tiếng.

Trên xe buýt, cô Quyên trả lại danh sách cho chúng tôi mà không nói lời nào. Cô không cần phải giải thích. Điều lạ là không ai nói dối chúng tôi về người già, và cũng không ai nói dối họ về chúng tôi. Chỉ là chúng tôi chưa bao giờ kiểm chứng. Tôi vẫn giữ tờ danh sách. Mỗi khi nghe ai nói "bọn họ đều như thế cả", tôi lại lấy ra đọc.""")

op = ("Đọc bài về người phát minh ra cần gạt nước và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""One winter day in 1902, Mary Anderson was riding on a tram {1} New York. It was snowing, and the driver could not see anything {2} the front window. Every few minutes he had to stop the tram, get {3} and clean the glass by hand. The passengers were freezing, but nobody seemed to find it strange.

Mary did. {4} soon as she got home, she started to draw. Her idea was simple: a rubber arm on the outside of the window, moved {5} a handle inside. In 1903 she was given the rights to her invention. However, when she tried to sell it, companies told her that it was {6} no value. Some even said that it would take the driver's attention away from the road.

Some twenty years later, thousands of cars {7} using wipers. By then her rights had ended, and Mary never earned any money {8} her idea. Next time you are in a car in the rain, you might like to say thank you to her.""",
[
 ("in|through|across|around", "in + thành phố.", "a tram in New York."),
 ("through", "see through the window: nhìn qua cửa kính.", "could not see anything through the front window."),
 ("off|out|down", "get off: xuống (tàu điện).", "Dừng tàu, xuống lau kính → get off."),
 ("As", "As soon as: ngay khi.", "→ As soon as she got home."),
 ("by|with|using", "Rút gọn bị động: moved by + tác nhân/vật.", "moved by a handle."),
 ("of", "be of no value: không có giá trị.", "→ of no value."),
 ("were|began|started", "Quá khứ tiếp diễn: were + V-ing.", "thousands of cars (số nhiều) → were."),
 ("from|for|with|by|through", "earn money from: kiếm tiền từ.", "→ from her idea."),
],
"""• in New York; see through; get off; as soon as; moved by; of no value; earn money from.""",
"""{1}Một ngày mùa đông năm 1902, Mary Anderson đi trên một chiếc tàu điện ở New York. {2}Tuyết đang rơi, và người lái không nhìn thấy gì qua cửa kính trước. {3}Cứ vài phút ông lại phải dừng tàu, xuống xe và lau kính bằng tay. Hành khách rét cóng, nhưng dường như không ai thấy lạ.

Mary thì có. {4}Ngay khi về nhà, bà bắt đầu vẽ. {5}Ý tưởng của bà đơn giản: một thanh cao su ở phía ngoài cửa kính, điều khiển bằng một tay gạt bên trong. Năm 1903, bà được cấp quyền đối với phát minh của mình. {6}Tuy nhiên, khi bà tìm cách bán, các công ti bảo nó chẳng có giá trị gì. Một số còn nói nó sẽ làm người lái mất tập trung.

{7}Khoảng hai mươi năm sau, hàng nghìn chiếc xe dùng cần gạt nước. {8}Khi đó quyền của bà đã hết hạn, và Mary không bao giờ kiếm được đồng nào từ ý tưởng của mình. Lần tới khi ngồi ô tô dưới mưa, có lẽ bạn nên cảm ơn bà.""")

rws = ([
 re_("I'm sure Yen didn't write this letter; the handwriting isn't hers. → Yen ___ this letter; the handwriting isn't hers.", ["can't have written", "cannot have written", "couldn't have written", "could not have written"], "can't have V3: chắc chắn đã không.", "I'm sure … didn't → can't have written.", "Yến không thể nào đã viết lá thư này; đó không phải chữ của bạn ấy."),
 re_("The match was put off because it was very foggy. → Because of ___, the match was put off.", ["the thick fog", "the heavy fog", "the dense fog", "thick fog", "heavy fog", "dense fog", "the fog", "the foggy weather", "the very foggy weather", "very foggy weather", "foggy weather"], "because of + danh từ.", "very foggy → the thick fog.", "Trận đấu bị hoãn vì sương mù dày."),
 re_("I'm sorry I sold my old bicycle. → I wish I ___ my old bicycle.", ["hadn't sold", "had not sold"], "wish + quá khứ hoàn thành.", "I'm sorry I sold → wish I hadn't sold.", "Tôi ước mình đã không bán chiếc xe đạp cũ."),
 re_("You can borrow my camera if you look after it. → You can borrow my camera provided ___ it.", ["you look after", "that you look after", "you take care of", "that you take care of", "you take good care of", "that you take good care of"], "provided (that) + mệnh đề: miễn là.", "→ provided you look after.", "Bạn có thể mượn máy ảnh của tôi miễn là bạn giữ gìn nó."),
 re_("People believe that the fire started in the kitchen. → The fire is ___ in the kitchen.", ["believed to have started", "believed to have been started"], "be believed to have V3.", "started (quá khứ) → to have started.", "Người ta tin rằng đám cháy bắt đầu từ nhà bếp."),
 re_("Phong can't run as fast now as he could when he was at school. → Phong ___ when he was at school than he can now.", ["could run faster", "used to run faster", "ran faster", "was able to run faster"], "So sánh hơn ở quá khứ với hiện tại.", "can't run as fast now → could run faster then.", "Hồi còn đi học, Phong chạy nhanh hơn bây giờ."),
], """• can't have V3. • because of + N. • wish + hadn't V3. • provided (that). • be believed to have V3. • could run faster … than.""")

kws = ([
 key("We've eaten all the bread in the kitchen. (LEFT) → There ___ in the kitchen.", ["is no bread left", "isn't any bread left", "is not any bread left"], "There is no … left: không còn.", "We've eaten all → There is no bread left.", "Trong bếp không còn chút bánh mì nào."),
 key("If you mend that old umbrella, you'll waste your time. (WORTH) → That old umbrella isn't ___.", ["worth mending", "worth being mended"], "be worth V-ing: đáng làm.", "→ isn't worth mending.", "Chiếc ô cũ đó không đáng sửa."),
 key("Suddenly the little girl started crying. (BURST) → The little girl suddenly ___.", ["burst into tears", "burst out crying"], "burst into tears: òa khóc.", "→ burst into tears.", "Cô bé bỗng òa khóc."),
 key("Do you mind if I bring a friend? (OBJECTION) → Do you have ___ a friend?", ["any objection to my bringing", "any objection to me bringing", "any objection if I bring", "an objection to my bringing", "any objection to bringing"], "have any objection to + V-ing: phản đối.", "→ any objection to my bringing.", "Bạn có phản đối việc tôi đưa một người bạn theo không?"),
 key("The deaf man could understand almost nothing without his hearing aid. (HARDLY) → The deaf man could ___ without his hearing aid.", ["hardly understand anything"], "hardly … anything: hầu như không gì.", "almost nothing → hardly … anything.", "Người đàn ông điếc hầu như không hiểu gì nếu thiếu máy trợ thính."),
], """• There is no … left. • be worth V-ing. • burst into tears. • have any objection to V-ing. • hardly … anything.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe hai chị em Zoe và Harry bàn nhau mua một trò chơi cho buổi tối mưa. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Harry: It's still raining, Zoe. What shall we do this evening?
Zoe: Let's play a board game. There's a good shop on the corner.
Harry: We've got chess at home.
Zoe: Chess is only for two. Mum and Dad want to play as well.
Harry: All right, let's go and look.
Zoe: Here we are. Look at all these games!
Harry: What about this one? You have to build a railway across a map.
Zoe: Cousin Beth has it. It's fun, but it takes three hours. Dad will fall asleep.
Harry: Ha, that's true. And this one, with the sheep on the box?
Zoe: Let me see. Ages three to six. I think you're a bit old for that, Harry.
Harry: I like sheep! OK, how about the detective game? Somebody has stolen a cake, and we have to find out who.
Zoe: That sounds good. How long does it take?
Harry: About forty minutes. And four people can play.
Zoe: Perfect. How much is it?
Harry: Twenty-two pounds. Oh. I've only got ten.
Zoe: I've got the rest. But then you wash the dishes tonight.
Harry: What? That's not fair! You always say that.
Zoe: Fine. Whoever loses the game washes the dishes.
Harry: Agreed. Then I hope you like washing dishes!""",
[
 lq("Why don't they play chess?", "Four people want to play.|They have lost it.|Harry can't play it.|It takes too long.", "“Chess is only for two. Mum and Dad want to play as well.”", ("Harry nói nhà có cờ vua.", "Bài không nói Harry không biết chơi.", "Trò mất nhiều thời gian là trò đường sắt."), "Vì sao họ không chơi cờ vua? – Có bốn người muốn chơi."),
 lq("What is the problem with the railway game?", "It lasts a long time.|It is boring.|It is for small children.|Cousin Beth has broken it.", "“It's fun, but it takes three hours.”", ("Zoe nói trò đó vui.", "Trò cho trẻ nhỏ là trò có hình cừu.", "Beth có trò đó, bài không nói bị hỏng."), "Trò đường sắt có vấn đề gì? – Chơi rất lâu."),
 lq("In the detective game, what has been stolen?", "A cake|A sheep|A map|Some money", "“Somebody has stolen a cake”", ("Cừu ở trò khác.", "Bản đồ ở trò đường sắt.", "Bài không nói tiền bị trộm."), "Trong trò thám tử, cái gì bị trộm? – Một chiếc bánh."),
 lq("How do they pay for the game?", "They both give some money.|Harry pays for everything.|Their parents pay.|Beth lends them the money.", "Harry nói “I've only got ten.” Zoe đáp “I've got the rest.”", ("Harry chỉ có mười bảng.", "Bố mẹ không có ở đó.", "Beth chỉ được nhắc tới vì có trò đường sắt."), "Họ trả tiền thế nào? – Cả hai góp tiền."),
 lq("Who will wash the dishes tonight?", "The person who loses|Harry|Zoe|Their father", "“Whoever loses the game washes the dishes.”", ("Zoe đề nghị vậy lúc đầu, nhưng Harry không chịu.", "Harry chỉ nói đùa là mong Zoe thua.", "Bài không nói bố rửa bát."), "Ai sẽ rửa bát tối nay? – Người thua."),
], """• board game: trò chơi trên bàn cờ. • railway: đường sắt. • the rest: phần còn lại. • whoever: bất cứ ai.
Mẹo làm bài: đề nghị đầu tiên thường bị bác bỏ; đợi nghe Agreed / Perfect rồi mới chọn.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một phụ nữ gọi tới trung tâm cộng đồng để đặt phòng cho buổi hòa nhạc nhỏ. Hoàn thành phiếu đặt phòng, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Secretary: Parkside Centre, good afternoon.
Joanna: Hello. I teach music, and I need a room for my students' concert.
Secretary: How nice. When is the concert?
Joanna: On the sixteenth of June. It's a Friday.
Secretary: Let me check. The main hall is taken, but the garden room is free.
Joanna: The garden room? How many people can sit in there?
Secretary: Seventy.
Joanna: That should be enough. Is there a piano?
Secretary: Yes, there is, but it needs tuning. We'll ask someone to do that.
Joanna: Thank you. We'd like to serve something to drink at the end. Is that all right?
Secretary: Juice and water are fine, but no hot drinks, please. We've just bought a new carpet.
Joanna: I understand. And the price?
Secretary: It's usually eighty-five pounds, but for schools and teachers it's sixty.
Joanna: Wonderful. What time can we come in?
Secretary: From four o'clock. You'll have to be out by ten. And could I have your surname?
Joanna: It's Marsh. M, A, R, S, H.""",
[
 ln("Date of the concert: ___ June", "16|sixteenth|16th|the sixteenth|the 16th|sixteen", "“On the sixteenth of June.”", "Ngày hòa nhạc: 16 tháng Sáu."),
 ln("Room: the ___ room", "garden", "“the garden room is free.”", "Phòng: phòng nhìn ra vườn."),
 ln("Number of seats: ___", "70|seventy", "“How many people can sit in there?” – “Seventy.”", "Số chỗ ngồi: 70."),
 ln("Not allowed: ___ drinks", "hot", "“no hot drinks, please.”", "Không được phép: đồ uống nóng."),
 ln("Price for teachers: £___", "60|sixty", "“for schools and teachers it's sixty.”", "Giá cho giáo viên: 60 bảng."),
 ln("Surname: ___", "Marsh", "“It's Marsh. M, A, R, S, H.”", "Họ: Marsh."),
], """• be taken: đã có người đặt. • tune a piano: lên dây đàn. • carpet: thảm. • serve: phục vụ (đồ ăn, uống).
Mẹo làm bài: có hai mức giá; đọc kĩ dòng ghi chú “for teachers” để chọn đúng số.""")

build(30, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
