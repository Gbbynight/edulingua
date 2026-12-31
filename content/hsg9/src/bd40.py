from kit9 import *

mcq = ([
 mc(G, "He has no time for breakfast, let ___ for a long walk with the dog.", "alone|only|away|down", "let alone: huống chi.", "Bữa sáng còn không có thời gian, huống chi đi dạo lâu → let alone.", ("Không nói let only với nghĩa này.", "Không có let away.", "let down: làm thất vọng."), "Anh ấy không có thời gian ăn sáng, nói gì đến dắt chó đi dạo lâu."),
 mc(G, "Uyen always finishes her own work and then worries about ___.", "everyone else's|everyone's else|everyone elses|else everyone's", "everyone else's: của những người khác.", "Dấu sở hữu đặt sau else.", ("Đặt sai dấu sở hữu.", "Thiếu dấu nháy.", "Sai trật tự từ."), "Uyên luôn làm xong việc của mình rồi lo sang việc của mọi người khác."),
 mc(G, "The boy confessed ___ the broken window with his school bag.", "to hiding|hide|to hide|for hiding", "confess to V-ing: thú nhận.", "→ confessed to hiding.", ("Thiếu to và sai dạng.", "to ở đây là giới từ → V-ing.", "confess to, không phải for."), "Cậu bé thú nhận đã lấy cặp sách che ô cửa kính vỡ."),
 mc(G, "Hardly anybody came to the first concert, ___?", "did they|didn't they|did he not|came they", "Hardly anybody mang nghĩa phủ định → đuôi khẳng định, dùng they.", "→ did they?", ("Vế đầu đã mang nghĩa phủ định.", "Sai đại từ và thừa phủ định.", "Câu hỏi đuôi cần trợ động từ."), "Hầu như chẳng ai tới buổi hòa nhạc đầu tiên, đúng không?"),
 mc(G, "The weather is getting ___, so we had better take the tent down.", "worse and worse|bad and worse|worse and worst|more and more bad", "So sánh kép: so sánh hơn + and + so sánh hơn.", "→ worse and worse.", ("Cả hai phải là so sánh hơn.", "Không dùng so sánh nhất.", "bad có dạng worse."), "Thời tiết ngày càng xấu, nên chúng ta nên dỡ lều đi."),
 mc(V, "There were over fifty ___ for the job, but only three were invited to an interview.", "applicants|assistants|customers|audiences", "applicant: người xin việc.", "for the job, interview → applicants.", ("assistant: trợ lí.", "customer: khách hàng.", "audience: khán giả."), "Có hơn năm mươi người xin việc, nhưng chỉ ba người được mời phỏng vấn.", ["applicant|ˈæplɪkənt|người xin việc"]),
 mc(V, "I'm in no ___ for jokes tonight; I've just failed my driving test.", "mood|feeling|temper|heart", "be in no mood for: không có tâm trạng.", "Cụm cố định → mood.", ("Không nói in no feeling for.", "in a temper: đang cáu.", "Không nói in no heart for."), "Tối nay tôi không có tâm trạng đùa đâu; tôi vừa trượt bài thi lái xe."),
 mc(V, "The company was on the ___ of closing when a rich customer saved it.", "verge|corner|border|end", "on the verge of V-ing: sắp, suýt.", "Cụm cố định → verge.", ("Không nói on the corner of closing.", "border: biên giới.", "Không nói on the end of closing."), "Công ty sắp đóng cửa thì được một khách hàng giàu có cứu."),
 mc(V, "We had two hours before the train, so we played cards to ___ time.", "kill|lose|cut|hurt", "kill time: giết thời gian.", "Cụm cố định → kill.", ("lose time: mất thời gian.", "Không nói cut time với nghĩa này.", "Không nói hurt time."), "Còn hai tiếng nữa mới có tàu, nên chúng tôi chơi bài để giết thời gian."),
 mc(V, "Who came up ___ the idea of a school radio station?", "with|to|against|for", "come up with: nghĩ ra.", "+ the idea → with.", ("come up to: đến gần.", "come up against: gặp (khó khăn).", "come up for: đến lúc được xem xét."), "Ai nghĩ ra ý tưởng làm đài phát thanh của trường?"),
 mc(V, "Grandpa does his exercises day in, day ___, even when it snows.", "out|on|off|by", "day in, day out: ngày này qua ngày khác.", "Cụm cố định → out.", ("Không nói day in, day on.", "day off: ngày nghỉ.", "day by day: từng ngày."), "Ông tập thể dục ngày này qua ngày khác, kể cả khi tuyết rơi."),
 mc(C, "“I'm sorry I'm late. The bus broke down.” – “___”", "Don't worry. We've only just started.|You're right, it did.|Yes, please.|The same to you.", "Đáp lại lời xin lỗi: Don't worry.", "Người đến muộn xin lỗi → trấn an.", ("Người nói không ở trên xe buýt.", "Dùng khi nhận lời mời.", "Dùng đáp lại lời chúc."), "“Xin lỗi mình đến muộn. Xe buýt bị hỏng.” – “Đừng lo. Bọn mình mới bắt đầu thôi.”"),
], """• let alone. • everyone else's. • confess to V-ing. • Câu hỏi đuôi với hardly anybody. • worse and worse. • applicant; in no mood for; on the verge of; kill time; come up with; day in, day out.""")

wfs = ([
 fw("Wool and cotton are ___ materials. (NATURE)", "natural", "nature → natural: tự nhiên.", "Trước materials cần tính từ.", "Len và bông là các chất liệu tự nhiên.", ["natural|ˈnætʃrəl|tự nhiên"]),
 fw("This notebook is made from ___ paper. (CYCLE)", "recycled", "cycle → recycle → recycled: tái chế.", "Trước paper cần tính từ mang nghĩa bị động.", "Quyển vở này làm từ giấy tái chế.", ["recycled|ˌriːˈsaɪkld|tái chế"]),
 fw("A ___ is testing the water in our lake. (SCIENCE)", "scientist", "science → scientist: nhà khoa học.", "A … is testing → danh từ chỉ người.", "Một nhà khoa học đang kiểm tra nước hồ của chúng tôi.", ["scientist|ˈsaɪəntɪst|nhà khoa học"]),
 fw("The farm is so ___ that the postman comes only once a week. (ISOLATE)", "isolated", "isolate → isolated: hẻo lánh.", "so + tính từ + that.", "Trang trại hẻo lánh đến nỗi người đưa thư mỗi tuần chỉ tới một lần.", ["isolated|ˈaɪsəleɪtɪd|hẻo lánh, biệt lập"]),
 fw("A week after the operation he was still ___ to walk. (ABLE)", "unable", "able → unable: không thể.", "still … → chưa thể đi lại.", "Một tuần sau ca mổ, ông vẫn chưa đi lại được.", ["unable|ʌnˈeɪbl|không thể"]),
 fw("Stir the ___ until it turns yellow. (MIX)", "mixture", "mix → mixture: hỗn hợp.", "Stir the + danh từ.", "Khuấy hỗn hợp cho tới khi nó chuyển sang màu vàng.", ["mixture|ˈmɪkstʃə|hỗn hợp"]),
 fw("Saying goodbye at the airport was very ___ for all of us. (EMOTION)", "emotional", "emotion → emotional: xúc động.", "very + tính từ.", "Cuộc chia tay ở sân bay rất xúc động với tất cả chúng tôi.", ["emotional|ɪˈməʊʃənl|xúc động"]),
 fw("The leaflet gives useful ___ about bus times. (INFORM)", "information", "inform → information: thông tin.", "useful + danh từ không đếm được.", "Tờ rơi cung cấp thông tin hữu ích về giờ xe buýt.", ["information|ˌɪnfəˈmeɪʃn|thông tin"]),
], """• natural, recycled, isolated, unable, emotional. • scientist, mixture, information.""")

errors = ([
 fix("Our teacher trusts us just as much as we trust [she].", "her", "Tân ngữ sau động từ: her.", "trust + tân ngữ → her.", "Cô giáo tin chúng tôi cũng như chúng tôi tin cô."),
 fix("The key is either in the drawer [nor] under the mat.", "or", "either … or.", "→ either … or.", "Chìa khóa hoặc ở trong ngăn kéo hoặc ở dưới thảm."),
 fix("What is your new neighbour [alike]? – She's friendly and very funny.", "like", "What is somebody like?: người đó thế nào?", "→ What is … like?", "Hàng xóm mới của bạn là người thế nào? – Thân thiện và rất vui tính."),
 fix("Always taste the soup before [to add] more salt.", "adding|you add", "before + V-ing.", "→ before adding.", "Luôn nếm canh trước khi cho thêm muối."),
 fix("Can you show me how [for tie] this knot?", "to tie", "how to V: cách làm.", "→ how to tie.", "Bạn chỉ cho tôi cách thắt nút này được không?"),
], """• trust her. • either … or. • What is … like? • before V-ing. • how to V.""")

preps = ([
 pp("After two hours, the climbers succeeded ___ reaching the hut.", "in", "succeed in V-ing.", "→ succeeded in reaching.", "Sau hai tiếng, những người leo núi đã tới được căn lều."),
 pp("Everyone in the group contributed ___ the final report.", "to", "contribute to: đóng góp vào.", "→ contributed to.", "Mọi người trong nhóm đều đóng góp vào bản báo cáo cuối cùng."),
 pp("If you miss too many lessons, you will fall ___ the rest of the class.", "behind", "fall behind: tụt lại phía sau.", "→ fall behind.", "Nếu nghỉ học quá nhiều, bạn sẽ tụt lại so với cả lớp."),
 pp("My sister has applied ___ a place at a cooking school.", "for", "apply for: nộp đơn xin.", "→ applied for.", "Chị tôi đã nộp đơn vào một trường dạy nấu ăn."),
 pp("Many old crafts are dying ___ because young people leave the village.", "out", "die out: mai một, tuyệt chủng.", "→ dying out.", "Nhiều nghề thủ công cổ đang mai một vì người trẻ rời làng."),
], """• succeed in; contribute to; fall behind; apply for; die out.""")

cl = ("Đọc bài về chuyện xếp hàng và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""How long does it feel when you stand in a queue? Longer than it is. When people are asked about it afterwards, they usually {1} a number that is too high.

Airports know this problem well. Passengers at one airport complained that they had to wait too long for their bags. The managers brought in more workers, and the waiting time became shorter, but the complaints did not {2}. Then somebody had an idea. They {3} the passengers walk further. The planes stopped at gates that were a long way {4} the bags. People now spent their time walking {5} of standing, and they stopped complaining.

There is a lesson in this. Time passes slowly when we have {6} to do. That is why there are magazines at the dentist's and mirrors next to {7} lifts.

We also hate queues that are not fair. If the line next to ours moves faster, we feel that the whole world is against us. So the next time you are stuck in a long queue, look at the people behind you {8} the people in front. You will feel better at once.""",
[
 ("give|tell|do|speak", "give a number: đưa ra một con số.", "→ give a number.", ("tell + người.", "do không đi với number.", "speak + ngôn ngữ.")),
 ("stop|end up|give up|prevent", "stop: chấm dứt.", "Vẫn còn phàn nàn → did not stop.", ("end up: rốt cuộc.", "give up: từ bỏ, chủ thể là người.", "prevent + tân ngữ.")),
 ("made|forced|got|caused", "make somebody + V nguyên mẫu.", "+ walk → made.", ("force somebody to V.", "get somebody to V.", "cause somebody to V.")),
 ("from|to|of|with", "a long way from: cách xa.", "→ a long way from the bags.", ("Không hợp nghĩa.", "Không nói a long way of.", "Không nói a long way with.")),
 ("instead|apart|rather|because", "instead of + V-ing: thay vì.", "+ of standing → instead.", ("apart from, không đi với of.", "rather than, không có of.", "because of: vì, sai nghĩa.")),
 ("nothing|anything|something|everything", "have nothing to do: không có gì làm.", "Thời gian trôi chậm → nothing.", ("anything không dùng trong câu khẳng định này.", "Trái nghĩa.", "Trái nghĩa.")),
 ("many|much|a little|every", "many + danh từ đếm được số nhiều.", "lifts → many.", ("much + không đếm được.", "a little + không đếm được.", "every + danh từ số ít.")),
 ("and not|but|or|than", "A and not B: A chứ không phải B.", "Nhìn người phía sau chứ không nhìn người phía trước.", ("Thiếu not nên sai nghĩa.", "or: hoặc.", "Không có so sánh hơn.")),
],
"""• give a number; stop; make somebody V; a long way from; instead of V-ing; have nothing to do; many lifts; and not.""",
"""Khi đứng xếp hàng, bạn thấy lâu đến mức nào? Lâu hơn thực tế. {1}Khi được hỏi lại sau đó, người ta thường đưa ra một con số quá cao.

Các sân bay hiểu rõ vấn đề này. Hành khách ở một sân bay phàn nàn rằng họ phải chờ hành lí quá lâu. {2}Các nhà quản lí đưa thêm nhân viên tới, thời gian chờ ngắn lại, nhưng lời phàn nàn vẫn không dứt. Rồi có người nảy ra một ý. {3}Họ bắt hành khách đi bộ xa hơn. {4}Máy bay dừng ở những cửa cách rất xa chỗ lấy hành lí. {5}Giờ đây mọi người dành thời gian để đi bộ thay vì đứng, và họ thôi phàn nàn.

Chuyện này có một bài học. {6}Thời gian trôi chậm khi ta không có gì để làm. {7}Đó là lí do ở phòng khám nha khoa có tạp chí và cạnh nhiều thang máy có gương.

Ta cũng ghét những hàng người không công bằng. Nếu hàng bên cạnh nhích nhanh hơn, ta cảm thấy cả thế giới chống lại mình. {8}Vì vậy, lần tới khi kẹt trong một hàng dài, hãy nhìn những người phía sau chứ đừng nhìn những người phía trước. Bạn sẽ thấy dễ chịu hơn ngay.""")

reading = ("Đọc bài về cách ăn mì ở những nơi khác nhau và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""The first time I ate noodles in Tokyo, I thought that the man beside me was ill. He was making a noise like a bath emptying. Then I noticed that everybody in the room was making it. I was the only silent person there, and the cook kept looking at me with a worried face.

I grew up in a family where noise at the table was a crime. My grandmother, who had worked in a hotel, could hear a spoon touch a tooth from the next room. We learned to hold our knives properly, to keep our elbows in, and never to blow on hot food. "Wait," she used to say. "It will not run away."

In a noodle bar in Japan, however, waiting is the mistake. The noodles go soft in minutes. If you pull air in with them, you can eat them while they are still very hot, and many people say that they taste better too. The sound also has another use. It tells the cook that you are happy.

Since then I have made it my hobby to collect table manners. In some countries an empty plate is a compliment; in others it means that you are still hungry, and somebody will fill it again. In one house I was told off for using my left hand. In another I nearly caused a war by cutting my spaghetti. I have learned to do nothing for the first two minutes except smile and look around.

I took my grandmother to a noodle bar for her eightieth birthday. I explained the rules, and I saw her look at the cook, a tired young man who had been working since morning. She picked up her chopsticks. The noise that she made was so loud that two people turned round. The cook laughed and gave her an extra egg. "Well," she said, wiping her chin, "it would have been rude not to.\"""",
[
 ask("Why did the cook look worried?", "The writer was eating quietly.|The writer was making a noise.|The writer was ill.|The writer had not paid.", "Suy luận: “I was the only silent person there”.", "Ăn im lặng khiến đầu bếp tưởng món ăn không ngon.", ("Người viết là người im lặng duy nhất.", "Người viết tưởng người bên cạnh ốm.", "Bài không nhắc tới tiền."), "Vì sao đầu bếp trông lo lắng? – Người viết ăn im lặng."),
 ask("What do we learn about the writer's grandmother?", "She was strict about table manners.|She was a cook in a hotel.|She could not hear very well.|She liked very hot food.", "Tìm ý: “noise at the table was a crime”.", "Bà rất nghiêm khắc về phép tắc ăn uống.", ("Bài chỉ nói bà từng làm ở khách sạn.", "Tai bà rất thính.", "Bà bảo hãy đợi món ăn nguội."), "Ta biết gì về bà của người viết? – Bà nghiêm khắc về cách ăn uống."),
 ask("Why shouldn't you wait before eating noodles in Japan?", "They are not so good after a few minutes.|Other people need your chair.|They are served cold.|The cook wants to go home.", "Tìm ý: “The noodles go soft in minutes.”", "Mì để vài phút sẽ bị nhũn.", ("Bài không nhắc tới ghế.", "Mì được ăn khi rất nóng.", "Bài không nói vậy."), "Vì sao ở Nhật không nên đợi rồi mới ăn mì? – Sau vài phút mì không còn ngon."),
 ask("Why does the writer do nothing for the first two minutes of a meal?", "To see how other people behave|To let the food get cold|To thank the cook|To choose something to eat", "Suy luận: “smile and look around”.", "Quan sát để biết phép tắc nơi đó.", ("Mục đích không phải để nguội.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao người viết không làm gì trong hai phút đầu? – Để xem người khác cư xử thế nào."),
 ask("Why did the grandmother eat noisily?", "She wanted to be polite to the cook.|She had forgotten her manners.|She was very hungry.|She wanted a free egg.", "Suy luận: “it would have been rude not to”.", "Ở đó, ăn ra tiếng mới là lịch sự.", ("Bà cố ý làm vậy.", "Bài không nói bà đói.", "Quả trứng là bất ngờ."), "Vì sao bà ăn ra tiếng? – Bà muốn lịch sự với đầu bếp."),
], """• crime: tội. • elbow: khuỷu tay. • compliment: lời khen. • tell off: mắng. • table manners: phép tắc trên bàn ăn. • wipe: lau. • chin: cằm. • rude: bất lịch sự.
Mẹo làm bài: “it would have been rude not to” là câu rút gọn = not to eat noisily.""",
"""Lần đầu ăn mì ở Tokyo, tôi tưởng người đàn ông bên cạnh bị ốm. Ông ấy phát ra tiếng như bồn tắm đang rút nước. Rồi tôi nhận ra ai trong phòng cũng phát ra tiếng đó. Tôi là người im lặng duy nhất, và đầu bếp cứ nhìn tôi với vẻ mặt lo lắng.

Tôi lớn lên trong một gia đình coi tiếng động trên bàn ăn là một tội. Bà tôi, người từng làm ở khách sạn, có thể nghe tiếng thìa chạm vào răng từ phòng bên. Chúng tôi học cách cầm dao cho đúng, khép khuỷu tay lại, và không bao giờ thổi thức ăn nóng. "Đợi đi," bà thường bảo. "Nó không chạy mất đâu."

Thế nhưng ở quán mì Nhật Bản, đợi mới là sai lầm. Mì nhũn ra chỉ sau vài phút. Nếu hút cả không khí vào cùng, bạn có thể ăn khi mì còn rất nóng, và nhiều người nói rằng mì cũng ngon hơn. Tiếng động ấy còn có ích khác. Nó cho đầu bếp biết rằng bạn hài lòng.

Từ đó, tôi có sở thích sưu tầm phép tắc trên bàn ăn. Ở một số nước, đĩa sạch trơn là lời khen; ở nước khác, nó nghĩa là bạn vẫn đói, và sẽ có người lại lấy đầy cho bạn. Ở nhà nọ tôi bị mắng vì dùng tay trái. Ở nhà kia tôi suýt gây chiến vì cắt mì Ý. Tôi học được cách không làm gì trong hai phút đầu ngoài mỉm cười và nhìn quanh.

Tôi đưa bà tới một quán mì nhân sinh nhật tám mươi tuổi của bà. Tôi giải thích các quy tắc, và thấy bà nhìn đầu bếp, một chàng trai mệt mỏi đã làm việc từ sáng. Bà cầm đũa lên. Tiếng bà ăn to đến mức hai người quay lại nhìn. Đầu bếp bật cười và cho bà thêm một quả trứng. "Thì," bà vừa lau cằm vừa nói, "không làm thế mới là bất lịch sự.\"""")

op = ("Đọc bài về một người viết thư thuê và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Mr Ngoc sits at a small table inside the post office, just as he has done {1} 1990. On the table there are two dictionaries, a bottle of glue and a sign {2} says “Letters written here”.

In the old days there was always a line of people waiting for him. Some could not read {3} write. Others could, but they did not know {4} to say. He wrote to sons in the army, to aunts in France and, very often, to people who were loved in secret. He never told anyone {5} he had written. “I forget it as soon {6} I close the envelope,” he says.

These days he writes only one or two letters {7} week. His youngest customer last month was a girl of fifteen. She had a phone in her hand, of course. “I can send him a message in one second,” she said. “But he will read it in one second, {8}.”""",
[
 ("since", "since + mốc thời gian.", "has done … 1990 → since."),
 ("that|which", "Đại từ quan hệ chỉ vật, làm chủ ngữ.", "a sign that says."),
 ("or", "not … or: không … cũng không.", "→ could not read or write."),
 ("what", "know what to say: biết nói gì.", "→ what to say."),
 ("what", "what he had written: điều ông đã viết.", "→ told anyone what."),
 ("as", "as soon as: ngay khi.", "→ as soon as."),
 ("a|every|each|per", "one or two letters a week: mỗi tuần.", "→ a week."),
 ("too|though", "too: cũng vậy.", "Gửi một giây thì đọc cũng một giây → too."),
],
"""• since 1990; a sign that says; not … or; what to say; as soon as; a week; too.""",
"""{1}Ông Ngọc ngồi ở một chiếc bàn nhỏ trong bưu điện, đúng như ông vẫn ngồi từ năm 1990. {2}Trên bàn có hai cuốn từ điển, một lọ keo và một tấm biển ghi “Nhận viết thư”.

Ngày xưa lúc nào cũng có một hàng người chờ ông. {3}Có người không biết đọc, không biết viết. {4}Có người biết, nhưng họ không biết phải nói gì. Ông viết cho những người con trong quân đội, cho các bà cô bên Pháp và, rất thường xuyên, cho những người được yêu thầm. {5}Ông không bao giờ kể với ai điều mình đã viết. {6}“Dán phong bì xong là tôi quên ngay,” ông nói.

{7}Dạo này mỗi tuần ông chỉ viết một hai lá thư. Khách hàng trẻ nhất của ông tháng trước là một cô bé mười lăm tuổi. Tất nhiên cô có điện thoại trong tay. “Cháu có thể gửi tin nhắn cho bạn ấy trong một giây,” cô bé nói. {8}“Nhưng bạn ấy cũng sẽ đọc nó trong một giây.”""")

rws = ([
 re_("People say that he lived in a cave for ten years. → He is said ___ in a cave for ten years.", ["to have lived"], "S + is said + to have V3.", "lived → to have lived.", "Người ta nói ông đã sống trong hang mười năm."),
 re_("Although the hikers were hungry, they did not stop. → Hungry ___, the hikers did not stop.", ["as they were", "though they were"], "Adj + as/though + S + be.", "→ as they were.", "Dù đói, đoàn đi bộ vẫn không dừng lại."),
 re_("“Well done! You won the chess prize, Khue,” said Mr Ha. → Mr Ha congratulated Khue ___ the chess prize.", ["on winning", "for winning", "for having won", "on having won"], "congratulate somebody on V-ing.", "→ on winning.", "Thầy Hà chúc mừng Khuê đã đoạt giải cờ vua."),
 re_("I'm sorry that I didn't take a photo of the rainbow. → I wish ___ a photo of the rainbow.", ["I had taken", "I'd taken", "that I had taken"], "wish + quá khứ hoàn thành: tiếc việc đã qua.", "→ I had taken.", "Giá mà tôi đã chụp ảnh cầu vồng."),
 re_("As the river gets wider, it flows more slowly. → The wider the river gets, ___ it flows.", ["the more slowly", "the slower"], "The + so sánh hơn, the + so sánh hơn.", "→ the more slowly.", "Sông càng rộng, nước càng chảy chậm."),
 re_("“You used all my paint, Loc!” said Tam. → Tam accused Loc ___ all her paint.", ["of using", "of having used"], "accuse somebody of V-ing.", "→ of using.", "Tâm trách Lộc đã dùng hết màu vẽ của mình."),
], """• is said to have V3. • Adj + as + S + be. • congratulate … on V-ing. • wish + had V3. • The wider …, the more slowly …. • accuse … of V-ing.""")

kws = ([
 key("You must not open this box for any reason. (CIRCUMSTANCES) → Under ___ you open this box.", ["no circumstances must", "no circumstances should", "no circumstances may", "no circumstances can"], "Under no circumstances + trợ động từ + S + V.", "must not … for any reason → no circumstances must.", "Dù vì bất cứ lí do gì bạn cũng không được mở chiếc hộp này."),
 key("A young chef is now running my father's restaurant. (OVER) → A young chef has ___ my father's restaurant.", ["taken over", "taken over the running of", "now taken over"], "take over: tiếp quản.", "→ taken over.", "Một đầu bếp trẻ đã tiếp quản nhà hàng của bố tôi."),
 key("Nobody listened to the old sailor's warning. (NOTICE) → Nobody ___ the old sailor's warning.", ["took notice of", "took any notice of", "paid any notice to"], "take notice of: để ý tới.", "→ took notice of.", "Không ai để ý tới lời cảnh báo của người thủy thủ già."),
 key("I was cooking dinner when the lights went out. (MIDDLE) → I was ___ dinner when the lights went out.", ["in the middle of cooking"], "in the middle of V-ing: đang dở tay.", "→ in the middle of cooking.", "Tôi đang nấu dở bữa tối thì mất điện."),
 key("A mechanic checked our car before the trip. (HAD) → We ___ before the trip.", ["had our car checked", "had a mechanic check our car", "had a mechanic check the car", "had our car checked by a mechanic", "had the car checked", "had the car checked by a mechanic"], "have something done: thuê, nhờ người làm.", "→ had our car checked.", "Chúng tôi nhờ thợ kiểm tra xe trước chuyến đi."),
], """• Under no circumstances + đảo ngữ. • take over. • take notice of. • in the middle of V-ing. • have something done.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn trên đài với Diana, quản lí một trung tâm leo tường. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Diana, you opened the climbing centre a year ago. Has it been a success?
Diana: It is now. In our first winter, though, almost nobody came. The heating was broken, and you can't climb with cold fingers.
Host: What's new this summer?
Diana: Last year parents told us that the days were too short. They had to leave work early to pick up their children. So now we're open until seven.
Host: Do the children really climb all day?
Diana: Oh no, their arms would fall off! In the morning they climb. In the afternoon they learn about knots and maps, and they cook their own dinner.
Host: What about teenagers? They're difficult to please, aren't they?
Diana: People say that, but it isn't true. They just don't want to be in a group with nine-year-olds. So we give them their own evening, on Thursdays.
Host: And what if somebody's afraid of heights?
Diana: Then they're like me. I was terrified! I still don't look down.
Host: You're joking!
Diana: No, I'm serious. I tell the children on the first day. After that, they're not ashamed of being scared. They look after me!""",
[
 lq("Why was the first winter difficult?", "The building was too cold.|The prices were too high.|There were not enough teachers.|The climbing wall broke.", "“The heating was broken, and you can't climb with cold fingers.”", ("Bài không nhắc tới giá.", "Bài không nhắc tới thiếu giáo viên.", "Hệ thống sưởi hỏng, không phải tường leo."), "Vì sao mùa đông đầu tiên khó khăn? – Tòa nhà quá lạnh."),
 lq("What has changed this summer?", "The centre closes later.|The centre opens earlier.|Parents can climb too.|The lessons are cheaper.", "“the days were too short… So now we're open until seven.”", ("Giờ đóng cửa thay đổi, không phải giờ mở.", "Bài không nói bố mẹ leo.", "Bài không nói về giá."), "Mùa hè này có gì thay đổi? – Trung tâm đóng cửa muộn hơn."),
 lq("What do the children do in the afternoon?", "They learn other skills.|They climb higher walls.|They have a rest.|They do their homework.", "“In the afternoon they learn about knots and maps, and they cook their own dinner.”", ("Các em chỉ leo buổi sáng.", "Bài không nói các em nghỉ.", "Bài không nhắc tới bài tập."), "Buổi chiều các em làm gì? – Học các kĩ năng khác."),
 lq("What does Diana think about teenagers?", "They prefer to be with people of their age.|They are difficult to please.|They don't like climbing.|They should teach the younger ones.", "“They just don't want to be in a group with nine-year-olds.”", ("Người dẫn nói vậy, cô không đồng ý.", "Bài không nói vậy.", "Cô tách riêng hai nhóm."), "Diana nghĩ gì về thiếu niên? – Các em thích ở cùng bạn đồng lứa."),
 lq("Why does Diana tell the children about her fear?", "So that they don't feel bad about their own|So that they climb more slowly|So that they laugh at her|So that they stay on the ground", "“After that, they're not ashamed of being scared.”", ("Bài không nói vậy.", "Các em chăm sóc cô.", "Các em vẫn leo."), "Vì sao Diana kể với các em về nỗi sợ của mình? – Để các em không xấu hổ vì sợ."),
], """• heating: hệ thống sưởi. • knot: nút thắt. • please (v): làm hài lòng. • afraid of heights: sợ độ cao. • terrified: khiếp sợ. • ashamed: xấu hổ.
Mẹo làm bài: “People say that, but it isn't true” – ý kiến của nhân vật nằm ngay sau đó.""")

lb = ("Nghe và điền từ", "Em sẽ nghe đài giới thiệu một hội chợ đồ chơi và mô hình. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Presenter: Now, here's something for the whole family. The Toy and Model Fair is back in town this weekend.
Presenter: It isn't at the sports centre this year. You'll find it in the old market hall, just behind the bank.
Presenter: On Saturday it's open from nine to five. On Sunday it closes an hour earlier, at four.
Presenter: The star of the show is a model railway. It's sixty metres long, and it took two brothers eleven years to build it.
Presenter: If you've got a broken toy, bring it with you. On Sunday the toy doctor will repair dolls for free. She doesn't do anything with batteries, I'm afraid.
Presenter: Tickets are five pounds for adults and two pounds for children. And here's the good news, grandparents go in free.
Presenter: On Saturday afternoon there's a competition. You have ten minutes to build the tallest tower you can, using only paper.
Presenter: The winner gets a kite. Doors open early, so don't be late!""",
[
 ln("Place: the old market hall, behind the ___", "bank", "“in the old market hall, just behind the bank”", "Địa điểm: nhà chợ cũ, sau ngân hàng."),
 ln("On Sunday the fair closes at ___.", "4|four|4:00|4.00|4 p.m.|4 pm", "“On Sunday it closes an hour earlier, at four.”", "Chủ nhật hội chợ đóng cửa lúc 4 giờ."),
 ln("Length of the model railway: ___ metres", "60|sixty", "“It's sixty metres long”", "Chiều dài đường tàu mô hình: 60 mét."),
 ln("The toy doctor repairs ___ for free.", "dolls", "“On Sunday the toy doctor will repair dolls for free.”", "Bác sĩ đồ chơi sửa búp bê miễn phí."),
 ln("Free tickets for ___", "grandparents", "“grandparents go in free”", "Vé miễn phí cho ông bà."),
 ln("Competition: build a tower with ___", "paper", "“using only paper”", "Cuộc thi: dựng tháp bằng giấy."),
], """• fair: hội chợ. • model railway: đường tàu mô hình. • repair: sửa. • battery: pin. • tower: tháp.
Mẹo làm bài: “It isn't at the sports centre this year” là thông tin gây nhiễu; nghe tiếp để lấy địa điểm đúng.""")

build(40, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
