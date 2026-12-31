from kit7 import *

mcq = (
 mc(V, "I ___ up my mind to join the swimming team this year.", "made|did|took|gave", "make up one's mind: quyết định.", "made up my mind.", ("Sai cụm.", "Sai cụm.", "give up: từ bỏ."), "Tôi đã quyết định vào đội bơi năm nay."),
 mc(G, "Everybody enjoyed the show last night, ___?", "didn't they|did they|didn't he|don't they", "Everybody → they; câu khẳng định → đuôi phủ định.", "enjoyed → didn't they.", ("Câu khẳng định cần đuôi phủ định.", "Everybody dùng they.", "enjoyed là quá khứ."), "Tối qua ai cũng thích buổi diễn, đúng không?"),
 mc(G, "We spent the whole morning ___ the old boat.", "painting|to paint|paint|painted", "spend time + V-ing.", "spent … painting.", ("spend time không đi với to V.", "Cần V-ing.", "Cần V-ing."), "Chúng tôi dành cả buổi sáng sơn lại con thuyền cũ."),
 mc(G, "I'm bored ___ eating the same food every day.", "with|in|at|to", "bored with: chán.", "bored with eating.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Tôi chán ăn mãi một món mỗi ngày."),
 mc(V, "French is one of the ___ languages of Canada.", "official|office|officer|officially", "official: chính thức.", "the + tính từ + languages.", ("office: văn phòng.", "officer: sĩ quan, viên chức.", "officially: trạng từ."), "Tiếng Pháp là một trong những ngôn ngữ chính thức của Canada."),
 mc(G, "It's half an hour since the bus ___, so it must be in town by now.", "left|has left|was leaving|leaves", "It's … since + quá khứ đơn.", "since the bus left.", ("Sau since dùng quá khứ đơn.", "Việc đã xong, không tiếp diễn.", "Sau since không dùng hiện tại đơn."), "Xe buýt chạy được nửa tiếng rồi nên giờ chắc đã đến thị trấn."),
 mc(G, "Of my two uncles, Uncle Lam is ___.", "the funnier|the funniest|funnier than|most funny", "Hai người: the + so sánh hơn.", "Of my two uncles → the funnier.", ("So sánh nhất từ ba người.", "Sau than cần danh từ.", "funny dùng -er/-est."), "Trong hai người chú, chú Lâm vui tính hơn."),
 mc(V, "I usually have breakfast at home, but once in a ___ I eat out.", "while|time|when|now", "once in a while: thỉnh thoảng.", "Cụm cố định.", ("Không nói once in a time.", "Sai cụm.", "Sai cụm."), "Tôi thường ăn sáng ở nhà, nhưng thỉnh thoảng ăn ngoài."),
 mc(G, "The coffee machine is ___ the cooker and the sink.", "between|among|above|through", "between … and …: giữa hai.", "the cooker and the sink.", ("among: giữa nhiều vật.", "above: phía trên, không đi với and.", "through: xuyên qua."), "Máy pha cà phê ở giữa bếp và bồn rửa."),
 mc(C, "“Would you like me to carry that bag for you?” – “___”", "That's very kind of you.|Yes, I like bags.|It's my pleasure.|No, I'm not.", "Nhận lời giúp đỡ một cách lịch sự.", "That's very kind of you.", ("Không hợp nghĩa.", "Người giúp mới nói câu này.", "Không trả lời đúng câu hỏi."), "“Để mình xách túi giúp bạn nhé?” – “Bạn tốt quá.”"),
 """• make up one's mind. • Everybody …, didn't they? • spend time V-ing. • bored with. • official. • It's … since + quá khứ. • the funnier of the two. • once in a while. • between … and.""")


verbs = (
 vb("I'd rather you ___ (sit) next to the window.", "sat", "would rather + S + quá khứ đơn.", "I'd rather you sat.", "Tôi muốn bạn ngồi cạnh cửa sổ."),
 vb("He talks as if he ___ (know) everything about cars. In fact, he knows nothing about them.", "knew", "as if + quá khứ đơn: trái với thực tế.", "as if he knew.", "Anh ta nói như thể biết mọi thứ về ô tô. Thật ra anh ta chẳng biết gì."),
 vb("By the time the rain stopped, we ___ (walk) five kilometres.", "had walked", "By the time + quá khứ đơn, quá khứ hoàn thành.", "stopped → had walked.", "Khi mưa tạnh, chúng tôi đã đi bộ được năm cây số."),
 vb("The children were made ___ (tidy) their rooms.", "to tidy", "Bị động của make: be made to V.", "were made → to tidy.", "Bọn trẻ bị bắt dọn phòng."),
 vb("It's six months since I last ___ (hear) from Paul.", "heard", "It's … since + quá khứ đơn.", "since I last heard.", "Đã sáu tháng tôi không nhận được tin của Paul."),
 """• I'd rather you + quá khứ. • as if + quá khứ. • By the time …, had V3. • be made to V. • It's … since + quá khứ.""")

wfs = (
 fw("Can you check the ___ of this word in the dictionary? (PRONOUNCE)", "pronunciation", "pronounce → pronunciation (bỏ chữ o): cách phát âm.", "the + danh từ + of.", "Bạn tra cách phát âm của từ này trong từ điển được không?", ["pronunciation|prəˌnʌnsiˈeɪʃn|cách phát âm"]),
 fw("The ___ was so good that everyone stood up and clapped. (PERFORM)", "performance", "perform → performance: buổi biểu diễn.", "The + danh từ.", "Buổi diễn hay đến mức mọi người đứng dậy vỗ tay.", ["performance|pəˈfɔːməns|buổi biểu diễn"]),
 fw("It is ___ to eat too many sweets. (HEALTH)", "unhealthy", "health → healthy → unhealthy: không tốt cho sức khỏe.", "Ăn quá nhiều đồ ngọt → nghĩa xấu.", "Ăn quá nhiều kẹo không tốt cho sức khỏe.", ["unhealthy|ʌnˈhelθi|không tốt cho sức khỏe"]),
 fw("There were twenty ___ in the cooking competition. (COMPETE)", "competitors", "compete → competitor: thí sinh; số nhiều.", "twenty + danh từ chỉ người số nhiều.", "Có hai mươi thí sinh trong cuộc thi nấu ăn.", ["competitor|kəmˈpetɪtə(r)|đối thủ, thí sinh"]),
 fw("Bring a coat because it's often ___ at the top of the hill. (WIND)", "windy", "wind → windy: có gió.", "it's + tính từ chỉ thời tiết.", "Mang áo khoác vì trên đỉnh đồi thường có gió.", ["windy|ˈwɪndi|có gió"]),
 """• pronounce → pronunciation. • perform → performance. • unhealthy. • compete → competitor. • wind → windy.""")

errors = (
 fix("The little girl looked [happily] when she saw the puppy.", "happy", "look + tính từ: trông.", "happily → happy.", "Cô bé trông vui khi thấy chú cún."),
 fix("Two passengers were [serious] injured in the accident.", "seriously", "trạng từ bổ nghĩa cho V3.", "serious → seriously.", "Hai hành khách bị thương nặng trong vụ tai nạn."),
 fix("The audience was [exciting] when the singer appeared.", "excited", "Người cảm thấy → -ed.", "exciting → excited.", "Khán giả phấn khích khi ca sĩ xuất hiện."),
 fix("We save water in order [protecting] the environment.", "to protect", "in order to V: để.", "protecting → to protect.", "Chúng ta tiết kiệm nước để bảo vệ môi trường."),
 fix("Look out [with] that bicycle!", "for", "look out for: coi chừng.", "with → for.", "Coi chừng chiếc xe đạp kia!"),
 """• look + adj. • seriously injured. • excited. • in order to V. • look out for.""")

preps = (
 pp("The bus was so full that we had to stand all the way from Hanoi ___ Vinh.", "to", "from … to …: từ … đến ….", "from Hanoi to Vinh.", "Xe đông đến mức chúng tôi phải đứng suốt từ Hà Nội đến Vinh."),
 pp("I can't tell the difference ___ these two pictures.", "between", "the difference between: sự khác nhau giữa.", "two pictures → between.", "Tôi không thấy khác nhau giữa hai bức tranh này."),
 pp("My cousin is allergic ___ seafood.", "to", "allergic to: dị ứng với.", "allergic + to.", "Em họ tôi dị ứng hải sản."),
 pp("Mr. Dung has been working here ___ last autumn.", "since", "since + mốc thời gian.", "last autumn → since.", "Ông Dũng làm ở đây từ mùa thu năm ngoái."),
 pp("The firemen put ___ the fire in ten minutes.", "out", "put out: dập tắt.", "Lính cứu hỏa dập lửa.", "Lính cứu hỏa dập tắt đám cháy trong mười phút."),
 """• all the way to • difference between • allergic to • since + mốc • put out""")

cl = ("""Many people think that crying is only for babies, but scientists say it is useful for everyone. Our eyes make three {1} of tears. The first kind keeps our eyes wet all day. The second washes away smoke or the smell of an onion. The third comes {2} we feel very sad or very happy, and it is different from the others because it carries some chemicals {3} of the body.

That may be the reason why people often feel better after {4} good cry. A friend who sits next to you and says nothing can help, too. So the next time you see someone crying, do not tell them {5}. Give them a tissue and a little time.""", [
 ("kinds|kind|pieces|pairs", "three kinds of: ba loại.", "The first kind, the second…", ("Sau three cần số nhiều.", "pieces: mẩu.", "pairs: đôi.")),
 ("when|unless|although|than", "when: khi.", "đến khi ta rất buồn hoặc rất vui.", ("unless: trừ khi.", "although: mặc dù.", "than dùng trong so sánh.")),
 ("out|off|up|down", "carry out of: mang ra khỏi.", "out of the body.", ("Không hợp với of the body.", "Không hợp nghĩa.", "Không hợp nghĩa.")),
 ("a|the|an|some", "a good cry: khóc một trận.", "cry là danh từ đếm được.", ("Chưa xác định.", "good bắt đầu bằng phụ âm.", "Không dùng some ở đây.")),
 ("to stop|stop|stopping|stopped", "tell sb to V.", "do not tell them to stop.", ("Thiếu to.", "tell sb không đi với V-ing.", "Cần to V.")),
], """• three kinds of. • when. • out of. • a good cry. • tell sb to V.""",
"""Nhiều người nghĩ khóc chỉ dành cho em bé, nhưng các nhà khoa học nói nó có ích cho mọi người. Mắt chúng ta tạo ra ba {1} loại nước mắt. Loại đầu giữ mắt ẩm cả ngày. Loại thứ hai rửa trôi khói hoặc mùi hành. Loại thứ ba đến {2} khi ta rất buồn hoặc rất vui, và khác các loại kia vì mang một số hóa chất {3} ra khỏi cơ thể.

Đó có thể là lí do người ta thường thấy dễ chịu hơn sau {4} một trận khóc. Một người bạn ngồi cạnh và không nói gì cũng có thể giúp. Vậy lần tới khi thấy ai đang khóc, đừng bảo họ {5} nín. Hãy đưa họ khăn giấy và cho họ một chút thời gian.""")

reading = ("""Our school magazine asked three students about their pocket money.

Trang, 13: “My parents give me fifty thousand dong every Monday. I put half of it in a tin box and use the rest for snacks and pens. Last year I bought my grandmother a warm hat with the money from the box. She wears it even in the house!”

Bao, 12: “I don't get money every week. If I need something, I ask. My mother always wants to know why, so I have learnt to explain clearly. Sometimes I start explaining and find that I don't really need the thing at all.”

Khoi, 14: “I earn my own. On Saturdays I help my aunt to sell plants at the market. It is tiring, and in winter my hands get very cold. But when you have worked three hours for something, you take good care of it. My bicycle is two years old and still looks new.”

A teacher at our school says there is no best way. What matters, she thinks, is that parents talk to their children about money before the children have a lot of it.""", [
 ask("What does Trang do with half of her money?", "She saves it.|She spends it on snacks.|She gives it to her mother.|She buys pens with it.", "Tìm half ở lời Trang.", "I put half of it in a tin box.", ("Nửa còn lại mới mua đồ ăn vặt.", "Bài không nói vậy.", "Nửa còn lại mới mua bút."), "Trang làm gì với một nửa số tiền? – Để dành."),
 ask("What has Bao learnt from asking his mother?", "To think about what he really needs|To ask for more than he needs|To hide the reason|To earn money on Saturdays", "Đọc câu cuối của Bảo.", "find that I don't really need the thing at all.", ("Bài không nói vậy.", "Bạn ấy giải thích rõ lí do.", "Đó là Khôi."), "Bảo học được gì khi xin mẹ? – Nghĩ xem mình thật sự cần gì."),
 ask("Which sentence is true about Khoi?", "His work is not easy.|He works every day.|He has a new bicycle.|He sells fruit with his aunt.", "Đối chiếu từng ý với lời Khôi.", "It is tiring, and in winter my hands get very cold.", ("Bạn ấy chỉ làm thứ Bảy.", "Xe đã hai năm tuổi.", "Họ bán cây."), "Câu nào đúng về Khôi? – Công việc của bạn ấy không dễ."),
 ask("Who bought a present for someone else?", "Trang|Bao|Khoi|The teacher", "Tìm bought … a warm hat.", "Trang mua mũ ấm cho bà.", ("Bảo không nhắc đến quà.", "Khôi nói về xe đạp của mình.", "Cô giáo chỉ cho ý kiến."), "Ai đã mua quà cho người khác? – Trang."),
 ask("What does the teacher advise parents to do?", "Discuss money with their children|Give children the same amount every week|Make children work|Stop giving pocket money", "Đọc đoạn cuối.", "parents talk to their children about money.", ("Cô nói không có cách nào tốt nhất.", "Bài không nói vậy.", "Bài không nói vậy."), "Cô giáo khuyên bố mẹ làm gì? – Nói chuyện với con về tiền."),
], """Bài đọc nêu ba cách quản lí tiền tiêu vặt của học sinh.""",
"""Tờ báo trường hỏi ba học sinh về tiền tiêu vặt.

Trang, 13 tuổi: “Bố mẹ cho mình năm mươi nghìn đồng mỗi thứ Hai. Mình cất một nửa vào hộp thiếc và dùng phần còn lại mua đồ ăn vặt và bút. Năm ngoái mình mua cho bà chiếc mũ ấm bằng tiền trong hộp. Bà đội cả khi ở trong nhà!”

Bảo, 12 tuổi: “Mình không có tiền hằng tuần. Cần gì thì mình xin. Mẹ luôn muốn biết lí do, nên mình đã học cách giải thích rõ ràng. Đôi khi mình bắt đầu giải thích và nhận ra mình chẳng thật sự cần thứ đó.”

Khôi, 14 tuổi: “Mình tự kiếm tiền. Thứ Bảy mình giúp dì bán cây ở chợ. Việc này mệt, và mùa đông tay mình rất lạnh. Nhưng khi bạn đã làm việc ba tiếng để có một thứ, bạn sẽ giữ gìn nó. Xe đạp của mình hai năm rồi mà vẫn như mới.”

Một cô giáo trường mình nói không có cách nào là tốt nhất. Theo cô, điều quan trọng là bố mẹ nói chuyện với con về tiền trước khi con có nhiều tiền.""")

rws = (
 rw("I'm sorry I can't come to your party.", "I wish", "I could come to your party", "wish + could: ước trái hiện tại.", "can't → could.", "Ước gì mình có thể đến bữa tiệc của bạn."),
 rw("Hoang plays table tennis well.", "Hoang is", "good at {playing |}table tennis || a good table tennis player", "play well = be good at.", "→ good at playing.", "Hoàng chơi bóng bàn giỏi."),
 rw("They haven't cleaned this room for weeks.", "This room", "{has not|hasn't} been cleaned for weeks", "Bị động hiện tại hoàn thành: has been V3.", "haven't cleaned → hasn't been cleaned.", "Phòng này mấy tuần chưa được dọn."),
 rw("The tea is too hot for the baby to drink.", "The tea is not", "cool enough for the baby to drink", "too hot = not cool enough.", "→ not cool enough.", "Trà chưa đủ nguội để em bé uống."),
 rw("“I bought this camera last month,” Dung said.", "Dung said that", "{he|she} {had bought|bought} {this|that} camera {the month before|the previous month}", "Gián tiếp: quá khứ đơn → quá khứ hoàn thành; last month → the month before.", "bought → had bought.", "Dung nói đã mua chiếc máy ảnh đó tháng trước."),
 """• I wish I could. • good at V-ing. • hasn't been cleaned. • not cool enough to. • had bought … the month before.""")

cues = (
 cu("My father / be / used / drink / tea / after meals.", "My father is used to drinking tea after meals", "be used to + V-ing.", "is used to drinking.", "Bố tôi quen uống trà sau bữa ăn."),
 cu("If / I / be / you, / I / apologise / her.", "If I {were|was} you, I {would|'d|should} apologise to her", "If I were you, I would V; apologise to sb.", "would apologise to her.", "Nếu là bạn, mình sẽ xin lỗi cô ấy."),
 cu("Nam / not only / sing / well / but also / play / the guitar.", "Nam not only sings well but also plays the guitar", "not only … but also …: động từ cùng dạng.", "sings … plays.", "Nam không những hát hay mà còn chơi ghi-ta."),
 cu("What / you / do / at 8 p.m. / yesterday?", "What were you doing at 8 p.m. yesterday", "Giờ xác định trong quá khứ → quá khứ tiếp diễn.", "were you doing.", "Tám giờ tối qua bạn đang làm gì?"),
 cu("Everyone / must / obey / traffic rules / keep / the roads / safe.", "Everyone must obey {the |}traffic rules to keep the roads safe || Everyone must obey {the |}traffic rules {in order|so as} to keep the roads safe", "to V chỉ mục đích; keep sth + adj.", "to keep the roads safe.", "Mọi người phải tuân thủ luật giao thông để đường an toàn."),
 """• be used to V-ing. • If I were you. • not only … but also. • were you doing at 8 p.m. • keep sth + adj.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
