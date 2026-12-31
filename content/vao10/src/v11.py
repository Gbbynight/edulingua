from kit10 import *
seed(11)

phon = ([
 p("visit**ed**|ˈvɪzɪtɪd|ɪd|đã thăm", "pick**ed**|pɪkt|t|đã hái, nhặt", "wish**ed**|wɪʃt|t|đã ước", "reach**ed**|riːtʃt|t|đã đến nơi"),
 p("st**u**dent|ˈstjuːdnt|juː|học sinh", "l**u**cky|ˈlʌki|ʌ|may mắn", "h**u**nt|hʌnt|ʌ|săn bắt", "**u**gly|ˈʌɡli|ʌ|xấu xí"),
 p("**h**onest|ˈɒnɪst|âm câm|trung thực", "**h**ouse|haʊs|h|ngôi nhà", "**h**elpful|ˈhelpfl|h|hay giúp đỡ", "**h**oliday|ˈhɒlədeɪ|h|kì nghỉ"),
 p("l**a**rge|lɑːdʒ|ɑː|lớn", "pl**a**te|pleɪt|eɪ|cái đĩa", "br**a**ve|breɪv|eɪ|dũng cảm", "m**a**ke|meɪk|eɪ|làm, chế tạo"),
 p("**th**ree|θriː|θ|số ba", "ga**th**er|ˈɡæðə|ð|tụ họp", "fea**th**er|ˈfeðə|ð|lông vũ", "ei**th**er|ˈaɪðə|ð|một trong hai"),
], """• -ed đọc /ɪd/ sau /t, d/ (visited); đọc /t/ sau /k, ʃ, tʃ/. • h câm trong honest, hour, honour.
• a trước r thường đọc /ɑː/; trong plate, brave đọc /eɪ/. • th giữa hai nguyên âm thường đọc /ð/: gather, feather.""")

mcq = ([
 mc(G, "My brother enjoys ___ old coins from different countries.", "collecting|collect|collects|collected", "enjoy + V-ing.", "Sau enjoys → collecting.", ("Thiếu -ing.", "Hai động từ chia liền nhau, sai cấu trúc.", "Sai dạng động từ."), "Anh trai tôi thích sưu tầm tiền xu cổ của các nước."),
 mc(V, "The baby is sleeping. Please turn ___ the television.", "off|on|in|for", "turn off: tắt.", "Em bé đang ngủ → tắt ti vi.", ("turn on: bật, ngược ý.", "turn in: nộp; đi ngủ, không hợp nghĩa.", "Không có cụm turn for với nghĩa này."), "Em bé đang ngủ. Làm ơn tắt ti vi đi."),
 mc(G, "We took a taxi to the station ___ we were late.", "since|but|so|though", "since + mệnh đề: bởi vì.", "Bị muộn là lí do đi taxi → since.", ("but nêu ý trái ngược.", "so nêu kết quả, không nêu lí do.", "though: mặc dù, không hợp nghĩa."), "Chúng tôi đi taxi ra ga vì bị muộn."),
 mc(G, "My uncle ___ a new house in the village two years ago.", "built|builds|has built|will build", "two years ago → quá khứ đơn.", "Việc đã xong ở thời điểm xác định → built.", ("Hiện tại đơn không đi với ago.", "Hiện tại hoàn thành không đi với ago.", "Tương lai không đi với ago."), "Hai năm trước chú tôi xây một ngôi nhà mới trong làng."),
 mc(G, "The singer ___ won the contest comes from Cao Bang.", "who|where|when|whose", "who thay cho người, làm chủ ngữ.", "The singer làm chủ ngữ của won → who.", ("where chỉ nơi chốn.", "when chỉ thời gian.", "whose cần danh từ theo sau."), "Ca sĩ thắng cuộc thi quê ở Cao Bằng."),
 mc(V, "The children looked ___ when they saw the puppies.", "excited|excite|excitement|excitedly", "look (trông có vẻ) + tính từ.", "Sau looked cần tính từ tả cảm xúc → excited.", ("excite là động từ.", "excitement là danh từ.", "excitedly là trạng từ, không đứng sau look với nghĩa trông có vẻ."), "Bọn trẻ trông thật hào hứng khi thấy mấy chú chó con."),
 mc(G, "It's getting late. I suggest ___ a taxi home.", "taking|take a|to take|should take", "suggest + V-ing.", "Chủ ngữ cùng làm → suggest taking.", ("Sai cấu trúc và thừa a.", "suggest không đi với to V.", "Thiếu chủ ngữ của mệnh đề that."), "Muộn rồi. Tôi đề nghị bắt taxi về."),
 mc(G, "My mother is showing me how ___ spring rolls.", "to make|make|making|made", "how + to V: cách làm gì.", "show somebody how to do something → to make.", ("Thiếu to.", "Sau how không dùng V-ing trong cấu trúc này.", "Sai dạng động từ."), "Mẹ đang chỉ cho tôi cách làm nem."),
 mc(G, "I wish my friends ___ more careful with their bicycles.", "were|are|will be|is", "wish + quá khứ đơn; to be dùng were.", "Hiện tại các bạn không cẩn thận → were.", ("Sau wish không dùng hiện tại đơn.", "Sau wish không dùng will.", "Sai thì và sai sự hòa hợp với my friends."), "Tôi ước các bạn tôi cẩn thận hơn với xe đạp của mình."),
 mc(C, "Minh: “I've been chosen to play for our school!” – Thu: “___”", "Well done! I'm so happy for you.|Never mind. Try again.|I'm sorry to hear that.|You're welcome.", "Nghe tin vui → chúc mừng, khen ngợi.", "Minh báo tin vui → Well done!", ("Lời an ủi khi thất bại.", "Dùng khi nghe tin buồn.", "Đáp lại lời cảm ơn."), "Minh: “Mình được chọn vào đội bóng của trường rồi!” – Thu: “Giỏi quá! Mình mừng cho bạn.”"),
], """• enjoy + V-ing. • turn off. • since = because. • ago → quá khứ đơn. • who. • look + tính từ. • suggest + V-ing. • how to V. • wish + were. • Well done!""")

wfs = ([
 fw("This ___ gives free meals to poor patients. (ORGANISE)", "organisation|organization", "organise → organisation (danh từ): tổ chức.", "This + danh từ → organisation.", "Tổ chức này phát bữa ăn miễn phí cho bệnh nhân nghèo.", ["organisation|ˌɔːɡənaɪˈzeɪʃn|tổ chức"]),
 fw("The view from the top of the mountain is really ___. (BEAUTY)", "beautiful", "beauty → beautiful (tính từ): đẹp.", "is really + tính từ → beautiful.", "Quang cảnh từ đỉnh núi thật sự rất đẹp.", ["beautiful|ˈbjuːtɪfl|đẹp"]),
 fw("You can ___ find our house because it has a red gate. (EASY)", "easily", "easy → easily (trạng từ): dễ dàng.", "Bổ nghĩa cho động từ find → trạng từ.", "Bạn có thể dễ dàng tìm thấy nhà tôi vì nhà có cổng đỏ.", ["easily|ˈiːzəli|dễ dàng"]),
 fw("I ___ the teacher's question, so my answer was wrong. (UNDERSTAND)", "misunderstood", "misunderstand: hiểu nhầm; quá khứ: misunderstood.", "Vế sau dùng was → quá khứ → misunderstood.", "Tôi hiểu nhầm câu hỏi của cô giáo nên trả lời sai.", ["misunderstand|ˌmɪsʌndəˈstænd|hiểu nhầm"]),
 fw("The night market is a great ___ for foreign visitors. (ATTRACT)", "attraction", "attract → attraction (danh từ): điểm thu hút.", "a great + danh từ → attraction.", "Chợ đêm là điểm thu hút lớn đối với khách nước ngoài.", ["attraction|əˈtrækʃn|điểm thu hút"]),
], """• -isation, -ion tạo danh từ. • be + tính từ. • trạng từ + động từ. • mis-: nhầm; chú ý chia thì.""")

cl = ("""The Temple of Literature in Hanoi, {1} was built in 1070, is one of the best-known places in the capital. It has five courtyards with old trees, quiet ponds and red gates. Its {2} style of building can also be seen in many village temples.

In 1076, a school for the sons of the royal family {3} next to the temple. Many people call it the first university in Vietnam. Later, clever students from ordinary families could study there too. The names of the best students were cut into large stones, and these stones stand on the backs of stone turtles. Today, many students {4} a visit to the temple before an important exam. The place is {5} peaceful that visitors often forget they are in the middle of a busy city.""", [
 ("which|that|who|where", "which thay cho vật trong mệnh đề quan hệ có dấu phẩy.", "Sau dấu phẩy, thay cho The Temple → which.", ("that không dùng sau dấu phẩy.", "who thay cho người.", "where không làm chủ ngữ của was built.")),
 ("traditional|tradition|different from|surprised", "Tính từ đứng trước danh từ style.", "traditional style: phong cách truyền thống.", ("tradition là danh từ.", "Thừa from, sai cấu trúc.", "surprised tả cảm xúc của người.")),
 ("was opened|opened by|was opening|has opened", "Bị động quá khứ đơn: was + V3.", "In 1076, trường học được mở → was opened.", ("Sai cấu trúc.", "Quá khứ tiếp diễn chủ động, sai nghĩa.", "Hiện tại hoàn thành không đi với In 1076.")),
 ("pay|give to|do|spend", "pay a visit to: đến thăm.", "Cụm cố định pay a visit to.", ("Không nói give to a visit.", "Không nói do a visit.", "Không nói spend a visit.")),
 ("so|such|too|very", "so + tính từ + that: đến nỗi mà.", "peaceful that → so.", ("such + (a) + tính từ + danh từ.", "too không đi với that.", "very không đi với that.")),
], """• which sau dấu phẩy. • tính từ + danh từ. • was opened. • pay a visit to. • so + adj + that.""",
"""Văn Miếu ở Hà Nội, {1} được xây năm 1070, là một trong những địa điểm nổi tiếng nhất thủ đô. Nơi đây có năm khoảng sân với cây cổ thụ, ao nước yên tĩnh và những cánh cổng đỏ. Phong cách xây dựng {2} truyền thống của Văn Miếu cũng có thể thấy ở nhiều đền làng.

Năm 1076, một ngôi trường cho con trai hoàng tộc {3} được mở cạnh đền. Nhiều người gọi đó là trường đại học đầu tiên của Việt Nam. Về sau, những học trò giỏi xuất thân từ gia đình bình thường cũng được học ở đây. Tên của những người đỗ đạt cao được khắc lên bia đá lớn, và những tấm bia này đặt trên lưng rùa đá. Ngày nay, nhiều học sinh {4} đến thăm Văn Miếu trước một kì thi quan trọng. Nơi này yên bình {5} đến nỗi du khách thường quên mình đang ở giữa một thành phố đông đúc.""")

reading = ("""Every June, about two hundred children from different provinces spend ten days at Green Hill English Camp. The camp is in Moc Chau, about 200 kilometres from Hanoi, and there are tea fields all around it. My daughter has been there twice, and she is already asking to go back.

The day starts at half past six with morning exercise. Before lunch, the children learn songs, act in short plays and do science projects, all in English. English is the only language allowed until dinner time, so even shy children start speaking after two or three days. In the afternoon they can choose one of four sports: swimming, badminton, football or climbing.

Phones are not allowed, but the children may write letters home. “The first night I missed my mum,” my daughter told me. “On the last day I didn't want to leave my new friends.” On the last evening, parents are invited to watch a show which the children prepare themselves. The camp is not cheap, but it is worth every dong.""", [
 ask("Where is the camp?", "In Moc Chau.|In Hanoi.|By the sea.|In another country.", "Tìm tên địa danh ở đoạn 1.", "Đoạn 1: The camp is in Moc Chau.", ("Trại cách Hà Nội khoảng 200 km.", "Bài nói quanh trại là đồi chè.", "Trẻ đến từ các tỉnh trong nước, trại ở Mộc Châu."), "Trại hè ở đâu? – Ở Mộc Châu."),
 ask("What do all the children have to do before dinner time?", "Speak only English.|Write letters home.|Play four sports.|Phone their parents.", "Tìm từ dinner ở đoạn 2.", "Đoạn 2: English is the only language allowed until dinner time.", ("Viết thư là việc được phép, không bắt buộc.", "Mỗi em chọn một trong bốn môn.", "Trại không cho dùng điện thoại."), "Trước bữa tối tất cả trẻ phải làm gì? – Chỉ nói tiếng Anh."),
 ask("How many sports can the children choose from?", "Four.|Two.|Three.|Ten.", "Tìm từ sports ở đoạn 2 và đếm các môn.", "swimming, badminton, football, climbing → bốn môn.", ("Con gái tác giả đến trại hai lần.", "Hai hoặc ba ngày là lúc trẻ nhút nhát bắt đầu nói.", "10 là số ngày của trại."), "Trẻ được chọn trong mấy môn thể thao? – Bốn."),
 ask("Which of the following is NOT true about the camp?", "The children can use their phones at night.|It lasts for ten days.|Parents can watch a show on the last evening.|Children from different provinces join it.", "Đối chiếu từng phương án, tìm ý trái với bài.", "Đoạn 3: Phones are not allowed.", ("Đoạn 1: spend ten days.", "Đoạn 3: parents are invited to watch a show.", "Đoạn 1: children from different provinces."), "Điều nào KHÔNG đúng về trại? – Trẻ được dùng điện thoại vào buổi tối."),
 ask("What does the writer think of the camp?", "It is worth the money.|It is too cheap.|It is too far from Hanoi.|It is boring for shy children.", "Đọc câu cuối bài để biết ý kiến của người viết.", "Câu cuối: it is worth every dong.", ("Bài nói trại không rẻ.", "Người viết không chê trại xa.", "Trẻ nhút nhát cũng bắt đầu nói."), "Người viết nghĩ gì về trại? – Đáng đồng tiền."),
], """Bài đọc giới thiệu một trại hè tiếng Anh: địa điểm, hoạt động, quy định, cảm nhận. Với câu hỏi NOT true, đối chiếu từng phương án. be worth + danh từ: đáng.""",
"""Mỗi tháng Sáu, khoảng hai trăm trẻ em từ nhiều tỉnh dành mười ngày ở Trại hè tiếng Anh Đồi Xanh. Trại ở Mộc Châu, cách Hà Nội khoảng 200 ki-lô-mét, xung quanh là những đồi chè. Con gái tôi đã đến đó hai lần và đang xin đi nữa.

Một ngày bắt đầu lúc sáu giờ rưỡi với bài thể dục buổi sáng. Trước bữa trưa, các em học hát, diễn kịch ngắn và làm dự án khoa học, tất cả bằng tiếng Anh. Tiếng Anh là ngôn ngữ duy nhất được dùng cho đến giờ ăn tối, nên cả những em nhút nhát cũng bắt đầu nói sau hai ba ngày. Buổi chiều, các em được chọn một trong bốn môn thể thao: bơi, cầu lông, bóng đá hoặc leo núi.

Trại không cho dùng điện thoại, nhưng các em có thể viết thư về nhà. “Đêm đầu tiên con nhớ mẹ,” con gái kể với tôi. “Ngày cuối cùng con lại không muốn xa các bạn mới.” Vào tối cuối, phụ huynh được mời đến xem buổi biểu diễn do chính các em chuẩn bị. Trại không rẻ, nhưng đáng từng đồng.""")

rws = ([
 rw("Lan suggested visiting the old market near the river.", "What about", "visiting the old market near the river?", "What about + V-ing? dùng để gợi ý.", "suggested visiting → What about visiting …?", "“Hay là mình đến thăm khu chợ cổ gần sông nhé?”"),
 rw("It took me half an hour to repair my bicycle.", "I spent", "{half an hour|30 minutes|thirty minutes} {|on }repairing my {bicycle|bike}", "It takes + sb + thời gian + to V = S + spend + thời gian + V-ing.", "to repair → repairing.", "Tôi mất nửa tiếng để sửa xe đạp."),
 rw("Farmers grow a lot of tea in this province.", "A lot of tea", "is grown {|by farmers }in this province || is grown in this province by farmers", "Bị động hiện tại đơn: is/are + V3.", "grow → is grown (tea không đếm được).", "Tỉnh này trồng rất nhiều chè."),
 rw("My sister likes drawing cartoons in her free time.", "My sister is interested", "in drawing cartoons in her free time", "like + V-ing = be interested in + V-ing.", "likes drawing → is interested in drawing.", "Chị tôi thích vẽ tranh hoạt hình khi rảnh."),
 rw("“I need to buy some stamps,” Hoa said.", "Hoa said", "{that |}she {needed|needs} to buy some stamps", "Câu tường thuật: lùi một thì, đổi ngôi.", "I need → she needed.", "Hoa nói cô ấy cần mua mấy con tem."),
], """• What about + V-ing? • spend + thời gian + V-ing. • is grown. • be interested in + V-ing. • said (that) + lùi thì.""")

cues = ([
 cu("You / mind / if / I / open / the window / ?", "Do you mind if I open the window? || Would you mind if I opened the window? || Would you mind if I open the window?", "Do you mind if I + hiện tại đơn? / Would you mind if I + quá khứ đơn?", "Do you mind if I open …?", "Bạn có phiền nếu tôi mở cửa sổ không?"),
 cu("My brother / always / leave / the lights / on, / so / my father / be / annoyed.", "My brother is always leaving the lights on, so my father is annoyed || My brother was always leaving the lights on, so my father was annoyed || My brother always {leaves|left} the lights on, so my father {is|was} annoyed", "be always + V-ing: than phiền về thói quen xấu.", "is always leaving; is annoyed.", "Anh tôi lúc nào cũng để đèn sáng nên bố tôi bực mình."),
 cu("It / be / important / you / eat / breakfast / before / school.", "It is important for you to eat breakfast before school || It's important for you to eat breakfast before school || {It is|It's} important that you {eat|should eat} breakfast before school", "It is + tính từ + for sb + to V.", "important for you to eat.", "Điều quan trọng là bạn phải ăn sáng trước khi đến trường."),
 cu("Old newspapers / can / make / into / paper bags.", "Old newspapers can be made into paper bags", "Bị động với can: can be + V3; make into: làm thành.", "can be made into.", "Báo cũ có thể được làm thành túi giấy."),
 cu("The last bus / Lang Son / leave / 6 p.m. / every day.", "The last bus {to|for|from} Lang Son leaves at 6 p.m. every day || The last bus {to|for|from} Lang Son leaves at 6 p.m every day", "Lịch tàu xe dùng hiện tại đơn; at + giờ.", "leaves at 6 p.m.", "Chuyến xe cuối đi Lạng Sơn khởi hành lúc 6 giờ tối hằng ngày."),
], """• mind if I. • be always V-ing. • It is important for sb to V. • can be V3. • lịch trình: hiện tại đơn.""")

build(11, Y21, phon, mcq, wfs, cl, reading, rws, cues)
