from kit9 import *

mcq = ([
 mc(G, "___ I known you were in hospital, I would have come to see you.", "Had|If|Should|Were", "Đảo ngữ điều kiện loại 3: Had + S + V3.", "= If I had known → Had.", ("If I known thiếu had.", "Should + S + V nguyên mẫu.", "Were + S + to V."), "Nếu biết bạn nằm viện, tôi đã tới thăm."),
 mc(G, "The driver would ___ in the crash if he hadn't been wearing a seat belt.", "have been injured|be injured|have injured|injure", "Điều kiện loại 3, bị động: would have been V3.", "hadn't been wearing → would have been injured.", ("Điều kiện loại 2, không khớp vế If.", "Thiếu nghĩa bị động: người lái bị thương.", "Sai thì và sai thể."), "Người lái xe hẳn đã bị thương trong vụ va chạm nếu không thắt dây an toàn."),
 mc(G, "He'd rather ___ at than say nothing at all.", "be laughed|laugh|laughing|to be laughed", "would rather + V nguyên mẫu; bị động: be V3.", "Bị người ta cười → be laughed at.", ("laugh at cần tân ngữ, thiếu nghĩa bị động.", "Sau would rather là V nguyên mẫu.", "would rather không có to."), "Anh ấy thà bị cười còn hơn không nói gì."),
 mc(G, "___ the best young cook in the city, Trang was given a trip to Paris.", "Judged|Judging|To judge|She was judged", "Rút gọn mệnh đề bị động: V3 đứng đầu.", "Trang được bình chọn → Judged.", ("Chủ động: Trang không chấm.", "Chỉ mục đích, sai nghĩa.", "Hai mệnh đề thiếu liên từ."), "Được chọn là đầu bếp trẻ giỏi nhất thành phố, Trang được tặng một chuyến đi Paris."),
 mc(G, "Of all the runners, Hoang is ___ the fastest.", "by far|so far|much more|too far", "by far + so sánh nhất: vượt xa.", "→ by far the fastest.", ("so far: cho tới nay.", "much more + so sánh hơn.", "too far: quá xa."), "Trong số các vận động viên chạy, Hoàng nhanh vượt trội."),
 mc(V, "Farmers have planted trees along the river with a ___ to stopping floods.", "view|look|hope|plan", "with a view to + V-ing: nhằm mục đích.", "+ to stopping → view.", ("Không nói with a look to.", "in the hope of + V-ing.", "plan to V."), "Nông dân trồng cây dọc bờ sông nhằm ngăn lũ."),
 mc(V, "I'm fed up ___ your excuses. Just do your homework!", "with|for|by|at", "be fed up with: chán ngấy.", "→ fed up with.", ("Không nói fed up for.", "Không nói fed up by.", "Không nói fed up at."), "Bố chán những lời bào chữa của con rồi. Làm bài tập đi!"),
 mc(V, "I'm feeling a bit under the ___ today, so I'll stay in bed.", "weather|climate|sky|rain", "under the weather: hơi mệt, không khỏe.", "Thành ngữ → under the weather.", ("climate: khí hậu.", "Không có thành ngữ under the sky với nghĩa này.", "Không có thành ngữ under the rain."), "Hôm nay tôi thấy hơi mệt nên sẽ nằm nghỉ."),
 mc(V, "Nobody has yet ___ the record that she set in 1998.", "surpassed|overtaken by|passed out|overdone", "surpass: vượt qua (kỉ lục, thành tích).", "the record → surpassed.", ("Thừa by.", "pass out: ngất.", "overdo: làm quá mức."), "Chưa ai vượt qua kỉ lục mà bà lập năm 1998.", ["surpass|səˈpɑːs|vượt qua"]),
 mc(V, "These seats are ___ for old people and pregnant women.", "reserved|kept off|ordered|preserved", "be reserved for: dành riêng cho.", "seats … for old people → reserved.", ("keep off: tránh xa.", "order: gọi món, đặt hàng.", "preserve: bảo tồn, bảo quản."), "Những ghế này dành riêng cho người già và phụ nữ mang thai."),
 mc(V, "Most of the crimes in this area are ___ by people under twenty.", "committed|made|done up|performed", "commit a crime: phạm tội.", "crimes → committed.", ("Không nói make a crime.", "do up: sửa sang.", "perform: biểu diễn, thực hiện."), "Phần lớn tội phạm ở khu này do người dưới hai mươi tuổi gây ra.", ["commit|kəˈmɪt|phạm (tội)"]),
 mc(C, "“We've just moved in next door. Come and see us some time.” – “___”", "Thank you. I'll drop in one day.|Mind your own business.|You must be joking me.|No, it isn't next door.", "Đáp lời mời của hàng xóm mới.", "→ Cảm ơn và hẹn ghé chơi.", ("Rất bất lịch sự.", "Sai cách nói và sai ngữ cảnh.", "Không trả lời đúng lời mời."), "“Chúng tôi vừa chuyển đến nhà bên. Hôm nào sang chơi nhé.” – “Cảm ơn. Hôm nào tôi sẽ ghé.”"),
], """• Had + S + V3. • would have been V3. • would rather be V3. • Judged …, S + V. • by far the + so sánh nhất. • with a view to V-ing. • fed up with; under the weather; commit a crime.""")

wfs = ([
 fw("The ___ music from upstairs kept us awake all night. (DEAF)", "deafening", "deaf → deafening: inh tai.", "Trước music cần tính từ → deafening.", "Tiếng nhạc inh tai từ tầng trên khiến chúng tôi thức trắng đêm.", ["deafening|ˈdefnɪŋ|inh tai"]),
 fw("The runner was ___ because he had started too early. (QUALIFY)", "disqualified", "qualify → disqualify → disqualified: bị loại.", "was + V3, nghĩa phủ định.", "Vận động viên bị loại vì xuất phát quá sớm.", ["disqualify|dɪsˈkwɒlɪfaɪ|loại (khỏi cuộc thi)"]),
 fw("On this quiet island, sheep ___ people by ten to one. (NUMBER)", "outnumber", "number → outnumber: đông hơn.", "sheep … people → động từ; by ten to one.", "Trên hòn đảo yên tĩnh này, số cừu gấp mười lần số người.", ["outnumber|ˌaʊtˈnʌmbə|đông hơn"]),
 fw("My great-grandmother ___ all her brothers; she lived to be a hundred and one. (LIVE)", "outlived", "live → outlive: sống lâu hơn (ai).", "Thì quá khứ → outlived.", "Cụ bà tôi sống lâu hơn tất cả các anh em trai; cụ thọ một trăm linh một tuổi.", ["outlive|ˌaʊtˈlɪv|sống lâu hơn"]),
 fw("Wearing a helmet helps to ___ your safety on the road. (SURE)", "ensure", "sure → ensure: bảo đảm.", "Sau to cần động từ → ensure.", "Đội mũ bảo hiểm giúp bảo đảm an toàn cho bạn trên đường.", ["ensure|ɪnˈʃʊə|bảo đảm"]),
 fw("Light ___ were sold in the hall during the interval of the play. (FRESH)", "refreshments", "fresh → refresh → refreshments: đồ ăn nhẹ.", "were → danh từ số nhiều chỉ đồ ăn thức uống nhẹ.", "Đồ ăn nhẹ được bán ở sảnh trong giờ giải lao của vở kịch.", ["refreshments|rɪˈfreʃmənts|đồ ăn uống nhẹ"]),
 fw("Your library card is out of date. You need to fill in a ___ form. (NEW)", "renewal", "new → renew → renewal: sự gia hạn.", "a renewal form: mẫu đơn gia hạn.", "Thẻ thư viện của bạn hết hạn rồi. Bạn cần điền đơn gia hạn.", ["renewal|rɪˈnjuːəl|sự gia hạn"]),
 fw("The judges will ___ each project before they choose the winner. (VALUE)", "evaluate", "value → evaluate: đánh giá.", "Sau will cần động từ → evaluate.", "Giám khảo sẽ đánh giá từng dự án trước khi chọn người thắng.", ["evaluate|ɪˈvæljueɪt|đánh giá"]),
], """• out-: outnumber, outlive. • disqualified. • ensure, evaluate. • refreshments, renewal. • deafening.""")

errors = ([
 fix("The lifeguard told us not [swimming] beyond the red flags.", "to swim", "tell somebody not to V.", "→ not to swim.", "Nhân viên cứu hộ bảo chúng tôi đừng bơi quá các lá cờ đỏ."),
 fix("Physics [are] the subject that I find most difficult.", "is", "Tên môn học tận cùng -s chia số ít.", "Physics → is.", "Vật lí là môn tôi thấy khó nhất."),
 fix("The difference between the two pictures was so [slightly] that nobody saw it.", "slight", "be + tính từ.", "was so + slight.", "Sự khác nhau giữa hai bức tranh nhỏ đến nỗi không ai nhận ra."),
 fix("The dog [has run] away before we could close the gate.", "had run|ran", "Hành động xảy ra trước một mốc quá khứ: had V3.", "before we could close → had run.", "Con chó đã chạy mất trước khi chúng tôi kịp đóng cổng."),
 fix("This is the small town [which] my parents first met.", "where|in which", "where thay cho nơi chốn.", "met ở thị trấn đó → where.", "Đây là thị trấn nhỏ nơi bố mẹ tôi gặp nhau lần đầu."),
], """• tell somebody not to V. • Physics is …. • so slight that. • had run … before. • the town where.""")

preps = ([
 pp("The police are appealing ___ anyone who saw the accident to call them.", "to|for", "appeal to somebody: kêu gọi ai.", "→ appealing to.", "Cảnh sát kêu gọi bất cứ ai chứng kiến vụ tai nạn hãy gọi cho họ."),
 pp("Trees can protect the house ___ strong winds.", "from|against", "protect … from: bảo vệ khỏi.", "→ protect from.", "Cây cối có thể che chắn ngôi nhà khỏi gió mạnh."),
 pp("The caterpillar turned ___ a beautiful butterfly.", "into", "turn into: biến thành.", "→ turned into.", "Con sâu biến thành một con bướm xinh đẹp."),
 pp("The meeting has been called ___ because the manager is ill.", "off", "call off: hủy.", "→ called off.", "Cuộc họp đã bị hủy vì quản lí ốm."),
 pp("Van works best ___ pressure; she always writes her essays the night before.", "under", "under pressure: dưới áp lực.", "→ under pressure.", "Vân làm việc tốt nhất dưới áp lực; bạn ấy luôn viết bài luận vào đêm trước hôm nộp."),
], """• appeal to; protect from; turn into; call off; under pressure.""")

cl = ("Đọc bài về trò chơi tìm kho báu bằng điện thoại và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""There may be a treasure near your house, and you have probably walked {1} it many times. All over the world, people hide small boxes in parks, under bridges and behind old walls. Then they {2} the exact position on a website, and other people try to find them. The game is {3} geocaching, and it began in 2000.

Don't expect gold, {4}. Inside a typical box there is a notebook, a pencil and a few small things such as a toy car or a foreign coin. If you find it, you write your name and the date. You may take something, but you must {5} something of the same value in its place. After that you hide the box again {6} where it was.

So what is the point? Players say that the search takes them to places which they would {7} have visited. Others enjoy spending time outdoors with their children, {8} no longer complain about going for a walk.""",
[
 ("past|passed|pass|across from", "walk past: đi ngang qua.", "Giới từ/trạng từ → past.", ("passed là động từ.", "pass là động từ.", "across from: đối diện.")),
 ("publish|print out of|tell to|speak", "publish … on a website: đăng.", "→ publish the exact position.", ("Sai cấu trúc.", "tell cần người nghe.", "speak a language, không nói speak a position.")),
 ("called|calling|named after|said", "be called: được gọi là.", "The game is called ….", ("Cần V3.", "named after: đặt theo tên.", "Không nói is said geocaching.")),
 ("though|although|despite|even", "though cuối câu: tuy vậy.", "“kho báu” nhưng đừng mong có vàng → though.", ("although không đứng cuối câu.", "despite cần danh từ phía sau.", "even không đứng cuối câu với nghĩa này.")),
 ("leave|forget|let|stay", "leave something: để lại.", "Lấy một thứ thì để lại một thứ.", ("forget: quên.", "let + O + V.", "stay: ở lại, không có tân ngữ.")),
 ("exactly|exact|extract|correct", "exactly where: đúng nơi mà.", "Bổ nghĩa cho mệnh đề where → trạng từ.", ("exact là tính từ.", "extract: trích ra.", "correct là tính từ.")),
 ("never|ever|yet|no longer", "would never have V3: sẽ chẳng bao giờ.", "Nhờ trò chơi mới tới được những nơi đó → never.", ("ever thiếu nghĩa phủ định.", "Sai vị trí, sai nghĩa.", "no longer: không còn nữa.")),
 ("who|that|which|they", "who trong mệnh đề không xác định.", "their children, who no longer complain.", ("that không đứng sau dấu phẩy.", "which chỉ vật.", "they không nối hai mệnh đề.")),
],
"""• walk past; be called; though (cuối câu); leave … in its place; exactly where; would never have V3; …, who.""",
"""{1}Có thể có một kho báu ở gần nhà bạn, và chắc hẳn bạn đã nhiều lần đi ngang qua nó. Trên khắp thế giới, người ta giấu những chiếc hộp nhỏ trong công viên, dưới gầm cầu và sau những bức tường cũ. {2}Rồi họ đăng vị trí chính xác lên một trang web, và người khác tìm cách tìm ra chúng. {3}Trò chơi này tên là geocaching, bắt đầu từ năm 2000.

{4}Tuy vậy, đừng mong có vàng. Trong một chiếc hộp điển hình có một cuốn sổ, một cây bút chì và vài thứ nho nhỏ như ô tô đồ chơi hay đồng xu nước ngoài. Nếu tìm thấy, bạn ghi tên và ngày tháng. {5}Bạn có thể lấy một thứ, nhưng phải để lại một thứ có giá trị tương đương. {6}Sau đó bạn giấu chiếc hộp lại đúng chỗ cũ.

Vậy trò này để làm gì? {7}Người chơi nói rằng việc tìm kiếm đưa họ đến những nơi mà nếu không có trò chơi thì họ đã chẳng bao giờ ghé thăm. {8}Người khác thích dành thời gian ngoài trời cùng con cái, những đứa trẻ không còn phàn nàn về việc đi bộ nữa.""")

reading = ("Đọc bài về một nữ thợ điện trẻ và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""When Yen finished school with excellent marks, everyone in the family knew what would happen next. She would go to university, study economics like her cousin and work in a tall building. Yen listened politely. Then she signed up for a two-year course to become an electrician.

Her mother did not speak to her for three days. Her uncle asked whether she had failed an exam that nobody knew about. "People thought that I was throwing something away," Yen remembers. "But I'd been repairing radios with my neighbour since I was ten. I wasn't running away from university. I was running towards something."

The course was not easy. There were twenty-three boys in the class and one girl. On the first day a teacher asked if she was in the wrong room. By the end of the first term, the same teacher was asking her to help the others with their maths. "Electricity doesn't care who you are," she says. "It cares whether you've turned it off."

That was six years ago. Today Yen, who is twenty-five, has her own small company with four workers. Some of her old classmates went to university, and several of them are doing well. One or two are still looking for a job that suits them. Yen does not say that her way is the best for everyone. "Choose the thing you would do even on a rainy Monday," she tells the pupils who invite her to their schools.

And her mother? She answers the phone for the company. If you ring with a problem, she will tell you not to worry. "I'll send you the best electrician in the city," she says. "I should know. She's my daughter.\"""",
[
 ask("What did Yen's family expect her to do?", "Study at university|Repair radios|Start a company|Become a teacher", "Tìm ý: “She would go to university, study economics…”", "Gia đình mong Yến học đại học.", ("Đó là sở thích từ nhỏ của Yến.", "Đó là điều Yến tự làm sau này.", "Bài không nhắc tới nghề giáo."), "Gia đình mong Yến làm gì? – Học đại học."),
 ask("“I was running towards something” means that Yen ___.", "had a clear dream|was late for class|was afraid of exams|loved sport", "Hiểu cách nói hình ảnh.", "Cô không trốn đại học mà theo đuổi điều mình thích.", ("run ở đây không phải là chạy thật.", "Cô học rất giỏi.", "Bài không nhắc tới thể thao."), "Câu đó có nghĩa là Yến có ước mơ rõ ràng."),
 ask("How did the teacher's opinion of Yen change?", "He began to respect her ability.|He thought she was in the wrong room.|He became angry with her.|He asked her to leave the course.", "Tìm ý: “the same teacher was asking her to help the others with their maths”.", "Lúc đầu nghi ngờ, sau nhờ cô giúp bạn khác → tôn trọng.", ("Đó là ý nghĩ ban đầu của thầy.", "Bài không nói thầy giận.", "Thầy nhờ cô giúp, không đuổi."), "Thầy giáo thay đổi cách nhìn về Yến thế nào? – Thầy bắt đầu tôn trọng năng lực của cô."),
 ask("What advice does Yen give to pupils?", "Find work that you really enjoy.|Don't go to university.|Work every Monday.|Study economics first.", "Hiểu câu: “Choose the thing you would do even on a rainy Monday.”", "Việc mà ngay cả ngày xấu trời ta vẫn muốn làm → việc mình thật sự thích.", ("“Yen does not say that her way is the best for everyone.”", "“a rainy Monday” là cách nói hình ảnh.", "Đó là mong muốn của gia đình."), "Yến khuyên học sinh điều gì? – Tìm công việc mình thật sự thích."),
 ask("What does the last paragraph show about Yen's mother?", "She is proud of her daughter.|She still doesn't speak to her.|She wants another job.|She worries about electricity.", "Suy luận: “the best electrician in the city… She's my daughter.”", "Bà khoe con là thợ giỏi nhất → tự hào.", ("Bà chỉ giận ba ngày.", "Bà trả lời điện thoại cho công ti của con.", "Bà bảo khách đừng lo."), "Đoạn cuối cho thấy điều gì về mẹ Yến? – Bà tự hào về con gái."),
], """• sign up for: đăng kí. • electrician: thợ điện. • throw away: vứt bỏ, bỏ phí. • suit somebody: hợp với ai. • ring: gọi điện.
Mẹo làm bài: so sánh thái độ của nhân vật ở đầu và cuối bài để trả lời câu hỏi về sự thay đổi.""",
"""Khi Yến tốt nghiệp với điểm xuất sắc, cả nhà ai cũng biết chuyện gì sẽ xảy ra tiếp theo. Cô sẽ vào đại học, học kinh tế như anh họ và làm việc trong một tòa nhà cao tầng. Yến lịch sự lắng nghe. Rồi cô đăng kí khóa học hai năm để trở thành thợ điện.

Mẹ cô không nói chuyện với cô ba ngày. Chú cô hỏi có phải cô trượt kì thi nào mà không ai biết không. "Mọi người nghĩ tôi đang vứt bỏ một thứ gì đó," Yến nhớ lại. "Nhưng tôi đã sửa radio cùng bác hàng xóm từ năm mười tuổi. Tôi không chạy trốn đại học. Tôi đang chạy tới một điều."

Khóa học không dễ. Lớp có hai mươi ba bạn nam và một bạn nữ. Ngày đầu tiên, một thầy giáo hỏi có phải cô vào nhầm phòng không. Đến cuối học kì một, chính thầy giáo ấy nhờ cô giúp các bạn khác học toán. "Điện không quan tâm bạn là ai," cô nói. "Nó chỉ quan tâm bạn đã ngắt nó chưa."

Đó là chuyện sáu năm trước. Giờ Yến hai mươi lăm tuổi, có công ti nhỏ của riêng mình với bốn thợ. Một số bạn cũ của cô học đại học, và vài người trong số họ khá thành công. Một hai người vẫn đang tìm công việc hợp với mình. Yến không nói rằng con đường của cô là tốt nhất cho mọi người. "Hãy chọn việc mà em vẫn muốn làm cả vào một ngày thứ Hai mưa gió," cô nói với những học sinh mời cô tới trường.

Còn mẹ cô? Bà trực điện thoại cho công ti. Nếu bạn gọi vì có sự cố, bà sẽ bảo bạn đừng lo. "Tôi sẽ cử thợ điện giỏi nhất thành phố tới," bà nói. "Tôi biết chứ. Nó là con gái tôi mà.\"""")

op = ("Đọc bài về lịch sử của sô-cô-la và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Chocolate comes from the seeds of a tree {1} grows in hot, wet countries. Thousands of years ago, people in Central and South America made a drink from these seeds. It was dark, bitter and sometimes as hot {2} chilli, because they put chilli in it! The seeds were so valuable {3} the Aztecs used them as money.

When the drink reached Spain {4} the sixteenth century, sugar was added, and rich people fell in love with it. For three hundred years, chocolate was {5} to drink and not to eat. The first modern chocolate bar {6} made in England in 1847.

Today people in Switzerland eat more chocolate {7} almost anyone else. But the best news is for Viet Nam. Farmers in Ben Tre and Dak Lak now grow very good cocoa, and some small companies {8} won international prizes with it.""",
[
 ("that|which", "Đại từ quan hệ thay cho vật, làm chủ ngữ.", "a tree that grows."),
 ("as", "as + tính từ + as.", "as hot as chilli."),
 ("that", "so … that: đến nỗi.", "so valuable that."),
 ("in|during", "in + thế kỉ.", "in the sixteenth century."),
 ("something|used|meant|only|just|made", "something to drink: thứ để uống.", "→ something to drink and not to eat."),
 ("was", "Bị động quá khứ đơn: was V3.", "The first bar was made … in 1847."),
 ("than", "more … than: nhiều hơn.", "→ more chocolate than almost anyone else."),
 ("have", "Hiện tại hoàn thành: have V3.", "some small companies have won."),
],
"""• a tree that; as hot as; so … that; in the … century; something to drink; was made; more than; have won.""",
"""{1}Sô-cô-la làm từ hạt của một loài cây mọc ở những nước nóng ẩm. Hàng nghìn năm trước, người dân ở Trung và Nam Mỹ làm một thứ đồ uống từ những hạt này. {2}Nó sẫm màu, đắng và đôi khi cay như ớt, vì họ cho ớt vào! {3}Những hạt này quý đến nỗi người Aztec dùng chúng làm tiền.

{4}Khi đồ uống này tới Tây Ban Nha vào thế kỉ mười sáu, người ta thêm đường, và giới nhà giàu mê mẩn nó. {5}Suốt ba trăm năm, sô-cô-la là thứ để uống chứ không phải để ăn. {6}Thanh sô-cô-la hiện đại đầu tiên được làm ở Anh năm 1847.

{7}Ngày nay người Thụy Sĩ ăn nhiều sô-cô-la hơn gần như bất cứ ai khác. Nhưng tin vui nhất là dành cho Việt Nam. {8}Nông dân ở Bến Tre và Đắk Lắk giờ trồng được ca cao rất ngon, và một số công ti nhỏ đã giành giải thưởng quốc tế nhờ nó.""")

rws = ([
 re_("I'm sure the children were hungry; they ate everything. → The children ___ hungry; they ate everything.", ["must have been"], "must have V3: chắc hẳn đã.", "→ must have been.", "Chắc hẳn bọn trẻ đã đói; chúng ăn hết sạch mọi thứ."),
 re_("“You'd better not go out in this storm,” Mum said to Bach. → Mum advised ___ in that storm.", ["Bach not to go out", "him not to go out", "Bach against going out", "him against going out"], "advise somebody not to V.", "You'd better not → advised … not to.", "Mẹ khuyên Bách không nên ra ngoài trong cơn bão đó."),
 re_("This coat is too small for my brother. → This coat isn't ___ my brother.", ["big enough for", "large enough for", "big enough to fit"], "not + adj + enough for.", "too small → not big enough.", "Chiếc áo khoác này không đủ rộng cho anh trai tôi."),
 re_("Quan can't wait to see the snow. → Quan is looking ___ the snow.", ["forward to seeing"], "look forward to + V-ing: mong chờ.", "→ forward to seeing.", "Quân đang mong được nhìn thấy tuyết."),
 re_("It was a really funny story, so we asked him to tell it again. → It was ___ that we asked him to tell it again.", ["such a funny story", "such a really funny story", "so funny a story"], "such a + adj + N + that.", "→ such a funny story.", "Câu chuyện buồn cười đến nỗi chúng tôi nhờ anh ấy kể lại."),
 re_("If you moved to the city, you would miss the clean air. → Were you ___ the city, you would miss the clean air.", ["to move to"], "Were + S + to V: đảo ngữ điều kiện loại 2.", "→ Were you to move to.", "Nếu chuyển lên thành phố, bạn sẽ nhớ không khí trong lành."),
], """• must have been. • advise somebody not to V. • not big enough for. • look forward to V-ing. • such a … that. • Were + S + to V.""")

kws = ([
 key("I don't mind whether we eat now or later. (DIFFERENCE) → It ___ to me whether we eat now or later.", ["makes no difference", "doesn't make any difference", "does not make any difference", "makes little difference"], "make no difference to: không quan trọng với.", "→ makes no difference.", "Với tôi, ăn bây giờ hay ăn sau cũng vậy."),
 key("After an hour we decided that the shop had closed down. (CONCLUSION) → After an hour we ___ that the shop had closed down.", ["came to the conclusion", "reached the conclusion", "arrived at the conclusion", "drew the conclusion"], "come to the conclusion that: đi đến kết luận.", "→ came to the conclusion.", "Sau một tiếng, chúng tôi đi đến kết luận rằng cửa hàng đã đóng cửa hẳn."),
 key("Remember that Diep is only ten when you mark her work. (CONSIDERATION) → Please ___ the fact that Diep is only ten when you mark her work.", ["take into consideration"], "take into consideration: cân nhắc, tính đến.", "→ take into consideration.", "Xin hãy tính đến việc Diệp mới mười tuổi khi chấm bài của em."),
 key("The bell rang just after I began my lunch. (HARDLY) → I had ___ the bell rang.", ["hardly started my lunch when", "hardly begun my lunch when", "hardly started lunch when", "hardly begun lunch when"], "had hardly V3 … when: vừa mới … thì.", "→ hardly started my lunch when.", "Tôi vừa mới bắt đầu ăn trưa thì chuông reo."),
 key("It was silly of Toan to turn down such a good job. (FOOL) → Toan was ___ turn down such a good job.", ["a fool to"], "be a fool to V: thật dại khi.", "It was silly of → was a fool to.", "Toàn thật dại khi từ chối một công việc tốt như vậy."),
], """• make no difference to. • come to the conclusion that. • take into consideration. • had hardly V3 when. • be a fool to V.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Alice và Nick, hai người thuê chung một căn hộ, phân công việc nhà trong tuần. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Alice: Nick, we need to talk about the housework. My parents are visiting on Friday.
Nick: This Friday? OK. What needs doing?
Alice: Everything! Can you do the shopping tomorrow?
Nick: Tomorrow I'm working late. I can go on Wednesday after football.
Alice: Fine. And I'll clean the bathroom, because you never see the dirt.
Nick: That's not true. I see it. I just say hello to it.
Alice: Very funny. What about the cooking on Friday?
Nick: I'll make my famous curry.
Alice: My dad can't eat anything hot, Nick. Remember last time? He drank two bottles of milk.
Nick: Oh yes. Then I'll make a chicken pie. Nobody has ever cried over my pie.
Alice: Perfect. Oh, and the kitchen light isn't working.
Nick: I know. I've bought a new bulb, but we haven't got a ladder.
Alice: Mrs Green downstairs has one. I'll ask her tonight.
Nick: Good. So what shall we do about the big box in the hall?
Alice: Your drum kit? I thought it could spend the weekend at your brother's.
Nick: Oh. Does your dad not like music, either?
Alice: He loves music. That's the problem.""",
[
 lq("Why do they have to clean the flat?", "Alice's mother and father are coming.|Nick's brother is moving in.|They are moving out.|They are having a birthday party.", "“My parents are visiting on Friday.”", ("Anh (em) của Nick chỉ giữ hộ bộ trống.", "Bài không nói họ chuyển đi.", "Bài không nhắc tới sinh nhật."), "Vì sao họ phải dọn nhà? – Bố mẹ Alice sắp tới."),
 lq("When will Nick go shopping?", "On Wednesday|Tomorrow|On Friday|At the weekend", "“I can go on Wednesday after football.”", ("Ngày mai Nick làm muộn.", "Thứ Sáu là ngày bố mẹ Alice tới.", "Cuối tuần chỉ nhắc tới bộ trống."), "Khi nào Nick đi mua đồ? – Thứ Tư."),
 lq("Why won't Nick make a curry?", "It is too spicy for Alice's father.|He has forgotten how to make it.|There is no milk.|Alice hates chicken.", "“My dad can't eat anything hot, Nick.”", ("Nick gọi đó là món nổi tiếng của mình.", "Sữa là thứ bố Alice uống cho đỡ cay.", "Alice nói bánh nhân gà là tuyệt."), "Vì sao Nick không nấu cà ri? – Nó quá cay với bố Alice."),
 lq("What do they need to borrow?", "Something to climb on|A light bulb|A big box|Some cleaning things", "“we haven't got a ladder.” – “Mrs Green downstairs has one.”", ("Nick đã mua bóng đèn mới.", "Chiếc hộp to là bộ trống của Nick.", "Bài không nhắc tới đồ lau dọn."), "Họ cần mượn gì? – Thứ để trèo lên (cái thang)."),
 lq("Why does Alice want the drum kit to go away?", "Her father would play it.|Her father hates music.|It is broken.|It belongs to Mrs Green.", "“He loves music. That's the problem.”", ("Alice nói bố rất thích nhạc.", "Bài không nói bộ trống hỏng.", "Bộ trống là của Nick."), "Vì sao Alice muốn chuyển bộ trống đi? – Bố cô sẽ chơi nó."),
], """• What needs doing?: việc gì cần làm? • hot = spicy: cay. • bulb: bóng đèn. • ladder: cái thang. • drum kit: bộ trống.
Mẹo làm bài: đáp án có thể diễn đạt lại ý trong bài: ladder → something to climb on.""")

lb = ("Nghe và điền từ", "Em sẽ nghe lời dặn mở đầu một hội nghị về vườn trường. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Organiser: Good morning, and welcome to the school gardens conference. We have teachers from eleven countries here today.
Organiser: The first talk begins at half past nine in the main hall. It's about growing vegetables on a roof.
Organiser: Coffee is in the corridor at eleven. After that, you can choose one of three workshops.
Organiser: Workshop one is about bees. Workshop two is about saving water. The third one, about making soil from kitchen waste, is already full, I'm afraid.
Organiser: Lunch is at one o'clock. Everything on the table was grown by the pupils of this school, except the bread.
Organiser: In the afternoon there's a visit to a farm. The bus leaves at two, so please don't be late.
Organiser: You'll need boots for the farm, because it rained last night. If you haven't got any, ask at the front desk.
Organiser: Finally, there's a photo competition. Take a picture of something green today, and you could win a tree!""",
[
 ln("Teachers come from ___ countries.", "11|eleven", "“We have teachers from eleven countries here today.”", "Giáo viên đến từ 11 nước."),
 ln("First talk: growing vegetables on a ___", "roof", "“It's about growing vegetables on a roof.”", "Bài nói đầu tiên: trồng rau trên mái nhà."),
 ln("Workshop two: how to save ___", "water", "“Workshop two is about saving water.”", "Hội thảo hai: cách tiết kiệm nước."),
 ln("Afternoon: a visit to a ___", "farm", "“In the afternoon there's a visit to a farm.”", "Buổi chiều: tham quan một nông trại."),
 ln("Things to wear: ___", "boots", "“You'll need boots for the farm”", "Cần mang: ủng."),
 ln("Prize in the photo competition: a ___", "tree", "“you could win a tree!”", "Giải thưởng cuộc thi ảnh: một cái cây."),
], """• conference: hội nghị. • corridor: hành lang. • workshop: buổi thực hành. • soil: đất trồng. • boots: ủng.
Mẹo làm bài: ghi chú bám theo thứ tự bài nói; lỡ một chỗ thì bỏ qua và nghe tiếp chỗ sau.""")

build(33, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
