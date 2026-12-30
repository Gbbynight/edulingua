from kit9 import *

mcq = ([
 mc(G, "The music was so loud that I couldn't make myself ___.", "heard|hear|hearing|to hear", "make oneself + V3: làm cho mình được (nghe, hiểu).", "Tôi được nghe thấy → heard.", ("Thiếu nghĩa bị động.", "Sau make oneself dùng V3.", "make không đi với to V ở dạng chủ động."), "Nhạc to đến mức tôi nói mà không ai nghe thấy."),
 mc(G, "___ the bridge was closed surprised every driver in town.", "That|What|Which|It", "That + mệnh đề làm chủ ngữ: việc … (chỉ sự việc).", "Việc cây cầu bị đóng → That.", ("What làm chủ ngữ hoặc tân ngữ trong mệnh đề; ở đây mệnh đề đã đủ thành phần.", "Which không mở đầu mệnh đề danh từ với nghĩa này.", "Câu sẽ có hai động từ chính."), "Việc cây cầu bị đóng khiến mọi tài xế trong thị trấn ngạc nhiên."),
 mc(G, "Nothing was stolen from the shop, ___?", "was it|wasn't it|were they|weren't they", "Chủ ngữ nothing: câu hỏi đuôi dùng it, thể khẳng định.", "Nothing was … → was it?", ("Nothing đã mang nghĩa phủ định nên đuôi phải khẳng định.", "they dùng cho nobody, everyone.", "Sai cả đại từ lẫn thể."), "Không có gì bị lấy trộm khỏi cửa hàng, đúng không?"),
 mc(G, "I'd like you to meet the doctor ___ skill my father owes his life.", "to whose|whose|to whom|of which", "owe something to something; whose + danh từ, giới từ đưa lên trước.", "owes his life to the doctor's skill → to whose skill.", ("Thiếu giới từ to.", "Sau whom không đi thẳng danh từ skill.", "which không dùng cho người; owe đi với to."), "Tôi muốn bạn gặp vị bác sĩ mà nhờ tay nghề của ông, bố tôi được cứu sống."),
 mc(G, "My new bicycle cost almost ___ my old one.", "twice as much as|twice as many as|twice more than|as twice much as", "Số lần + as much as (tiền, không đếm được).", "cost … twice as much as.", ("many dùng cho danh từ đếm được.", "Không nói twice more than.", "Từ chỉ số lần đứng trước as."), "Chiếc xe đạp mới của tôi giá gần gấp đôi chiếc cũ."),
 mc(G, "I can't read Chinese, so I'll have my neighbour ___ this letter for me.", "translate|to translate|translating|translated", "have + người + V nguyên mẫu: nhờ ai làm gì.", "have my neighbour translate.", ("get somebody to V, còn have somebody V.", "Không nhấn mạnh quá trình.", "V3 dùng khi tân ngữ là vật."), "Tôi không đọc được tiếng Trung nên sẽ nhờ bác hàng xóm dịch giúp bức thư này."),
 mc(V, "The old map was so faded that the names of the villages were ___.", "illegible|inedible|unspoken|inaudible", "illegible: không đọc được.", "Bản đồ phai màu, tên làng không đọc nổi → illegible.", ("inedible: không ăn được.", "unspoken: không nói ra.", "inaudible: không nghe được."), "Tấm bản đồ cũ phai màu đến mức không đọc được tên các làng.", ["illegible|ɪˈledʒəbl|không đọc được"]),
 mc(V, "A large hotel group is going to ___ the small guest house by the lake.", "take over|take after|take up|take in", "take over: mua lại, tiếp quản.", "Tập đoàn mua lại nhà khách → take over.", ("take after: giống (người thân).", "take up: bắt đầu (sở thích).", "take in: lừa, hoặc hiểu."), "Một tập đoàn khách sạn lớn sắp mua lại nhà khách nhỏ bên hồ."),
 mc(V, "Military service is ___ in some countries: every young man has to do it.", "compulsory|optional|voluntary|temporary", "compulsory: bắt buộc.", "every young man has to → compulsory.", ("optional: tùy chọn.", "voluntary: tự nguyện.", "temporary: tạm thời."), "Ở một số nước, nghĩa vụ quân sự là bắt buộc: thanh niên nào cũng phải thực hiện."),
 mc(V, "The wooden classrooms ___ in beautifully with the trees around them.", "blend|get|join|come", "blend in with: hòa hợp với.", "Lớp học bằng gỗ hòa với cây cối → blend.", ("get in: vào (xe, nhà).", "join in: tham gia.", "come in: đi vào."), "Những lớp học bằng gỗ hòa hợp tuyệt đẹp với cây cối xung quanh."),
 mc(V, "My aunt rings us every Sunday evening without ___.", "fail|miss|stop|doubt", "without fail: đều đặn, không sót lần nào.", "Tối Chủ nhật nào cũng gọi → without fail.", ("Không nói without miss.", "without stop: liên tục không nghỉ, không hợp nghĩa.", "without doubt: không nghi ngờ gì."), "Dì tôi gọi điện cho chúng tôi mỗi tối Chủ nhật, không sót tuần nào."),
 mc(C, "“I'm sorry, I've spilt juice on your notebook.” – “___”", "Never mind. It's an old one.|You're welcome.|With pleasure.|The same to you.", "Đáp lại lời xin lỗi: Never mind, That's all right.", "Câu sau nói vở cũ rồi → không sao.", ("Đáp lời cảm ơn.", "Đáp lời nhờ giúp đỡ.", "Đáp lời chúc."), "“Xin lỗi, mình làm đổ nước quả lên vở của bạn rồi.” – “Không sao. Vở cũ rồi mà.”"),
], """• make oneself heard/understood. • That + mệnh đề làm chủ ngữ. • Nothing …, was it? • to whose + danh từ. • twice as much as. • have somebody V. • take over: mua lại; blend in with; without fail.""")

wfs = ([
 fw("Chi is the most ___ girl in our class; she always says exactly what she thinks. (SPEAK)", "outspoken", "speak → outspoken: thẳng thắn.", "always says exactly what she thinks → outspoken.", "Chi là bạn gái thẳng tính nhất lớp; bạn ấy luôn nói đúng điều mình nghĩ.", ["outspoken|aʊtˈspəʊkən|thẳng thắn"]),
 fw("The farmers in this valley are so ___ that they are in the fields before sunrise. (INDUSTRY)", "industrious", "industry → industrious: cần cù (khác industrial: thuộc công nghiệp).", "Ra đồng trước bình minh → cần cù.", "Nông dân ở thung lũng này cần cù đến mức ra đồng trước khi mặt trời mọc.", ["industrious|ɪnˈdʌstriəs|cần cù"]),
 fw("On his first day, Long was ___ by a kind boy who showed him around the school. (FRIEND)", "befriended", "friend → befriend: kết bạn, giúp đỡ; bị động → befriended.", "was … by → cần V3 của befriend.", "Ngày đầu tiên, Long được một bạn trai tốt bụng kết bạn và dẫn đi xem trường.", ["befriend|bɪˈfrend|kết bạn, giúp đỡ"]),
 fw("My suitcase was ___, so I had to take out two books and a pair of boots. (WEIGHT)", "overweight", "weight → overweight: quá cân.", "Phải bỏ bớt đồ → quá cân.", "Va li của tôi quá cân, nên tôi phải bỏ ra hai cuốn sách và một đôi ủng.", ["overweight|ˌəʊvəˈweɪt|quá cân"]),
 fw("We stopped in a ___ village with stone houses and a little bridge. (PICTURE)", "picturesque", "picture → picturesque: đẹp như tranh.", "Trước danh từ village → tính từ.", "Chúng tôi dừng ở một ngôi làng đẹp như tranh với những ngôi nhà đá và một cây cầu nhỏ.", ["picturesque|ˌpɪktʃəˈresk|đẹp như tranh"]),
 fw("The new filter removes most of the ___ from the smoke of the factory. (POLLUTE)", "pollutants|pollution", "pollute → pollutant: chất gây ô nhiễm; most of the → số nhiều.", "Bộ lọc loại bỏ chất gây ô nhiễm → pollutants (pollution, không đếm được, cũng đúng).", "Bộ lọc mới loại bỏ phần lớn chất gây ô nhiễm khỏi khói nhà máy.", ["pollutant|pəˈluːtənt|chất gây ô nhiễm"]),
 fw("From this distance, it is hard to see any ___ between the twins. (DIFFER)", "difference|differences", "differ → difference: sự khác nhau.", "Sau any cần danh từ → difference.", "Từ khoảng cách này, khó nhận ra sự khác nhau nào giữa hai chị em sinh đôi.", ["difference|ˈdɪfrəns|sự khác nhau"]),
 fw("The new timetable didn't live up to our ___; the buses are still late. (EXPECT)", "expectations", "expect → expectation: sự mong đợi; live up to one's expectations.", "Cụm cố định, số nhiều → expectations.", "Lịch chạy xe mới không như chúng tôi mong đợi; xe buýt vẫn trễ.", ["expectation|ˌekspekˈteɪʃn|sự mong đợi"]),
], """• Tính từ: outspoken, industrious, overweight, picturesque. • Động từ: befriend. • Danh từ: pollutants, difference, expectations.
Phân biệt industrious (cần cù) với industrial (thuộc công nghiệp).""")

errors = ([
 fix("My parents have always encouraged me [asking] questions.", "to ask", "encourage somebody to V: khuyến khích ai làm gì.", "→ to ask.", "Bố mẹ luôn khuyến khích tôi đặt câu hỏi."),
 fix("They have built a [thirty-metres] bridge over the stream.", "thirty-metre|30-metre|thirty-meter|thirty metre|thirty meter|30 metre|30-meter|30 meter|thirty-metre-long|thirty-meter-long", "Số + danh từ làm tính từ ghép: danh từ ở số ít.", "a thirty-metre bridge.", "Họ đã xây một cây cầu dài ba mươi mét bắc qua con suối."),
 fix("You can pay either in cash [and] by card at this shop.", "or", "either … or …: hoặc … hoặc ….", "either đi với or.", "Ở cửa hàng này bạn có thể trả bằng tiền mặt hoặc bằng thẻ."),
 fix("The children showed little [aware] of the danger.", "awareness", "Sau little cần danh từ: awareness of.", "aware (tính từ) → awareness.", "Lũ trẻ tỏ ra ít nhận thức được mối nguy hiểm."),
 fix("The flood is getting more [seriously] every hour.", "serious", "get + tính từ.", "getting more serious.", "Trận lụt mỗi giờ một nghiêm trọng hơn."),
], """• encourage somebody to V. • a thirty-metre bridge. • either … or …. • awareness of. • get/become + tính từ.""")

preps = ([
 pp("Could you put me ___ to the head teacher, please? I've been waiting on the line for ten minutes.", "through", "put somebody through to: nối máy cho ai.", "Gọi điện nhờ nối máy → through.", "Làm ơn nối máy cho tôi gặp thầy hiệu trưởng được không? Tôi đã chờ máy mười phút rồi."),
 pp("There has been a sharp decrease ___ the number of fish in the river.", "in", "a decrease in: sự giảm về.", "decrease đi với in.", "Số lượng cá trong sông đã giảm mạnh."),
 pp("The detective finally found ___ where the painting was hidden.", "out", "find out: tìm ra (thông tin).", "found out where ….", "Cuối cùng thám tử cũng tìm ra nơi giấu bức tranh."),
 pp("Don't worry ___ the tickets. I've already booked them.", "about|over", "worry about: lo lắng về.", "worry đi với about.", "Đừng lo chuyện vé. Tôi đặt rồi."),
 pp("The two schools have set ___ a joint football club for girls.", "up", "set up: thành lập.", "Lập câu lạc bộ → set up.", "Hai trường đã cùng lập một câu lạc bộ bóng đá nữ."),
], """• put through to: nối máy; a decrease in; find out; worry about; set up: thành lập.""")

cl = ("Đọc bài về cây xanh trong thành phố và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""On a hot afternoon, walk from a street without trees into a park. You will feel the {1} at once. Cities are usually warmer than the countryside, because roads and buildings take in heat during the day and give it {2} slowly at night.

Trees fight this in two ways. The first is easy to see: their leaves {3} shade. The second is less obvious. Water from the soil rises through the tree and leaves it through tiny holes in the leaves. This cools the air, just {4} sweat cools your skin.

{5}, planting trees is not as simple as digging a hole. A young tree needs regular water for its first few years, and many die because nobody looks {6} them. It also matters where they are planted. In {7} cities the richest areas have the most trees, while the poorest streets, where people cannot afford air conditioning, have {8} any. The people who need shade most are often the last to get it.""",
[
 ("difference|different|differ|distinction", "feel the difference: cảm nhận sự khác biệt.", "Kết hợp từ, sau the cần danh từ → difference.", ("different là tính từ.", "differ là động từ.", "distinction: sự phân biệt giữa hai khái niệm, không dùng để nói cảm giác nóng mát.")),
 ("off|up|in|away with", "give off: tỏa ra (nhiệt, mùi).", "Nhiệt tỏa ra → give it off.", ("give up: từ bỏ.", "give in: nhượng bộ.", "Không có cụm give it away with.")),
 ("provide|require|prevent|borrow", "provide: cung cấp.", "Lá cho bóng mát → provide.", ("require: cần có.", "prevent: ngăn cản.", "borrow: mượn.")),
 ("as|alike|than|so", "as + mệnh đề: giống như.", "sweat cools your skin là mệnh đề → as.", ("alike không đứng trước mệnh đề.", "than dùng trong so sánh hơn.", "just so không nối hai mệnh đề theo nghĩa này.")),
 ("However|Therefore|For example|As a result", "However: tuy nhiên.", "Đoạn trước nói lợi ích, đoạn này nói khó khăn → However.", ("Therefore: vì vậy.", "For example: ví dụ.", "As a result: do đó.")),
 ("after|for|into|up to", "look after: chăm sóc.", "Cây chết vì không ai chăm → look after.", ("look for: tìm kiếm.", "look into: điều tra.", "look up to: kính trọng.")),
 ("many|much|every|a lot", "many + danh từ đếm được số nhiều.", "many cities.", ("much đi với danh từ không đếm được.", "every đi với danh từ số ít.", "a lot thiếu of.")),
 ("hardly|almost|nearly|not", "hardly any: hầu như không có.", "Phố nghèo hầu như không có cây → hardly any.", ("Không nói almost any với nghĩa hầu như không có.", "Không nói nearly any.", "have not any thiếu trợ động từ và không phải cách nói thường dùng.")),
],
"""• feel the difference; give off: tỏa ra; provide shade; as + mệnh đề, like + danh từ; look after; hardly any: hầu như không có.""",
"""Vào một buổi chiều nóng, hãy đi từ một con phố không có cây vào công viên. {1}Bạn sẽ cảm nhận ngay sự khác biệt. {2}Thành phố thường nóng hơn nông thôn, vì đường sá và nhà cửa hấp thụ nhiệt vào ban ngày và tỏa ra từ từ vào ban đêm.

Cây xanh chống lại điều này theo hai cách. {3}Cách thứ nhất rất dễ thấy: lá cây cho bóng mát. Cách thứ hai ít rõ hơn. Nước từ đất dâng lên qua thân cây rồi thoát ra qua những lỗ li ti trên lá. {4}Việc này làm mát không khí, giống như mồ hôi làm mát da bạn.

{5}Tuy nhiên, trồng cây không đơn giản như đào một cái hố. {6}Cây non cần được tưới đều trong vài năm đầu, và nhiều cây chết vì không ai chăm sóc. Trồng ở đâu cũng quan trọng. {7}{8}Ở nhiều thành phố, khu giàu nhất có nhiều cây nhất, còn những con phố nghèo nhất, nơi người ta không đủ tiền lắp điều hòa, hầu như không có cây nào. Những người cần bóng mát nhất thường lại là những người cuối cùng có được nó.""")

reading = ("Đọc bài về đường trong thức ăn và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Ask a class of teenagers how much sugar they eat, and most will think of sweets and cakes. Few will mention bread, tomato sauce or yoghurt. Yet a good part of the sugar we eat comes from foods that do not taste very sweet at all.

Why do companies put sugar in a jar of sauce? It makes the taste softer and helps the colour to stay bright. It is also cheap. None of this is secret: the amount is printed on the back of the jar. The trouble is that the numbers are small, and the names are many. Glucose, honey, corn syrup and fruit juice concentrate may all appear on the same list, and all of them are sugar.

Our bodies do need sugar, because the brain runs on it. But we can make all we need from rice, beans or fruit. When we eat a whole orange, its sugar enters the blood slowly, since the orange is full of fibre. When we drink a glass of orange juice, most of the fibre is gone, and we may swallow the sugar of three oranges in one minute.

Doctors do not ask us to give up birthday cake. Their advice is less dramatic: drink water when you are thirsty, choose the fruit instead of the juice, and turn the jar round before you put it in your basket. A treat, after all, is something special. If you have it with every meal, it is not a treat any more.""",
[
 ask("What is the main point of the first paragraph?", "We eat sugar in foods where we don't expect it.|Teenagers eat too many sweets and cakes.|Bread and yoghurt are bad for teenagers.|Teenagers know a lot about sugar.", "Tìm ý chính: câu cuối đoạn, sau Yet.", "Đường tới từ những món không ngọt lắm → ta ăn đường mà không ngờ tới.", ("Đó chỉ là điều các bạn nghĩ tới đầu tiên.", "Bài không nói bánh mì, sữa chua là có hại.", "Ít bạn kể đúng nguồn đường, tức là chưa biết nhiều."), "Ý chính của đoạn một là gì? – Ta ăn phải đường trong những món không ngờ tới."),
 ask("Why is it hard for shoppers to know how much sugar is in a food?", "Sugar is listed under several different names.|Companies refuse to print the amount.|The information is only on the internet.|The labels are written in another language.", "Tìm ý: The trouble is that ….", "“the names are many” – glucose, honey, corn syrup … đều là đường.", ("“None of this is secret: the amount is printed on the back of the jar.”", "Bài không nhắc tới internet.", "Bài không nhắc tới tiếng nước ngoài."), "Vì sao người mua khó biết món ăn có bao nhiêu đường? – Đường được ghi dưới nhiều tên khác nhau."),
 ask("What does the word “it” in the sentence “the brain runs on it” refer to?", "sugar|the body|fibre|fruit", "Đại từ thay cho danh từ đứng gần phía trước.", "“Our bodies do need sugar, because the brain runs on it” → it = sugar.", ("Bộ não không chạy bằng cơ thể.", "fibre xuất hiện ở câu sau.", "fruit xuất hiện ở câu sau."), "Từ it trong câu “the brain runs on it” chỉ cái gì? – Đường."),
 ask("Why is a whole orange better than orange juice?", "The fibre makes the sugar enter the blood more slowly.|A whole orange has no sugar.|The juice has no taste.|An orange is cheaper than a glass of juice.", "Tìm ý: so sánh ở đoạn 3.", "“its sugar enters the blood slowly, since the orange is full of fibre.”", ("Cam nguyên quả vẫn có đường.", "Bài không nói nước cam không có vị.", "Bài không so sánh giá cam và nước cam."), "Vì sao ăn cả quả cam tốt hơn uống nước cam? – Chất xơ làm đường vào máu chậm hơn."),
 ask("What do doctors advise us to do?", "Read the label before we buy something|Stop eating cake completely|Have a small treat with every meal|Drink juice when we are thirsty", "Tìm ý: turn the jar round.", "Xoay lọ lại để đọc mặt sau, nơi in lượng đường → đọc nhãn trước khi mua.", ("“Doctors do not ask us to give up birthday cake.”", "Ăn kèm mỗi bữa thì không còn là món đặc biệt nữa.", "Lời khuyên là uống nước và ăn quả thay vì uống nước quả."), "Bác sĩ khuyên ta làm gì? – Đọc nhãn trước khi mua."),
], """• fibre: chất xơ. • run on something: chạy bằng, hoạt động nhờ. • a treat: món ngon thỉnh thoảng mới ăn.
Mẹo làm bài: từ Yet, But, The trouble is … thường mở đầu ý quan trọng.""",
"""Hãy hỏi một lớp học tuổi teen xem các bạn ăn bao nhiêu đường, và hầu hết sẽ nghĩ tới kẹo và bánh ngọt. Ít bạn nhắc tới bánh mì, sốt cà chua hay sữa chua. Thế nhưng một phần đáng kể lượng đường ta ăn lại đến từ những món không hề ngọt lắm.

Vì sao các công ty cho đường vào một lọ nước sốt? Đường làm vị dịu hơn và giúp giữ màu tươi. Nó cũng rẻ. Chẳng có gì bí mật cả: lượng đường được in ở mặt sau của lọ. Rắc rối là chữ số thì nhỏ, còn tên gọi thì nhiều. Glucose, mật ong, si-rô ngô và nước quả cô đặc có thể cùng xuất hiện trong một danh sách, và tất cả đều là đường.

Cơ thể chúng ta đúng là cần đường, vì bộ não hoạt động nhờ nó. Nhưng ta có thể tạo ra đủ lượng cần thiết từ cơm, đậu hay trái cây. Khi ta ăn cả quả cam, đường vào máu từ từ, vì cam có nhiều chất xơ. Khi ta uống một cốc nước cam, phần lớn chất xơ đã mất, và ta có thể nuốt lượng đường của ba quả cam chỉ trong một phút.

Bác sĩ không yêu cầu ta từ bỏ bánh sinh nhật. Lời khuyên của họ nhẹ nhàng hơn: uống nước khi khát, chọn trái cây thay vì nước quả, và xoay cái lọ lại xem trước khi bỏ vào giỏ. Xét cho cùng, món ngon đặc biệt là thứ thỉnh thoảng mới có. Nếu bữa nào cũng ăn thì nó không còn đặc biệt nữa.""")

op = ("Đọc bài về an toàn trong nhà và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Most of us think of home {1} the safest place in the world. In fact, a surprising number of accidents happen there, and many of them could easily {2} prevented.

The kitchen is the most dangerous room. Never leave a pan of hot oil on the cooker, {3} if you are only going to answer the door. If the oil catches {4}, do not throw water on it, because this will make the flames bigger. Turn off the gas and cover the pan {5} a lid.

Falls are another common problem, especially for old people. Keep the stairs clear {6} toys and shoes, and make sure there is enough light. Medicines should be kept in a high cupboard {7} small children cannot reach them.

Finally, learn a little first aid. Knowing {8} to do in the first five minutes can save a life.""",
[
 ("as", "think of A as B: coi A là B.", "think of home as the safest place."),
 ("be", "Bị động với could: could be + V3.", "could easily be prevented."),
 ("even", "even if: ngay cả khi.", "even if you are only going to answer the door."),
 ("fire|light", "catch fire: bắt lửa.", "If the oil catches fire."),
 ("with", "cover A with B: đậy A bằng B.", "cover the pan with a lid."),
 ("of", "clear of: không vướng.", "Keep the stairs clear of toys."),
 ("where|so", "where: nơi mà (hoặc so = so that: để).", "a high cupboard where small children cannot reach them."),
 ("what", "what to do: làm gì.", "Knowing what to do."),
],
"""• think of … as; could be prevented; even if; catch fire; cover … with; clear of; what to do.""",
"""{1}Hầu hết chúng ta coi nhà là nơi an toàn nhất thế giới. {2}Thật ra, số tai nạn xảy ra ở đó nhiều đến bất ngờ, và nhiều vụ có thể dễ dàng phòng tránh.

Bếp là căn phòng nguy hiểm nhất. {3}Đừng bao giờ để chảo dầu nóng trên bếp, kể cả khi bạn chỉ đi ra mở cửa. {4}Nếu dầu bắt lửa, đừng hắt nước vào, vì như thế ngọn lửa sẽ bùng to hơn. {5}Hãy tắt ga và đậy chảo bằng một cái vung.

Ngã là một vấn đề phổ biến khác, nhất là với người già. {6}Đừng để đồ chơi và giày dép trên cầu thang, và nhớ để đủ ánh sáng. {7}Thuốc nên được cất trong tủ cao, nơi trẻ nhỏ không với tới.

Cuối cùng, hãy học một chút sơ cứu. {8}Biết phải làm gì trong năm phút đầu tiên có thể cứu một mạng người.""")

rws = ([
 re_("If you practise more, you will play better. → The more ___.", ["you practise, the better you will play", "you practice, the better you will play", "you practise, the better you'll play", "you practice, the better you'll play", "you practise, the better you play", "you practice, the better you play"], "The + so sánh hơn + S + V, the + so sánh hơn + S + V.", "more → The more you practise; better → the better you will play.", "Bạn càng luyện tập nhiều thì chơi càng hay."),
 re_("My father hasn't ridden a horse for twenty years. → It is twenty years since ___ a horse.", ["my father last rode", "my father rode", "he last rode", "he rode"], "It is + khoảng thời gian + since + S + (last) + quá khứ đơn.", "hasn't ridden → last rode.", "Đã hai mươi năm kể từ lần cuối bố tôi cưỡi ngựa."),
 re_("However hard you push this door, it won't open. → No matter ___, it won't open.", ["how hard you push this door", "how hard you push the door"], "No matter how + adj/adv = However + adj/adv.", "However hard → No matter how hard.", "Dù bạn đẩy mạnh đến đâu, cánh cửa này cũng không mở."),
 re_("It was impossible for us not to cry at the end of the film. → We couldn't help ___ at the end of the film.", ["crying", "but cry"], "can't help + V-ing (= can't help but + V): không nhịn được.", "→ couldn't help crying.", "Chúng tôi không kìm được nước mắt ở cuối phim."),
 re_("People think that the statue was made in China. → The statue is thought ___ in China.", ["to have been made"], "S + is thought + to have been + V3 (việc xảy ra trước).", "was made (quá khứ) → to have been made.", "Người ta cho rằng bức tượng được làm ở Trung Quốc."),
 re_("You will be allowed to enter only if you show your ticket. → Only if you show your ticket ___ to enter.", ["will you be allowed", "will you be permitted", "are you allowed"], "Only if + mệnh đề, trợ động từ + S + V (đảo ngữ mệnh đề chính).", "→ will you be allowed.", "Chỉ khi xuất trình vé bạn mới được vào."),
], """• The more …, the better …. • It is … since + quá khứ đơn. • No matter how + adv. • can't help V-ing. • be thought to have been V3. • Only if … will you ….""")

kws = ([
 key("Nam doesn't look like his mother at all. (TAKE) → Nam ___ his mother at all.", ["doesn't take after", "does not take after"], "take after: giống (người thân).", "doesn't look like → doesn't take after.", "Nam chẳng giống mẹ chút nào."),
 key("Grandma is not feeling very well today. (WEATHER) → Grandma is ___ today.", ["under the weather", "a bit under the weather", "a little under the weather", "feeling under the weather", "feeling a bit under the weather", "feeling a little under the weather", "slightly under the weather"], "under the weather: hơi mệt, không khỏe.", "→ under the weather.", "Hôm nay bà hơi mệt."),
 key("On her first day in the city, Mai felt very uncomfortable. (FISH) → On her first day in the city, Mai felt like ___.", ["a fish out of water"], "like a fish out of water: lạc lõng, như cá ra khỏi nước.", "very uncomfortable → like a fish out of water.", "Ngày đầu ở thành phố, Mai thấy lạc lõng như cá ra khỏi nước."),
 key("The volunteers contributed enormously to the clean-up. (MADE) → The volunteers ___ to the clean-up.", ["made an enormous contribution", "made enormous contributions", "made a huge contribution", "made a great contribution"], "make a contribution to: đóng góp cho.", "contributed enormously → made an enormous contribution.", "Các tình nguyện viên đã đóng góp rất lớn cho đợt dọn vệ sinh."),
 key("My brother tends to talk in his sleep. (TENDENCY) → My brother has ___ in his sleep.", ["a tendency to talk", "the tendency to talk"], "have a tendency to V = tend to V: hay, có xu hướng.", "→ a tendency to talk.", "Anh tôi hay nói mơ khi ngủ."),
], """• take after. • under the weather. • like a fish out of water. • make a contribution to. • have a tendency to V.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe người phụ trách trại hè nói với các bạn học sinh trong ngày đầu tiên. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Mrs Bell: Good morning, everybody, and welcome to our summer school. My name is Mrs Bell, and I look after all the students here.
Mrs Bell: I know that some of you arrived very late last night, so I'll be quick.
Mrs Bell: Lessons start at nine every day except today. Today you have a short test at ten, so that we can put you in the right class.
Mrs Bell: Please don't worry about it. Nobody can fail, and your parents won't see the result.
Mrs Bell: In the afternoons you can choose what you do. Swimming is the most popular activity, but the pool is closed this week because we are mending the roof.
Mrs Bell: So for the first few days, you can play tennis, or join the drama group in the hall.
Mrs Bell: Now, a word about phones. You may use them in your free time, but not in class and not at meals.
Mrs Bell: We want you to talk to one another, and that's how you'll learn English fastest.
Mrs Bell: On Saturday there is a trip to the seaside. Bring a warm jacket. It may be July, but the wind there is terribly cold.
Mrs Bell: You don't need to bring any food, because the kitchen will pack a lunch for everyone.
Mrs Bell: Finally, if you feel ill or homesick, come and see me. My room is next to the front door, and it's always open.""",
[
 lq("What will the students do at ten o'clock today?", "Take a test|Have their first lesson|Meet their parents|Go swimming", "“Today you have a short test at ten.”", ("Hôm nay không có tiết học như mọi ngày (except today).", "Phụ huynh chỉ được nhắc khi nói về kết quả.", "Bể bơi đang đóng cửa."), "Mười giờ hôm nay học sinh làm gì? – Làm một bài kiểm tra."),
 lq("Why can't the students swim this week?", "The roof of the pool is being repaired.|The water is too cold.|Too many people want to swim.|There is no swimming teacher.", "“the pool is closed this week because we are mending the roof.”", ("Gió lạnh là ở bãi biển.", "Bơi được yêu thích nhất, nhưng đó không phải lí do.", "Bài không nhắc tới giáo viên dạy bơi."), "Vì sao tuần này học sinh không bơi được? – Mái bể bơi đang được sửa."),
 lq("When can the students use their phones?", "In their free time|During meals|In class|Only on Saturday", "“You may use them in your free time, but not in class and not at meals.”", ("Không được dùng trong bữa ăn.", "Không được dùng trong lớp.", "Thứ Bảy là ngày đi biển."), "Học sinh được dùng điện thoại khi nào? – Vào lúc rảnh."),
 lq("What should the students bring on Saturday?", "A jacket|A packed lunch|A swimsuit|An umbrella", "“Bring a warm jacket … the wind there is terribly cold.”", ("Nhà bếp chuẩn bị bữa trưa cho mọi người.", "Bài không nhắc tới đồ bơi.", "Bài nói tới gió, không nói tới mưa."), "Thứ Bảy học sinh nên mang gì? – Áo khoác."),
 lq("Who should see Mrs Bell?", "A student who misses home|A student who fails the test|A student who is late for lunch|A student who wants a new room", "“if you feel ill or homesick, come and see me.” homesick = nhớ nhà.", ("Không ai trượt bài kiểm tra này.", "Bài không nhắc tới việc trễ bữa trưa.", "Phòng được nhắc tới là phòng của cô Bell."), "Ai nên tới gặp cô Bell? – Học sinh nhớ nhà."),
], """• homesick: nhớ nhà. • mend = repair: sửa. • pack a lunch: chuẩn bị bữa trưa mang đi.
Mẹo làm bài: chú ý except (trừ), but not (nhưng không) – phương án sai thường bỏ qua các từ này.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một du khách báo mất đồ ở đồn cảnh sát. Hoàn thành tờ khai, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Officer: Good afternoon, madam. Please sit down. What has happened?
Anna: Somebody has taken my bag. I was on the bus, and when I got off, it was gone.
Officer: I'm sorry to hear that. What number was the bus?
Anna: Number fifteen. No, wait. I took the fifteen this morning. This was the twelve.
Officer: The twelve. Thank you. And what does the bag look like?
Anna: It's a small leather bag. It's green, with a gold button.
Officer: What was in it?
Anna: My purse, my keys and my camera. The purse was nearly empty, but the camera was a present from my husband.
Officer: And your passport?
Anna: Luckily I left that at the hotel.
Officer: Good. Did you notice anyone near you?
Anna: There was a tall young man with a beard. He was standing very close to me.
Officer: That's useful. Where are you staying, madam?
Anna: At the Park Hotel. I'm leaving on Sunday.
Officer: Then we'll call you before that if we find anything.""",
[
 ln("Number of the bus: ___", "12|twelve", "“I took the fifteen this morning. This was the twelve.” Mười lăm là chuyến buổi sáng.", "Số xe buýt: 12."),
 ln("Colour of the bag: ___", "green", "“It's green, with a gold button.” Vàng là màu chiếc cúc.", "Màu túi: xanh lá cây."),
 ln("In the bag: a purse, some keys and a ___", "camera", "“My purse, my keys and my camera.”", "Trong túi: ví, chìa khóa và máy ảnh."),
 ln("The ___ is safe at the hotel.", "passport", "“And your passport?” – “Luckily I left that at the hotel.”", "Hộ chiếu vẫn an toàn ở khách sạn."),
 ln("Man seen near her: tall, young, with a ___", "beard", "“There was a tall young man with a beard.”", "Người đàn ông đứng gần: cao, trẻ, có râu quai nón."),
 ln("Day she leaves: ___", "Sunday", "“I'm leaving on Sunday.”", "Ngày rời đi: Chủ nhật."),
], """• purse: ví phụ nữ. • leather: da. • beard: râu.
Mẹo làm bài: khi người nói tự sửa lời (No, wait …), đáp án là thông tin nói sau.""")

build(20, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
