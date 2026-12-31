from kit9 import *

mcq = ([
 mc(G, "Don't forget to feed the fish while we're away, ___?", "will you|do you|don't you|shall we", "Câu mệnh lệnh phủ định (Don't …): câu hỏi đuôi will you?", "Don't forget … → will you?", ("Câu mệnh lệnh không dùng do you.", "don't you chỉ dùng khi vế trước là câu trần thuật khẳng định với you.", "shall we đi với Let's."), "Đừng quên cho cá ăn khi cả nhà đi vắng nhé?"),
 mc(G, "Yuri Gagarin was the first human ___ into space.", "to travel|travel|travelled|who travel", "the first + danh từ + to V.", "the first human → to travel.", ("Cần to trước động từ nguyên mẫu.", "Dạng quá khứ cần có who phía trước.", "Mệnh đề quan hệ phải chia quá khứ: who travelled."), "Yuri Gagarin là người đầu tiên bay vào vũ trụ."),
 mc(G, "It's high time you ___ your grandparents; they haven't heard from you for weeks.", "rang|ring|will ring|have rung", "It's (high) time + S + V quá khứ đơn: đã đến lúc.", "→ rang.", ("Không dùng hiện tại đơn sau It's high time you.", "Không dùng will sau It's high time.", "Không dùng hiện tại hoàn thành ở đây."), "Đã đến lúc em gọi điện cho ông bà rồi; mấy tuần nay ông bà không có tin của em."),
 mc(G, "In recent years, more and more farmers ___ their fruit online.", "have been selling|sold|are sold|had been selling", "In recent years: hiện tại hoàn thành (tiếp diễn).", "Việc bắt đầu trong quá khứ và còn tiếp tục → have been selling.", ("Quá khứ đơn không hợp với in recent years.", "Bị động sai nghĩa: nông dân không bị bán.", "Quá khứ hoàn thành cần một mốc quá khứ khác."), "Những năm gần đây, ngày càng nhiều nông dân bán trái cây trên mạng."),
 mc(G, "There are several paths ___ to the top of the hill.", "leading|lead|led|are leading", "Rút gọn mệnh đề quan hệ chủ động: which lead → leading.", "paths leading to: những con đường dẫn tới.", ("Câu đã có động từ are, không thêm động từ chia.", "led mang nghĩa bị động.", "Câu sẽ có hai động từ chính."), "Có vài con đường dẫn lên đỉnh đồi."),
 mc(V, "My motorbike ___ halfway up the pass, so we had to push it.", "broke down|broke out|broke up|broke in", "break down: hỏng máy.", "Phải đẩy xe → xe hỏng.", ("break out: bùng phát.", "break up: chia tay, tan vỡ.", "break in: đột nhập."), "Xe máy của tôi hỏng giữa đèo nên chúng tôi phải đẩy."),
 mc(V, "Grandpa used to be a ___ smoker, but he gave up ten years ago.", "heavy|strong|big size|hard", "a heavy smoker: người nghiện thuốc nặng.", "Cụm cố định → heavy smoker.", ("Nói strong tea, không nói strong smoker.", "Sai ngữ pháp: big size không làm tính từ ở đây.", "Nói a hard worker, không nói hard smoker."), "Ông tôi từng hút thuốc rất nhiều, nhưng mười năm trước ông đã bỏ."),
 mc(V, "To get fit, my father has ___ badminton.", "taken up|taken off|taken after|taken in", "take up: bắt đầu chơi (một môn).", "badminton → take up.", ("take off: cởi ra, cất cánh.", "take after: giống (ai).", "take in: hiểu, tiếp thu."), "Để khỏe người, bố tôi bắt đầu chơi cầu lông."),
 mc(V, "I waved at Lan from across the street, but she took no ___ of me.", "notice|attention|look|interest", "take no notice of: không để ý tới.", "take … of → notice.", ("Nói pay no attention to, không nói take no attention of.", "Nói take a look at.", "Nói take no interest in."), "Tôi vẫy Lan từ bên kia đường, nhưng bạn ấy chẳng để ý tới tôi."),
 mc(V, "Something in the fridge is ___ a terrible smell.", "giving off|giving up|giving away|giving in", "give off: tỏa ra (mùi, nhiệt).", "a terrible smell → give off.", ("give up: từ bỏ.", "give away: cho đi, để lộ.", "give in: nhượng bộ."), "Có thứ gì đó trong tủ lạnh đang bốc mùi kinh khủng."),
 mc(V, "This photo of the twins is lovely. Could we have an ___ made for the living room?", "enlargement|increase|extra|addition", "enlargement: ảnh phóng to.", "Ảnh để treo phòng khách → ảnh phóng to.", ("increase: sự tăng lên.", "extra: thứ thêm vào, không chỉ ảnh phóng to.", "addition: phần thêm vào."), "Tấm ảnh hai đứa sinh đôi đẹp quá. Mình đặt phóng to một tấm để treo phòng khách được không?", ["enlargement|ɪnˈlɑːdʒmənt|ảnh phóng to"]),
 mc(C, "“I came last in the swimming race.” – “___”", "Never mind. Better luck next time!|Congratulations!|Yes, please.|The same to you!", "An ủi khi ai đó thất bại: Better luck next time!", "Bạn về cuối → an ủi.", ("Chúc mừng khi có tin vui.", "Dùng khi nhận lời mời.", "Đáp lại lời chúc."), "“Mình bơi về cuối cùng.” – “Không sao đâu. Lần sau sẽ may mắn hơn!”"),
], """• Don't …, will you? • the first + N + to V. • It's high time + S + quá khứ đơn. • In recent years + hiện tại hoàn thành (tiếp diễn). • paths leading to. • break down, take up, give off. • a heavy smoker; take no notice of.""")

wfs = ([
 fw("His ___ made him unpopular; he never shared anything with anyone. (SELF)", "selfishness", "self → selfish → selfishness: tính ích kỉ.", "Sau His cần danh từ → selfishness.", "Tính ích kỉ khiến cậu ấy không được yêu mến; cậu chẳng bao giờ chia sẻ gì với ai.", ["selfishness|ˈselfɪʃnəs|tính ích kỉ"]),
 fw("The police have found no ___ that the window was broken on purpose. (EVIDENT)", "evidence", "evident → evidence: bằng chứng (không đếm được).", "Sau no cần danh từ → evidence.", "Cảnh sát không tìm thấy bằng chứng nào cho thấy cửa sổ bị cố ý đập vỡ.", ["evidence|ˈevɪdəns|bằng chứng"]),
 fw("The head teacher demanded an ___ for the noise in our classroom. (EXPLAIN)", "explanation", "explain → explanation: lời giải thích.", "Sau an cần danh từ → explanation.", "Thầy hiệu trưởng yêu cầu lời giải thích về tiếng ồn trong lớp chúng tôi.", ["explanation|ˌekspləˈneɪʃn|lời giải thích"]),
 fw("The accident was caused by the driver's ___; he was looking at his phone. (CARE)", "carelessness", "care → careless → carelessness: sự bất cẩn.", "Sau 's cần danh từ, nghĩa xấu → carelessness.", "Tai nạn do sự bất cẩn của người lái xe; anh ta đang nhìn điện thoại.", ["carelessness|ˈkeələsnəs|sự bất cẩn"]),
 fw("Take down that mask! You'll ___ the little ones. (FRIGHT)", "frighten", "fright → frighten: làm sợ hãi.", "Sau will cần động từ → frighten.", "Bỏ cái mặt nạ đó xuống! Em sẽ làm bọn trẻ sợ đấy.", ["frighten|ˈfraɪtn|làm sợ hãi"]),
 fw("Teenagers are often under a lot of ___ to do well at school. (PRESS)", "pressure", "press → pressure: áp lực.", "a lot of + danh từ → pressure.", "Thanh thiếu niên thường chịu nhiều áp lực phải học giỏi.", ["pressure|ˈpreʃə|áp lực"]),
 fw("She accepted the job without a moment's ___. (HESITATE)", "hesitation", "hesitate → hesitation: sự do dự.", "Sau 's cần danh từ → hesitation.", "Cô ấy nhận việc mà không do dự một giây.", ["hesitation|ˌhezɪˈteɪʃn|sự do dự"]),
 fw("Although he studied until midnight, he showed no sign of ___. (TIRED)", "tiredness", "tired → tiredness: sự mệt mỏi.", "Sau of cần danh từ → tiredness.", "Dù học tới nửa đêm, cậu ấy không có vẻ gì mệt mỏi.", ["tiredness|ˈtaɪədnəs|sự mệt mỏi"]),
], """• Danh từ -ness: selfishness, carelessness, tiredness. • Danh từ -tion: explanation, hesitation. • evidence (không đếm được), pressure. • Động từ -en: frighten.""")

errors = ([
 fix("The new sports hall is twice [so] big as the old one.", "as", "So sánh gấp lần: twice as + tính từ + as.", "→ twice as big as.", "Nhà thi đấu mới to gấp đôi nhà cũ."),
 fix("Most of the passengers [waited] on platform two were carrying heavy bags.", "waiting|who were waiting|that were waiting|who waited", "Rút gọn mệnh đề quan hệ chủ động: V-ing.", "Câu đã có động từ chính were carrying → waiting.", "Hầu hết hành khách đang đợi ở sân ga số hai đều mang túi nặng."),
 fix("It is [remember] new words that many learners find difficult.", "remembering|to remember", "Câu chẻ It is … that; chủ ngữ là V-ing.", "→ It is remembering new words that ….", "Chính việc nhớ từ mới là điều nhiều người học thấy khó."),
 fix("The soup was [too] salty that nobody could finish it.", "so", "so + tính từ + that: quá … đến nỗi.", "Có that phía sau → so.", "Món súp mặn đến nỗi không ai ăn hết được."),
 fix("If I [am] you, I would tell the truth.", "were|was", "Điều kiện loại 2: If I were you.", "would tell → were.", "Nếu tôi là bạn, tôi sẽ nói thật."),
], """• twice as … as. • waiting = who were waiting. • Câu chẻ: It is V-ing … that. • so … that. • If I were you.""")

preps = ([
 pp("Miss Oanh is always attentive ___ the needs of new students.", "to", "attentive to: chu đáo, quan tâm tới.", "→ attentive to.", "Cô Oanh luôn quan tâm tới nhu cầu của học sinh mới."),
 pp("Phuc was not conscious ___ the time, and he missed the last bus.", "of", "conscious of: ý thức được.", "→ conscious of.", "Phúc không để ý giờ giấc nên lỡ chuyến xe cuối."),
 pp("The burglar was caught ___ a neighbour who was walking her dog.", "by", "Bị động: by + tác nhân.", "was caught + by.", "Tên trộm bị một người hàng xóm đang dắt chó đi dạo bắt được."),
 pp("Children who never play outside may be short ___ vitamin D.", "of|on", "be short of: thiếu.", "→ short of.", "Trẻ em không bao giờ chơi ngoài trời có thể bị thiếu vitamin D."),
 pp("The size of your bike should be suitable ___ your height.", "for|to", "suitable for: phù hợp với.", "→ suitable for.", "Cỡ xe đạp nên phù hợp với chiều cao của bạn."),
], """• attentive to; conscious of; caught by; short of; suitable for.""")

cl = ("Đọc bài về ngôn ngữ huýt sáo trên một hòn đảo và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""La Gomera is a small Spanish island with high mountains and deep valleys. Long before the telephone was invented, the people there found a clever {1} of talking to someone on the other side of a valley. They whistled.

The whistled language is not a set of secret signals. It turns spoken Spanish {2} high and low sounds, so a good whistler can say almost anything. On a calm day, a message can be {3} from a few kilometres away. Farmers {4} use of it to call their children, to invite neighbours to a party or to {5} each other of danger.

When telephones and better roads arrived, fewer and fewer young people learned to whistle, and the language nearly {6}. In 1999, {7}, it became a school subject on the island. Today every child on La Gomera has whistling lessons. Many visitors come to hear the language, but they {8} understand a word!""",
[
 ("way|road|method to|path", "a way of + V-ing: cách làm gì.", "a clever way of talking.", ("road: con đường.", "Thừa to: method of talking.", "path: lối đi.")),
 ("into|to be|on|with", "turn A into B: biến A thành B.", "turns Spanish into sounds.", ("Không nói turn … to be.", "turn on: bật.", "Không nói turn … with.")),
 ("heard|listened|sounded|hearing", "Bị động: can be heard.", "Lời nhắn được nghe thấy → heard.", ("listen cần giới từ to.", "sound: phát ra tiếng, nghe có vẻ.", "Sau can be cần V3.")),
 ("made|did|took|had", "make use of: sử dụng.", "Cụm cố định → made use of.", ("Không nói do use of.", "Không nói take use of.", "Không nói have use of theo nghĩa này.")),
 ("warn|say|advise about|shout", "warn somebody of: cảnh báo ai về.", "danger → warn.", ("Không nói say somebody of.", "Thừa about, không đi với of.", "Không nói shout somebody of.")),
 ("disappeared|was disappeared|lost|missed", "disappear: biến mất (không dùng bị động).", "Ít người học → suýt biến mất.", ("disappear không có dạng bị động.", "lost cần tân ngữ hoặc was lost.", "miss: bỏ lỡ, nhớ.")),
 ("however|although|because|therefore", "however: tuy nhiên (nằm giữa hai dấu phẩy).", "Suýt mất >< được dạy ở trường → however.", ("although nối hai mệnh đề, không đứng giữa hai dấu phẩy.", "because cần một mệnh đề phía sau.", "therefore: do đó, sai nghĩa.")),
 ("can hardly|can't hardly|hardly can|hard can", "hardly: hầu như không (mang nghĩa phủ định), đứng sau can.", "but → khách hầu như không hiểu.", ("Hai lần phủ định.", "Sai vị trí của hardly trong câu thường.", "hard: chăm chỉ, vất vả.")),
],
"""• a way of V-ing; turn … into; make use of; warn somebody of; disappear không dùng bị động; however giữa hai dấu phẩy; can hardly.""",
"""La Gomera là một hòn đảo nhỏ của Tây Ban Nha có núi cao và thung lũng sâu. {1}Từ rất lâu trước khi có điện thoại, người dân ở đây đã tìm ra một cách khéo léo để nói chuyện với người ở bên kia thung lũng. Họ huýt sáo.

Ngôn ngữ huýt sáo không phải là một bộ tín hiệu bí mật. {2}Nó biến tiếng Tây Ban Nha thành những âm cao thấp, nên người huýt giỏi có thể nói gần như mọi thứ. {3}Vào ngày lặng gió, lời nhắn có thể được nghe thấy từ cách xa vài ki-lô-mét. {4}{5}Nông dân dùng nó để gọi con, mời hàng xóm dự tiệc hay báo cho nhau có nguy hiểm.

{6}Khi điện thoại và đường sá tốt hơn xuất hiện, ngày càng ít người trẻ học huýt sáo, và ngôn ngữ này suýt biến mất. {7}Tuy nhiên, năm 1999 nó trở thành một môn học trên đảo. Ngày nay mọi trẻ em ở La Gomera đều có tiết học huýt sáo. {8}Nhiều du khách tới để nghe ngôn ngữ này, nhưng họ hầu như chẳng hiểu một từ nào!""")

reading = ("Đọc bài về góc đổi đồng phục ở một trường học và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""It began with a jacket. Two winters ago, Ms Nhung, who teaches geography at our school, noticed that one of her students was wearing a coat with sleeves that ended just below his elbows. On the same day she saw a perfectly good school jacket in a dustbin near the gate. Its owner had simply grown out of it.

The next week, a rail and a long mirror appeared in the corner of the library, with a notice: "Bring one, take one, or just take one." Anybody could leave clean uniforms there, and anybody could take them away. Nobody wrote down any names. That was important, Ms Nhung explained to the other teachers. "If you have to ask, you won't ask," she said.

At first the rail stayed almost full. Students looked at it from a distance, as if it were a dangerous animal. Then Quang, the captain of the football team and one of the most popular boys in the school, walked in at break, tried on a pair of trousers and walked out with them over his arm. By the end of that week, the rail was nearly empty and new clothes were arriving every day.

Our sewing club now mends whatever is torn, and the art club decorates old shirts for the children's hospital. Last year only three bags of clothes were thrown away; before that, the cleaners used to fill about thirty. Ms Nhung is pleased with the figure, but it isn't what makes her smile. "I can't tell any more who has a lot of money and who hasn't," she says. "And neither can they.\"""",
[
 ask("What gave Ms Nhung the idea?", "She saw two things on the same day.|A student asked her for a coat.|She found her own jacket in a bin.|The cleaners complained to her.", "Tìm ý: đoạn 1.", "Cô thấy một học sinh mặc áo quá ngắn và một chiếc áo tốt bị vứt đi trong cùng một ngày.", ("Học sinh không xin, cô tự nhận ra.", "Chiếc áo là của một học sinh.", "Bài không nói lao công phàn nàn."), "Điều gì khiến cô Nhung nảy ra ý tưởng? – Cô thấy hai điều trong cùng một ngày."),
 ask("Why were no names written down?", "So that nobody would feel ashamed|To save the teachers' time|Because the library had no computer|Because the clothes had no value", "Suy luận: “If you have to ask, you won't ask.”", "Phải hỏi xin thì sẽ ngại → không ghi tên để không ai xấu hổ.", ("Bài không nói tới thời gian của giáo viên.", "Bài không nhắc tới máy tính.", "Quần áo vẫn còn tốt."), "Vì sao không ghi tên ai? – Để không ai thấy xấu hổ."),
 ask("The writer compares the rail to “a dangerous animal” to show that ___.", "students were afraid to go near it|the clothes were old and dirty|it often fell on people|the teachers didn't like it", "Hiểu hình ảnh so sánh.", "“looked at it from a distance” → ngại lại gần.", ("Quần áo ở đó phải sạch.", "Bài không nói vậy.", "Bài không nói giáo viên không thích."), "Tác giả ví giá treo với một con thú nguy hiểm để cho thấy học sinh ngại lại gần."),
 ask("Why was Quang's visit important?", "Others followed his example.|He gave away all his clothes.|He repaired the rail.|He told everybody to go there.", "Suy luận: Quang được yêu mến; cuối tuần giá gần như trống.", "Sau khi Quang lấy một chiếc quần, các bạn khác làm theo.", ("Quang lấy quần, không cho đồ.", "Bài không nói giá bị hỏng.", "Quang không nói gì, chỉ làm."), "Vì sao việc Quang ghé qua lại quan trọng? – Các bạn khác làm theo cậu."),
 ask("What makes Ms Nhung happiest?", "Rich and poor students look the same.|The school saves a lot of money.|Fewer clothes are thrown away.|The sewing club has many members.", "Tìm ý ở cuối bài: “I can't tell any more who has a lot of money and who hasn't.”", "Không còn phân biệt được ai giàu, ai nghèo.", ("Bài không nói trường tiết kiệm tiền.", "Cô hài lòng về con số này, nhưng đó không phải điều làm cô mỉm cười.", "Bài không nói số thành viên."), "Điều gì làm cô Nhung vui nhất? – Học sinh giàu nghèo trông như nhau."),
], """• grow out of: lớn quá, mặc không vừa nữa. • rail: thanh treo quần áo. • mend: vá, sửa. • tell who …: phân biệt được ai ….
Mẹo làm bài: “is pleased with …, but it isn't what makes her smile” báo trước rằng ý chính nằm ở câu sau.""",
"""Mọi chuyện bắt đầu từ một chiếc áo khoác. Hai mùa đông trước, cô Nhung, giáo viên địa lí trường tôi, nhận thấy một học sinh mặc chiếc áo có tay chỉ dài quá khuỷu một chút. Cũng trong ngày hôm đó, cô thấy một chiếc áo khoác đồng phục còn rất tốt trong thùng rác gần cổng. Chủ nhân của nó chỉ đơn giản là đã lớn quá cỡ.

Tuần sau, một thanh treo và một chiếc gương dài xuất hiện ở góc thư viện, kèm tờ thông báo: "Mang một, lấy một, hoặc cứ lấy một." Ai cũng có thể để đồng phục sạch ở đó, và ai cũng có thể mang đi. Không ai ghi lại tên tuổi. Điều đó quan trọng, cô Nhung giải thích với các thầy cô khác. "Nếu phải hỏi xin thì các em sẽ không hỏi đâu," cô nói.

Lúc đầu, giá treo gần như vẫn đầy. Học sinh đứng nhìn từ xa, như thể nó là một con thú nguy hiểm. Rồi Quang, đội trưởng đội bóng và là một trong những nam sinh được yêu mến nhất trường, bước vào lúc ra chơi, thử một chiếc quần rồi vắt nó lên tay đi ra. Đến cuối tuần đó, giá treo gần như trống và ngày nào cũng có quần áo mới được mang tới.

Giờ đây câu lạc bộ may vá sửa mọi thứ bị rách, còn câu lạc bộ mĩ thuật trang trí áo cũ để tặng bệnh viện nhi. Năm ngoái chỉ có ba túi quần áo bị vứt đi; trước đó, lao công thường phải gom khoảng ba mươi túi. Cô Nhung hài lòng với con số ấy, nhưng đó không phải điều làm cô mỉm cười. "Tôi không còn phân biệt được em nào nhiều tiền, em nào không," cô nói. "Và chính các em cũng vậy.\"""")

op = ("Đọc bài về lần đầu tự nấu ăn và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""My parents went to a wedding in Hue three weeks {1}, and I was left at home with my little brother. I was fourteen, and I had never cooked {2} but instant noodles in my life.

On the first evening I decided {3} make fried rice, because it looked easy. I put {4} much oil in the pan that the rice swam in it. My brother ate two spoonfuls and asked {5} we could order a pizza.

I didn't give {6}. The next day I rang my grandmother, and she told me what to do step {7} step. This time the kitchen smelled wonderful. When my parents came home on Sunday, dinner was on the table. Mum tasted it and said nothing for a moment. Then she asked me to cook every Sunday from now {8}!""",
[
 ("ago", "khoảng thời gian + ago: cách đây.", "went (quá khứ đơn) + three weeks ago.", ),
 ("anything", "never … anything but: không gì ngoài.", "had never cooked anything but instant noodles."),
 ("to", "decide to V.", "decided to make."),
 ("so", "so much … that: nhiều đến nỗi.", "so much oil … that."),
 ("if|whether", "ask if/whether: hỏi liệu.", "Câu hỏi có/không ở lời nói gián tiếp → if."),
 ("up", "give up: bỏ cuộc.", "I didn't give up."),
 ("by", "step by step: từng bước.", "Cụm cố định → by."),
 ("on|onwards|onward", "from now on: từ nay trở đi.", "Cụm cố định → on."),
],
"""• three weeks ago; never … anything but; decide to V; so much … that; ask if; give up; step by step; from now on.""",
"""{1}Ba tuần trước bố mẹ tôi đi dự đám cưới ở Huế, và tôi ở nhà với em trai. {2}Tôi mười bốn tuổi và cả đời chưa từng nấu gì ngoài mì ăn liền.

{3}Tối đầu tiên tôi quyết định làm cơm rang, vì trông nó có vẻ dễ. {4}Tôi cho nhiều dầu vào chảo đến nỗi cơm bơi trong đó. {5}Em trai tôi ăn hai thìa rồi hỏi liệu chúng tôi có thể gọi pizza không.

{6}Tôi không bỏ cuộc. {7}Hôm sau tôi gọi cho bà, và bà chỉ tôi làm từng bước một. Lần này căn bếp thơm phức. Khi bố mẹ về vào Chủ nhật, bữa tối đã ở trên bàn. Mẹ nếm thử và im lặng một lúc. {8}Rồi mẹ bảo tôi từ nay Chủ nhật nào cũng nấu!""")

rws = ([
 re_("The film was so boring that we left early. → So ___ that we left early.", ["boring was the film"], "So + tính từ + be + S + that: đảo ngữ.", "→ So boring was the film that.", "Bộ phim chán đến nỗi chúng tôi về sớm."),
 re_("I won't go to the party if Mai doesn't go. → Unless ___, I won't go to the party.", ["Mai goes", "Mai goes to the party", "Mai goes to it", "Mai goes too", "Mai does", "Mai goes as well"], "Unless = if … not; động từ ở dạng khẳng định.", "if Mai doesn't go → Unless Mai goes.", "Trừ khi Mai đi, tôi sẽ không tới bữa tiệc."),
 re_("Hung hasn't written to me since he moved to Da Nang. → Hung last ___ he moved to Da Nang.", ["wrote to me when", "wrote to me before"], "S + last + V quá khứ + when: lần cuối làm gì là khi.", "hasn't written since → last wrote to me when.", "Lần cuối Hùng viết thư cho tôi là khi cậu ấy chuyển tới Đà Nẵng."),
 re_("The number of visitors to the village has gone up greatly this year. → There ___ in the number of visitors to the village this year.", ["has been a great increase", "has been a great rise", "has been a big increase", "has been a big rise", "has been a large increase", "has been a large rise", "has been a huge increase", "has been a huge rise", "has been a significant increase", "has been a considerable increase", "has been a sharp increase", "has been a sharp rise", "has been a dramatic increase", "has been a dramatic rise", "has been a significant rise", "has been a considerable rise"], "There has been a/an + tính từ + increase/rise in.", "has gone up greatly → a great increase.", "Năm nay lượng khách tới làng tăng rất nhiều."),
 re_("“Why didn't I bring an umbrella?” thought Khanh. → Khanh wondered ___ an umbrella.", ["why he hadn't brought", "why he didn't bring", "why she hadn't brought", "why she didn't bring", "why he had not brought", "why he did not bring", "why she had not brought", "why she did not bring"], "Câu hỏi gián tiếp: wonder + why + S + V lùi thì.", "didn't bring → hadn't brought.", "Khánh tự hỏi sao mình không mang ô."),
 re_("The boy didn't stop crying until his mother arrived. → Not until his mother arrived ___ crying.", ["did the boy stop"], "Not until + mệnh đề + trợ động từ + S + V.", "didn't stop until → Not until … did the boy stop.", "Mãi tới khi mẹ đến cậu bé mới thôi khóc."),
], """• So + adj + be + S + that. • Unless = if … not. • S last V-ed … when …. • There has been a great increase in. • wondered why + S + V. • Not until … did + S + V.""")

kws = ([
 key("If you aren't happy with the food, tell the waiter. (COMPLAINT) → If you aren't happy with the food, you should ___ to the waiter.", ["make a complaint", "make a complaint about it"], "make a complaint: phàn nàn.", "→ make a complaint.", "Nếu không hài lòng về đồ ăn, bạn nên phàn nàn với người phục vụ."),
 key("It is illegal to ride a motorbike without a helmet. (LAW) → It is ___ ride a motorbike without a helmet.", ["against the law to"], "against the law: trái luật.", "illegal → against the law.", "Đi xe máy không đội mũ bảo hiểm là trái luật."),
 key("They've cancelled the outdoor concert because of the storm. (OFF) → The outdoor concert ___ because of the storm.", ["has been called off"], "call off: hủy; bị động hiện tại hoàn thành.", "They've cancelled → has been called off.", "Buổi hòa nhạc ngoài trời đã bị hủy vì bão."),
 key("Whose idea was it to paint the classroom yellow? (CAME) → Who ___ the idea of painting the classroom yellow?", ["came up with"], "come up with: nghĩ ra.", "Whose idea was it → Who came up with.", "Ai nghĩ ra ý tưởng sơn lớp học màu vàng?"),
 key("If you need more paper, you can always ask me. (HESITATE) → If you need more paper, ___ me.", ["don't hesitate to ask", "do not hesitate to ask", "please don't hesitate to ask", "never hesitate to ask", "you shouldn't hesitate to ask"], "Don't hesitate to V: đừng ngại.", "you can always ask → don't hesitate to ask.", "Nếu cần thêm giấy, bạn đừng ngại hỏi tôi."),
], """• make a complaint. • against the law. • be called off. • come up with an idea. • don't hesitate to V.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe hai vợ chồng Fiona và Greg nói chuyện về một căn phòng vừa sơn. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Fiona: Greg? What on earth have you done to the living room?
Greg: Do you like it? I wanted to surprise you.
Fiona: Well, I'm certainly surprised. It's orange! We agreed on light green.
Greg: Green? I thought that was for the bedroom.
Fiona: No, the bedroom is going to stay white. I wrote it all down for you.
Greg: Oh. I think I used that piece of paper to clean the brush.
Fiona: And what's this on the sofa? There are orange spots all over it.
Greg: That was the cat. She walked through the paint, and then she went to sleep there.
Fiona: Poor thing! Where is she now?
Greg: She's in the bath. I mean, she's in the bathroom. I've washed her feet, and she isn't speaking to me.
Fiona: I'm not surprised. My sister is coming to stay tomorrow, Greg!
Greg: Don't worry. I'll go to the shop and get the green paint now. I'll work all night.
Fiona: No, wait. Actually, with the lamp on, it looks quite warm. I think I'm beginning to like it.
Greg: Really? So I don't have to paint it again?
Fiona: No. But you do have to clean that sofa.""",
[
 lq("What is wrong with the living room?", "It is the wrong colour.|It is still wet.|It has no furniture.|It smells bad.", "“It's orange! We agreed on light green.”", ("Bài không nói tường còn ướt.", "Trong phòng vẫn có ghế sofa.", "Bài không nhắc tới mùi."), "Phòng khách bị sao? – Sơn sai màu."),
 lq("What happened to Fiona's note?", "Greg used it as a cloth.|The cat ate it.|Fiona lost it.|Greg left it at the shop.", "“I think I used that piece of paper to clean the brush.”", ("Con mèo giẫm lên sơn, không ăn giấy.", "Fiona đã đưa giấy cho Greg.", "Greg chưa tới cửa hàng."), "Chuyện gì xảy ra với tờ giấy Fiona viết? – Greg dùng nó để lau cọ."),
 lq("Who made the spots on the sofa?", "The cat|Greg|Fiona|Fiona's sister", "“That was the cat. She walked through the paint, and then she went to sleep there.”", ("Greg sơn tường, không làm bẩn ghế.", "Fiona vừa mới về nhà.", "Ngày mai em (chị) của Fiona mới tới."), "Ai làm bẩn ghế sofa? – Con mèo."),
 lq("Why does Fiona say “My sister is coming to stay tomorrow”?", "She is worried about how the house looks.|She wants her sister to help Greg.|She needs the bedroom.|She thinks her sister loves orange.", "Nhà đang bừa bộn, ghế bẩn, mà ngày mai có khách; Greg đáp “Don't worry.”", ("Greg nói sẽ tự làm cả đêm.", "Phòng ngủ không liên quan.", "Bài không nói em (chị) của Fiona thích màu gì."), "Vì sao Fiona nhắc chuyện em (chị) gái sắp tới? – Cô lo về bộ dạng ngôi nhà."),
 lq("What will Greg have to do?", "Clean the sofa|Paint the room again|Buy green paint|Wash the cat", "“But you do have to clean that sofa.”", ("Fiona bảo không phải sơn lại.", "Không sơn lại nên không cần mua sơn.", "Greg đã rửa chân cho mèo rồi."), "Greg sẽ phải làm gì? – Làm sạch ghế sofa."),
], """• What on earth …?: … cái quái gì thế? • agree on: thống nhất. • stay white: vẫn để màu trắng. • spot: vết bẩn, đốm.
Mẹo làm bài: Actually … thường báo người nói đổi ý; nghe hết đoạn cuối rồi mới chọn.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một khách hàng mang máy pha cà phê tới cửa hàng sửa. Hoàn thành phiếu sửa chữa, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Assistant: Good afternoon. How can I help you?
Philip: Hello. I bought this coffee machine here, and it doesn't work properly.
Assistant: I'm sorry to hear that. When did you buy it?
Philip: In March. I've still got the receipt somewhere. Yes, here it is.
Assistant: Thank you. So what's wrong with it?
Philip: It makes the coffee, but the coffee is always cold.
Assistant: I see. Can I take your surname, please?
Philip: It's Stone. S, T, O, N, E.
Assistant: And a phone number? We'll send you a message when it's ready.
Philip: I'd prefer an email, if you don't mind. I'll write the address down for you.
Assistant: No problem. We're quite busy, so it will take about nine days.
Philip: Nine days without coffee! Will I have to pay?
Assistant: No, it's free for the first two years. After that you'd have to pay.
Philip: That's good news. Can I collect it on a Sunday?
Assistant: We're closed on Sundays, but we stay open until eight on Fridays.
Philip: I'll come on a Friday, then. Do you sell tea, by the way?""",
[
 ln("Month when the machine was bought: ___", "March", "“When did you buy it?” – “In March.”", "Tháng mua máy: tháng Ba."),
 ln("Problem: the coffee is always ___.", "cold", "“It makes the coffee, but the coffee is always cold.”", "Lỗi: cà phê lúc nào cũng nguội."),
 ln("Customer's surname: ___", "Stone", "“It's Stone. S, T, O, N, E.”", "Họ của khách: Stone."),
 ln("Contact the customer by ___.", "email|e-mail", "“I'd prefer an email, if you don't mind.”", "Liên lạc với khách qua thư điện tử."),
 ln("Time needed for the repair: about ___ days", "9|nine", "“it will take about nine days.”", "Thời gian sửa: khoảng 9 ngày."),
 ln("Repairs are free for the first ___ years.", "2|two", "“it's free for the first two years.”", "Sửa miễn phí trong 2 năm đầu."),
], """• receipt: hóa đơn. • surname: họ. • collect: đến lấy. • by the way: nhân tiện.
Mẹo làm bài: nhân viên đề nghị nhắn tin nhưng khách nói I'd prefer … – đáp án là điều khách chọn.""")

build(27, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
