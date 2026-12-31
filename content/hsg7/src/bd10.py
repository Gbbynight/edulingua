from kit7 import *

mcq = (
 mc(G, "I'm going to have my watch ___ this afternoon.", "repaired|repair|to repair|repairing", "have sth + V3: nhờ ai làm gì.", "Đồng hồ được sửa → repaired.", ("Dùng khi tân ngữ là người.", "Không dùng to V.", "Cần V3."), "Chiều nay tôi sẽ mang đồng hồ đi sửa."),
 mc(G, "The guard didn't let us ___ photos inside the temple.", "take|to take|taking|took", "let sb + V.", "let us → take.", ("let không đi với to V.", "let không đi với V-ing.", "Cần nguyên mẫu."), "Bảo vệ không cho chúng tôi chụp ảnh trong đền."),
 mc(G, "Nobody could enter the room ___ a key card.", "without|except|unless|instead", "without: không có.", "Không có thẻ thì không vào được.", ("except: ngoại trừ.", "unless + mệnh đề.", "instead of: thay vì."), "Không ai vào được phòng nếu không có thẻ khóa."),
 mc(G, "Do you know where ___?", "Linh lives|does Linh live|lives Linh|Linh does live", "Câu hỏi gián tiếp: từ để hỏi + S + V.", "where Linh lives.", ("Không đảo ngữ.", "Sai trật tự.", "Không cần does."), "Bạn có biết Linh sống ở đâu không?"),
 mc(G, "Do as you are told, or you will be ___ trouble.", "in|on|at|with", "in trouble: gặp rắc rối.", "be in trouble.", ("Không nói on trouble.", "Không nói at trouble.", "with trouble sai cụm."), "Hãy làm theo lời dặn, không thì con sẽ gặp rắc rối đấy."),
 mc(V, "People in the ___ part of the country have cold winters.", "northern|north of|southerner|northward", "northern (tính từ): thuộc phía bắc.", "the + tính từ + part.", ("Thừa of trước danh từ part.", "southerner: người miền Nam.", "northward: về hướng bắc."), "Người dân miền Bắc đất nước có mùa đông lạnh."),
 mc(V, "Too much sugar is ___ to your teeth.", "harmful|harmless|useful|harm", "harmful to: có hại cho.", "Đường nhiều hại răng.", ("harmless: vô hại.", "useful đi với for/to nhưng sai nghĩa.", "Cần tính từ."), "Quá nhiều đường có hại cho răng của bạn."),
 mc(G, "There is ___ water in the bottle, so we can't make tea.", "little|few|a little|a few", "little + danh từ không đếm được: hầu như không có.", "Không pha được trà → little.", ("few + danh từ đếm được.", "a little: có một ít, đủ dùng.", "a few + danh từ đếm được."), "Trong chai còn rất ít nước nên không pha trà được."),
 mc(G, "The museum is well worth ___.", "visiting|to visit|visited|being visited", "worth + V-ing: đáng làm gì.", "worth visiting.", ("worth không đi với to V.", "Cần V-ing.", "worth + V-ing đã mang nghĩa bị động."), "Bảo tàng rất đáng đến thăm."),
 mc(C, "“How about going to the cinema tonight?” – “___”", "Good idea!|It was great.|You're welcome.|I went there.", "Good idea!: đồng ý lời rủ.", "Đáp lại lời đề nghị.", ("Dùng nói về việc đã qua.", "Dùng đáp lời cảm ơn.", "Dùng nói về quá khứ."), "“Tối nay đi xem phim nhé?” – “Ý hay đấy!”"),
 """• have sth V3. • let sb V. • without + N. • where + S + V. • in trouble. • northern. • harmful to. • little + N không đếm được. • worth V-ing.""")

verbs = (
 vb("Hurry! The bus ___ (leave) in five minutes.", "leaves || is leaving || will leave || is going to leave", "Lịch chạy xe: hiện tại đơn; cũng dùng tiếp diễn.", "in five minutes → leaves/is leaving.", "Nhanh lên! Năm phút nữa xe buýt chạy."),
 vb("A new swimming pool ___ (build) in our town at the moment.", "is being built", "at the moment + bị động → is being V3.", "Bể bơi đang được xây.", "Hiện nay một bể bơi mới đang được xây ở thị trấn tôi."),
 vb("My cousin ___ (catch) a cold last weekend and stayed in bed.", "caught", "last weekend → quá khứ đơn.", "catch → caught.", "Cuối tuần trước em họ tôi bị cảm và nằm trên giường."),
 vb("Mr. Tam spends an hour ___ (water) his garden every evening.", "watering", "spend time + V-ing.", "spends an hour → watering.", "Mỗi tối ông Tâm dành một giờ tưới vườn."),
 vb("Don't forget ___ (bring) your raincoat with you.", "to bring", "forget to V: quên phải làm.", "Nhắc việc cần làm → to bring.", "Đừng quên mang theo áo mưa."),
 """• leaves/is leaving. • is being built. • catch → caught. • spend time V-ing. • forget to V.""")

wfs = (
 fw("The two countries have signed a peace ___. (AGREE)", "agreement", "agree → agreement: hiệp định, thỏa thuận.", "a peace + danh từ.", "Hai nước đã kí một hiệp định hòa bình.", ["agreement|əˈɡriːmənt|thỏa thuận, hiệp định"]),
 fw("Thanks to the new medicine, the patient is making a quick ___. (RECOVER)", "recovery", "recover → recovery: sự hồi phục.", "a quick + danh từ.", "Nhờ thuốc mới, bệnh nhân đang hồi phục nhanh.", ["recovery|rɪˈkʌvəri|sự hồi phục"]),
 fw("Please drive ___. There is a school ahead. (SLOW)", "slowly", "slow → slowly (trạng từ).", "drive + trạng từ.", "Hãy lái chậm. Phía trước có trường học.", ["slowly|ˈsləʊli|một cách chậm"]),
 fw("The town looks very ___ at night with all its lights. (BEAUTY)", "beautiful", "beauty → beautiful: đẹp.", "looks + tính từ.", "Ban đêm thị trấn lung linh ánh đèn trông rất đẹp.", ["beautiful|ˈbjuːtɪfl|đẹp"]),
 fw("Smoking is ___ in all hospitals. (FORBID)", "forbidden", "forbid → forbidden: bị cấm.", "is + V3 mang nghĩa bị động.", "Hút thuốc bị cấm ở tất cả bệnh viện.", ["forbidden|fəˈbɪdn|bị cấm"]),
 """• agree → agreement. • recover → recovery. • slow → slowly. • beauty → beautiful. • forbid → forbidden.""")

errors = (
 fix("The boy fought [for] sleep, but he soon closed his eyes.", "against", "fight against: chống lại.", "Cố chống cơn buồn ngủ → against.", "Cậu bé cố chống lại cơn buồn ngủ, nhưng chẳng mấy chốc đã nhắm mắt."),
 fix("There aren't [some] eggs left in the fridge.", "any", "Câu phủ định dùng any.", "aren't → any.", "Trong tủ lạnh không còn quả trứng nào."),
 fix("Hoa and [me] are going to join the drawing club.", "I", "Đại từ làm chủ ngữ: I.", "Hoa and I are … .", "Hoa và tôi sẽ tham gia câu lạc bộ vẽ."),
 fix("He worked so [hardly] that he became ill.", "hard", "hard (trạng từ): chăm, vất vả; hardly: hầu như không.", "Làm việc vất vả → hard.", "Anh ấy làm việc vất vả đến mức bị ốm."),
 fix("My mother asked me [come] home before six.", "to come", "ask sb to V.", "asked me → to come.", "Mẹ bảo tôi về nhà trước sáu giờ."),
 """• fight against. • not … any. • Hoa and I. • work hard. • ask sb to V.""")

preps = (
 pp("My little cousin is afraid ___ the dark.", "of", "afraid of: sợ.", "afraid + of.", "Em họ tôi sợ bóng tối."),
 pp("The meeting starts at two o'clock sharp ___ the afternoon.", "in", "in the afternoon: buổi chiều.", "in + buổi.", "Cuộc họp bắt đầu đúng hai giờ chiều."),
 pp("The weather has changed ___ the better.", "for", "change for the better: thay đổi tốt lên.", "Cụm cố định.", "Thời tiết đã tốt lên."),
 pp("He translated the poem ___ English into Vietnamese.", "from", "translate from … into …: dịch từ … sang ….", "from English into Vietnamese.", "Anh ấy dịch bài thơ từ tiếng Anh sang tiếng Việt."),
 pp("Keep away ___ the edge of the cliff. It isn't safe.", "from", "keep away from: tránh xa.", "keep away + from.", "Tránh xa mép vách đá. Ở đó không an toàn."),
 """• afraid of • in the afternoon • for the better • from … into • keep away from""")

cl = ("""Chess is one of the oldest games in the world. It probably began in India about fifteen hundred years ago. From there it travelled to Persia, and Arab traders later brought it {1} Europe. In those days the queen was the {2} piece on the board, because she could move only one square. Five hundred years ago the rules were changed, and she became the strongest.

Today millions of people play chess, and you do not need much money to start. A board and thirty-two pieces are all {3} you need. Playing regularly teaches you to think before you act. It also teaches you {4} to lose, because even champions lose games. In some countries, chess {5} taught at primary schools for these reasons.""", [
 ("to|at|for|by", "bring sth to + nơi: mang đến.", "brought it to Europe.", ("at không chỉ hướng.", "for: cho.", "by: bởi.")),
 ("weakest|weaker|weak|most weak", "the + so sánh nhất của tính từ ngắn.", "Chỉ đi một ô → quân yếu nhất.", ("Cần so sánh nhất sau the.", "Cần so sánh nhất.", "weak dùng -est.")),
 ("that|what|which|who", "all that: tất cả những gì.", "Sau all dùng that.", ("Không dùng what sau all.", "Sau all không dùng which.", "who chỉ người.")),
 ("how|what|that|why", "teach sb how to V: dạy cách.", "how to lose: cách chấp nhận thua.", ("what to lose sai nghĩa.", "that + mệnh đề.", "why không đi với to V.")),
 ("is|are|has|does", "Bị động hiện tại đơn: is + V3.", "chess is taught.", ("chess số ít.", "Cần be để tạo bị động.", "Cần be để tạo bị động.")),
], """• bring to. • the weakest. • all that you need. • how to lose. • is taught.""",
"""Cờ vua là một trong những trò chơi lâu đời nhất thế giới. Có lẽ nó bắt đầu ở Ấn Độ khoảng một nghìn năm trăm năm trước. Từ đó nó đến Ba Tư, và sau này các thương nhân Ả Rập mang nó {1} đến châu Âu. Thời đó quân hậu là quân {2} yếu nhất trên bàn cờ, vì chỉ đi được một ô. Năm trăm năm trước luật thay đổi, và nó trở thành quân mạnh nhất.

Ngày nay hàng triệu người chơi cờ vua, và bạn không cần nhiều tiền để bắt đầu. Một bàn cờ và ba mươi hai quân cờ là tất cả {3} những gì bạn cần. Chơi thường xuyên dạy bạn suy nghĩ trước khi hành động. Nó cũng dạy bạn {4} cách chấp nhận thua, vì ngay cả nhà vô địch cũng có ván thua. Ở một số nước, cờ vua {5} được dạy ở trường tiểu học vì những lí do này.""")

reading = ("""When Lucy Pham moved to a small town in Canada, she was eleven and she did not speak much English. At lunchtime she sat alone at the end of a long table and opened her box of spring rolls. A girl with red hair looked at the food and asked, “What's that?” Lucy did not know how to explain, so she simply gave her one.

The next day the girl, whose name was Beth, brought two friends. On Friday Lucy's mother had to make forty spring rolls. By the end of the month the teacher had asked Mrs. Pham to teach the class to cook them.

Mrs. Pham was even more nervous than her daughter. She wrote every sentence on a piece of paper and practised in front of the mirror. In the classroom she dropped the paper into a bowl of water. For a moment nobody spoke. Then she laughed, and everybody laughed with her. She taught the rest of the lesson with her hands.

Lucy is now a doctor, and Beth is still her best friend. “People say you need words to make friends,” Lucy says. “I needed one spring roll.”""", [
 ask("Why did Lucy give Beth a spring roll?", "She could not find the words to answer.|Beth said she was hungry.|She did not like spring rolls.|The teacher told her to share.", "Tìm did not know how to explain ở đoạn 1.", "Đoạn 1: Lucy did not know how to explain, so she simply gave her one.", ("Beth chỉ hỏi đó là gì.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Lucy đưa Beth một chiếc nem? – Bạn ấy không tìm được từ để trả lời."),
 ask("What does the number forty in paragraph 2 tell us?", "Many children wanted to try the food.|Forty children were in Lucy's class.|The food was expensive.|Mrs. Pham had a restaurant.", "Suy luận từ đoạn 2.", "Ngày càng nhiều bạn muốn ăn nên mẹ phải làm bốn mươi chiếc.", ("Bốn mươi là số nem.", "Bài không nói vậy.", "Bài không nói vậy."), "Con số bốn mươi ở đoạn 2 cho biết gì? – Nhiều bạn muốn ăn thử."),
 ask("How did Mrs. Pham prepare for the lesson?", "She practised what she wanted to say.|She asked Lucy to speak for her.|She took an English course.|She cooked in front of the class.", "Tìm practised ở đoạn 3.", "Đoạn 3: wrote every sentence … practised in front of the mirror.", ("Bài không nói vậy.", "Bài không nói vậy.", "Đó là buổi dạy, không phải chuẩn bị."), "Bà Phạm chuẩn bị cho buổi dạy thế nào? – Tập trước những điều muốn nói."),
 ask("What went wrong in the classroom?", "Her notes got wet.|The mirror broke.|The children were noisy.|The food was burnt.", "Tìm dropped the paper.", "Đoạn 3: she dropped the paper into a bowl of water.", ("Gương ở nhà và không vỡ.", "nobody spoke.", "Bài không nói vậy."), "Chuyện gì trục trặc trong lớp? – Tờ ghi chép bị ướt."),
 ask("What is the main idea of the story?", "Sharing something can start a friendship.|Cooking is harder than speaking.|Children should not eat alone at school.|Learning English takes many years.", "Đọc lời Lucy ở đoạn cuối.", "I needed one spring roll: chỉ cần chia sẻ là có bạn.", ("Bài không so sánh vậy.", "Không phải ý chính.", "Bài không nói vậy."), "Ý chính của câu chuyện là gì? – Chia sẻ có thể mở đầu một tình bạn."),
], """Câu chuyện kể về tình bạn bắt đầu từ một chiếc nem.""",
"""Khi Lucy Phạm chuyển đến một thị trấn nhỏ ở Canada, bạn ấy mười một tuổi và không nói được nhiều tiếng Anh. Giờ ăn trưa bạn ấy ngồi một mình ở cuối chiếc bàn dài và mở hộp nem. Một bạn gái tóc đỏ nhìn đồ ăn và hỏi: “Cái gì thế?” Lucy không biết giải thích thế nào nên chỉ đưa cho bạn một chiếc.

Hôm sau cô bạn ấy, tên là Beth, dẫn theo hai người bạn. Đến thứ Sáu mẹ Lucy phải làm bốn mươi chiếc nem. Cuối tháng đó, cô giáo đã mời bà Phạm dạy cả lớp nấu món này.

Bà Phạm còn lo lắng hơn cả con gái. Bà viết từng câu ra giấy và tập trước gương. Trong lớp, bà làm rơi tờ giấy vào bát nước. Một lúc không ai nói gì. Rồi bà bật cười, và mọi người cùng cười theo. Bà dạy phần còn lại của buổi học bằng đôi tay.

Lucy giờ là bác sĩ, và Beth vẫn là bạn thân nhất của cô. “Người ta nói cần có lời nói để kết bạn,” Lucy nói. “Tôi chỉ cần một chiếc nem.”""")

rws = (
 rw("No one in the club plays the piano better than Thuy.", "Thuy is", "the best {pianist|piano player} in the club || the best at playing the piano in the club", "No one … better than X = X is the best.", "plays the piano → pianist.", "Thùy là người chơi piano giỏi nhất câu lạc bộ."),
 rw("It took my grandmother two weeks to knit this scarf.", "My grandmother spent", "two weeks knitting this scarf", "It takes sb time to V = sb spends time V-ing.", "to knit → knitting.", "Bà tôi mất hai tuần để đan chiếc khăn này."),
 rw("They are painting the school gate.", "The school gate", "is being painted", "Bị động hiện tại tiếp diễn: is being V3.", "are painting → is being painted.", "Cổng trường đang được sơn."),
 rw("“Can you swim, Peter?” Ann asked.", "Ann asked Peter", "{if|whether} he could swim", "Hỏi gián tiếp: if/whether; can → could.", "Can you → if he could.", "Ann hỏi Peter có biết bơi không."),
 rw("Get up now or you will miss the train.", "If you don't", "get up now, you {will|'ll} miss the train", "V or S will … = If you don't V, you will ….", "→ If you don't get up now.", "Nếu không dậy ngay, bạn sẽ lỡ tàu."),
 """• the best pianist. • spend time V-ing. • is being painted. • asked if he could. • If you don't …, you will.""")

cues = (
 cu("Mr. Ba / get / his hair / cut / once a month.", "Mr. Ba {gets|has} his hair cut once a month", "get sth V3; once a month → hiện tại đơn.", "gets his hair cut.", "Ông Ba cắt tóc mỗi tháng một lần."),
 cu("English / speak / many countries / around the world.", "English is spoken in many countries around the world", "Bị động hiện tại đơn: is spoken.", "is spoken in.", "Tiếng Anh được nói ở nhiều nước trên thế giới."),
 cu("My house / not / as far / school / yours.", "My house {is not|isn't} as far from {|the }school as yours", "not as … as; far from.", "isn't as far from school as yours.", "Nhà tôi không xa trường bằng nhà bạn."),
 cu("Peter / be / tired / he / go / bed / early / last night.", "Peter was {so tired that he went|tired, so he went|tired so he went} to bed early last night || Peter was so tired he went to bed early last night", "so + adj + that; go to bed.", "was so tired that he went to bed.", "Tối qua Peter mệt đến mức đi ngủ sớm."),
 cu("You / mustn't / feed / animals / the zoo.", "You {mustn't|must not} feed {the |}animals {at|in} the zoo", "mustn't + V: cấm.", "mustn't feed the animals at the zoo.", "Bạn không được cho động vật ở sở thú ăn."),
 """• get his hair cut. • is spoken in. • not as far from … as. • so tired that. • mustn't V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
