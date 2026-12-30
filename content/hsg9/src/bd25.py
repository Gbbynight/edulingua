from kit9 import *

mcq = ([
 mc(G, "I'd rather my sister ___ my clothes without asking me.", "didn't wear|doesn't wear|not wear|won't wear", "would rather + S khác + quá khứ đơn: muốn ai làm/không làm gì (hiện tại).", "my sister khác chủ ngữ I → didn't wear.", ("Sau would rather + S không dùng hiện tại đơn.", "not + V chỉ dùng khi cùng chủ ngữ.", "Không dùng will sau would rather."), "Tôi muốn em gái đừng mặc quần áo của tôi mà không hỏi."),
 mc(G, "___ after four attempts, the climbers reached the top.", "At last,|Lastly,|Last,|The last", "At last: cuối cùng thì (sau nhiều cố gắng).", "Sau bốn lần thử → At last.", ("Lastly: điều cuối cùng (khi liệt kê).", "Last: lần cuối, đứng cuối hàng.", "Thiếu danh từ theo sau."), "Cuối cùng, sau bốn lần thử, đoàn leo núi cũng lên tới đỉnh."),
 mc(G, "It was not until midnight ___ the snow stopped falling.", "that|when|before|which", "It was not until … that …: mãi đến … mới.", "→ that.", ("Cấu trúc này dùng that, không dùng when.", "Không dùng before ở đây.", "which không dùng cho mốc thời gian trong câu chẻ."), "Mãi đến nửa đêm tuyết mới ngừng rơi."),
 mc(G, "The rules of this game are much simpler than ___ of chess.", "those|that|ones|them", "those thay cho danh từ số nhiều đã nhắc (the rules).", "the rules of chess → those of chess.", ("that thay cho danh từ số ít.", "Không nói ones of; phải là the ones hoặc those.", "them không đi với of chess."), "Luật của trò này đơn giản hơn nhiều so với luật cờ vua."),
 mc(G, "Take some biscuits with you in case you ___ hungry on the way.", "get|will get|would get|got", "in case + hiện tại đơn: phòng khi (tương lai).", "→ get.", ("Sau in case không dùng will.", "would không hợp với mệnh lệnh ở hiện tại.", "Quá khứ đơn dùng khi mệnh đề chính ở quá khứ."), "Mang theo ít bánh quy phòng khi dọc đường con đói."),
 mc(G, "Neither the players nor the coach ___ happy with the result yesterday.", "was|were|are|have been", "Neither A nor B: động từ chia theo chủ ngữ gần nhất (B).", "the coach (số ít), yesterday → was.", ("Chia theo the coach (số ít), không chia theo the players.", "Sai thì và sai số.", "yesterday không đi với hiện tại hoàn thành."), "Hôm qua cả các cầu thủ lẫn huấn luyện viên đều không vui với kết quả."),
 mc(V, "I can't read the menu without my glasses. Could you ___ this word in the dictionary for me?", "look up|look after|look into|look through", "look up: tra (từ điển).", "in the dictionary → look up.", ("look after: chăm sóc.", "look into: điều tra.", "look through: xem lướt."), "Không có kính tôi không đọc được thực đơn. Bạn tra giúp tôi từ này trong từ điển được không?"),
 mc(V, "Our holiday was slightly ___ by the noise from the hotel next door.", "spoilt|hurt|injured|broken", "spoil: làm hỏng, làm giảm niềm vui.", "Kì nghỉ bị ảnh hưởng → spoilt.", ("hurt: làm đau.", "injure: làm bị thương.", "break: làm vỡ."), "Kì nghỉ của chúng tôi kém vui một chút vì tiếng ồn từ khách sạn bên cạnh."),
 mc(V, "By nine in the evening the streets of the little town were completely ___.", "deserted|absent|missing|lonesome", "deserted: vắng tanh.", "Phố không một bóng người → deserted.", ("absent: vắng mặt (người).", "missing: mất tích, thiếu.", "lonesome: cô đơn, không đi với completely để tả phố vắng người."), "Đến chín giờ tối, phố xá trong thị trấn nhỏ vắng tanh.", ["deserted|dɪˈzɜːtɪd|vắng tanh"]),
 mc(V, "We need someone to come ___ with a new idea for the school magazine.", "up|over|across|round", "come up with: nghĩ ra.", "Nghĩ ra ý tưởng → come up with.", ("come over: ghé chơi.", "come across: tình cờ thấy.", "come round: tỉnh lại, ghé qua."), "Chúng ta cần ai đó nghĩ ra ý tưởng mới cho tờ tạp chí của trường."),
 mc(V, "Everything is more expensive now. The ___ of living has doubled in this city.", "cost|price|value|money", "the cost of living: chi phí sinh hoạt.", "Cụm cố định → cost.", ("price: giá của một món hàng.", "value: giá trị.", "Không nói the money of living."), "Bây giờ cái gì cũng đắt hơn. Chi phí sinh hoạt ở thành phố này đã tăng gấp đôi."),
 mc(C, "“I've been chosen for the school orchestra!” – “___”", "Well done! You've worked so hard.|Good luck next time.|What a shame!|Don't mention it.", "Chúc mừng: Well done!", "Tin vui → khen ngợi.", ("Nói khi ai đó thất bại.", "Nói khi nghe tin buồn.", "Đáp lời cảm ơn."), "“Mình được chọn vào dàn nhạc của trường rồi!” – “Giỏi quá! Bạn đã rất chăm chỉ.”"),
], """• would rather + S + quá khứ đơn. • At last khác Lastly. • It was not until … that …. • those of. • in case + hiện tại đơn. • Neither A nor B: chia theo B. • look up; spoil; deserted; come up with; the cost of living.""")

wfs = ([
 fw("My passport is out of date, so I have applied for its ___. (NEW)", "renewal", "new → renew → renewal: sự gia hạn, làm mới.", "Sau its cần danh từ → renewal.", "Hộ chiếu của tôi hết hạn nên tôi đã nộp đơn xin gia hạn.", ["renewal|rɪˈnjuːəl|sự gia hạn"]),
 fw("You shouldn't judge people by their ___. (APPEAR)", "appearance|appearances", "appear → appearance: vẻ bề ngoài.", "Sau their cần danh từ → appearance.", "Bạn không nên đánh giá con người qua vẻ bề ngoài.", ["appearance|əˈpɪərəns|vẻ bề ngoài"]),
 fw("The actors have only one more ___ before the play opens on Friday. (REHEARSE)", "rehearsal", "rehearse → rehearsal: buổi diễn tập.", "one more + danh từ số ít → rehearsal.", "Các diễn viên chỉ còn một buổi tập nữa trước khi vở kịch ra mắt vào thứ Sáu.", ["rehearsal|rɪˈhɜːsl|buổi diễn tập"]),
 fw("The new machine has doubled the ___ of the factory. (EFFICIENT)", "efficiency", "efficient → efficiency: hiệu suất.", "Giữa the và of cần danh từ → efficiency.", "Chiếc máy mới đã tăng gấp đôi hiệu suất của nhà máy.", ["efficiency|ɪˈfɪʃnsi|hiệu suất"]),
 fw("After the war came forty years of peace and ___. (PROSPER)", "prosperity", "prosper → prosperity: sự thịnh vượng.", "peace and + danh từ → prosperity.", "Sau chiến tranh là bốn mươi năm hòa bình và thịnh vượng.", ["prosperity|prɒˈsperəti|sự thịnh vượng"]),
 fw("Under her strong ___, the team won every match. (LEAD)", "leadership", "lead → leader → leadership: khả năng lãnh đạo.", "Sau her strong cần danh từ → leadership.", "Dưới sự lãnh đạo mạnh mẽ của cô ấy, đội đã thắng mọi trận.", ["leadership|ˈliːdəʃɪp|sự lãnh đạo"]),
 fw("Think ___ before you answer; a quick guess is often wrong. (LOGIC)", "logically", "logic → logical → logically: một cách hợp lí.", "Bổ nghĩa cho think → trạng từ.", "Hãy suy nghĩ một cách hợp lí trước khi trả lời; đoán vội thường sai.", ["logically|ˈlɒdʒɪkli|một cách hợp lí"]),
 fw("Judging by the ___ look on her face, Mum had seen the broken window. (PLEASE)", "displeased", "please → pleased → displeased: không hài lòng.", "Mẹ đã thấy cửa sổ vỡ → vẻ mặt không hài lòng.", "Nhìn vẻ mặt không hài lòng của mẹ thì chắc mẹ đã thấy cửa sổ vỡ.", ["displeased|dɪsˈpliːzd|không hài lòng"]),
], """• Danh từ: renewal, appearance, rehearsal, efficiency, prosperity, leadership. • Trạng từ: logically. • Tính từ phủ định: displeased.""")

errors = ([
 fix("The streets of the old town are narrower than [that] of the new town.", "those|the streets", "those thay cho danh từ số nhiều the streets.", "→ those of the new town.", "Đường phố ở khu phố cổ hẹp hơn đường phố ở khu phố mới."),
 fix("They worked all night and [final] finished the costumes at six o'clock.", "finally", "Bổ nghĩa cho động từ dùng trạng từ.", "finished → finally.", "Họ làm suốt đêm và cuối cùng hoàn thành trang phục lúc sáu giờ."),
 fix("Mrs Lan, along with her three sons, [are] opening a noodle shop.", "is", "along with không làm thay đổi số của chủ ngữ.", "Mrs Lan (số ít) → is.", "Bà Lan cùng ba con trai sắp mở quán phở."),
 fix("[All] the fruits I have ever tasted, mango is the sweetest.", "Of all|Among all|Out of all", "Of all the + danh từ …, … so sánh nhất.", "→ Of all the fruits.", "Trong tất cả các loại quả tôi từng nếm, xoài là ngọt nhất."),
 fix("My cousin is used to [get] up at four to go to the fish market.", "getting", "be used to + V-ing: quen với.", "→ getting.", "Anh họ tôi quen dậy lúc bốn giờ để đi chợ cá."),
], """• those of. • Trạng từ bổ nghĩa cho động từ. • along with: chia theo chủ ngữ đầu. • Of all the …. • be used to V-ing.""")

preps = ([
 pp("It's hard to concentrate ___ my homework when the television is on.", "on|upon", "concentrate on: tập trung vào.", "concentrate đi với on.", "Thật khó tập trung làm bài tập khi ti vi đang bật."),
 pp("Thieves broke ___ the museum last night and took three gold coins.", "into", "break into: đột nhập vào.", "→ broke into.", "Đêm qua kẻ trộm đột nhập vào bảo tàng và lấy đi ba đồng tiền vàng."),
 pp("The old clock has been in the possession ___ my family for a century.", "of", "in the possession of: thuộc sở hữu của.", "Cụm cố định → of.", "Chiếc đồng hồ cổ thuộc sở hữu của gia đình tôi đã một thế kỉ."),
 pp("Teenagers are often preoccupied ___ the way they look.", "with|by", "preoccupied with: bận tâm về.", "preoccupied đi với with.", "Thanh thiếu niên thường bận tâm về ngoại hình của mình."),
 pp("I'm sorry, we have sold ___ of batteries. Try the shop across the road.", "out", "sell out of: bán hết.", "→ sold out of.", "Xin lỗi, chúng tôi bán hết pin rồi. Anh thử cửa hàng bên kia đường xem."),
], """• concentrate on; break into: đột nhập; in the possession of; preoccupied with; sell out of: bán hết.""")

cl = ("Đọc bài về chiếc máy bơm nước chạy bằng xe đạp và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Not every useful machine is new or expensive. In a dry village in the hills, water used to be carried up from the river {1} hand. It took the women four hours a day. A big electric pump was given to the village once, but it soon broke {2}, and nobody could afford to repair it.

Then a mechanic called Tomas had a better idea. He took the back wheel {3} an old bicycle and joined it to a simple pump. Anyone who can ride a bike can use it: twenty minutes of pedalling {4} the tank for a whole family. {5} it has no engine, it needs no petrol, and every part can be bought in the local market.

The machine has now been copied in more than thirty villages. "People think that poor places need the {6} technology," says Tomas. "I don't agree. They need technology that they can look after {7}." His next plan is a washing machine that works in the same {8}. His mother, he says, has already asked for the first one.""",
[
 ("by|with|on|in", "by hand: bằng tay, bằng sức người.", "Cụm cố định → by hand.", ("with cần mạo từ/sở hữu: with their hands.", "on hand: có sẵn.", "in hand: đang giải quyết.")),
 ("down|up|off|out", "break down: (máy móc) hỏng.", "Không ai có tiền sửa → broke down.", ("break up: tan rã.", "break off: gãy rời, ngừng nói.", "break out: bùng phát.")),
 ("off|away|over|up", "take A off B: tháo A khỏi B.", "Tháo bánh sau khỏi xe đạp cũ → off.", ("take away cần from.", "take over: tiếp quản.", "take up: bắt đầu làm.")),
 ("fills|completes|pours|holds", "fill: làm đầy.", "Đạp hai mươi phút làm đầy bể → fills.", ("complete: hoàn thành.", "pour: rót, tân ngữ là nước chứ không phải bể.", "hold: chứa được.")),
 ("Since|Although|Unless|Until", "Since = because: vì.", "Vì không có động cơ nên không cần xăng → Since.", ("Although: mặc dù, sai nghĩa.", "Unless: trừ khi.", "Until: cho tới khi.")),
 ("latest|last|later|late", "the latest technology: công nghệ mới nhất.", "→ latest.", ("last: cuối cùng.", "later: sau đó.", "late: muộn.")),
 ("themselves|them|theirs|itself", "Đại từ phản thân nhấn mạnh: tự mình.", "They … themselves.", ("them không mang nghĩa tự mình.", "theirs: cái của họ.", "Chủ ngữ là they → themselves.")),
 ("way|means|type|method of", "in the same way: theo cùng một cách.", "Cụm cố định → way.", ("Nói by the same means.", "Không nói works in the same type.", "Thừa of.")),
],
"""• by hand; break down: hỏng; take off; fill the tank; since = because; the latest technology; themselves; in the same way.""",
"""Không phải cỗ máy hữu ích nào cũng mới hay đắt tiền. {1}Ở một ngôi làng khô hạn trên đồi, trước đây nước phải gánh từ sông lên bằng tay. Việc đó lấy mất của phụ nữ bốn tiếng mỗi ngày. {2}Có lần làng được tặng một chiếc máy bơm điện lớn, nhưng nó sớm bị hỏng, và không ai có tiền sửa.

Rồi một thợ máy tên là Tomas nảy ra ý hay hơn. {3}Anh tháo bánh sau của một chiếc xe đạp cũ rồi nối vào một máy bơm đơn giản. {4}Ai biết đi xe đạp đều dùng được: đạp hai mươi phút là đầy bể nước cho cả gia đình. {5}Vì không có động cơ, nó không cần xăng, và mọi bộ phận đều mua được ở chợ địa phương.

Chiếc máy giờ đã được làm theo ở hơn ba mươi ngôi làng. {6}"Người ta nghĩ những nơi nghèo cần công nghệ mới nhất," Tomas nói. "Tôi không đồng ý. {7}Họ cần thứ công nghệ mà họ tự chăm sóc được." {8}Kế hoạch tiếp theo của anh là một chiếc máy giặt hoạt động theo cùng cách đó. Anh kể mẹ anh đã đặt chiếc đầu tiên rồi.""")

reading = ("Đọc bài về cây tre trong xây dựng và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""When the architect Vy Nguyen shows visitors around her new school library, they usually do the same thing: they look up. Forty bamboo arches rise over the reading room like the ribs of a giant fish. Then they ask the same question: "Will it last?"

It is a fair question. Bamboo is really a kind of grass, and in many villages it has always been the material of people who could not afford anything better. Untreated bamboo is eaten by insects within a few years. Vy's bamboo, however, spent two weeks under water and was then dried slowly over smoke, a method that she learned from an old basket maker. With a good roof to keep the rain away, she expects it to stand for at least forty years.

The advantages are clear. A tree needs decades before it can be cut, but bamboo is ready in about four years, and it grows again from the same root. It is light, so no heavy machines are needed. It also bends in a strong wind instead of breaking.

There are difficulties, too. No two pieces are exactly the same, so the work cannot be done by a machine, and few young builders have the skill. Vy admits that her library took longer to build than a concrete one would have taken. "But we taught eighteen local people while we were building it," she says. "Concrete would have given the village a library. Bamboo gave it a library and eighteen jobs.\"""",
[
 ask("Why do visitors ask “Will it last?”", "They are not sure that bamboo is strong enough.|They want to stay longer in the library.|They think that the library is too small.|They know that the arches are made of concrete.", "Tìm ý: It is a fair question – đoạn 2 giải thích.", "last: bền; tre xưa nay bị coi là vật liệu của người nghèo, dễ bị mọt → họ nghi ngờ độ bền.", ("last ở đây nghĩa là bền, không phải kéo dài chuyến thăm.", "Bài không nói thư viện nhỏ.", "Các vòm làm bằng tre."), "Vì sao khách hỏi “Will it last?” – Họ không chắc tre có đủ bền."),
 ask("How did Vy protect the bamboo from insects?", "She kept it in water and then dried it over smoke.|She painted it every few years.|She covered it with concrete.|She used only very young bamboo.", "Tìm ý: spent two weeks under water and was then dried slowly over smoke.", "Ngâm nước hai tuần rồi hun khói.", ("Bài không nói tới sơn.", "Bê tông chỉ dùng để so sánh.", "Bài nói tre thu hoạch được sau khoảng bốn năm, không nói dùng tre non."), "Vy bảo vệ tre khỏi côn trùng bằng cách nào? – Ngâm nước rồi hun khói cho khô."),
 ask("Which advantage of bamboo is mentioned in the text?", "It can be cut much sooner than trees.|It never needs a roof.|It is easy to cut by machine.|All the pieces are the same size.", "Tìm ý: đoạn 3.", "Cây gỗ cần hàng chục năm, tre chỉ khoảng bốn năm.", ("Cần mái tốt để che mưa.", "“the work cannot be done by a machine.”", "“No two pieces are exactly the same.”"), "Ưu điểm nào của tre được nhắc tới? – Thu hoạch sớm hơn cây gỗ nhiều."),
 ask("What does Vy say about building with bamboo?", "It took more time than concrete.|It needed heavy machines.|It was done without any local help.|It was easy to find young builders with the skill.", "Tìm ý: her library took longer to build than a concrete one would have taken.", "Lâu hơn xây bằng bê tông.", ("“no heavy machines are needed.”", "Mười tám người địa phương tham gia.", "“few young builders have the skill.”"), "Vy nói gì về việc xây bằng tre? – Tốn nhiều thời gian hơn bê tông."),
 ask("What does Vy mean in the last sentence?", "The project also gave people a skill to earn money.|The library is too expensive for the village.|The village did not need a library.|Eighteen people work in the library now.", "Suy luận: taught eighteen local people → eighteen jobs.", "Dân làng học được nghề → có việc làm.", ("Bài không nói thư viện quá đắt.", "Vy coi thư viện là điều tốt cho làng.", "Họ học nghề xây bằng tre, không phải làm việc trong thư viện."), "Câu cuối của Vy có ý gì? – Dự án còn cho người dân một nghề kiếm sống."),
], """• arch: vòm. • rib: xương sườn. • last: bền, tồn tại lâu. • decade: thập kỉ. • afford: đủ tiền mua.
Mẹo làm bài: từ quen như last có thể mang nghĩa khác; hãy thử thay nghĩa vào câu xem có hợp không.""",
"""Khi kiến trúc sư Vy Nguyễn dẫn khách đi xem thư viện mới của trường, họ thường làm cùng một việc: ngước nhìn lên. Bốn mươi vòm tre vươn trên phòng đọc như xương sườn của một con cá khổng lồ. Rồi họ hỏi cùng một câu: "Nó có bền không?"

Đó là một câu hỏi hợp lí. Tre thật ra là một loại cỏ, và ở nhiều làng nó vẫn luôn là vật liệu của những người không đủ tiền mua thứ tốt hơn. Tre không xử lí sẽ bị côn trùng ăn hết trong vài năm. Tuy nhiên, tre của Vy được ngâm nước hai tuần rồi hun khói cho khô từ từ, một phương pháp chị học từ một người đan rổ lâu năm. Với một mái nhà tốt để che mưa, chị tin nó sẽ đứng vững ít nhất bốn mươi năm.

Ưu điểm thì rõ ràng. Cây gỗ cần hàng chục năm mới chặt được, còn tre chỉ khoảng bốn năm, và nó mọc lại từ chính gốc cũ. Tre nhẹ nên không cần máy móc hạng nặng. Nó cũng uốn cong trong gió mạnh thay vì gãy.

Cũng có những khó khăn. Không có hai cây tre nào giống hệt nhau, nên không thể làm bằng máy, và ít thợ trẻ có tay nghề. Vy thừa nhận thư viện của chị mất nhiều thời gian hơn so với xây bằng bê tông. "Nhưng chúng tôi đã dạy nghề cho mười tám người dân địa phương trong lúc xây," chị nói. "Bê tông thì cho làng một thư viện. Tre cho làng một thư viện và mười tám việc làm.\"""")

op = ("Đọc bài về việc bỏ một thói quen xấu và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Last year I was drinking three or four cans of cola a day. I knew it was bad {1} me, but I couldn't stop. My dentist was not pleased. "If you go {2} like this," she said, "you will lose two teeth before you are twenty."

The first week was awful. I had headaches, and I thought {3} cola all the time. My grandmother gave me some good advice. "Don't try to fight the habit," she said. "Change it {4} another one." So every time I wanted a cola, I made a glass of cold tea with lemon {5}.

It worked, but not at once. I failed twice, and each time I started {6} from the beginning. Now I haven't had a single can {7} six months. I sleep better, and I have saved enough money {8} buy a new pair of football boots. My dentist smiled at me last week for the first time ever.""",
[
 ("for", "bad for: có hại cho.", "bad for me."),
 ("on", "go on: tiếp tục.", "If you go on like this."),
 ("about|of", "think about/of: nghĩ về.", "thought about cola."),
 ("for|into|to", "change A for B: đổi A lấy B.", "Change it for another one."),
 ("instead", "instead: thay vào đó.", "Uống trà thay cho cola → instead."),
 ("again|over|afresh|anew|right", "start again (from the beginning): bắt đầu lại.", "started again from the beginning."),
 ("for|in", "for + khoảng thời gian (hiện tại hoàn thành).", "haven't had … for six months."),
 ("to", "enough + danh từ + to V.", "enough money to buy."),
],
"""• bad for; go on: tiếp tục; think about; change A for B; instead; start again; for six months; enough money to V.""",
"""Năm ngoái, mỗi ngày tôi uống ba, bốn lon cola. {1}Tôi biết nó có hại cho mình, nhưng không dừng được. Nha sĩ của tôi không vui. {2}"Nếu cháu cứ tiếp tục thế này," cô nói, "cháu sẽ mất hai cái răng trước tuổi hai mươi."

Tuần đầu tiên thật kinh khủng. {3}Tôi bị đau đầu, và lúc nào cũng nghĩ tới cola. Bà cho tôi một lời khuyên hay. "Đừng cố chống lại thói quen," bà nói. {4}"Hãy đổi nó lấy một thói quen khác." {5}Vì vậy mỗi lần thèm cola, tôi pha một cốc trà chanh lạnh thay vào đó.

Cách đó có hiệu quả, nhưng không phải ngay lập tức. {6}Tôi thất bại hai lần, và lần nào cũng bắt đầu lại từ đầu. {7}Giờ thì đã sáu tháng tôi không uống lon nào. {8}Tôi ngủ ngon hơn, và đã để dành đủ tiền mua một đôi giày đá bóng mới. Tuần trước, lần đầu tiên nha sĩ mỉm cười với tôi.""")

rws = ([
 re_("If I were you, I would take the earlier train. → I advise ___ the earlier train.", ["you to take", "you to catch", "taking", "catching", "that you take", "that you should take", "that you catch"], "advise somebody to V: khuyên ai làm gì.", "If I were you → I advise you to take.", "Tôi khuyên bạn nên đi chuyến tàu sớm hơn."),
 re_("The heavy snow meant that we couldn't leave the hotel. → The heavy snow prevented ___ the hotel.", ["us from leaving", "us leaving", "our leaving"], "prevent somebody from + V-ing.", "→ us from leaving.", "Tuyết rơi dày khiến chúng tôi không thể rời khách sạn."),
 re_("No one in my class runs faster than Thuy. → Thuy runs ___ my class.", ["the fastest in", "fastest in", "faster than anyone else in", "faster than anybody else in", "faster than everyone else in", "faster than everybody else in", "faster than any other student in", "faster than all the other students in"], "So sánh nhất: the fastest in; hoặc faster than anyone else in.", "→ the fastest in.", "Thủy chạy nhanh nhất lớp tôi."),
 re_("I only understood the joke when my friend explained it. → It was only when my friend explained the joke ___ it.", ["that I understood", "that I could understand"], "It was only when … that …: chỉ đến khi … mới.", "→ that I understood.", "Chỉ đến khi bạn tôi giải thích tôi mới hiểu câu đùa."),
 re_("I wasn't surprised when I heard that Son had won. → It came as ___ hear that Son had won.", ["no surprise to me to", "no surprise to"], "It came as no surprise (to somebody) to V: không có gì ngạc nhiên.", "→ no surprise to me to.", "Tôi không ngạc nhiên khi nghe tin Sơn thắng."),
 re_("Every time I visited her, she was painting. → I never visited ___ painting.", ["her without finding her", "her without seeing her", "her but she was", "her when she wasn't", "her when she was not"], "never … without + V-ing: hễ … là lại.", "Every time … → never … without finding her painting.", "Lần nào tôi tới thăm, bà cũng đang vẽ."),
], """• advise somebody to V. • prevent somebody from V-ing. • the fastest in. • It was only when … that …. • It came as no surprise to me to V. • never … without V-ing: hễ … là.""")

kws = ([
 key("Most people think that chess is a difficult game. (CONSIDERED) → Chess is ___ a difficult game by most people.", ["considered", "considered to be"], "be considered (to be): được coi là.", "→ considered to be.", "Hầu hết mọi người coi cờ vua là một trò chơi khó."),
 key("The little boy started crying when he saw his broken toy. (TEARS) → The little boy ___ when he saw his broken toy.", ["burst into tears", "broke into tears", "broke down in tears", "was in tears"], "burst into tears: òa khóc.", "started crying → burst into tears.", "Cậu bé òa khóc khi thấy món đồ chơi bị vỡ."),
 key("Getting up at five is strange for me. (USED) → I ___ up at five.", ["am not used to getting", "'m not used to getting", "am not yet used to getting"], "be used to + V-ing: quen với.", "strange → am not used to getting.", "Tôi không quen dậy lúc năm giờ."),
 key("Loc often invents stories to make us laugh. (MAKES) → Loc often ___ to make us laugh.", ["makes up stories", "makes stories up"], "make up: bịa ra, nghĩ ra.", "invents → makes up.", "Lộc hay bịa chuyện để chọc chúng tôi cười."),
 key("I don't mind whether we eat inside or outside. (DIFFERENCE) → It ___ to me whether we eat inside or outside.", ["makes no difference", "doesn't make any difference", "does not make any difference", "doesn't make much difference", "does not make much difference", "doesn't make a difference", "does not make a difference"], "make no difference to somebody: không quan trọng với ai.", "don't mind → makes no difference.", "Với tôi, ăn trong nhà hay ngoài trời đều như nhau."),
], """• be considered (to be). • burst into tears: òa khóc. • be used to V-ing. • make up stories: bịa chuyện. • make no difference to.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe bố và Jenny nói chuyện về hóa đơn tiền nước. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Dad: Jenny, can you come here for a moment? The water bill has just arrived.
Jenny: Is it bad?
Dad: It's twice as much as last month. I thought there was a hole in one of the pipes, so I checked them all. They're fine.
Jenny: Maybe it's the washing machine.
Dad: I don't think so. How long do you spend in the shower?
Jenny: Not long. About ten minutes.
Dad: I looked at the clock this morning. You went in at seven and came out at half past.
Jenny: Really? I listen to music in there, so I don't notice the time.
Dad: Your grandfather washed in a bowl when he was a boy. He carried the water from a well.
Jenny: You tell me that every month, Dad! OK, I have an idea. I'll listen to just two songs. When they finish, I'll get out.
Dad: That sounds fair. And I'll stop washing the car every weekend. Once a month is enough.
Jenny: What about the garden? You water it even when it rains.
Dad: Hmm. You're right. We could keep the rain in a big barrel and use that for the flowers.
Jenny: Good! And if the next bill is lower, can we go out for pizza?
Dad: If it's lower, I'll make you one myself.""",
[
 lq("What did Dad think at first?", "A pipe was broken.|The bill was for another house.|Somebody was stealing water.|The clock was wrong.", "“I thought there was a hole in one of the pipes.”", ("Bài không nói hóa đơn nhầm nhà.", "Bài không nhắc tới việc lấy trộm nước.", "Đồng hồ giúp bố biết Jenny tắm bao lâu."), "Lúc đầu bố nghĩ gì? – Một đường ống bị hỏng."),
 lq("How long was Jenny in the shower this morning?", "Thirty minutes|Ten minutes|Seven minutes|Two minutes", "“You went in at seven and came out at half past.” → ba mươi phút.", ("Đó là thời gian Jenny tưởng.", "Bảy là giờ bạn ấy vào tắm.", "Hai là số bài hát."), "Sáng nay Jenny tắm bao lâu? – Ba mươi phút."),
 lq("What will Jenny do to save water?", "Leave the shower after two songs|Wash in a bowl|Stop listening to music|Have a shower once a week", "“I'll listen to just two songs. When they finish, I'll get out.”", ("Rửa bằng chậu là chuyện của ông.", "Bạn ấy vẫn nghe nhạc, nhưng chỉ hai bài.", "Bài không nói vậy."), "Jenny sẽ làm gì để tiết kiệm nước? – Ra khỏi phòng tắm sau hai bài hát."),
 lq("What does Jenny say about her father?", "He wastes water in the garden.|He never washes the car.|He sings in the shower.|He forgets to pay the bill.", "“You water it even when it rains.”", ("Bố rửa xe mỗi cuối tuần.", "Bài không nói bố hát.", "Bài không nói bố quên trả tiền."), "Jenny nói gì về bố? – Bố lãng phí nước tưới vườn."),
 lq("What will happen if the next bill is lower?", "Dad will cook a pizza.|They will eat at a restaurant.|Dad will buy a new car.|Jenny will get some money.", "“If it's lower, I'll make you one myself.” one = a pizza.", ("Jenny muốn đi ăn ngoài, nhưng bố nói sẽ tự làm.", "Bài không nói mua xe.", "Bài không nhắc tới tiền thưởng."), "Nếu hóa đơn sau thấp hơn thì sao? – Bố sẽ làm bánh pizza."),
], """• bill: hóa đơn. • pipe: ống nước. • well: giếng. • barrel: thùng lớn. • twice as much as: gấp đôi.
Mẹo làm bài: câu hỏi How long có khi phải tính: in at seven, out at half past → thirty minutes.""")

lb = ("Nghe và điền từ", "Em sẽ nghe thông báo về một cuộc thi viết truyện ngắn trên đài. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Presenter: And now, some news for our young writers. The City Library is holding a short story competition.
Presenter: It is open to anyone between twelve and sixteen years old.
Presenter: Last year, the stories were about animals. This year, you have to write about a journey. It can be a real one, or one that you have made up.
Presenter: Your story must not be longer than eight hundred words. The judges will stop reading after that!
Presenter: Please type it. We can't accept stories written by hand, because last year some of them were impossible to read.
Presenter: Send your story to the library by email before the thirtieth of April. The winners will hear from us in May.
Presenter: Now, the prizes. The first prize is a new laptop. Second and third prizes are boxes of books.
Presenter: And that's not all. The ten best stories will be read on this radio station by a famous actor.
Presenter: You may send only one story each, so choose your best one. If you have any questions, talk to any of the librarians. Good luck!""",
[
 ln("Age of the writers: twelve to ___", "16|sixteen", "“between twelve and sixteen years old.”", "Tuổi người dự thi: mười hai đến 16."),
 ln("Subject this year: a ___", "journey", "“This year, you have to write about a journey.” Động vật là chủ đề năm ngoái.", "Chủ đề năm nay: một chuyến đi."),
 ln("Longest story allowed: ___ words", "800|eight hundred", "“must not be longer than eight hundred words.”", "Độ dài tối đa: 800 từ."),
 ln("Send the story by ___.", "email|e-mail", "“Send your story to the library by email.”", "Gửi truyện qua thư điện tử."),
 ln("First prize: a ___", "laptop", "“The first prize is a new laptop.”", "Giải nhất: một máy tính xách tay."),
 ln("The best stories will be read by an ___.", "actor", "“will be read on this radio station by a famous actor.”", "Những truyện hay nhất sẽ được một diễn viên đọc."),
], """• judge: giám khảo. • by hand: viết tay. • make up: bịa ra, tưởng tượng ra. • librarian: thủ thư.
Mẹo làm bài: Last year …, This year … – chỉ ghi thông tin của năm nay.""")

build(25, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
