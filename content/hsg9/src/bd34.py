from kit9 import *

mcq = ([
 mc(G, "It is advisable that the medicine ___ in a cool, dry place.", "be kept|is keeping|kept|keeps", "It is advisable that + S + V nguyên mẫu; bị động: be V3.", "→ be kept.", ("Chủ động, sai nghĩa.", "Thiếu be.", "Chủ động và sai thể giả định."), "Nên cất thuốc ở nơi mát và khô."),
 mc(G, "On ___ that she had won a scholarship, Hanh jumped for joy.", "being told|telling|told|she was told", "On + being V3: khi được.", "Hạnh được báo tin → being told.", ("Chủ động, sai nghĩa.", "Sau On cần V-ing.", "On không đi với mệnh đề."), "Khi được báo tin giành học bổng, Hạnh nhảy cẫng lên vì vui."),
 mc(G, "The magician surprised everyone ___ out of an empty box.", "by jumping|jump|to jumping|by jump", "by + V-ing: bằng cách.", "→ by jumping.", ("Thiếu by và V-ing.", "to jumping sai cấu trúc.", "Sau by cần V-ing."), "Ảo thuật gia làm mọi người bất ngờ khi nhảy ra khỏi một chiếc hộp rỗng."),
 mc(G, "___ matters more than speed in this job, because we look after other people's money.", "Honesty|The honesty|An honesty|Honest", "Danh từ trừu tượng nói chung không dùng mạo từ.", "honesty nói chung → không mạo từ.", ("the chỉ dùng khi nói về một sự trung thực cụ thể.", "honesty không đếm được, không dùng an.", "honest là tính từ, không làm chủ ngữ."), "Trong công việc này, trung thực quan trọng hơn nhanh nhẹn, vì chúng tôi giữ tiền của người khác."),
 mc(V, "This ring belonged to my great-grandmother. To me it's ___; I'd never sell it.", "priceless|worthless|penniless|careless", "priceless: vô giá.", "Không bao giờ bán → vô giá.", ("worthless: vô giá trị, trái nghĩa.", "penniless: không một xu dính túi.", "careless: bất cẩn."), "Chiếc nhẫn này là của cụ tôi. Với tôi nó vô giá; tôi sẽ không bao giờ bán.", ["priceless|ˈpraɪsləs|vô giá"]),
 mc(V, "Don't be so narrow-___! Try to listen to other people's ideas.", "minded|headed|hearted|eyed", "narrow-minded: hẹp hòi, thiển cận.", "Không chịu nghe ý khác → narrow-minded.", ("Không có từ narrow-headed.", "Không dùng narrow-hearted.", "Không có từ narrow-eyed với nghĩa này."), "Đừng hẹp hòi như vậy! Hãy cố lắng nghe ý kiến người khác."),
 mc(V, "After the exams, I need a few days by the sea to ___ my batteries.", "recharge|refill|repeat|reload up", "recharge one's batteries: nghỉ ngơi lấy lại sức.", "Thành ngữ → recharge.", ("refill: đổ đầy lại.", "repeat: lặp lại.", "Sai cấu trúc."), "Sau kì thi, tôi cần vài ngày ở biển để lấy lại sức."),
 mc(V, "He was born with a silver ___ in his mouth; he has never had to work.", "spoon|fork|coin|ring", "born with a silver spoon in one's mouth: sinh ra trong nhung lụa.", "Thành ngữ → spoon.", ("Sai thành ngữ.", "Sai thành ngữ.", "Sai thành ngữ."), "Anh ta sinh ra trong nhung lụa; chưa bao giờ phải làm việc."),
 mc(V, "The plan to build a hotel on the beach has caused a lot of ___; half the town is against it.", "controversy|conversation|conservation|competition", "controversy: sự tranh cãi.", "Một nửa thị trấn phản đối → tranh cãi.", ("conversation: cuộc trò chuyện.", "conservation: sự bảo tồn.", "competition: cuộc thi."), "Kế hoạch xây khách sạn trên bãi biển gây nhiều tranh cãi; một nửa thị trấn phản đối.", ["controversy|ˈkɒntrəvɜːsi|sự tranh cãi"]),
 mc(V, "Could you ___ my essay and tell me if there are any mistakes?", "look over|look after|look for|look like", "look over: xem qua, kiểm tra.", "Tìm lỗi trong bài → look over.", ("look after: chăm sóc.", "look for: tìm kiếm.", "look like: trông giống."), "Bạn xem qua bài luận giúp mình và cho biết có lỗi nào không nhé?"),
 mc(V, "Hieu has always ___ at sport; he won five medals last year.", "excelled|exceeded|succeeded to|expected", "excel at/in: xuất sắc về.", "→ excelled at sport.", ("exceed: vượt quá, có tân ngữ.", "succeed in.", "expect: mong đợi."), "Hiếu luôn xuất sắc về thể thao; năm ngoái cậu giành năm huy chương.", ["excel|ɪkˈsel|xuất sắc"]),
 mc(C, "“This is the best noodle soup in town.” – “___”", "There's no doubt about it.|I don't mind it at all to go.|It's out of the question.|Don't mention it.", "Đồng ý hoàn toàn: There's no doubt about it.", "→ Đồng tình.", ("Sai cấu trúc.", "Không thể nào, không được phép.", "Đáp lời cảm ơn."), "“Đây là món phở ngon nhất thị trấn.” – “Không còn nghi ngờ gì nữa.”"),
], """• It is advisable that + S + be V3. • On being told. • by V-ing. • Danh từ trừu tượng không mạo từ. • priceless khác worthless. • recharge one's batteries; born with a silver spoon in one's mouth. • excel at; look over.""")

wfs = ([
 fw("A good dictionary is one of the most ___ tools for a learner. (VALUE)", "valuable|invaluable", "value → valuable: có giá trị, quý.", "the most + tính từ → valuable.", "Một cuốn từ điển tốt là một trong những công cụ quý nhất với người học.", ["valuable|ˈvæljuəbl|quý giá"]),
 fw("The whole world was shocked by the ___ of President Kennedy in 1963. (ASSASSINATE)", "assassination", "assassinate → assassination: vụ ám sát.", "Sau the … of cần danh từ.", "Cả thế giới bàng hoàng trước vụ ám sát Tổng thống Kennedy năm 1963.", ["assassination|əˌsæsɪˈneɪʃn|vụ ám sát"]),
 fw("One of the ___ of this fish is its blue tail. (CHARACTER)", "characteristics", "character → characteristic: đặc điểm.", "One of the + danh từ số nhiều.", "Một trong những đặc điểm của loài cá này là chiếc đuôi xanh.", ["characteristic|ˌkærəktəˈrɪstɪk|đặc điểm"]),
 fw("The two metal bars give the bridge more ___. (STABLE)", "stability", "stable → stability: sự vững chắc.", "Sau more cần danh từ → stability.", "Hai thanh kim loại giúp cây cầu vững chắc hơn.", ["stability|stəˈbɪləti|sự vững chắc"]),
 fw("Swimming every day has given her great physical ___. (STRONG)", "strength", "strong → strength: sức mạnh.", "Sau tính từ physical cần danh từ → strength.", "Bơi mỗi ngày giúp cô ấy có thể lực rất tốt.", ["strength|streŋθ|sức mạnh"]),
 fw("The children were ___ by the storyteller's voice; nobody moved. (CAPTIVE)", "captivated", "captive → captivate → captivated: bị cuốn hút.", "were + V3 → captivated.", "Bọn trẻ bị giọng của người kể chuyện cuốn hút; không ai nhúc nhích.", ["captivate|ˈkæptɪveɪt|làm say mê"]),
 fw("The library is now fully ___, so you can find any book in seconds. (COMPUTER)", "computerized|computerised", "computer → computerize → computerized.", "is fully + tính từ → computerized.", "Thư viện giờ đã được tin học hóa hoàn toàn, nên bạn có thể tìm bất cứ cuốn sách nào trong vài giây.", ["computerized|kəmˈpjuːtəraɪzd|được tin học hóa"]),
 fw("We need a ___ nurse who can also speak French. (QUALIFY)", "qualified|well-qualified", "qualify → qualified: có trình độ, bằng cấp.", "Trước nurse cần tính từ → qualified.", "Chúng tôi cần một y tá có bằng cấp và biết nói tiếng Pháp.", ["qualified|ˈkwɒlɪfaɪd|có trình độ"]),
], """• valuable, qualified, captivated, computerized. • stability, strength, assassination, characteristics.""")

errors = ([
 fix("Everybody kept [silence] while the names were being read out.", "silent|quiet", "keep + tính từ: giữ (trạng thái).", "→ kept silent.", "Mọi người giữ im lặng trong lúc các tên được đọc lên."),
 fix("Each country has [their] own flag and national anthem.", "its", "Each country (số ít, vật) → its.", "→ its own flag.", "Mỗi nước có quốc kì và quốc ca riêng."),
 fix("My aunt has two sons, both of [them] are doctors.", "whom", "Mệnh đề quan hệ: both of whom.", "Hai mệnh đề nối bằng dấu phẩy → whom.", "Bác tôi có hai con trai, cả hai đều là bác sĩ."),
 fix("The group is made up of three singers and two [dance].", "dancers", "Song song với singers → danh từ chỉ người.", "→ two dancers.", "Nhóm gồm ba ca sĩ và hai vũ công."),
 fix("Your idea is interesting; we will take it into [consider].", "consideration|account", "take something into consideration: cân nhắc.", "Sau into cần danh từ.", "Ý tưởng của bạn rất hay; chúng tôi sẽ cân nhắc."),
], """• keep silent. • each … its. • both of whom. • Song song: singers and dancers. • take into consideration.""")

preps = ([
 pp("The old man crossed the street with the help ___ a schoolboy.", "of", "with the help of: với sự giúp đỡ của.", "→ with the help of.", "Ông cụ qua đường với sự giúp đỡ của một cậu học sinh."),
 pp("Congratulations ___ passing your driving test!", "on|upon", "congratulations on: chúc mừng về.", "→ Congratulations on.", "Chúc mừng bạn thi đỗ bằng lái xe!"),
 pp("Speak ___, please. We can't hear you at the back.", "up", "speak up: nói to lên.", "→ Speak up.", "Xin nói to lên. Ngồi phía sau chúng tôi không nghe thấy."),
 pp("The fire went ___ because nobody put any wood on it.", "out", "go out: (lửa) tắt.", "→ went out.", "Lửa tắt vì không ai cho thêm củi."),
 pp("My shoes were worn ___ after the long march.", "out", "worn out: mòn, hỏng.", "→ worn out.", "Đôi giày của tôi đã mòn hỏng sau cuộc hành quân dài."),
], """• with the help of; congratulations on; speak up; go out; worn out.""")

cl = ("Đọc bài về người tạo tiếng động cho phim và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""When you watch a film and hear a horse running, you are probably not {1} to a horse at all. You are hearing two halves of a coconut. The person who holds them is called a Foley artist, {2} Jack Foley, who did this work in the early days of sound films.

Why don't film-makers simply record the {3} sounds? During filming, the microphones are {4} close to the actors' mouths that they catch little else. Footsteps, doors and raindrops have to be added {5}. The artist stands in a dark room, watches the film on a big screen and makes each sound at exactly the right {6}.

It is a job for people with imagination. Walking on snow? They press a bag of corn flour. A broken bone? They {7} a stick of celery in two. The strange thing is that a real sound often seems false, {8} the false one seems real.""",
[
 ("listening|hearing|sounding|heard", "listen to: lắng nghe.", "… to a horse → listening.", ("hear không đi với to ở nghĩa này.", "sound to sai nghĩa.", "Cần V-ing trong thì tiếp diễn.")),
 ("after|for|from|like", "be called … after: đặt theo tên.", "Đặt theo tên Jack Foley → after.", ("name … for chỉ dùng ở tiếng Anh Mỹ với động từ name; ở đây cần after.", "Không nói called from.", "like: giống như.")),
 ("real|really|reality|true to", "real: thật.", "Trước sounds cần tính từ → real.", ("Trạng từ.", "Danh từ.", "Thừa to.")),
 ("so|such|too|very", "so + adj + that: đến nỗi.", "so close … that.", ("such + danh từ.", "too … to.", "very không đi với that.")),
 ("later|late|lately|latest", "later: sau này, về sau.", "Thêm vào sau khi quay → later.", ("late: muộn.", "lately: gần đây.", "latest: mới nhất.")),
 ("moment|period|age|season", "at the right moment: đúng lúc.", "→ at exactly the right moment.", ("period: khoảng thời gian.", "age: tuổi, thời đại.", "season: mùa.")),
 ("break|breaks|crash|destroy", "break something in two: bẻ đôi.", "They break a stick.", ("They + động từ nguyên mẫu.", "crash: đâm sầm.", "destroy: phá hủy, không đi với in two.")),
 ("while|during|despite|so that", "while: trong khi (đối lập).", "real sound >< false one → while.", ("during + danh từ.", "despite + danh từ.", "so that: để mà.")),
],
"""• listen to; called … after; so close that; later; at the right moment; break in two; while (đối lập).""",
"""{1}Khi bạn xem phim và nghe tiếng ngựa chạy, rất có thể bạn hoàn toàn không nghe một con ngựa. Bạn đang nghe hai nửa quả dừa. {2}Người cầm chúng được gọi là nghệ sĩ Foley, theo tên Jack Foley, người làm việc này trong những ngày đầu của phim có tiếng.

{3}Vì sao các nhà làm phim không đơn giản là thu âm thanh thật? {4}Khi quay, micrô đặt gần miệng diễn viên đến nỗi hầu như không thu được gì khác. {5}Tiếng bước chân, tiếng cửa và tiếng mưa phải được thêm vào sau. {6}Nghệ sĩ đứng trong phòng tối, xem phim trên màn hình lớn và tạo từng âm thanh vào đúng thời điểm.

Đây là nghề cho người giàu trí tưởng tượng. Đi trên tuyết ư? Họ bóp một túi bột ngô. Gãy xương ư? {7}Họ bẻ đôi một cọng cần tây. {8}Điều lạ là âm thanh thật thường có vẻ giả, trong khi âm thanh giả lại có vẻ thật.""")

reading = ("Đọc bài về một “bảo tàng lỗi sai” trong lớp học và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""On the back wall of Room 12 there is a museum. It has no paintings. Instead, there are forty or so small cards, and on each of them is a mistake. The maths teacher, Mr Loi, calls it the Museum of Good Mistakes, and pupils actually compete to get into it.

The idea came from a bad afternoon. Mr Loi had asked a simple question and nobody had raised a hand. He was sure that at least half the class had an answer. When he asked them privately, they all told him the same thing: it was safer to say nothing than to be wrong. "I'd been marking mistakes in red for eighteen years," he says, "and that was what I had taught them."

So he made a rule. Every Friday the class chooses the most useful mistake of the week. It must not be a careless one. It has to be a mistake that shows somebody was really thinking, and that helps the others to understand something. The owner writes it on a card, explains it to the class and signs it. The very first card was the teacher's own.

Not everybody liked it. One mother was worried that children would become lazy. A colleague joked that he would send Mr Loi a whole lorry of exhibits. At the end of the year, the test results of the class were a little better than before, but not much. Mr Loi does not hide this. What had changed, he says, was the number of hands in the air.

I was in that class. My card is number 17. I have forgotten most of the sums that I got right that year. That one I will remember all my life.""",
[
 ask("Why hadn't the pupils answered Mr Loi's question?", "They were afraid of being wrong.|They hadn't understood it.|They were tired.|They didn't like him.", "Tìm ý: “it was safer to say nothing than to be wrong”.", "Học sinh sợ sai nên im lặng.", ("Thầy chắc rằng ít nhất nửa lớp có câu trả lời.", "Bài không nói các em mệt.", "Bài không nói các em ghét thầy."), "Vì sao học sinh không trả lời câu hỏi của thầy Lợi? – Các em sợ sai."),
 ask("What does Mr Loi mean by “that was what I had taught them”?", "He had made them fear mistakes.|He had taught them to use red pens.|He had taught them maths well.|He had taught them to work in silence.", "Suy luận: ông chấm lỗi bằng bút đỏ mười tám năm.", "Cách chấm bài khiến học sinh sợ mắc lỗi.", ("Bút đỏ là của thầy.", "Đây là lời tự trách, không phải tự khen.", "Im lặng là hậu quả, không phải điều thầy dạy."), "Thầy Lợi muốn nói gì? – Thầy đã khiến các em sợ mắc lỗi."),
 ask("Which mistake could enter the museum?", "One that helps others learn|One made by being careless|The funniest one|The one with the most red ink", "Tìm ý: “helps the others to understand something”.", "Lỗi phải giúp người khác hiểu ra điều gì đó.", ("“It must not be a careless one.”", "Bài không nói chọn lỗi buồn cười.", "Bài không nói vậy."), "Lỗi nào được vào bảo tàng? – Lỗi giúp người khác học được."),
 ask("What was the biggest change in the class?", "More pupils were ready to answer.|The test results were much better.|The pupils became lazy.|Nobody made mistakes any more.", "Tìm ý: “the number of hands in the air”.", "Nhiều cánh tay giơ lên hơn.", ("Kết quả chỉ khá hơn một chút.", "Đó chỉ là nỗi lo của một phụ huynh.", "Bài không nói vậy."), "Thay đổi lớn nhất trong lớp là gì? – Nhiều học sinh sẵn sàng trả lời hơn."),
 ask("How does the writer feel about card number 17?", "It taught the writer something lasting.|It was embarrassing.|It should be removed.|It belonged to someone else.", "Suy luận ở câu cuối: “That one I will remember all my life.”", "Quên những bài làm đúng, nhưng nhớ mãi lỗi sai đó.", ("Người viết không tỏ ra xấu hổ.", "Bài không nói vậy.", "“My card is number 17.”"), "Người viết nghĩ gì về tấm thẻ số 17? – Nó dạy một điều nhớ mãi."),
], """• compete to V: ganh đua để. • privately: riêng. • exhibit: hiện vật trưng bày. • colleague: đồng nghiệp. • sum: bài toán.
Mẹo làm bài: “a little better, but not much” là chi tiết bẫy cho phương án “much better”.""",
"""Trên bức tường cuối Phòng 12 có một bảo tàng. Nó không có tranh. Thay vào đó là khoảng bốn mươi tấm thẻ nhỏ, và trên mỗi tấm là một lỗi sai. Thầy Lợi dạy toán gọi đó là Bảo tàng Lỗi sai Hay, và học sinh thật sự ganh đua để được có mặt trong đó.

Ý tưởng đến từ một buổi chiều tệ hại. Thầy Lợi hỏi một câu đơn giản mà không ai giơ tay. Thầy chắc rằng ít nhất nửa lớp có câu trả lời. Khi thầy hỏi riêng, các em đều nói cùng một điều: im lặng an toàn hơn là trả lời sai. "Tôi đã gạch lỗi bằng bút đỏ mười tám năm," thầy nói, "và đó chính là điều tôi đã dạy các em."

Thế là thầy đặt ra một quy tắc. Mỗi thứ Sáu, cả lớp chọn lỗi sai có ích nhất trong tuần. Đó không được là lỗi cẩu thả. Đó phải là một lỗi cho thấy ai đó đã thật sự suy nghĩ, và giúp các bạn khác hiểu ra điều gì đó. Chủ nhân của lỗi viết nó lên thẻ, giải thích cho cả lớp và kí tên. Tấm thẻ đầu tiên là của chính thầy giáo.

Không phải ai cũng thích. Một người mẹ lo rằng trẻ sẽ lười đi. Một đồng nghiệp đùa rằng sẽ gửi cho thầy Lợi cả một xe tải hiện vật. Cuối năm, kết quả kiểm tra của lớp khá hơn trước một chút, nhưng không nhiều. Thầy Lợi không giấu điều này. Điều đã thay đổi, thầy nói, là số cánh tay giơ lên.

Tôi đã học lớp ấy. Thẻ của tôi là số 17. Tôi đã quên gần hết những bài toán mình làm đúng năm đó. Còn bài ấy, tôi sẽ nhớ suốt đời.""")

op = ("Đọc lời khuyên cho ngày chạy đua đầu tiên và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""So you are going to run your first long race. Well done! Here is some advice for the big day.

Go to bed early the night {1}, but don't worry if you can't fall asleep. Almost {2} sleeps well before a race. In the morning, have a light breakfast at {3} two hours before you start. This is not the day to {4} something new, so eat what you usually eat and wear your old shoes.

When the race begins, everybody around you will run too fast. Let them go. If you use all your energy in the first kilometre, there will be nothing {5} for the last one. Drink a little water {6} time you pass a water table, even if you are {7} thirsty.

And when you feel that you can't go {8}, look at the people beside the road. They don't know your name, but they are shouting for you.""",
[
 ("before", "the night before: đêm hôm trước.", "→ the night before."),
 ("nobody|no one|no-one", "Almost nobody: hầu như không ai.", "Ý khuyên đừng lo → hầu như ai cũng khó ngủ → nobody; sleeps số ít."),
 ("least", "at least: ít nhất.", "→ at least two hours."),
 ("try|do", "try something new: thử điều mới.", "→ to try something new."),
 ("left", "there is nothing left: không còn gì.", "→ nothing left."),
 ("every|each", "every time: mỗi lần.", "→ every time you pass."),
 ("not|hardly|barely", "even if you are not thirsty: kể cả khi không khát.", "Uống kể cả khi không khát → not."),
 ("on|further|farther", "go on: tiếp tục.", "→ can't go on."),
],
"""• the night before; at least; try something new; nothing left; every time; go on.""",
"""Vậy là bạn sắp chạy cuộc đua dài đầu tiên. Giỏi lắm! Đây là vài lời khuyên cho ngày trọng đại.

{1}Đêm hôm trước hãy đi ngủ sớm, nhưng đừng lo nếu không ngủ được. {2}Hầu như chẳng ai ngủ ngon trước ngày đua. {3}Buổi sáng, ăn nhẹ ít nhất hai tiếng trước khi xuất phát. {4}Hôm nay không phải ngày để thử điều mới, nên hãy ăn món bạn vẫn ăn và đi đôi giày cũ.

Khi cuộc đua bắt đầu, mọi người quanh bạn sẽ chạy quá nhanh. Cứ để họ chạy. {5}Nếu dùng hết sức trong ki-lô-mét đầu, bạn sẽ chẳng còn gì cho ki-lô-mét cuối. {6}{7}Mỗi lần đi qua bàn nước hãy uống một chút, dù bạn không khát.

{8}Và khi thấy mình không thể đi tiếp, hãy nhìn những người bên đường. Họ không biết tên bạn, nhưng họ đang hò reo cổ vũ bạn.""")

rws = ([
 re_("Nhi doesn't want to go shopping today. → Nhi doesn't feel ___ today.", ["like going shopping", "like shopping"], "feel like + V-ing: thích, muốn.", "→ feel like going shopping.", "Hôm nay Nhi không muốn đi mua sắm."),
 re_("Although he tried hard, he couldn't lift the box. → However ___, he couldn't lift the box.", ["hard he tried"], "However + trạng từ + S + V.", "→ However hard he tried.", "Dù cố gắng thế nào, anh ấy cũng không nhấc nổi chiếc hộp."),
 re_("Although Dien was deaf, he became a famous dancer. → Despite the ___ deaf, Dien became a famous dancer.", ["fact that he was"], "Despite the fact that + mệnh đề.", "→ fact that he was.", "Dù bị điếc, Điền vẫn trở thành một vũ công nổi tiếng."),
 re_("If there is a problem with the heating, call this number. → Should ___ with the heating, call this number.", ["there be a problem", "there be any problem", "you have a problem", "there be problems", "there be any problems", "there be anything wrong", "anything be wrong"], "Should + S + V: đảo ngữ điều kiện loại 1.", "there is → Should there be.", "Nếu hệ thống sưởi có vấn đề, hãy gọi số này."),
 re_("The boy didn't know at all that his dog was following him. → Little ___ that his dog was following him.", ["did the boy know", "did the boy realise", "did the boy realize"], "Little + trợ động từ + S + V.", "→ Little did the boy know.", "Cậu bé chẳng hề biết con chó đang đi theo mình."),
 re_("They think that the company is planning to open a shop in Hue. → The company is thought ___ to open a shop in Hue.", ["to be planning"], "be thought to be V-ing (tiếp diễn).", "is planning → to be planning.", "Người ta cho rằng công ti đang định mở cửa hàng ở Huế."),
], """• feel like V-ing. • However hard + S + V. • Despite the fact that. • Should there be. • Little did S know. • be thought to be V-ing.""")

kws = ([
 key("I'm really excited about seeing the new film. (WAIT) → I ___ the new film.", ["can't wait to see", "cannot wait to see", "can't wait to watch", "can hardly wait to see"], "can't wait to V: nóng lòng.", "→ can't wait to see.", "Tôi nóng lòng được xem bộ phim mới."),
 key("People say that the player hit a photographer. (ALLEGED) → The player ___ a photographer.", ["is alleged to have hit"], "be alleged to have V3: bị cho là đã.", "→ is alleged to have hit.", "Cầu thủ bị cho là đã đánh một phóng viên ảnh."),
 key("Loan could win the gold medal. (CAPABLE) → Loan ___ the gold medal.", ["is capable of winning"], "be capable of V-ing: có khả năng.", "→ is capable of winning.", "Loan có khả năng giành huy chương vàng."),
 key("My brother and I are interested in completely different things. (COMMON) → My brother and I ___.", ["have nothing in common", "don't have anything in common", "do not have anything in common", "haven't got anything in common", "have got nothing in common"], "have nothing in common: không có điểm chung.", "→ have nothing in common.", "Tôi và anh trai chẳng có điểm gì chung."),
 key("The little dancer was so good that everybody watched her all the time. (EYES) → The little dancer was so good that nobody could ___ her.", ["take their eyes off", "take his eyes off", "take his or her eyes off", "keep their eyes off"], "can't take one's eyes off: không rời mắt.", "→ take their eyes off.", "Cô bé múa giỏi đến nỗi không ai rời mắt được."),
], """• can't wait to V. • be alleged to have V3. • be capable of V-ing. • have nothing in common. • can't take one's eyes off.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Sophie trả giá một chiếc đèn ở chợ đồ cũ. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Sophie: Excuse me, how much is this lamp?
Trader: That one? Forty pounds. It's very old, you know. It came from a ship.
Sophie: From a ship? Really? But there's a sticker on the bottom. It says, made for Hanson's Furniture.
Trader: Oh. Well, maybe it was a very modern ship.
Sophie: And there's a crack here in the glass. I'll give you fifteen.
Trader: Fifteen! My children have to eat, madam. Thirty.
Sophie: Does it work?
Trader: Of course it works. Well, it worked last week.
Sophie: Can we try it?
Trader: There's no electricity here. It's a field.
Sophie: Then I can't give you thirty pounds for a lamp that may not work. Eighteen.
Trader: Twenty-two, and I'll give you this lovely vase as well.
Sophie: It's got a hole in it. Keep the vase. Twenty.
Trader: You're a hard woman. All right, twenty. Do you want a bag?
Sophie: Yes, please. Oh, and if it doesn't work, can I bring it back?
Trader: Certainly, madam. I'll be here every Sunday, unless it rains. Or snows. Or I'm on holiday.""",
[
 lq("Why doesn't Sophie believe the trader's story?", "She finds the name of a shop on the lamp.|She knows a lot about ships.|The lamp is too heavy.|The trader is laughing.", "“But there's a sticker on the bottom. It says, made for Hanson's Furniture.”", ("Bài không nói cô am hiểu tàu.", "Bài không nhắc tới cân nặng.", "Người bán không cười."), "Vì sao Sophie không tin câu chuyện? – Cô thấy tên một cửa hàng trên chiếc đèn."),
 lq("What is wrong with the lamp?", "The glass is damaged.|It has a hole in it.|It is dirty.|It has no bulb.", "“there's a crack here in the glass.”", ("Cái lọ hoa mới bị thủng.", "Bài không nói đèn bẩn.", "Bài không nhắc tới bóng đèn."), "Chiếc đèn bị sao? – Kính bị nứt."),
 lq("Why can't they test the lamp?", "They are outdoors with no power.|The trader has lost the key.|It is raining.|The market is closing.", "“There's no electricity here. It's a field.”", ("Bài không nhắc tới chìa khóa.", "Mưa chỉ được nhắc ở câu cuối.", "Bài không nói chợ sắp đóng."), "Vì sao họ không thử đèn được? – Ở ngoài trời, không có điện."),
 lq("How much does Sophie pay?", "£20|£40|£22|£18", "“You're a hard woman. All right, twenty.”", ("40 bảng là giá đầu tiên.", "22 bảng là giá kèm lọ hoa.", "18 bảng là giá Sophie trả lần hai."), "Sophie trả bao nhiêu? – 20 bảng."),
 lq("What can we understand from the trader's last words?", "It may be hard to find him again.|He works seven days a week.|He will give the money back at once.|He loves snow.", "“every Sunday, unless it rains. Or snows. Or I'm on holiday.”", ("Ông chỉ bán vào Chủ nhật.", "Ông đồng ý nhưng kể nhiều ngoại lệ.", "Tuyết là lí do ông nghỉ."), "Câu cuối của người bán ngụ ý gì? – Có thể khó tìm lại ông ấy."),
], """• trader: người bán hàng. • sticker: nhãn dán. • crack: vết nứt. • vase: lọ hoa. • field: cánh đồng, bãi đất.
Mẹo làm bài: bài mặc cả có nhiều con số; ghi hết ra và khoanh số ngay sau All right.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một khách hàng gọi điện phàn nàn về chiếc máy hút bụi tự động. Hoàn thành phiếu ghi nhận, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Clerk: Home Helpers, customer service. What can I do for you?
Rachel: I bought one of your robot cleaners, and I'm not happy with it at all.
Clerk: I'm sorry. How long have you had it?
Rachel: Six weeks. At first it was fine. Now it only turns left.
Clerk: Only left? So it goes round and round?
Rachel: Exactly. And yesterday it ate one of my son's socks.
Clerk: Oh dear. Have you cleaned the wheels?
Rachel: Yes, the book says you should clean them every month, and I did.
Clerk: And how long does the battery last?
Rachel: The box says two hours, but it stops after twenty minutes.
Clerk: That's certainly not right. Can you tell me the number on the bottom?
Rachel: There's a letter first. K, and then seven, four, nine.
Clerk: Thank you. We'll send someone to collect it on Thursday and give you a new one.
Rachel: On Thursday? That's quick. Do I need the box?
Clerk: No, just the receipt.""",
[
 ln("The customer has had the robot for ___ weeks.", "6|six", "“How long have you had it?” – “Six weeks.”", "Khách đã dùng máy 6 tuần."),
 ln("Problem one: it only turns ___.", "left", "“Now it only turns left.”", "Lỗi thứ nhất: máy chỉ rẽ trái."),
 ln("Customers should clean the ___ every month.", "wheels", "“Have you cleaned the wheels?” – “the book says you should clean them every month”", "Khách nên lau bánh xe mỗi tháng."),
 ln("Problem two: the battery lasts only ___ minutes.", "20|twenty", "“it stops after twenty minutes.”", "Lỗi thứ hai: pin chỉ dùng được 20 phút."),
 ln("Day of collection: ___", "Thursday", "“We'll send someone to collect it on Thursday”", "Ngày đến lấy máy: thứ Năm."),
 ln("The customer needs to show the ___.", "receipt", "“Do I need the box?” – “No, just the receipt.”", "Khách cần đưa: hóa đơn."),
], """• customer service: chăm sóc khách hàng. • go round and round: quay vòng vòng. • battery: pin. • collect: đến lấy.
Mẹo làm bài: hộp máy ghi một con số, thực tế là số khác; đọc kĩ dòng ghi chú xem hỏi số nào.""")

build(34, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
