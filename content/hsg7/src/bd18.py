from kit7 import *

mcq = (
 mc(G, "The wedding will take place ___ the end of November.", "at|on|in|to", "at the end of: cuối.", "at the end of November.", ("Sai giới từ.", "in the end: cuối cùng.", "Sai giới từ."), "Đám cưới sẽ diễn ra vào cuối tháng Mười một."),
 mc(G, "Nobody helped the boys, so they had to put up the tent ___.", "themselves|them|theirselves|their own", "Đại từ phản thân: themselves (tự).", "they → themselves.", ("them là tân ngữ.", "Không có theirselves.", "on their own mới đúng."), "Không ai giúp nên các cậu bé phải tự dựng lều."),
 mc(V, "She works as a ___. She sells flowers and arranges them for weddings.", "florist|baker|gardener|butcher", "florist: người bán hoa.", "Bán và cắm hoa → florist.", ("baker: thợ làm bánh.", "gardener: người làm vườn.", "butcher: người bán thịt."), "Cô ấy làm nghề bán hoa. Cô bán hoa và cắm hoa cho đám cưới.", ["florist|ˈflɒrɪst|người bán hoa"]),
 mc(G, "These trousers are too tight. Could you show me ___?", "another pair|other pair|another trousers|others pair", "another + danh từ số ít: một cái khác.", "another pair (of trousers).", ("other + danh từ số nhiều.", "trousers là số nhiều.", "Sai cấu trúc."), "Quần này chật quá. Cho tôi xem cái khác được không?"),
 mc(V, "After the operation, the patient had to use a ___ to move around.", "wheelchair|thermometer|bandage|ladder", "wheelchair: xe lăn.", "Di chuyển bằng xe lăn.", ("thermometer: nhiệt kế.", "bandage: băng gạc.", "ladder: cái thang."), "Sau ca mổ, bệnh nhân phải dùng xe lăn để di chuyển."),
 mc(G, "When the postman rang the bell, the family ___ lunch.", "was having|is having|has had|have", "Quá khứ tiếp diễn + when + quá khứ đơn.", "rang → was having.", ("Câu ở quá khứ.", "Không dùng hiện tại hoàn thành.", "Câu ở quá khứ."), "Khi bác đưa thư bấm chuông, cả nhà đang ăn trưa."),
 mc(G, "This lake is said ___ the deepest in the country.", "to be|being|is|that it is", "S + is said + to V.", "is said to be.", ("Cần to V.", "Đã có is said.", "Chỉ dùng It is said that."), "Hồ này được cho là sâu nhất cả nước."),
 mc(G, "___ clothes do you like wearing at home, shorts or pyjamas?", "Which|Whose|Where|How", "Which: lựa chọn trong số cho sẵn.", "shorts or pyjamas → Which.", ("Whose: của ai.", "Where: ở đâu.", "How: thế nào."), "Ở nhà bạn thích mặc đồ nào, quần soóc hay đồ ngủ?"),
 mc(G, "Did you find anything ___ in the old box?", "useful|usefully|use|uses", "Tính từ đứng sau anything.", "anything useful.", ("Cần tính từ.", "Cần tính từ.", "Cần tính từ."), "Bạn có tìm thấy thứ gì hữu ích trong chiếc hộp cũ không?"),
 mc(C, "“I've got a terrible toothache.” – “___”", "You should see a dentist.|Congratulations!|I'm glad to hear that.|You're welcome.", "You should …: lời khuyên.", "Đau răng → nên đi nha sĩ.", ("Dùng chúc mừng.", "Vui vì tin tốt.", "Đáp lời cảm ơn."), "“Mình đau răng kinh khủng.” – “Bạn nên đi khám nha sĩ.”"),
 """• at the end of. • themselves. • florist. • another pair. • wheelchair. • was having. • is said to be. • Which. • anything + adj. • You should.""")

verbs = (
 vb("The film ___ (already / start) when we found our seats.", "had already started || already started || had already begun", "Việc xảy ra trước → quá khứ hoàn thành.", "found → had already started.", "Phim đã bắt đầu khi chúng tôi tìm được chỗ ngồi."),
 vb("My aunt finished ___ (plant) the roses before lunch.", "planting", "finish + V-ing.", "finished → planting.", "Dì tôi trồng xong hoa hồng trước bữa trưa."),
 vb("The thieves ___ (catch) as they were leaving the bank.", "were caught", "Bị động quá khứ đơn: were + V3.", "Bọn trộm bị bắt → were caught.", "Bọn trộm bị bắt khi đang rời ngân hàng."),
 vb("How about ___ (go) to the zoo this Sunday?", "going", "How about + V-ing?", "about → going.", "Chủ nhật này đi sở thú nhé?"),
 vb("The earth ___ (move) around the sun.", "moves", "Sự thật hiển nhiên → hiện tại đơn.", "earth số ít → moves.", "Trái đất quay quanh mặt trời."),
 """• had already started. • finish V-ing. • were caught. • How about V-ing. • Sự thật → hiện tại đơn.""")

wfs = (
 fw("I fell asleep because the film was so ___. (BORE)", "boring", "bore → boring: chán (tính chất).", "the film was + -ing.", "Tôi ngủ quên vì phim chán quá.", ["boring|ˈbɔːrɪŋ|nhàm chán"]),
 fw("Male peacocks are more ___ than females. (COLOUR)", "colourful|colorful", "colour → colourful: sặc sỡ.", "more + tính từ.", "Công trống sặc sỡ hơn công mái.", ["colourful|ˈkʌləfl|nhiều màu sắc"]),
 fw("The New Year ___ in our town lasted until midnight. (CELEBRATE)", "celebration|celebrations", "celebrate → celebration: lễ kỉ niệm.", "The New Year + danh từ.", "Lễ mừng năm mới ở thị trấn tôi kéo dài đến nửa đêm.", ["celebration|ˌselɪˈbreɪʃn|lễ kỉ niệm"]),
 fw("My parents were pleased with my ___ in the competition. (SUCCEED)", "success", "succeed → success: thành công.", "my + danh từ.", "Bố mẹ hài lòng với thành công của tôi trong cuộc thi.", ["success|səkˈses|sự thành công"]),
 fw("This room is too ___ to study in. (NOISE)", "noisy", "noise → noisy: ồn ào.", "too + tính từ.", "Phòng này quá ồn không học được.", ["noisy|ˈnɔɪzi|ồn ào"]),
 """• bore → boring. • colour → colourful. • celebrate → celebration. • succeed → success. • noise → noisy.""")

errors = (
 fix("Hue is one of the oldest [city] in Viet Nam.", "cities", "one of the + so sánh nhất + danh từ số nhiều.", "city → cities.", "Huế là một trong những thành phố cổ nhất Việt Nam."),
 fix("My mother bought [an] new pair of glasses last week.", "a", "new bắt đầu bằng phụ âm → a.", "an → a.", "Tuần trước mẹ tôi mua một cặp kính mới."),
 fix("[What] clever that girl is!", "How", "How + adj + S + V!", "clever là tính từ → How.", "Cô bé kia thông minh làm sao!"),
 fix("Linh asked me [that] I liked Chinese food.", "if|whether", "Câu hỏi Yes/No gián tiếp: if/whether.", "asked … that → if.", "Linh hỏi tôi có thích đồ ăn Trung Quốc không."),
 fix("My cousin is [as taller as] my brother.", "as tall as", "as + tính từ nguyên + as.", "taller → tall.", "Em họ tôi cao bằng anh trai tôi."),
 """• one of the oldest cities. • a new. • How + adj + S + V! • asked if. • as tall as.""")

preps = (
 pp("She went out of the shop ___ paying, but she came back at once.", "without", "without + V-ing: mà không.", "Quên trả tiền → without paying.", "Cô ấy ra khỏi cửa hàng mà chưa trả tiền, nhưng quay lại ngay."),
 pp("My baby sister was born at two o'clock ___ the morning.", "in", "in the morning.", "in + buổi.", "Em gái tôi sinh lúc hai giờ sáng."),
 pp("They are thinking ___ buying a house near the sea.", "of|about", "think of/about + V-ing: nghĩ đến việc.", "thinking of buying.", "Họ đang nghĩ đến việc mua nhà gần biển."),
 pp("We travelled to the island ___ boat.", "by", "by + phương tiện.", "by boat.", "Chúng tôi ra đảo bằng thuyền."),
 pp("The fight ___ plastic waste is very important.", "against", "the fight against: cuộc chiến chống.", "against plastic waste.", "Cuộc chiến chống rác thải nhựa rất quan trọng."),
 """• without V-ing • in the morning • think of • by boat • fight against""")

cl = ("""Every morning at six, an old man in our street puts a bowl of rice and a cup of water under a tree. Then he sits on a plastic chair and {1}. First one sparrow comes, then ten, and soon there are more than a hundred birds.

Mr. Tu started feeding them in 2015, when his wife died and the house became too quiet. At first the birds were {2} of him. They came only when he had gone inside. Little by little they got used to him, and now some of them even sit {3} his shoulder.

His neighbours used to complain about the noise, but nobody does so any {4}. Children stop to watch on their way to school. “People think I look {5} the birds,” Mr. Tu says. “I think it is the birds that take care of me.”""", [
 ("waits|watches|rests", "Hiện tại đơn, chủ ngữ he.", "Ông ngồi đợi chim đến."),
 ("afraid|scared|frightened", "afraid of: sợ.", "Chỉ đến khi ông vào nhà → sợ ông."),
 ("on|upon", "on his shoulder: trên vai.", "đậu trên vai."),
 ("more|longer", "not … any more: không còn nữa.", "nobody does so any more."),
 ("after", "look after: chăm sóc.", "look after = take care of."),
], """• sits and waits. • afraid of. • on his shoulder. • any more. • look after.""",
"""Mỗi sáng lúc sáu giờ, một ông cụ ở phố tôi đặt bát gạo và cốc nước dưới gốc cây. Rồi ông ngồi trên ghế nhựa và {1} đợi. Đầu tiên một con chim sẻ đến, rồi mười con, và chẳng mấy chốc có hơn một trăm con.

Ông Tú bắt đầu cho chúng ăn năm 2015, khi vợ ông mất và ngôi nhà trở nên quá yên tĩnh. Lúc đầu chim {2} sợ ông. Chúng chỉ đến khi ông đã vào nhà. Dần dần chúng quen với ông, và giờ vài con còn đậu {3} trên vai ông.

Hàng xóm từng phàn nàn về tiếng ồn, nhưng giờ không ai {4} còn làm thế nữa. Bọn trẻ dừng lại xem trên đường đi học. “Mọi người nghĩ tôi {5} chăm sóc lũ chim,” ông Tú nói. “Tôi thì nghĩ chính lũ chim chăm sóc tôi.”""")

reading = ("""Have you ever put a letter in a bottle and thrown it into the sea? For a long time, people believed that this was only something in stories. But bottles really can travel a very long way.

In the 1900s scientists used thousands of bottles to learn about the movement of the sea. Each bottle had a card inside: “Please write where and when you found this, and send the card back.” One of them was put into the North Sea by a British scientist, George Bidder, and was found on a German island more than 108 years later. The woman who found it broke the bottle carefully, filled in the card and posted it. The research centre in England still existed, and it paid her the reward written on the card: one old shilling.

Today scientists prefer to use small machines that send messages by satellite. Throwing bottles into the sea is not a good idea now, because our oceans have too much rubbish already. If you want to send a message to a stranger, there is a better way: leave a note in a library book.""", [
 ask("Why did scientists throw bottles into the sea?", "To find out how sea water moves|To send letters to friends|To clean the beaches|To win a reward", "Tìm scientists ở đoạn 2.", "Đoạn 2: to learn about the movement of the sea.", ("Thẻ là để gửi lại cho họ.", "Bài không nói vậy.", "Phần thưởng dành cho người nhặt được."), "Vì sao nhà khoa học thả chai xuống biển? – Để biết nước biển chuyển động thế nào."),
 ask("What did the card ask people to do?", "To return it with some information|To keep the bottle|To throw it back|To visit England", "Đọc lời ghi trên thẻ.", "write where and when you found this, and send the card back.", ("Thẻ không nói vậy.", "Thẻ không nói vậy.", "Thẻ không nói vậy."), "Tấm thẻ yêu cầu gì? – Gửi lại kèm thông tin."),
 ask("What was special about the bottle found in Germany?", "It had been in the sea for over a century.|It was the first bottle ever thrown.|It was full of money.|It was made in Germany.", "Tìm 108 years.", "more than 108 years later → hơn một thế kỉ.", ("Bài không nói vậy.", "Trong chai có tấm thẻ.", "Chai do nhà khoa học Anh thả."), "Chai tìm thấy ở Đức có gì đặc biệt? – Đã trôi trên biển hơn một thế kỉ."),
 ask("What did the woman receive?", "A small coin|A new bottle|A free holiday|A letter from Bidder", "Tìm reward ở đoạn 2.", "one old shilling.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bidder sống cách đó hơn trăm năm."), "Người phụ nữ nhận được gì? – Một đồng xu nhỏ."),
 ask("Why does the writer say we should not throw bottles now?", "The sea is already dirty enough.|Bottles are too expensive.|Nobody reads letters.|Machines may break them.", "Đọc đoạn cuối.", "our oceans have too much rubbish already.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao không nên thả chai bây giờ? – Biển đã quá nhiều rác."),
], """Bài đọc nói về những chiếc chai mang thư trên biển.""",
"""Bạn đã bao giờ bỏ thư vào chai và ném xuống biển chưa? Trong thời gian dài, người ta tin đó chỉ là chuyện trong truyện. Nhưng chai thật sự có thể đi rất xa.

Vào những năm 1900, các nhà khoa học dùng hàng nghìn chiếc chai để tìm hiểu chuyển động của biển. Mỗi chai có một tấm thẻ: “Xin ghi nơi và thời gian bạn tìm thấy, rồi gửi lại thẻ.” Một chai do nhà khoa học Anh George Bidder thả xuống Biển Bắc được tìm thấy trên một hòn đảo của Đức hơn 108 năm sau. Người phụ nữ tìm thấy nó đập chai cẩn thận, điền thẻ và gửi đi. Trung tâm nghiên cứu ở Anh vẫn còn, và họ trả bà phần thưởng ghi trên thẻ: một đồng shilling cũ.

Ngày nay các nhà khoa học thích dùng những chiếc máy nhỏ gửi tin qua vệ tinh. Ném chai xuống biển giờ không phải ý hay, vì đại dương đã có quá nhiều rác. Nếu muốn gửi lời nhắn cho người lạ, có cách hay hơn: để lại mảnh giấy trong một cuốn sách thư viện.""")

rws = (
 rw("That girl is very clever.", "What", "a clever girl {|she is|that girl is|that is}", "What + a + adj + N!", "→ What a clever girl!", "Cô bé kia thông minh quá!"),
 rw("Does Mr. Hung repair this bicycle himself?", "Is", "this bicycle repaired by Mr. Hung himself || this bicycle repaired by Mr. Hung", "Bị động hiện tại đơn dạng câu hỏi.", "Does … repair → Is … repaired.", "Có phải ông Hùng tự sửa xe này không?"),
 rw("“You ought to go to bed early, Khanh,” Mother said.", "Mother advised", "Khanh to go to bed early", "ought to → advise sb to V.", "→ advised Khanh to go.", "Mẹ khuyên Khanh đi ngủ sớm."),
 rw("We've never eaten such a delicious meal before.", "This is", "the most delicious meal {|that }we{'ve| have} ever eaten", "never … such a = the most … ever.", "→ the most delicious meal we've ever eaten.", "Đây là bữa ăn ngon nhất chúng tôi từng ăn."),
 rw("Her voice is not as soft as her sister's.", "Her sister's", "voice is softer than hers || voice is softer than her voice || is softer than hers", "not as … as → so sánh hơn.", "→ softer than hers.", "Giọng chị cô ấy nhẹ hơn giọng cô ấy."),
 """• What a clever girl! • Is … repaired by. • advise sb to V. • the most … ever. • softer than hers.""")

cues = (
 cu("My grandfather / not see / well / without / glasses.", "My grandfather {cannot|can't|does not|doesn't} see well without {his |}glasses", "without + danh từ.", "can't see well without.", "Ông tôi không nhìn rõ nếu không đeo kính."),
 cu("The post office / be / opposite / the bank / Le Loi Street.", "The post office is opposite the bank {on|in} Le Loi Street", "opposite: đối diện (không có to/with).", "is opposite the bank.", "Bưu điện đối diện ngân hàng trên phố Lê Lợi."),
 cu("Yesterday / I / see / a cat / play / with / a ball / wool.", "Yesterday I saw a cat playing with a ball of wool || Yesterday, I saw a cat playing with a ball of wool", "see sb/sth + V-ing; a ball of wool.", "saw a cat playing.", "Hôm qua tôi thấy một con mèo chơi với cuộn len."),
 cu("Would / you / mind / wait / outside / a few minutes?", "Would you mind waiting outside for a few minutes", "Would you mind + V-ing; for + thời gian.", "mind waiting … for.", "Bạn đợi bên ngoài vài phút được không?"),
 cu("Tet / be / the most important / festival / Viet Nam.", "Tet is the most important festival in Viet Nam", "the most + adj + N + in + nơi.", "the most important festival in.", "Tết là lễ hội quan trọng nhất ở Việt Nam."),
 """• without glasses. • opposite. • see … V-ing. • Would you mind V-ing. • the most important … in.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
