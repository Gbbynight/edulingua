from kit9 import *

mcq = ([
 mc(G, "You ___ so much food. There are only four of us!", "needn't have cooked|mustn't have cooked|can't have cooked|didn't need cook", "needn't have + V3: đáng lẽ không cần làm (nhưng đã làm).", "Đã nấu quá nhiều, thật ra không cần → needn't have cooked.", ("Không dùng mustn't have với nghĩa này.", "can't have cooked: chắc chắn đã không nấu, trái thực tế.", "Thiếu to: didn't need to cook."), "Đáng lẽ cậu không cần nấu nhiều thế. Chúng ta chỉ có bốn người thôi mà!"),
 mc(G, "___ snow before, the children ran outside in their pyjamas.", "Never having seen|Not to see|Never seeing|Having never been seen", "Rút gọn mệnh đề: Never having + V3 (việc xảy ra trước).", "Trước đó chưa từng thấy tuyết → Never having seen.", ("Not to see chỉ mục đích.", "before cho biết việc xảy ra trước nên cần having + V3.", "Mang nghĩa bị động: chưa từng bị nhìn thấy."), "Chưa từng thấy tuyết, lũ trẻ mặc nguyên đồ ngủ chạy ra ngoài."),
 mc(G, "The view from here is amazing. I wish we ___ a camera with us now.", "had|have|will have|would have", "wish + quá khứ đơn: ước trái với hiện tại.", "now → had.", ("Sau wish không dùng hiện tại đơn.", "Sau wish không dùng will.", "would have với have chỉ trạng thái sở hữu không dùng sau wish cùng chủ ngữ."), "Cảnh nhìn từ đây thật tuyệt. Giá mà bây giờ chúng tôi có máy ảnh."),
 mc(G, "___ hard the exercise is, Tuan never asks for the answer.", "However|Although|Whatever|Despite", "However + tính từ + S + V: dù … đến đâu.", "hard là tính từ đứng ngay sau → However.", ("Although hard the exercise is: sai trật tự.", "Whatever + danh từ.", "Despite + danh từ/V-ing."), "Dù bài tập khó đến đâu, Tuấn cũng không bao giờ hỏi đáp án."),
 mc(G, "Fifty thousand dong ___ enough for a good lunch in this village.", "is|are|were|have been", "Số tiền, khoảng cách, thời gian coi như một khối: động từ số ít.", "→ is.", ("Không chia số nhiều cho một số tiền.", "Không chia số nhiều cho một số tiền.", "Không chia số nhiều cho một số tiền."), "Năm mươi nghìn đồng là đủ cho một bữa trưa ngon ở làng này."),
 mc(G, "___ the help of our neighbours, we would have lost everything in the flood.", "But for|Thanks to|Because of|In spite of", "But for + danh từ, S + would have + V3: nếu không có.", "Nghĩa: nếu không có hàng xóm giúp → But for.", ("Thanks to: nhờ có, trái nghĩa với vế sau.", "Because of: bởi vì.", "In spite of: mặc dù."), "Nếu không có hàng xóm giúp đỡ, chúng tôi đã mất hết mọi thứ trong trận lụt."),
 mc(V, "Good teachers never lose ___ of the fact that every child is different.", "sight|view|look|eye", "lose sight of: quên mất, không để ý tới.", "Cụm cố định → sight.", ("Không nói lose view of theo nghĩa này.", "Không nói lose look of.", "Không nói lose eye of."), "Giáo viên giỏi không bao giờ quên rằng mỗi đứa trẻ mỗi khác."),
 mc(V, "She is a ___ writer: she has already published thirty novels.", "prolific|plentiful|fertile|wealthy", "prolific: viết nhiều, sáng tác nhiều.", "Ba mươi tiểu thuyết → prolific.", ("plentiful: dồi dào (đồ vật).", "fertile: màu mỡ (đất).", "wealthy: giàu có, không suy ra từ câu."), "Bà ấy là nhà văn viết rất khỏe: bà đã xuất bản ba mươi cuốn tiểu thuyết.", ["prolific|prəˈlɪfɪk|sáng tác nhiều"]),
 mc(V, "Because so few children have had the injection, the whole village is at ___ from the disease.", "risk|threat|harm|fear", "at risk from/of: có nguy cơ bị.", "Cụm cố định → at risk.", ("Nói under threat, không nói at threat.", "Không nói at harm.", "Không nói at fear."), "Vì quá ít trẻ được tiêm, cả làng có nguy cơ mắc bệnh."),
 mc(V, "We keep some ___ chairs behind the door and take them out when guests come.", "folding|bending|turning|rolling", "folding chair: ghế gấp.", "Cất sau cửa → ghế gấp.", ("bend: uốn cong.", "turn: xoay.", "roll: lăn."), "Chúng tôi để mấy chiếc ghế gấp sau cửa và lấy ra khi có khách."),
 mc(V, "This type of bus first came into ___ in the 1950s.", "use|work|practice|life", "come into use: bắt đầu được sử dụng.", "Cụm cố định → use.", ("Không nói come into work theo nghĩa này.", "Nói put into practice, không nói come into practice cho xe cộ.", "come to life: sống động lên."), "Loại xe buýt này bắt đầu được sử dụng vào thập niên 1950."),
 mc(C, "“That was the best concert we've ever been to!” – “___ I wish it had lasted longer.”", "You can say that again!|Say it again, please.|I'm afraid not.|Not at all.", "You can say that again!: đồng ý hoàn toàn.", "Câu sau cho thấy người nói rất thích → đồng ý.", ("Đề nghị người kia nhắc lại.", "Lời phủ định lịch sự, trái với câu sau.", "Đáp lời cảm ơn hoặc phủ định."), "“Đó là buổi hòa nhạc hay nhất chúng mình từng xem!” – “Chuẩn luôn! Ước gì nó dài hơn.”"),
], """• needn't have V3. • Never having V3. • wish + quá khứ đơn. • However + adj + S + V. • Số tiền + động từ số ít. • But for + N. • lose sight of; prolific; at risk; come into use. • You can say that again!: hoàn toàn đồng ý.""")

wfs = ([
 fw("We are still waiting to hear the ___ of the meeting between the two schools. (COME)", "outcome", "come → outcome: kết quả.", "Giữa the và of cần danh từ → outcome.", "Chúng tôi vẫn đang chờ kết quả cuộc họp giữa hai trường.", ["outcome|ˈaʊtkʌm|kết quả"]),
 fw("The picnic went ___ wrong: it rained, the food was lost and the car broke down. (DISASTER)", "disastrously", "disaster → disastrous → disastrously: một cách thảm hại.", "Bổ nghĩa cho wrong → trạng từ (chú ý bỏ e: disastr-).", "Buổi dã ngoại hỏng bét: trời mưa, đồ ăn thất lạc và xe thì hỏng.", ["disastrously|dɪˈzɑːstrəsli|một cách thảm hại"]),
 fw("There are few ___ beaches left on this coast; most are covered in plastic. (POLLUTE)", "unpolluted", "pollute → polluted → unpolluted: không bị ô nhiễm.", "Phần lớn đầy rác nhựa → ít bãi biển còn sạch.", "Bờ biển này còn ít bãi không bị ô nhiễm; phần lớn đầy rác nhựa.", ["unpolluted|ˌʌnpəˈluːtɪd|không bị ô nhiễm"]),
 fw("Girls ___ boys in our chess club by three to one. (NUMBER)", "outnumber", "number → outnumber: đông hơn.", "Vị trí động từ, chủ ngữ số nhiều → outnumber.", "Ở câu lạc bộ cờ của chúng tôi, số bạn nữ đông gấp ba lần bạn nam.", ["outnumber|ˌaʊtˈnʌmbə|đông hơn"]),
 fw("The new lift has improved the ___ of the library for people in wheelchairs. (ACCESS)", "accessibility", "access → accessible → accessibility: khả năng tiếp cận.", "Giữa the và of cần danh từ → accessibility.", "Thang máy mới giúp người đi xe lăn vào thư viện dễ dàng hơn.", ["accessibility|əkˌsesəˈbɪləti|khả năng tiếp cận"]),
 fw("There was a ___ about the time, so half of the guests arrived an hour late. (UNDERSTAND)", "misunderstanding", "understand → misunderstand → misunderstanding: sự hiểu lầm.", "Sau a cần danh từ; khách đến trễ vì hiểu lầm.", "Có sự hiểu lầm về giờ giấc, nên một nửa số khách đến trễ một tiếng.", ["misunderstanding|ˌmɪsʌndəˈstændɪŋ|sự hiểu lầm"]),
 fw("The workers complained about job ___: nobody knew who would lose their job next. (SECURE)", "insecurity", "secure → security → insecurity: sự bấp bênh.", "Không ai biết ai sẽ mất việc → insecurity.", "Công nhân than phiền về công việc bấp bênh: không ai biết ai sẽ mất việc tiếp theo.", ["insecurity|ˌɪnsɪˈkjʊərəti|sự bấp bênh"]),
 fw("Our coach always speaks ___ before a match, even when she is worried. (CONFIDENCE)", "confidently", "confidence → confident → confidently: một cách tự tin.", "Bổ nghĩa cho speaks → trạng từ.", "Huấn luyện viên luôn nói đầy tự tin trước trận đấu, kể cả khi cô lo lắng.", ["confidently|ˈkɒnfɪdəntli|một cách tự tin"]),
], """• Tiền tố out-: outcome (kết quả), outnumber (đông hơn). • mis-: misunderstanding. • Trạng từ: disastrously, confidently. • Danh từ: accessibility, insecurity. • unpolluted.""")

errors = ([
 fix("Small drones will soon be used to [delivering] letters to the islands.", "deliver", "be used to V: được dùng để làm gì (khác be used to V-ing: quen với).", "Máy bay được dùng để đưa thư → to deliver.", "Chẳng bao lâu nữa máy bay không người lái cỡ nhỏ sẽ được dùng để đưa thư ra các đảo."),
 fix("My grandmother has difficulty [to read] small letters.", "reading|in reading", "have difficulty (in) + V-ing.", "→ reading.", "Bà tôi gặp khó khăn khi đọc chữ nhỏ."),
 fix("One of the oldest trees in the park [were] cut down yesterday.", "was", "One of + danh từ số nhiều + động từ số ít.", "Chủ ngữ là One → was.", "Một trong những cái cây lâu đời nhất công viên đã bị chặt hôm qua."),
 fix("[The most] of the students in my class walk to school.", "Most", "most of the + danh từ: phần lớn; không có the trước most.", "→ Most of the students.", "Phần lớn học sinh lớp tôi đi bộ tới trường."),
 fix("The new road is much [safe] than the old one, especially at night.", "safer", "So sánh hơn của tính từ ngắn: safer than.", "than → safer.", "Con đường mới an toàn hơn đường cũ nhiều, nhất là vào ban đêm."),
], """• be used to V (được dùng để) khác be used to V-ing (quen với). • have difficulty V-ing. • One of … + động từ số ít. • most of the. • safer than.""")

preps = ([
 pp("You look pale. Why don't you lie ___ for half an hour?", "down", "lie down: nằm nghỉ.", "→ lie down.", "Trông bạn xanh xao quá. Sao bạn không nằm nghỉ nửa tiếng?"),
 pp("The price of rice has gone up ___ exactly ten per cent since January.", "by", "go up by + mức tăng.", "Mức chênh lệch → by.", "Giá gạo đã tăng đúng mười phần trăm từ tháng Giêng."),
 pp("What was the cause ___ the fire at the paper factory?", "of", "the cause of: nguyên nhân của.", "cause đi với of (reason đi với for).", "Nguyên nhân vụ cháy ở nhà máy giấy là gì?"),
 pp("The quiet boy at the back of the class turned ___ to be a brilliant singer.", "out", "turn out to be: hóa ra là.", "→ turned out to be.", "Cậu bé ít nói ngồi cuối lớp hóa ra là một ca sĩ xuất sắc."),
 pp("I'm not very keen ___ swimming in cold water.", "on", "keen on: thích.", "keen đi với on.", "Tôi không thích bơi trong nước lạnh lắm."),
], """• lie down; go up by; the cause of; turn out to be: hóa ra; keen on.""")

cl = ("Đọc bài về tái chế thủy tinh và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""The green bottle that you throw away today may be back on a shop shelf in a few weeks. Unlike paper, {1} becomes weaker every time it is recycled, glass can be melted and shaped again and again {2} losing its quality.

The process is simple. Used bottles are collected, washed and {3} into small pieces. These are mixed {4} sand and heated until they become liquid. Because old glass melts at a lower temperature than sand, the factory {5} less energy, and less smoke goes into the air.

So why does so much glass still {6} up under the ground? One reason is that it is heavy, so carrying it over long distances {7} a lot of money. Another reason is us. One broken cup in the wrong bin can spoil a whole load, since cups are made of a different material. If everybody took a few seconds to {8} their rubbish properly, far more bottles would get a second life.""",
[
 ("which|that|who|what", "Mệnh đề quan hệ không xác định (sau dấu phẩy) chỉ vật: which.", "paper, which becomes weaker ….", ("that không dùng sau dấu phẩy.", "who chỉ người.", "what không làm đại từ quan hệ sau danh từ.")),
 ("without|instead|except|despite", "without + V-ing: mà không.", "Nấu lại nhiều lần mà không giảm chất lượng → without.", ("instead cần of.", "except: ngoại trừ, sai nghĩa.", "despite: mặc dù, sai nghĩa.")),
 ("broken|cut off|made|put", "break into pieces: đập vỡ thành mảnh.", "Chai được đập vụn → broken into small pieces.", ("cut off: cắt rời ra.", "made into: làm thành (sản phẩm), không nói về mảnh vụn.", "put into: bỏ vào.")),
 ("with|to|by|of", "mix A with B: trộn A với B.", "mixed with sand.", ("Không nói mix to.", "by sand nghĩa là do cát trộn.", "Không nói mixed of.")),
 ("uses|takes|does|makes", "use energy: dùng năng lượng.", "Dùng ít năng lượng hơn → uses.", ("take energy: tiêu hao sức; chủ ngữ phải là công việc (it takes energy to …).", "Không nói do energy.", "make energy: tạo ra năng lượng, ngược nghĩa.")),
 ("end|give|hold|bring", "end up: rốt cuộc nằm ở đâu.", "Rốt cuộc bị chôn dưới đất → end up.", ("give up: từ bỏ.", "hold up: làm chậm trễ.", "bring up: nuôi dạy, nêu ra.")),
 ("costs|spends|pays|charges", "cost: tốn (chủ ngữ là việc, vật).", "carrying it … costs a lot of money.", ("spend: chủ ngữ là người.", "pay: chủ ngữ là người.", "charge: tính phí, chủ ngữ là người, công ty.")),
 ("sort|choose|mend|count", "sort rubbish: phân loại rác.", "Phân loại rác đúng cách → sort.", ("choose: chọn.", "mend: sửa.", "count: đếm.")),
],
"""• which sau dấu phẩy; without V-ing; break into pieces; mix with; end up: rốt cuộc; cost (vật) khác spend, pay (người); sort rubbish: phân loại rác.""",
"""Chiếc chai xanh bạn vứt hôm nay có thể quay lại kệ cửa hàng sau vài tuần. {1}{2}Khác với giấy, thứ yếu đi sau mỗi lần tái chế, thủy tinh có thể được nấu chảy và tạo hình lại nhiều lần mà không giảm chất lượng.

Quy trình rất đơn giản. {3}Chai đã dùng được thu gom, rửa sạch và đập thành những mảnh nhỏ. {4}Chúng được trộn với cát và nung cho tới khi thành chất lỏng. {5}Vì thủy tinh cũ nóng chảy ở nhiệt độ thấp hơn cát, nhà máy dùng ít năng lượng hơn, và khói thải vào không khí cũng ít hơn.

{6}Vậy tại sao vẫn có nhiều thủy tinh rốt cuộc nằm dưới lòng đất đến thế? {7}Một lí do là nó nặng, nên chở đi xa tốn rất nhiều tiền. Lí do khác chính là chúng ta. Một chiếc cốc vỡ bỏ nhầm thùng có thể làm hỏng cả một xe hàng, vì cốc làm bằng chất liệu khác. {8}Nếu ai cũng dành vài giây phân loại rác đúng cách, sẽ có nhiều chai lọ hơn hẳn được sống lần thứ hai.""")

reading = ("Đọc bài về loài bạch tuộc và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""An octopus has three hearts, blue blood and no bones at all. Because its body is so soft, a large one can squeeze through a hole not much bigger than its own eye. This is useful in the sea, where almost everything seems to want to eat it.

Hiding is its first defence. Tiny bags of colour under its skin open and close in less than a second, so an octopus lying on brown sand can turn as brown as the sand. It can even make its skin rough, like the rock beside it. If a hungry fish finds it in spite of all this, the octopus shoots out a cloud of dark ink and swims away while its enemy is confused.

Scientists are even more interested in its mind. Octopuses in aquariums have learned to open jars from the inside. Some seem to recognise the people who look after them, and there are stories of animals that squirt water at a keeper they dislike. Strangely, more than half of an octopus's nerve cells are not in its head but in its arms, so each arm can partly "think" for itself.

With such gifts, why don't octopuses rule the sea? The answer may be time. Most kinds live for only one or two years. The mother guards her eggs without eating and usually dies soon after they open. A young octopus therefore has no parent to teach it anything. Everything it knows, it must discover alone, and then the knowledge dies with it.""",
[
 ask("Why can a large octopus get through a tiny hole?", "It has no bones.|It has three hearts.|It has blue blood.|It has small eyes.", "Tìm ý: Because its body is so soft.", "“no bones at all … Because its body is so soft” → không có xương.", ("Ba quả tim không liên quan đến việc chui qua lỗ.", "Màu máu không liên quan.", "Con mắt chỉ dùng để so sánh kích thước cái lỗ."), "Vì sao một con bạch tuộc lớn chui qua được cái lỗ nhỏ xíu? – Vì nó không có xương."),
 ask("When does an octopus use its ink?", "When hiding has not worked|When it wants to change colour|When it is looking for food|When it sleeps on the sand", "Tìm ý: If a hungry fish finds it in spite of all this.", "Bị phát hiện dù đã ẩn nấp → phun mực.", ("Đổi màu nhờ các túi màu dưới da, không phải mực.", "Bài nói cá tìm ăn bạch tuộc, không nói bạch tuộc phun mực để kiếm ăn.", "Bài không nói tới lúc ngủ."), "Bạch tuộc dùng mực khi nào? – Khi việc ẩn nấp không có tác dụng."),
 ask("What does the writer find strange about the nerve cells of an octopus?", "Most of them are in its arms.|There are very few of them.|They are all in its head.|They change colour quickly.", "Tìm ý: Strangely, ….", "“more than half … are not in its head but in its arms.”", ("Bài không nói số tế bào ít.", "Trái với bài: not in its head.", "Các túi màu dưới da mới đổi màu."), "Người viết thấy điều gì lạ ở tế bào thần kinh của bạch tuộc? – Phần lớn nằm ở các xúc tu."),
 ask("The word “gifts” in the last paragraph is closest in meaning to ___.", "natural abilities|presents|kinds of food|babies", "Đoán nghĩa theo ngữ cảnh: những khả năng vừa kể ở đoạn trước.", "Các khả năng đặc biệt của bạch tuộc → natural abilities.", ("Nghĩa thường gặp của gift, không hợp ở đây.", "Bài không nói tới thức ăn ở chỗ này.", "Bạch tuộc con được nhắc ở phía sau, không phải nghĩa của gifts."), "Từ gifts ở đoạn cuối gần nghĩa nhất với: khả năng bẩm sinh."),
 ask("According to the last paragraph, what stops octopuses from doing better?", "They cannot pass on what they learn.|They are too lazy to learn.|They refuse to guard their eggs.|They live too far from one another.", "Suy luận từ đoạn cuối: no parent to teach it … the knowledge dies with it.", "Sống ngắn, không có mẹ dạy → không truyền lại được hiểu biết.", ("Bài nói chúng học rất giỏi.", "“The mother guards her eggs without eating.”", "Bài không nói tới khoảng cách."), "Theo đoạn cuối, điều gì khiến bạch tuộc không tiến xa hơn? – Chúng không truyền lại được những gì đã học."),
], """• squeeze through: lách qua. • in spite of all this: bất chấp tất cả. • nerve cell: tế bào thần kinh. • guard: canh giữ.
Mẹo làm bài: câu hỏi từ vựng phải dựa vào ngữ cảnh, đừng chọn ngay nghĩa quen thuộc nhất.""",
"""Bạch tuộc có ba trái tim, máu màu xanh và hoàn toàn không có xương. Vì cơ thể rất mềm, một con lớn có thể lách qua cái lỗ chỉ to hơn mắt nó một chút. Điều này rất có ích ở biển, nơi gần như con gì cũng muốn ăn thịt nó.

Ẩn nấp là cách tự vệ đầu tiên. Những túi màu li ti dưới da mở ra rồi đóng lại trong chưa đầy một giây, nên con bạch tuộc nằm trên cát nâu có thể chuyển sang nâu y như cát. Nó thậm chí làm da sần sùi như tảng đá bên cạnh. Nếu vẫn bị một con cá đói phát hiện, bạch tuộc phun ra một đám mực đen rồi bơi đi trong lúc kẻ thù còn bối rối.

Các nhà khoa học còn quan tâm hơn tới trí óc của nó. Bạch tuộc trong thủy cung đã học được cách mở lọ từ bên trong. Một số con dường như nhận ra người chăm sóc mình, và có những câu chuyện về con vật phun nước vào người trông coi mà nó không ưa. Kì lạ là hơn một nửa tế bào thần kinh của bạch tuộc không nằm ở đầu mà nằm ở các xúc tu, nên mỗi xúc tu có thể phần nào tự "suy nghĩ".

Với những khả năng như vậy, sao bạch tuộc không thống trị biển cả? Câu trả lời có lẽ là thời gian. Hầu hết các loài chỉ sống một hoặc hai năm. Con mẹ canh trứng mà không ăn gì và thường chết không lâu sau khi trứng nở. Vì vậy bạch tuộc con không có cha mẹ dạy bảo. Mọi điều nó biết, nó phải tự khám phá, rồi hiểu biết ấy mất đi cùng với nó.""")

op = ("Đọc bài về một chuyến tàu đêm và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""If you are not in a {1}, the night train is the best way to travel from Hanoi to Lao Cai. It takes about eight hours, {2} is much longer than the bus, but you can lie down, read and sleep.

A sleeping car is divided {3} small rooms. In most of them there are four beds, two on {4} side. Clean sheets are provided, and there is a little lamp above every pillow. {5} soon as the train starts, someone comes to check your ticket.

It is not perfect. The train is noisy, and if the person in the next bed snores, you may not sleep {6} all. Still, there is something special about it. You close your eyes in a crowded city and wake up {7} the mountains. As one old passenger told me, a bus takes you to a place, {8} a night train lets you dream your way there.""",
[
 ("hurry|rush", "in a hurry: vội.", "not in a hurry."),
 ("which", "Mệnh đề quan hệ bổ nghĩa cho cả ý phía trước: , which.", "It takes about eight hours, which is ….", ),
 ("into", "divide into: chia thành.", "divided into small rooms."),
 ("each|either", "on each/either side: ở mỗi bên.", "Bốn giường, mỗi bên hai → each (either)."),
 ("As", "as soon as: ngay khi.", "As soon as the train starts."),
 ("at", "not … at all: không chút nào.", "not sleep at all."),
 ("in|among|amongst|near|amid|amidst", "in the mountains: ở vùng núi.", "wake up in the mountains."),
 ("but|while|whereas|yet", "but/while: nhưng, còn (đối lập).", "Xe buýt … còn tàu đêm … → but, while."),
],
"""• in a hurry; , which (thay cho cả ý trước); divide into; on each side; as soon as; not at all; while/whereas: còn.""",
"""{1}Nếu bạn không vội, tàu đêm là cách tốt nhất để đi từ Hà Nội lên Lào Cai. {2}Chuyến đi mất khoảng tám tiếng, lâu hơn xe buýt nhiều, nhưng bạn có thể nằm, đọc sách và ngủ.

{3}Toa giường nằm được chia thành những phòng nhỏ. {4}Hầu hết có bốn giường, mỗi bên hai chiếc. Ga trải sạch được chuẩn bị sẵn, và trên mỗi chiếc gối có một ngọn đèn nhỏ. {5}Ngay khi tàu chạy, có người tới kiểm tra vé.

Nó không hoàn hảo. {6}Tàu ồn, và nếu người ở giường bên ngáy, có thể bạn sẽ chẳng ngủ được chút nào. Dù vậy, nó vẫn có gì đó thật đặc biệt. {7}Bạn nhắm mắt trong một thành phố đông đúc và thức dậy giữa vùng núi. {8}Như một hành khách lớn tuổi nói với tôi, xe buýt đưa bạn tới một nơi, còn tàu đêm cho bạn mơ suốt đường tới đó.""")

rws = ([
 re_("It's useless to argue with Quan about football. → There's no point ___ with Quan about football.", ["in arguing", "arguing"], "There's no point (in) + V-ing: chẳng ích gì.", "useless → no point in arguing.", "Tranh cãi với Quân về bóng đá chẳng ích gì."),
 re_("Grandpa can't walk well, but he still goes fishing. → Grandpa's bad leg doesn't prevent ___ fishing.", ["him from going", "him going", "him from", "his going"], "prevent somebody (from) + V-ing: ngăn ai làm gì.", "→ him from going.", "Cái chân đau không ngăn được ông đi câu."),
 re_("“It was wrong of you to open my letter,” Hoa told her brother. → Hoa criticised her brother ___ her letter.", ["for opening", "for having opened", "because he had opened", "because he opened"], "criticise somebody for + V-ing.", "→ for opening / for having opened.", "Hoa trách em trai vì đã mở thư của mình."),
 re_("If you need any help with the tent, call me. → Should ___ any help with the tent, call me.", ["you need"], "Should + S + V = If S (should) V: đảo ngữ điều kiện loại 1.", "If you need → Should you need.", "Nếu bạn cần giúp dựng lều thì gọi cho tôi."),
 re_("The news was so surprising that nobody spoke for a minute. → It was such ___ that nobody spoke for a minute.", ["surprising news"], "such + (adj) + danh từ không đếm được + that; news không có a/an.", "→ such surprising news.", "Tin đó bất ngờ đến mức cả phút trời không ai nói gì."),
 re_("My uncle is very proud of his garden. → My uncle prides himself ___.", ["on his garden", "upon his garden"], "pride oneself on = be proud of.", "→ on his garden.", "Chú tôi rất tự hào về khu vườn của mình."),
], """• There's no point (in) V-ing. • prevent somebody (from) V-ing. • criticise somebody for V-ing. • Should you need …. • such + adj + news (không đếm được). • pride oneself on.""")

kws = ([
 key("The hotel was not as good as we had expected. (COME) → The hotel didn't ___ our expectations.", ["come up to"], "come up to one's expectations: đúng như mong đợi.", "not as good as expected → didn't come up to our expectations.", "Khách sạn không được như chúng tôi mong đợi."),
 key("My aunt speaks Thai very well. (COMMAND) → My aunt has ___ Thai.", ["a good command of", "a very good command of", "an excellent command of", "a great command of", "a perfect command of", "an impressive command of", "a strong command of", "a fluent command of", "an outstanding command of"], "have a good command of: thông thạo (ngôn ngữ).", "speaks very well → has a very good command of.", "Dì tôi nói tiếng Thái rất giỏi."),
 key("I'm sure Dad discussed the trip with Mum first. (WORD) → Dad must have ___ Mum about the trip first.", ["had a word with"], "have a word with somebody about: nói chuyện với ai về.", "discussed → had a word with.", "Chắc chắn bố đã bàn với mẹ về chuyến đi trước rồi."),
 key("They discussed the plan for the new playground for hours. (TALKING) → They spent hours ___ the plan for the new playground.", ["talking over", "talking about", "talking through"], "spend time V-ing; talk over: bàn bạc kĩ.", "discussed → talking over.", "Họ dành hàng giờ bàn bạc về kế hoạch sân chơi mới."),
 key("Don't decide that he is guilty before you know the facts. (CONCLUSIONS) → Don't ___ before you know the facts.", ["jump to conclusions", "jump to any conclusions", "leap to conclusions", "draw conclusions", "draw any conclusions", "rush to conclusions", "come to conclusions", "leap to any conclusions"], "jump to conclusions: vội kết luận.", "→ jump to conclusions.", "Đừng vội kết luận khi chưa biết rõ sự việc."),
], """• come up to one's expectations. • have a good command of. • have a word with. • talk over: bàn kĩ. • jump to conclusions: vội kết luận.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe hướng dẫn viên giới thiệu một tòa lâu đài. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Guide: Welcome to Marden Castle. Before we go in, let me tell you a little about it.
Guide: Many visitors think that a king built this castle. In fact, it was built by a rich widow called Lady Alice, who wanted to protect the village from robbers.
Guide: It took her eleven years. When it was finished, she lived here for only two winters. She said that it was too cold!
Guide: Look up at the tower on the left. It leans a little, doesn't it? People say that a storm did that.
Guide: The truth is less exciting. The ground under it is soft, and the tower has been sinking slowly ever since it was built.
Guide: Inside, you'll see the great hall, the kitchen and the library. I'm afraid that the bedrooms are closed today, because a film company is using them.
Guide: You may take photographs everywhere except in the library. The light is bad for the old books.
Guide: At the end of the tour, please don't miss the garden. Lady Alice grew plants there to make medicine, and we still grow the same ones.
Guide: The tour takes an hour. After that, you can buy tea and cakes in the old stable, where the horses used to live.
Guide: Now, please mind your heads. People were shorter in those days, and so are the doors!""",
[
 lq("Why did Lady Alice build the castle?", "To keep the village safe|To please the king|To make films there|To grow plants", "“who wanted to protect the village from robbers.”", ("Bài nói vua không xây lâu đài này.", "Hãng phim chỉ mượn phòng ngủ hôm nay.", "Bà có trồng cây, nhưng đó không phải lí do xây lâu đài."), "Vì sao phu nhân Alice xây lâu đài? – Để bảo vệ ngôi làng."),
 lq("Why does the tower lean to one side?", "The ground under it is soft.|It was hit by a storm.|It was built too quickly.|Robbers damaged it.", "“The ground under it is soft, and the tower has been sinking slowly.”", ("Đó chỉ là lời đồn: “People say that a storm did that.”", "Lâu đài xây trong mười một năm.", "Bài không nói bọn cướp phá tháp."), "Vì sao tòa tháp bị nghiêng? – Nền đất bên dưới mềm."),
 lq("Which part of the castle can't the visitors see today?", "The bedrooms|The kitchen|The great hall|The garden", "“the bedrooms are closed today, because a film company is using them.”", ("Nhà bếp nằm trong chuyến tham quan.", "Đại sảnh nằm trong chuyến tham quan.", "Khu vườn ở cuối chuyến tham quan."), "Hôm nay khách không xem được phần nào? – Các phòng ngủ."),
 lq("Where are photographs not allowed?", "In the library|In the garden|In the tower|In the stable", "“You may take photographs everywhere except in the library.”", ("Chỉ thư viện mới cấm chụp ảnh.", "Chỉ thư viện mới cấm chụp ảnh.", "Chỉ thư viện mới cấm chụp ảnh."), "Không được chụp ảnh ở đâu? – Trong thư viện."),
 lq("What is the old stable used for now?", "Selling food and drink|Keeping horses|Making medicine|Showing old books", "“you can buy tea and cakes in the old stable, where the horses used to live.”", ("Trước đây mới nuôi ngựa (used to).", "Thuốc làm từ cây trong vườn.", "Sách cổ ở thư viện."), "Chuồng ngựa cũ nay dùng làm gì? – Bán đồ ăn, thức uống."),
], """• widow: góa phụ. • lean: nghiêng. • stable: chuồng ngựa. • mind your head: cẩn thận kẻo cộc đầu.
Mẹo làm bài: Many visitors think …, People say … thường mở đầu một điều KHÔNG đúng; chờ In fact, The truth is ….""")

lb = ("Nghe và điền từ", "Em sẽ nghe một bệnh nhân đăng kí ở phòng khám. Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Nurse: Good morning. Is this your first visit to our clinic?
David: Yes, it is. We moved here last month.
Nurse: Then I need a few details. What's your first name?
David: It's David.
Nurse: And what do you do, David?
David: I was a waiter in my old town, but now I'm a baker.
Nurse: Lovely. How old are you?
David: I'll be thirty next week, so I'm still twenty-nine.
Nurse: Happy birthday for next week! Now, what's the trouble?
David: It's my back. It hurts when I lift heavy boxes.
Nurse: How long have you had the pain?
David: It started about ten days ago. My wife told me to come sooner, but I was busy.
Nurse: I see. Are you taking any medicine?
David: No, but I should tell you that I can't eat eggs. They make me ill.
Nurse: Thank you, I'll write that down. The doctor can see you on Thursday at four.
David: I finish work at four. Could it be a little later?
Nurse: Five o'clock, then.""",
[
 ln("Job: ___", "baker", "“I was a waiter in my old town, but now I'm a baker.”", "Nghề nghiệp: thợ làm bánh."),
 ln("Age: ___", "29|twenty-nine|twenty nine", "“I'll be thirty next week, so I'm still twenty-nine.”", "Tuổi: 29."),
 ln("Problem: pain in his ___", "back", "“It's my back. It hurts when I lift heavy boxes.”", "Vấn đề: đau lưng."),
 ln("The pain started about ___ days ago.", "10|ten", "“It started about ten days ago.”", "Cơn đau bắt đầu khoảng 10 ngày trước."),
 ln("Food that makes him ill: ___", "eggs|egg", "“I can't eat eggs. They make me ill.”", "Món ăn khiến anh ấy bị ốm: trứng."),
 ln("Time of the appointment on Thursday: ___ o'clock", "5|five", "Bốn giờ anh ấy mới tan làm nên y tá đổi “Five o'clock, then.”", "Giờ hẹn thứ Năm: 5 giờ."),
], """• clinic: phòng khám. • details: thông tin chi tiết. • appointment: cuộc hẹn.
Mẹo làm bài: giờ hẹn thường bị đổi ở cuối đoạn hội thoại, hãy nghe tới câu cuối cùng.""")

build(21, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
