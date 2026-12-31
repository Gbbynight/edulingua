from kit9 import *

mcq = ([
 mc(G, "The bakery has sold twice as many loaves since it ___ the new oven.", "bought|has bought|had bought|was bought", "Mệnh đề sau since: quá khứ đơn.", "has sold … since it bought.", ("since + mốc bắt đầu không dùng hiện tại hoàn thành ở đây.", "Không cần quá khứ hoàn thành.", "Bị động, sai nghĩa."), "Tiệm bánh bán được gấp đôi số ổ bánh kể từ khi mua lò mới."),
 mc(G, "By next Friday the judges ___ the three best stories.", "will have chosen|have chosen|are choosing|chose", "By + mốc tương lai → tương lai hoàn thành.", "→ will have chosen.", ("Hiện tại hoàn thành không đi với mốc tương lai.", "Tiếp diễn, không diễn tả việc hoàn tất.", "Sai thì."), "Đến thứ Sáu tới, ban giám khảo sẽ chọn xong ba truyện hay nhất."),
 mc(G, "The staff were wonderful. They ___ more helpful.", "couldn't have been|mustn't have been|had to be|will have been", "couldn't have been more + adj: hết sức.", "wonderful → couldn't have been more helpful.", ("mustn't have been không dùng để suy đoán như vậy.", "had to be: phải.", "Sai thì."), "Nhân viên rất tuyệt. Họ nhiệt tình hết mức."),
 mc(G, "She was so absorbed ___ her drawing that she forgot to have lunch.", "in|to|into|with", "absorbed in: mải mê.", "→ absorbed in.", ("Không nói absorbed to.", "absorbed into: hòa vào, thấm vào.", "Không nói absorbed with."), "Cô ấy mải vẽ đến mức quên ăn trưa."),
 mc(G, "What ___ on the door of the old house?", "does the sign say|the sign says|says the sign|the sign does say", "Câu hỏi: What + trợ động từ + S + V.", "→ does the sign say.", ("Chưa đảo ngữ.", "Thiếu trợ động từ.", "Sai trật tự."), "Tấm biển trên cửa ngôi nhà cũ ghi gì?"),
 mc(G, "When we saw the queue, we realised that we ___ get any tickets.", "wouldn't|won't|don't|hadn't", "Tương lai trong quá khứ: would.", "realised → wouldn't.", ("Chưa lùi thì.", "Sai thì.", "hadn't cần V3."), "Khi thấy hàng người, chúng tôi nhận ra mình sẽ không mua được vé."),
 mc(V, "The clown was the ___ of the show; nobody talked about anything else.", "highlight|headline|spotlight|daylight", "highlight: điểm nhấn, phần hay nhất.", "→ the highlight of the show.", ("headline: tít báo.", "spotlight: đèn chiếu.", "daylight: ánh sáng ban ngày."), "Chú hề là điểm nhấn của buổi diễn; ai cũng chỉ nói về chú.", ["highlight|ˈhaɪlaɪt|điểm nhấn"]),
 mc(V, "She does ___ work at the animal hospital every Sunday. She isn't paid, but she loves it.", "voluntary|willing|free of|unpaying", "voluntary work: công việc tình nguyện.", "She isn't paid → voluntary.", ("willing: sẵn lòng.", "Thừa of.", "Không có từ này theo nghĩa đó."), "Chủ nhật nào cô ấy cũng làm tình nguyện ở bệnh viện thú y. Cô không được trả tiền nhưng rất thích."),
 mc(V, "The school needs ___ repairs: the roof, the walls and all the windows.", "extensive|expensive of|expressive|extinct", "extensive: trên diện rộng.", "Mái, tường, cửa sổ → extensive.", ("Thừa of.", "expressive: giàu cảm xúc.", "extinct: tuyệt chủng."), "Trường cần sửa chữa lớn: mái, tường và tất cả cửa sổ.", ["extensive|ɪkˈstensɪv|rộng, trên diện rộng"]),
 mc(V, "Try to look at the quarrel from your sister's ___.", "point of view|sight|eyesight|sightseeing", "from somebody's point of view.", "→ point of view.", ("sight: cảnh, thị giác.", "eyesight: thị lực.", "sightseeing: đi ngắm cảnh."), "Hãy thử nhìn cuộc cãi vã từ góc nhìn của em gái bạn."),
 mc(V, "Thousands of people in the area are ___ from the effects of the drought.", "suffering|damaged|hurting of|affected", "suffer from: chịu, khổ vì.", "+ from → suffering.", ("damage dùng cho vật, đi với by.", "Sai cụm từ.", "affected by."), "Hàng nghìn người trong vùng đang chịu ảnh hưởng của hạn hán."),
 mc(C, "“How come Minh isn't here?” – “___”", "He must have forgotten about it.|He comes by motorbike.|Yes, he isn't.|It's very kind of him.", "How come = Why: hỏi lí do.", "Đáp bằng lí do phỏng đoán.", ("Trả lời cho How does he come?", "Không đáp Yes cho câu hỏi lí do.", "Lời khen."), "“Sao Minh không ở đây?” – “Chắc cậu ấy quên mất rồi.”"),
], """• has sold since it bought. • By next Friday … will have V3. • couldn't have been more helpful. • absorbed in. • would trong quá khứ. • highlight; voluntary; extensive; point of view; suffer from; How come?""")

wfs = ([
 fw("Snakes are ___ rare in this part of the country. (COMPARE)", "comparatively", "compare → comparative → comparatively: tương đối.", "Bổ nghĩa cho rare → trạng từ.", "Ở vùng này rắn tương đối hiếm.", ["comparatively|kəmˈpærətɪvli|tương đối"]),
 fw("To her great ___, she had called her teacher “Mum”. (EMBARRASS)", "embarrassment", "embarrass → embarrassment: sự ngượng ngùng.", "her great + danh từ.", "Cô ngượng chín người vì đã gọi cô giáo là “mẹ”.", ["embarrassment|ɪmˈbærəsmənt|sự ngượng ngùng"]),
 fw("My keys have ___ again. I'm sure the cat takes them. (APPEAR)", "disappeared", "appear → disappear: biến mất.", "have + V3.", "Chìa khóa của tôi lại biến mất rồi. Tôi chắc là con mèo lấy.", ["disappear|ˌdɪsəˈpɪə|biến mất"]),
 fw("The new playground was designed for ___ children, so there are no steps. (ABLE)", "disabled", "able → disabled: khuyết tật.", "Trước children cần tính từ; no steps → nghĩa này.", "Sân chơi mới được thiết kế cho trẻ khuyết tật nên không có bậc thềm.", ["disabled|dɪsˈeɪbld|khuyết tật"]),
 fw("He listened to the bad news with an ___ face, so we couldn't guess his feelings. (EXPRESS)", "expressionless", "express → expression → expressionless: không biểu cảm.", "couldn't guess → không lộ cảm xúc.", "Ông nghe tin xấu với gương mặt không biểu cảm nên chúng tôi không đoán được cảm xúc của ông.", ["expressionless|ɪkˈspreʃnləs|không biểu cảm"]),
 fw("The mountaineers made slow and ___ progress through the deep snow. (LABOUR)", "laborious", "labour → laborious: vất vả, nặng nhọc.", "slow and + tính từ.", "Những người leo núi tiến lên chậm chạp và vất vả qua lớp tuyết dày.", ["laborious|ləˈbɔːriəs|vất vả"]),
 fw("You ___ sent me two copies. One is enough. (NECESSARY)", "unnecessarily", "necessary → unnecessary → unnecessarily: không cần thiết.", "Bổ nghĩa cho sent → trạng từ.", "Bạn gửi cho tôi hai bản là không cần thiết. Một bản là đủ.", ["unnecessarily|ˌʌnˈnesəsərəli|không cần thiết"]),
 fw("Chickenpox is a ___ disease, so stay away from the other children. (COMMUNICATE)", "communicable", "communicate → communicable: lây được.", "Trước disease cần tính từ.", "Thủy đậu là bệnh lây nên con hãy tránh xa các bạn khác.", ["communicable|kəˈmjuːnɪkəbl|lây được"]),
], """• comparatively, unnecessarily. • embarrassment. • disabled, expressionless, laborious, communicable. • disappeared.""")

errors = ([
 fix("Mum always [makes] the shopping on Saturday mornings.", "does", "do the shopping.", "→ does the shopping.", "Sáng thứ Bảy nào mẹ cũng đi chợ."),
 fix("The first underground railway [opened by] London in 1863.", "opened in|was opened in", "in + nơi chốn, thời gian.", "by dùng cho tác nhân.", "Tuyến tàu điện ngầm đầu tiên mở ở London năm 1863."),
 fix("The fence prevents the goats [to eat] the flowers.", "from eating|eating", "prevent somebody/something (from) V-ing.", "→ from eating.", "Hàng rào ngăn lũ dê ăn hoa."),
 fix("Each of the boys [have] his own locker.", "has", "Each of + N số nhiều + V số ít.", "→ Each … has.", "Mỗi cậu bé có một tủ khóa riêng."),
 fix("The hotel was [complete] full, so we slept at the station.", "completely", "Bổ nghĩa cho full → trạng từ.", "→ completely full.", "Khách sạn kín chỗ hoàn toàn nên chúng tôi ngủ ở nhà ga."),
], """• do the shopping. • opened in London. • prevent … from V-ing. • Each of … has. • completely full.""")

preps = ([
 pp("Who has responsibility ___ the school garden?", "for", "responsibility for: trách nhiệm về.", "→ responsibility for.", "Ai chịu trách nhiệm về vườn trường?"),
 pp("Sorry I'm late. I was held ___ in the traffic.", "up", "be held up: bị kẹt, bị chậm.", "→ held up.", "Xin lỗi tôi đến muộn. Tôi bị kẹt xe."),
 pp("I can't put up ___ that noise any longer.", "with", "put up with: chịu đựng.", "→ put up with.", "Tôi không chịu nổi tiếng ồn đó nữa."),
 pp("The new machine will free the workers ___ the most boring jobs.", "from", "free somebody from: giải phóng khỏi.", "→ free … from.", "Chiếc máy mới sẽ giải phóng công nhân khỏi những việc nhàm chán nhất."),
 pp("The best method ___ cooking rice is the one my grandmother taught me.", "of|for", "method of V-ing.", "→ method of cooking.", "Cách nấu cơm ngon nhất là cách bà dạy tôi."),
], """• responsibility for; be held up; put up with; free from; method of.""")

cl = ("Đọc bài về trí nhớ của cá vàng và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Everybody knows that a goldfish can remember things for only three seconds. {1} the time it has swum round its bowl, people say, it has forgotten where it started. It is a comforting idea, {2} for people who keep fish in small bowls. The only trouble is that it is not {3}.

Scientists have tested goldfish many times. In one experiment, fish were given food at the same hour every day by pressing a small bar. They soon learned to do it, and began to wait beside the bar {4} breakfast time. In {5} test, fish heard a sound whenever they were fed. Months later the sound was played again, and they swam to the right place at {6}.

An Australian schoolboy did his own experiment. {7} time he fed his fish, he put a red block in the water. At first they were afraid of it. After three weeks they came racing towards it as soon as it appeared. He took the block away for six days, and then put it back. They had not {8} it.

So the next time you forget why you have walked into the kitchen, do not say that you have the memory of a goldfish. A goldfish would have remembered the food.""",
[
 ("By|Until|At|During", "By the time: đến lúc.", "→ By the time it has swum round.", ("until the time: cho đến khi, sai nghĩa.", "at the time: vào lúc đó.", "during + danh từ chỉ khoảng thời gian.")),
 ("especially|special|speciality|specially of", "especially: đặc biệt là.", "Nhấn mạnh một nhóm → especially.", ("Tính từ.", "Danh từ.", "Sai cụm từ.")),
 ("true|truth|truly|a truth of", "is not + tính từ → true.", "→ it is not true.", ("Danh từ, thiếu the.", "Trạng từ.", "Sai cụm từ.")),
 ("just before|just ago|before long|ago", "just before + mốc: ngay trước.", "Đợi trước giờ ăn → just before.", ("Sai cách nói.", "before long: chẳng bao lâu nữa.", "ago đứng sau khoảng thời gian.")),
 ("another|other|others|the others", "another + danh từ số ít.", "→ In another test.", ("other cần mạo từ hoặc danh từ số nhiều.", "others là đại từ.", "the others là đại từ.")),
 ("once|one|last of|first", "at once: ngay lập tức.", "→ swam … at once.", ("at one: lúc một giờ.", "Sai cụm từ.", "at first: lúc đầu.")),
 ("Every|All|Both|Whole", "Every time + mệnh đề: mỗi lần.", "→ Every time he fed.", ("all the time: suốt.", "both đi với hai vật.", "the whole time: suốt thời gian.")),
 ("forgotten|forgot|forgetting|forget", "had not + V3.", "forget – forgot – forgotten.", ("Quá khứ đơn.", "V-ing.", "Nguyên mẫu.")),
],
"""• By the time; especially; just before; another test; at once; Every time; had not forgotten.""",
"""Ai cũng "biết" cá vàng chỉ nhớ được ba giây. {1}Người ta nói rằng bơi hết một vòng quanh bình là nó đã quên mình xuất phát từ đâu. {2}Ý nghĩ ấy thật dễ chịu, nhất là với những người nuôi cá trong bình nhỏ. {3}Chỉ có điều nó không đúng.

Các nhà khoa học đã thử nghiệm cá vàng nhiều lần. Trong một thí nghiệm, cá được ăn vào cùng một giờ mỗi ngày bằng cách ấn một thanh nhỏ. {4}Chúng nhanh chóng học được, và bắt đầu chờ bên thanh ấy ngay trước giờ ăn sáng. {5}Trong một thử nghiệm khác, cá nghe thấy một âm thanh mỗi khi được cho ăn. {6}Vài tháng sau, âm thanh ấy được bật lại, và chúng bơi ngay tới đúng chỗ.

Một cậu học sinh người Úc tự làm thí nghiệm. {7}Mỗi lần cho cá ăn, cậu đặt một khối màu đỏ vào nước. Lúc đầu chúng sợ. Sau ba tuần, khối đỏ vừa xuất hiện là chúng lao tới. Cậu lấy khối ấy đi sáu ngày rồi đặt lại. {8}Chúng chưa quên nó.

Vì vậy, lần tới khi bạn quên mình vào bếp làm gì, đừng nói mình có trí nhớ cá vàng. Cá vàng hẳn đã nhớ ra đồ ăn.""")

reading = ("Đọc bài về một bài hát nổi tiếng và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""It is probably the best-known song in the English language. It has six different words, takes about fifteen seconds to sing, and is usually followed by cake. For a long time, however, singing it in a film could cost you thousands of dollars.

The tune was written in Kentucky in 1893 by two sisters. Patty Hill taught very young children, and Mildred was a musician. They wanted a song that was easy enough for the smallest child, so Mildred would write a tune, Patty would try it out in class the next day, and if the children had trouble, the sisters changed it. The song they ended up with was a greeting. It wished the children a good morning, and birthdays had nothing to do with it.

Nobody knows for certain who first put the birthday words to the tune. They spread from party to party, as such things do. In 1935 a music company said that it owned the song, and from then on anybody who wanted to use it in public for money had to pay. Families at home were safe. Restaurants were not, and many of them taught their waiters to sing something else. In films, people in party hats would sing about a jolly good fellow instead.

In 2013 a woman called Jennifer Nelson was making a film about the song itself. She was asked to pay fifteen hundred dollars. She paid, and then she went to court. Her lawyers searched through old libraries and found a children's songbook from the 1920s. The birthday words were in it, and there was nothing to say that they belonged to anyone.

In 2015 the judge decided that the company had never owned the words at all. It had to give back fourteen million dollars. Since then the song has belonged to everybody, which is what most of us had always believed.""",
[
 ask("How did the Hill sisters make the song easy?", "They tested it on children.|They copied an old song.|They used only fifteen words.|They asked a music company for help.", "Tìm ý: “Patty would try it out in class … if the children had trouble, the sisters changed it”.", "Họ thử trên lớp rồi sửa.", ("Bài không nói vậy.", "Mười lăm là số giây.", "Công ti xuất hiện sau, năm 1935."), "Hai chị em Hill làm bài hát dễ hát bằng cách nào? – Thử với trẻ em."),
 ask("What was the first song about?", "Saying good morning|A birthday party|A jolly good fellow|Eating cake", "Tìm ý: “It wished the children a good morning”.", "Bài hát gốc là lời chào buổi sáng.", ("“birthdays had nothing to do with it”", "Đó là bài hát thay thế trong phim.", "Bánh chỉ là chi tiết đùa."), "Bài hát đầu tiên nói về điều gì? – Lời chào buổi sáng."),
 ask("Why did waiters sing a different song?", "The restaurants didn't want to pay.|The customers were tired of the old one.|They couldn't remember the words.|The company had written a better one.", "Suy luận: “anybody who wanted to use it in public for money had to pay”.", "Hát ở nhà hàng phải trả tiền.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao bồi bàn hát bài khác? – Nhà hàng không muốn trả tiền."),
 ask("What helped Jennifer Nelson to win?", "An old book of songs|A letter from the Hill sisters|A film from the 1930s|The singing of a waiter", "Tìm ý: “found a children's songbook from the 1920s”.", "Cuốn sách có lời bài hát từ trước 1935.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Điều gì giúp Jennifer Nelson thắng kiện? – Một cuốn sách bài hát cũ."),
 ask("What does the last sentence mean?", "Most people never knew that the song had an owner.|Most people think that songs should be paid for.|The judge gave the song to Jennifer Nelson.|The company still owns the tune.", "Tìm ý: “which is what most of us had always believed”.", "Đa số vẫn nghĩ bài hát là của chung.", ("Ngược với câu cuối.", "Bài hát thuộc về mọi người.", "“the song has belonged to everybody”"), "Câu cuối có nghĩa gì? – Phần lớn mọi người chưa từng biết bài hát có chủ."),
], """• tune: giai điệu. • greeting: lời chào. • spread: lan truyền. • own: sở hữu. • in public: ở nơi công cộng. • lawyer: luật sư. • judge: thẩm phán. • belong to: thuộc về.
Mẹo làm bài: would trong đoạn hai chỉ thói quen trong quá khứ, không phải điều kiện.""",
"""Có lẽ đây là bài hát tiếng Anh được biết đến nhiều nhất. Nó có sáu từ khác nhau, hát mất khoảng mười lăm giây, và theo sau thường là bánh. Thế nhưng trong một thời gian dài, hát bài này trong phim có thể khiến bạn tốn hàng nghìn đô la.

Giai điệu được hai chị em viết ở Kentucky năm 1893. Patty Hill dạy trẻ nhỏ, còn Mildred là nhạc sĩ. Họ muốn có một bài hát đủ dễ cho đứa trẻ bé nhất, nên Mildred viết giai điệu, hôm sau Patty đem thử trong lớp, và nếu bọn trẻ thấy khó thì hai chị em sửa lại. Bài hát họ có được sau cùng là một lời chào. Nó chúc các em buổi sáng tốt lành, và chẳng liên quan gì tới sinh nhật.

Không ai biết chắc ai là người đầu tiên đặt lời sinh nhật vào giai điệu ấy. Lời hát lan từ bữa tiệc này sang bữa tiệc khác, như mọi thứ kiểu đó vẫn lan đi. Năm 1935, một công ti âm nhạc nói rằng họ sở hữu bài hát, và từ đó ai muốn dùng nó ở nơi công cộng để kiếm tiền đều phải trả phí. Các gia đình hát ở nhà thì không sao. Nhà hàng thì không được như vậy, và nhiều nơi dạy bồi bàn hát bài khác. Trong phim, những người đội mũ tiệc hát về một anh chàng vui tính thay vào đó.

Năm 2013, một phụ nữ tên Jennifer Nelson làm bộ phim về chính bài hát này. Bà bị yêu cầu trả một nghìn năm trăm đô la. Bà trả, rồi ra tòa. Các luật sư của bà lục tìm trong những thư viện cũ và thấy một cuốn sách bài hát thiếu nhi từ những năm 1920. Lời sinh nhật có trong đó, và không có dòng nào nói nó thuộc về ai.

Năm 2015, thẩm phán phán quyết rằng công ti chưa bao giờ sở hữu phần lời. Họ phải trả lại mười bốn triệu đô la. Từ đó bài hát thuộc về tất cả mọi người, đúng như điều mà phần lớn chúng ta vẫn luôn tin.""")

op = ("Đọc bài về một bài văn chép trên mạng và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Last term I did something stupid. We had to write about a person we admired, and I had left it {1} the last evening. I was tired, so I found an essay on the Internet and copied it {2} by word.

It was a good essay. That was the first problem. Ms Dao read it and looked at me {3} the top of her glasses. She asked me what “perseverance” meant. I had no {4}.

The second problem was worse. The essay was about the writer's grandfather, {5} had been a famous boxer in Ireland. My own grandfather was sitting in the school hall that very afternoon, waiting to take me home. He has {6} boxed in his life. He mends umbrellas.

Ms Dao did not shout. She only said that she would {7} to read about the umbrellas.

So I went home and asked Grandpa about his work, and he talked for two hours. I had never {8} him so happy. I wrote four pages. There were some mistakes in it, but every word was mine. I got seven out of ten, and I am prouder of it than of anything else I have ever done.""",
[
 ("until|till|to", "leave something until: để đến tận.", "→ until the last evening."),
 ("word", "word by word: từng chữ một.", "→ word by word (hoặc word for word)."),
 ("over", "look over the top of one's glasses: nhìn qua gọng kính.", "→ over the top."),
 ("idea|clue", "have no idea: không biết.", "→ I had no idea."),
 ("who", "Mệnh đề quan hệ chỉ người sau dấu phẩy.", "→ grandfather, who had been."),
 ("never", "has never V3.", "Ông sửa ô → chưa từng đấm bốc."),
 ("like|love|prefer", "would like to V: muốn.", "→ would like to read."),
 ("seen|known", "have never seen somebody so …", "→ had never seen him so happy."),
],
"""• leave until; word by word; over the top of; have no idea; , who; has never V3; would like to; had never seen.""",
"""Học kì trước tôi làm một việc ngốc nghếch. {1}Chúng tôi phải viết về một người mình ngưỡng mộ, và tôi để đến tận tối cuối cùng. {2}Tôi mệt, nên tôi tìm một bài văn trên mạng và chép lại từng chữ một.

Đó là một bài văn hay. Đấy là rắc rối thứ nhất. {3}Cô Đào đọc và nhìn tôi qua gọng kính. Cô hỏi "perseverance" (sự kiên trì) nghĩa là gì. {4}Tôi không biết.

Rắc rối thứ hai còn tệ hơn. {5}Bài văn viết về ông của tác giả, từng là một võ sĩ quyền Anh nổi tiếng ở Ireland. Ông tôi thì đúng chiều hôm đó đang ngồi ở hội trường của trường, chờ đón tôi về. {6}Ông chưa từng đấm bốc trong đời. Ông sửa ô.

Cô Đào không quát. {7}Cô chỉ nói cô muốn đọc về những chiếc ô.

Thế là tôi về nhà hỏi ông về công việc, và ông kể suốt hai tiếng. {8}Tôi chưa bao giờ thấy ông vui đến thế. Tôi viết bốn trang. Bài có vài lỗi, nhưng mọi chữ đều là của tôi. Tôi được bảy trên mười, và tôi tự hào về nó hơn bất cứ điều gì mình từng làm.""")

rws = ([
 re_("After three hours, the villagers succeeded in saving the whale. → The villagers managed ___ after three hours.", ["to save the whale"], "succeed in V-ing = manage to V.", "→ to save the whale.", "Sau ba tiếng, dân làng đã cứu được con cá voi."),
 re_("The number of visitors has fallen sharply. → There has been a ___ the number of visitors.", ["sharp fall in", "sharp drop in", "sharp decrease in", "sharp decline in", "sharp reduction in"], "V + adv → adj + N + in.", "fallen sharply → a sharp fall in.", "Số khách tham quan đã giảm mạnh."),
 re_("Would you prefer to walk or to be driven? → Would you ___ be driven?", ["rather walk or"], "would rather + V.", "→ rather walk or be driven.", "Bạn thích đi bộ hay được chở hơn?"),
 re_("We didn't notice the smoke until we opened the door. → Not until we opened the door ___ the smoke.", ["did we notice"], "Not until … + đảo ngữ.", "→ did we notice.", "Mãi khi mở cửa chúng tôi mới thấy khói."),
 re_("Are you against helping them? → Do you object ___ them?", ["to helping"], "object to V-ing: phản đối.", "→ to helping.", "Bạn có phản đối việc giúp họ không?"),
 re_("I have never met a kinder person than Mrs Lan. → Mrs Lan is the ___ ever met.", ["kindest person I have", "kindest person that I have", "kindest person I've", "kindest person that I've"], "the + so sánh nhất + S + have ever V3.", "→ kindest person I have.", "Bà Lan là người tốt bụng nhất tôi từng gặp."),
], """• manage to V. • a sharp fall in. • would rather V or V. • Not until … did we. • object to V-ing. • the kindest person I have ever met.""")

kws = ([
 key("I don't feel like going to a party tonight. (MOOD) → I'm not ___ a party tonight.", ["in the mood for", "in the mood to go to", "in a mood for", "in the mood for going to"], "be in the mood for: có hứng.", "→ in the mood for.", "Tối nay tôi không có hứng đi tiệc."),
 key("The children listened very carefully to the storyteller. (EARS) → The children ___ when the storyteller spoke.", ["were all ears"], "be all ears: chăm chú lắng nghe.", "→ were all ears.", "Bọn trẻ chăm chú lắng nghe khi người kể chuyện nói."),
 key("Khoa gets on well with his new neighbours. (TERMS) → Khoa is ___ his new neighbours.", ["on good terms with", "on excellent terms with", "on very good terms with", "on friendly terms with"], "be on good terms with: có quan hệ tốt với.", "→ on good terms with.", "Khoa có quan hệ tốt với hàng xóm mới."),
 key("The film wasn't as good as I had expected. (COME) → The film didn't ___ my expectations.", ["come up to"], "come up to one's expectations: đáp ứng mong đợi.", "→ come up to.", "Bộ phim không hay như tôi mong đợi."),
 key("We visit our old teacher every New Year. (PAY) → We ___ our old teacher every New Year.", ["pay a visit to"], "pay a visit to: đến thăm.", "→ pay a visit to.", "Tết nào chúng tôi cũng đến thăm cô giáo cũ."),
], """• be in the mood for. • be all ears. • be on good terms with. • come up to one's expectations. • pay a visit to.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn với Helen, tác giả một cuốn sách kể về cuộc đời một nữ phi công. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Helen, your new book is about a woman pilot called Rose Martin. How did you first hear about her?
Helen: By accident. I bought an old suitcase at a market, and there were letters inside. They were from Rose to her sister.
Host: So you started writing at once?
Helen: Oh no. I tried to give the letters back! It took me a year to find the family. Her nephew invited me to tea and said that somebody ought to write a book.
Host: What was the most difficult part?
Helen: Not the research. I love libraries. It was leaving things out. My first version had nine hundred pages. My husband used it to keep the door open.
Host: What was Rose really like?
Helen: Brave, of course. But what I like best is that she was funny. She once landed in the wrong country and asked a farmer whether he had any cheese.
Host: Is there anything that you still don't know?
Helen: Yes. She stopped flying when she was thirty-five, and never said why. I've got some ideas, but I didn't put them in the book. I'm not a novelist.
Host: And what's next?
Helen: I'm going to have my first flying lesson. I'm terrified.""",
[
 lq("How did Helen find out about Rose?", "She found some letters.|She met Rose's sister.|She read about her in a library.|She saw her photograph at a market.", "“I bought an old suitcase at a market, and there were letters inside.”", ("Thư viết cho em gái, Helen không gặp người đó.", "Thư viện dùng khi nghiên cứu sau này.", "Ở chợ bà mua chiếc va li."), "Helen biết về Rose bằng cách nào? – Bà tìm thấy những lá thư."),
 lq("What did Helen do first with the letters?", "She looked for their owners.|She began to write a book.|She sold them.|She showed them to her husband.", "“I tried to give the letters back! It took me a year to find the family.”", ("“Oh no.”", "Bài không nói vậy.", "Chồng bà chỉ dùng bản thảo để chặn cửa."), "Ban đầu Helen làm gì với những lá thư? – Tìm chủ của chúng."),
 lq("What was hard for Helen?", "Making the book shorter|Doing the research|Finding a title|Working at home", "“It was leaving things out. My first version had nine hundred pages.”", ("“Not the research.”", "Bài không nói vậy.", "Bài không nói vậy."), "Điều gì khó với Helen? – Rút ngắn cuốn sách."),
 lq("What does Helen like most about Rose?", "Her sense of humour|Her courage|Her cooking|Her knowledge of languages", "“what I like best is that she was funny”", ("“Brave, of course. But …” – không phải điều thích nhất.", "Rose chỉ hỏi xin phô mai.", "Bài không nói vậy."), "Helen thích điều gì nhất ở Rose? – Khiếu hài hước."),
 lq("Why didn't Helen explain in the book why Rose stopped flying?", "She wasn't sure of the reason.|The family asked her not to.|She thought that it was boring.|There was no space for it.", "“never said why. I've got some ideas, but I didn't put them in the book”", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Helen không giải thích trong sách lí do Rose thôi bay? – Bà không chắc về lí do."),
], """• suitcase: va li. • nephew: cháu trai. • research: nghiên cứu. • leave out: bỏ bớt. • novelist: tiểu thuyết gia. • terrified: khiếp sợ.
Mẹo làm bài: cấu trúc “Not A. … It was B.” – đáp án là B.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một khách hàng gọi điện phàn nàn về kì nghỉ. Hoàn thành phiếu khiếu nại, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Clerk: Sunshine Holidays, good morning.
Mrs Doyle: It isn't a good morning at all. I've just come back from Spain, and I want to complain.
Clerk: I'm sorry to hear that. Which hotel were you staying at?
Mrs Doyle: The Hotel Paradise. Paradise! There was a building site next door. They started work at six every morning.
Clerk: Oh dear. And how long were you there?
Mrs Doyle: Ten nights. I slept for two of them.
Clerk: Was there anything else?
Mrs Doyle: Yes. Your brochure said that the room had a balcony. It had a window, and behind the window there was a wall.
Clerk: I see. No balcony. And the food?
Mrs Doyle: The food was good, I must say. But the lift was broken, and our room was on the seventh floor. My husband has a bad knee.
Clerk: Did you speak to anyone at the hotel?
Mrs Doyle: I spoke to the manager. He gave me a bottle of olive oil.
Clerk: Olive oil. Right. And what would you like us to do, Mrs Doyle?
Mrs Doyle: I'd like half of my money back. And you can have the oil.""",
[
 ln("Country visited: ___", "Spain", "“I've just come back from Spain”", "Nước đã đến: Tây Ban Nha."),
 ln("Building work started at ___ a.m.", "6|six", "“They started work at six every morning.”", "Công trường bắt đầu lúc 6 giờ sáng."),
 ln("Length of stay: ___ nights", "10|ten", "“Ten nights. I slept for two of them.”", "Thời gian ở: 10 đêm."),
 ln("The room had no ___.", "balcony", "“Your brochure said that the room had a balcony.”", "Phòng không có ban công."),
 ln("The ___ was not working.", "lift|elevator", "“the lift was broken”", "Thang máy bị hỏng."),
 ln("The manager gave her a bottle of olive ___.", "oil", "“He gave me a bottle of olive oil.”", "Quản lí tặng bà một chai dầu ô-liu."),
], """• complain: phàn nàn. • building site: công trường xây dựng. • balcony: ban công. • lift: thang máy. • knee: đầu gối.
Mẹo làm bài: trong phiếu, was broken có thể được viết lại thành was not working.""")

build(53, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
