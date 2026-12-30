from kit9 import *

mcq = ([
 mc(G, "That was the longest journey ___ I had ever made on my own.", "that|when|where|why", "the + so sánh nhất + danh từ + that + mệnh đề.", "Sau the longest journey dùng that (hoặc bỏ).", ("when thay cho thời gian.", "where thay cho nơi chốn và không làm tân ngữ của made.", "why chỉ dùng sau reason."), "Đó là chuyến đi dài nhất mà tôi từng tự mình thực hiện."),
 mc(G, "___ the bell to ring now, the whole building would have to be cleared.", "Were|Should|Had|If", "Đảo ngữ điều kiện loại 2: Were + S + to V, S + would ….", "Có to ring và would → Were.", ("Should + S + V nguyên mẫu, không có to.", "Had + S + V3.", "If the bell to ring sai ngữ pháp vì thiếu động từ chia."), "Nếu bây giờ chuông reo, cả tòa nhà sẽ phải sơ tán."),
 mc(G, "Not knowing the way to the museum, ___.", "we asked a policeman for help|a policeman had to help us|the map was very useful|it took us an hour to get there", "Mệnh đề phân từ phải có cùng chủ ngữ với mệnh đề chính.", "Người không biết đường là we → we asked a policeman for help.", ("Chú cảnh sát không phải người không biết đường.", "Tấm bản đồ không thể biết hay không biết đường.", "it không phải người không biết đường."), "Vì không biết đường tới bảo tàng, chúng tôi nhờ một chú cảnh sát giúp."),
 mc(G, "The choir ___ for almost two hours when the conductor finally allowed a break.", "had been singing|has been singing|was sung|sings", "Quá khứ hoàn thành tiếp diễn: việc kéo dài tới một thời điểm trong quá khứ.", "for almost two hours + when … allowed → had been singing.", ("Hiện tại hoàn thành tiếp diễn không đi với mốc quá khứ allowed.", "Câu này không dùng bị động.", "Hiện tại đơn không diễn tả việc kéo dài trong quá khứ."), "Dàn hợp xướng đã hát gần hai tiếng khi nhạc trưởng cuối cùng cũng cho nghỉ."),
 mc(G, "The little girl ___ in the photograph is now a famous surgeon.", "holding the kite|who hold the kite|held the kite|she holds the kite", "Rút gọn mệnh đề quan hệ chủ động: danh từ + V-ing.", "who is holding → holding.", ("Chủ ngữ số ít cần who holds.", "held the kite khiến câu có hai động từ chính.", "Thừa chủ ngữ she."), "Cô bé cầm chiếc diều trong bức ảnh nay là một bác sĩ phẫu thuật nổi tiếng."),
 mc(G, "___ my grandparents are feeling is the first thing I ask when I call home.", "How|What|That|Who", "Mệnh đề danh từ làm chủ ngữ: từ hỏi + S + V.", "feel thế nào → How my grandparents are feeling.", ("What … are feeling hỏi cảm thấy cái gì, không hỏi sức khỏe.", "That … nêu một sự thật, không phải điều để hỏi.", "Who hỏi về người."), "Ông bà cảm thấy thế nào là điều đầu tiên tôi hỏi khi gọi về nhà."),
 mc(V, "The storm ___ serious damage on the fishing villages along the coast.", "inflicted|induced|caused|informed", "inflict something on somebody: gây ra (điều xấu) cho ai.", "Có giới từ on → inflicted.", ("induce: xui khiến, gây ra; không đi với on.", "cause damage to, không dùng on.", "inform: thông báo."), "Cơn bão gây thiệt hại nặng nề cho các làng chài ven biển.", ["inflict|ɪnˈflɪkt|gây ra (điều xấu)"]),
 mc(V, "Nobody has watered these flowers. The soil is as dry as a ___.", "bone|stone|leaf|river", "as dry as a bone: khô khốc.", "Thành ngữ so sánh cố định → bone.", ("Thành ngữ không dùng stone.", "Thành ngữ không dùng leaf.", "Thành ngữ không dùng river."), "Chẳng ai tưới hoa cả. Đất khô khốc.", ["as dry as a bone|əz draɪ əz ə bəʊn|khô khốc"]),
 mc(V, "When the others started talking about the party, Nga felt ___ because nobody had invited her.", "left out|gone out|turned out|looked out", "feel left out: thấy bị bỏ rơi, bị cho ra rìa.", "Không ai mời → left out.", ("go out: đi chơi, tắt.", "turn out: hóa ra.", "look out: coi chừng."), "Khi các bạn bắt đầu nói về bữa tiệc, Nga thấy tủi thân vì không ai mời mình.", ["feel left out|fiːl left aʊt|thấy bị bỏ rơi"]),
 mc(V, "The crowd went ___ with joy when the home team scored in the last minute.", "wild|wildly|wilderness|wildness", "go + tính từ: trở nên; go wild: phấn khích tột độ.", "Sau went (liên động từ) cần tính từ → wild.", ("wildly là trạng từ.", "wilderness: vùng hoang dã.", "wildness là danh từ."), "Đám đông vỡ òa sung sướng khi đội nhà ghi bàn ở phút cuối."),
 mc(V, "___ to the invention of the telephone, urgent news was often sent by telegram.", "Prior|Earlier|Before|Former", "prior to = before: trước khi.", "Có to → Prior to.", ("Không nói earlier to; earlier đi với than.", "Before không đi với to.", "Former: cựu, trước đây."), "Trước khi điện thoại ra đời, tin khẩn thường được gửi bằng điện tín.", ["prior to|ˈpraɪə tuː|trước khi"]),
 mc(C, "“Thank you so much for looking after my cat, Mr Ha.” – “___”", "Not at all. I was glad to help.|You can say that again!|Yes, I'd love one, thanks.|Congratulations!", "Đáp lại lời cảm ơn: Not at all / You're welcome.", "→ Not at all. I was glad to help.", ("You can say that again: hoàn toàn đồng ý.", "Đây là lời nhận một món được mời.", "Congratulations: chúc mừng."), "“Cảm ơn chú Hà nhiều vì đã trông mèo giúp cháu.” – “Không có gì. Chú rất vui được giúp.”"),
], """• the longest … that; Were + S + to V; (Not) V-ing …, S + V: hai vế cùng chủ ngữ. • had been + V-ing. • How + S + V làm chủ ngữ. • inflict … on; as dry as a bone; feel left out; go wild; prior to.""")

wfs = ([
 fw("The rider had to ___ and lead the horse across the narrow bridge. (MOUNT)", "dismount", "dis- + mount: xuống ngựa, xuống xe.", "Phải dắt ngựa → xuống ngựa → dismount.", "Người cưỡi ngựa phải xuống và dắt ngựa qua chiếc cầu hẹp.", ["dismount|dɪsˈmaʊnt|xuống ngựa, xuống xe"]),
 fw("This small machine can ___ enough water for a whole village. (PURE)", "purify", "pure → purify: làm sạch, lọc.", "Sau can cần động từ → purify.", "Chiếc máy nhỏ này có thể lọc đủ nước cho cả làng.", ["purify|ˈpjʊərɪfaɪ|làm sạch, lọc"]),
 fw("Keeping animals in such tiny cages is simply ___. (HUMAN)", "inhuman|inhumane", "human → inhuman (inhumane): vô nhân đạo.", "Chuồng quá nhỏ → vô nhân đạo → inhuman.", "Nhốt động vật trong những cái chuồng bé như vậy thật vô nhân đạo.", ["inhuman|ɪnˈhjuːmən|vô nhân đạo"]),
 fw("Our first night camping under the stars was an ___ experience. (FORGET)", "unforgettable", "forget → forgettable → unforgettable: không thể quên.", "Sau an, trước danh từ → tính từ unforgettable.", "Đêm đầu tiên cắm trại dưới trời sao là một trải nghiệm không thể quên.", ["unforgettable|ˌʌnfəˈɡetəbl|không thể quên"]),
 fw("Doctors are studying the ___ changes that lack of sleep causes in teenagers. (BEHAVE)", "behavioural|behavioral", "behave → behaviour → behavioural: thuộc về hành vi.", "Trước danh từ changes → tính từ behavioural.", "Các bác sĩ đang nghiên cứu những thay đổi về hành vi do thiếu ngủ gây ra ở thanh thiếu niên.", ["behavioural|bɪˈheɪvjərəl|thuộc về hành vi"]),
 fw("The rocket launch was delayed by a ___ in the fuel system. (FUNCTION)", "malfunction", "mal- + function: trục trặc.", "Sau a cần danh từ; việc phóng bị hoãn → malfunction.", "Vụ phóng tên lửa bị hoãn do trục trặc ở hệ thống nhiên liệu.", ["malfunction|ˌmælˈfʌŋkʃn|sự trục trặc"]),
 fw("Small children are very ___, so choose their television programmes with care. (IMPRESS)", "impressionable", "impress → impression → impressionable: dễ bị ảnh hưởng.", "Cần chọn chương trình cẩn thận → dễ bị ảnh hưởng → impressionable.", "Trẻ nhỏ rất dễ bị ảnh hưởng, vì vậy hãy chọn chương trình truyền hình cho các em thật cẩn thận.", ["impressionable|ɪmˈpreʃənəbl|dễ bị ảnh hưởng"]),
 fw("Life in the valley has improved ___ since the new road was built. (MEASURE)", "immeasurably|measurably", "measure → immeasurable → immeasurably: vô cùng, không đo đếm được.", "Bổ nghĩa cho improved → trạng từ immeasurably (measurably – rõ rệt – cũng hợp nghĩa).", "Cuộc sống trong thung lũng đã tốt lên rất nhiều từ khi có con đường mới.", ["immeasurably|ɪˈmeʒərəbli|vô cùng"]),
], """• Tiền tố: dis- (dismount), in- (inhuman), un- (unforgettable), mal- (malfunction), im- (immeasurably). • Hậu tố: -ify (động từ), -al (behavioural), -able (impressionable).""")

errors = ([
 fix("My brother can't swim, and I can't [too].", "either", "Câu phủ định dùng either; câu khẳng định dùng too.", "can't → either.", "Anh tôi không biết bơi, và tôi cũng không."),
 fix("They are planning a [three-weeks] cycling trip along the coast.", "three-week|three week", "Tính từ ghép số + danh từ: danh từ ở dạng số ít.", "three-week trip.", "Họ đang lên kế hoạch cho chuyến đạp xe ba tuần dọc bờ biển."),
 fix("Our dog has to be taken to the vet at least twice [the] year.", "a|per|every|each", "Tần suất: twice a year.", "twice a year.", "Con chó nhà tôi phải được đưa đi bác sĩ thú y ít nhất hai lần một năm."),
 fix("Thanks [for] the new bridge, the children no longer have to cross the river by boat.", "to", "thanks to: nhờ có. (thanks for: cảm ơn vì)", "Nhờ có cây cầu → Thanks to.", "Nhờ có cây cầu mới, lũ trẻ không còn phải qua sông bằng thuyền nữa."),
 fix("One of the boys stayed to help, but the [others] boys ran away.", "other", "other + danh từ số nhiều; others đứng một mình.", "Trước boys → other.", "Một cậu bé ở lại giúp, còn những cậu khác chạy mất."),
], """• can't … either. • a three-week trip. • twice a year. • thanks to: nhờ có. • the other boys = the others.""")

preps = ([
 pp("A good hat will protect your face ___ the sun.", "from|against", "protect … from/against: bảo vệ khỏi.", "protect đi với from/against.", "Một chiếc mũ tốt sẽ bảo vệ mặt bạn khỏi nắng."),
 pp("The head teacher was delighted ___ our exam results.", "with|by|at|about", "delighted with/by/at: rất vui vì.", "delighted đi với with (by, at).", "Thầy hiệu trưởng rất vui vì kết quả thi của chúng tôi."),
 pp("There has been a sharp rise ___ the price of vegetables since the flood.", "in", "a rise in: sự tăng về.", "rise + in.", "Giá rau tăng mạnh từ sau trận lụt."),
 pp("When their uncle died, they came ___ a small piece of land by the lake.", "into", "come into: được thừa kế.", "Bác mất → được thừa kế → came into.", "Khi người bác mất, họ được thừa kế một mảnh đất nhỏ bên hồ."),
 pp("Many families here are dependent ___ fishing for their living.", "on|upon", "dependent on: phụ thuộc vào.", "dependent đi với on/upon.", "Nhiều gia đình ở đây sống phụ thuộc vào nghề đánh cá."),
], """• protect from; delighted with; a rise in; come into (money, land): thừa kế; dependent on.""")

cl = ("Đọc bài về hầm Hải Vân và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""For centuries, the Hai Van Pass was the only road between Hue and Da Nang. It climbs high above the sea, and drivers have always admired the view and feared the bends. In bad weather, thick cloud can {1} the road in a few minutes.

A tunnel through the mountain had been talked about for years, but work did not begin {2} the year 2000. Teams dug from both sides at the same time, and it took them about five years to {3} the job. When the tunnel was {4} opened in June 2005, it was the longest in South-East Asia, at just over six kilometres.

The change was enormous. A journey that used to take an hour can now be made in about ten minutes. It is also much safer for lorry drivers, who no longer have to {5} with the steep road in the rain. {6} the tunnel, however, the old pass has no traffic jams and no walls. Many travellers still {7} the long way round, stopping at the top to take photographs.

So the mountain now has two roads, one for people who are in a hurry and {8} for people who are not.""",
[
 ("hide|escape|steal|lose", "hide: che khuất.", "Mây dày che khuất con đường → hide.", ("escape: trốn thoát.", "steal: ăn cắp.", "lose: làm mất; mây không làm mất con đường.")),
 ("until|since|by|for", "not … until: mãi đến khi mới.", "did not begin until 2000: mãi đến năm 2000 mới bắt đầu.", ("since đi với thì hoàn thành.", "did not begin by 2000 không hợp vì câu nêu thời điểm khởi công.", "for đi với khoảng thời gian.")),
 ("complete|perform|achieve|end up", "complete a job: hoàn thành công việc.", "→ complete the job.", ("perform: thực hiện, trình diễn; không nhấn mạnh việc làm xong trong năm năm.", "achieve đi với mục tiêu, kết quả.", "end up: rốt cuộc.")),
 ("officially|usually|correctly|typically", "officially opened: chính thức khánh thành.", "Mốc khánh thành → officially.", ("usually: thường xuyên, không hợp với việc xảy ra một lần.", "correctly: một cách đúng đắn.", "typically: thường là.")),
 ("struggle|suffer|handle|worry", "struggle with: vật lộn với.", "… with the steep road → struggle.", ("suffer đi với from.", "handle không cần with.", "worry đi với about.")),
 ("Unlike|Dislike|Not alike|Opposite", "unlike + danh từ: không giống như.", "Đường đèo không có tường, khác với hầm → Unlike.", ("Dislike: không thích.", "Sau not alike không có tân ngữ trực tiếp.", "Opposite: đối diện.")),
 ("choose|decide|elect|agree", "choose the long way: chọn đường dài.", "choose + danh từ → choose.", ("decide on/to V, không đi thẳng với danh từ này.", "elect: bầu.", "agree cần to V, with hoặc on.")),
 ("another|other|others|the others", "one … and another …: một … và một … khác.", "Thay cho another road → another.", ("other cần danh từ số nhiều theo sau.", "others là số nhiều, trong khi ở đây chỉ một con đường.", "the others là số nhiều.")),
],
"""• not … until; complete the job; officially opened; struggle with; unlike + danh từ; choose the long way; one … another.""",
"""Suốt nhiều thế kỉ, đèo Hải Vân là con đường duy nhất giữa Huế và Đà Nẵng. Con đường leo cao trên mặt biển, và cánh lái xe luôn vừa mê phong cảnh vừa sợ những khúc cua. {1}Khi thời tiết xấu, mây dày có thể che khuất con đường chỉ trong vài phút.

{2}Người ta đã bàn về một đường hầm xuyên núi suốt nhiều năm, nhưng mãi đến năm 2000 công việc mới bắt đầu. {3}Các đội đào cùng lúc từ hai phía và mất khoảng năm năm để hoàn thành công việc. {4}Khi chính thức khánh thành vào tháng 6 năm 2005, đây là hầm dài nhất Đông Nam Á, hơn sáu ki-lô-mét một chút.

Sự thay đổi thật to lớn. Một chặng đường từng mất một tiếng nay chỉ mất khoảng mười phút. {5}Hầm cũng an toàn hơn nhiều cho tài xế xe tải, những người không còn phải vật lộn với con đường dốc dưới mưa. {6}Tuy nhiên, khác với hầm, con đèo cũ không tắc đường và không có tường chắn. {7}Nhiều du khách vẫn chọn đi đường vòng, dừng lại trên đỉnh để chụp ảnh.

{8}Thế là ngọn núi giờ có hai con đường, một cho người vội và một cho người không vội.""")

reading = ("Đọc bài về tranh tường ở một ngôi làng và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Ten years ago, buses never stopped at Sand Lane, a fishing village at the end of a narrow road. The young had gone to work in the city, and salt from the sea was slowly eating the walls of the empty houses. Then an art teacher called Vinh asked if his students could paint a few of them. The owners shrugged. The walls could hardly look worse.

The first picture showed an old woman mending a net. She was not an invented character. Mrs Loi lived in the house behind the wall, and she cried when she saw it. Soon other families were knocking on Vinh's door. They did not want flowers or cartoon heroes. They wanted their own stories: a father lost in a storm, a school that used to be a boat, the biggest fish that anyone could remember.

Visitors began to arrive with cameras, and with them came problems. Some climbed on roofs. Others left rubbish on the sand. At a noisy meeting, a few villagers demanded that the pictures be painted over. Instead, they agreed on rules. Cars must be left outside the village, and part of the money from the car park is spent on repairing the walls, because sea air fades even the best paint within three or four years.

Today seven young couples have moved back. One of them runs a small café in what was once a ruin. Vinh is often invited to repeat the project elsewhere, but he always gives the same warning. “Paint does not save a village,” he says. “It only makes people look. What they see must already be there.”""",
[
 ask("What is the passage mainly about?", "How paintings of local life helped a village|How to protect paint from sea air|Why young people prefer city jobs|How a teacher became a famous artist", "Cả bài kể tranh về chuyện của làng đã giúp ngôi làng hồi sinh.", "→ How paintings of local life helped a village.", ("Đây chỉ là một chi tiết ở đoạn 3.", "Bài chỉ nhắc thoáng qua ở đoạn 1.", "Bài không nói thầy Vinh nổi tiếng nhờ vẽ."), "Bài chủ yếu nói về điều gì? – Tranh vẽ đời sống địa phương đã giúp một ngôi làng như thế nào."),
 ask("Why did the house owners let the students paint at first?", "Their walls were already in poor condition.|They were paid by the school.|They hoped to attract tourists.|They wanted pictures of themselves.", "Đoạn 1: “The walls could hardly look worse.”", "Tường đã quá xấu nên vẽ cũng không sao.", ("Bài không nói tới tiền công.", "Lúc đầu chưa ai nghĩ tới khách du lịch.", "Mãi sau họ mới muốn vẽ chuyện của mình."), "Vì sao lúc đầu các chủ nhà cho học sinh vẽ? – Tường nhà họ vốn đã xuống cấp."),
 ask("The word “fades” in the third paragraph is closest in meaning to ___.", "takes the colour out of|makes brighter|covers with salt|protects", "fade: làm phai màu.", "Sau vài năm phải sửa vì màu bị phai.", ("Trái nghĩa.", "Bài không nói muối phủ lên tranh.", "Trái với việc phải sửa chữa."), "Từ “fades” ở đoạn 3 gần nghĩa nhất với – làm phai màu."),
 ask("What was decided at the meeting?", "Visitors must not drive into the village.|The pictures must be painted over.|Visitors must pay to take photographs.|The number of pictures must be limited.", "Đoạn 3: “Cars must be left outside the village.”", "→ Khách không được lái xe vào làng.", ("Vài người đòi thế nhưng không được chấp nhận.", "Tiền thu từ bãi đỗ xe, không phải từ việc chụp ảnh.", "Bài không nói giới hạn số tranh."), "Cuộc họp quyết định điều gì? – Khách không được lái xe vào làng."),
 ask("What does Vinh mean by his warning?", "A place needs a real life and story of its own.|Villages should not depend on visitors.|Painting walls costs too much money.|Other villages should copy Sand Lane exactly.", "Đoạn 4: “What they see must already be there.”", "Tranh chỉ thu hút ánh nhìn; giá trị thật phải có sẵn.", ("Ông không nói về việc phụ thuộc vào khách.", "Ông không nhắc tới chi phí.", "Trái với ý ông."), "Lời cảnh báo của thầy Vinh có nghĩa gì? – Một nơi cần có đời sống và câu chuyện thật của chính mình."),
],
"""• could hardly look worse: không thể tệ hơn. • fade: phai màu. • demand that + S + V nguyên mẫu (bị động: be painted). • Câu hỏi suy luận: dựa vào lời nói cuối bài.""",
"""Mười năm trước, xe buýt không bao giờ dừng ở Sand Lane, một làng chài cuối con đường hẹp. Người trẻ đã ra thành phố làm việc, và muối biển đang ăn mòn dần tường của những ngôi nhà bỏ trống. Rồi một thầy giáo dạy vẽ tên Vinh hỏi xem học sinh của thầy có thể vẽ lên vài bức tường không. Các chủ nhà nhún vai. Tường khó mà xấu hơn được nữa.

Bức tranh đầu tiên vẽ một bà cụ đang vá lưới. Bà không phải nhân vật tưởng tượng. Bà Lợi sống ngay trong ngôi nhà sau bức tường, và bà đã khóc khi nhìn thấy tranh. Chẳng bao lâu, các gia đình khác đến gõ cửa nhà thầy Vinh. Họ không muốn vẽ hoa hay anh hùng hoạt hình. Họ muốn câu chuyện của chính mình: một người cha mất trong bão, một ngôi trường vốn là con thuyền, con cá to nhất mà mọi người còn nhớ.

Khách bắt đầu mang máy ảnh tới, và rắc rối cũng theo tới. Có người trèo lên mái nhà. Người khác xả rác trên cát. Trong một cuộc họp ồn ào, vài người dân đòi sơn đè lên các bức tranh. Thay vào đó, họ thống nhất các quy định. Ô tô phải để ngoài làng, và một phần tiền từ bãi đỗ xe được dùng để sửa tường, vì không khí biển làm phai cả loại sơn tốt nhất chỉ trong ba, bốn năm.

Ngày nay đã có bảy cặp vợ chồng trẻ chuyển về. Một cặp mở quán cà phê nhỏ ở nơi từng là ngôi nhà đổ nát. Thầy Vinh hay được mời làm lại dự án ở nơi khác, nhưng lần nào thầy cũng đưa ra một lời cảnh báo. “Sơn không cứu được một ngôi làng,” thầy nói. “Nó chỉ khiến người ta ngoái nhìn. Thứ họ nhìn thấy phải có sẵn ở đó rồi.”""")

op = ("Đọc đoạn văn về ước mơ của một nữ sinh. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""My cousin Thao is the most determined person I know. In three years' {1} she will finish her course in fashion design, and she already knows what she will do next. She wants to set {2} her own small company and sell school bags made from old jeans.

Thao is not waiting for luck. She has worked in her aunt's tailor's shop {3} she was fourteen, and she can now mend almost anything. Her aunt keeps trying {4} persuade her to stay there for good, but Thao says she would {5} make her own mistakes than copy somebody else's success.

She is not careless, though. In {6} her plan fails, she is also studying accounting in the evenings. Her friends think she works {7} hard to enjoy life. Thao only laughs. She says that nothing makes her happier {8} seeing a stranger in the street with one of her bags.""",
[
 ("time", "in three years' time: ba năm nữa.", "years' + time."),
 ("up", "set up: thành lập.", "set up a company."),
 ("since", "Hiện tại hoàn thành + since + mốc quá khứ.", "has worked … she was fourteen → since."),
 ("to", "try to V: cố gắng.", "trying to persuade."),
 ("rather|sooner", "would rather V than V: thà … còn hơn.", "Có than copy → would rather."),
 ("case", "in case: phòng khi.", "Phòng khi kế hoạch thất bại → In case."),
 ("too", "too + adj/adv + to V: quá … đến nỗi không thể.", "… hard to enjoy → too."),
 ("than", "So sánh hơn + than.", "happier than."),
],
"""• in three years' time; set up; since + mốc quá khứ; would rather … than; in case; too … to V; happier than.""",
"""Chị họ Thảo của tôi là người quyết tâm nhất mà tôi biết. {1}Ba năm nữa chị sẽ học xong ngành thiết kế thời trang, và chị đã biết mình sẽ làm gì tiếp theo. {2}Chị muốn lập một công ty nhỏ của riêng mình và bán cặp sách làm từ quần bò cũ.

Chị Thảo không ngồi chờ may mắn. {3}Chị làm ở tiệm may của cô từ năm mười bốn tuổi, và giờ chị có thể vá sửa gần như mọi thứ. {4}{5}Cô của chị cứ cố thuyết phục chị ở lại hẳn, nhưng chị Thảo nói chị thà tự mắc sai lầm còn hơn bắt chước thành công của người khác.

Tuy vậy chị không hề bất cẩn. {6}Phòng khi kế hoạch thất bại, chị còn học kế toán vào buổi tối. {7}Bạn bè nghĩ chị làm việc vất vả quá nên chẳng tận hưởng được cuộc sống. Chị Thảo chỉ cười. {8}Chị nói không gì làm chị vui hơn việc thấy một người lạ trên phố đeo chiếc cặp của mình.""")

rws = ([
 re_("Although Mrs Tam is ill, she still teaches every day. → Mrs Tam's illness doesn't prevent ___ every day.", ["her from teaching", "her teaching", "Mrs Tam from teaching", "Mrs Tam teaching"], "prevent somebody (from) + V-ing: ngăn ai làm gì.", "still teaches → doesn't prevent her from teaching.", "Bệnh tật không ngăn được cô Tâm đi dạy hằng ngày."),
 re_("Quan was the only boy who didn't bring an umbrella. → Apart from Quan, all ___ an umbrella.", ["the boys brought", "the other boys brought", "of the boys brought", "of the other boys brought", "the boys had brought", "the other boys had brought", "boys brought", "other boys brought"], "Apart from = except for: ngoại trừ.", "Chỉ Quân không mang → all the other boys brought.", "Trừ Quân ra, tất cả các bạn nam khác đều mang ô."),
 re_("This is the smallest room in the hotel, but it is also the quietest. → Not only ___ in the hotel, but it is also the quietest.", ["is this the smallest room", "is this room the smallest", "is it the smallest room", "is this the smallest", "is it the smallest"], "Not only + đảo ngữ, but … also.", "is đứng trước chủ ngữ → is this the smallest room.", "Đây không chỉ là căn phòng nhỏ nhất khách sạn mà còn yên tĩnh nhất."),
 re_("The villagers never suspected that the quiet man was a spy. → Little ___ that the quiet man was a spy.", ["did the villagers suspect", "did the villagers know", "did they suspect", "had the villagers suspected", "did they know", "did the villagers realise", "did the villagers realize", "did they realise", "did they realize"], "Little + trợ động từ + S + V: hầu như không (đảo ngữ).", "never suspected → Little did the villagers suspect.", "Dân làng không hề ngờ rằng người đàn ông trầm lặng ấy là gián điệp."),
 re_("“You played brilliantly in the final, Duc,” said the coach. → The coach congratulated ___ brilliantly in the final.", ["Duc on playing", "Duc on having played", "Duc for playing", "Duc for having played", "Duc because he had played", "Duc because he played", "him on playing", "him on having played", "him for playing"], "congratulate somebody on + V-ing: khen, chúc mừng ai vì.", "→ congratulated Duc on playing.", "Huấn luyện viên khen Đức chơi xuất sắc trong trận chung kết."),
 re_("The roof is leaking badly and you still haven't repaired it. → It's high time you ___ the roof.", ["repaired", "had someone repair", "fixed", "got someone to repair", "mended"], "It's high time + S + quá khứ đơn: đã đến lúc.", "→ you repaired.", "Đã đến lúc bạn phải sửa mái nhà rồi."),
], """• prevent somebody from V-ing. • apart from. • Not only + đảo ngữ. • Little did … suspect. • congratulate somebody on. • It's high time + quá khứ đơn.""")

kws = ([
 key("Could you watch my bag while I buy a drink? (EYE) → Would you mind ___ my bag while I buy a drink?", ["keeping an eye on", "keeping your eye on", "having an eye on"], "keep an eye on: trông chừng; Would you mind + V-ing.", "watch → keeping an eye on.", "Bạn trông hộ túi trong lúc mình mua đồ uống được không?"),
 key("The driver didn't pay any attention to the red light. (NOTICE) → The driver took ___ the red light.", ["no notice of", "no notice at all of", "no notice whatsoever of"], "take no notice of: không để ý tới.", "didn't pay any attention to → took no notice of.", "Người lái xe chẳng hề để ý tới đèn đỏ."),
 key("The farmers said that the factory had poisoned the river. (ACCUSED) → The farmers ___ the river.", ["accused the factory of poisoning", "accused the factory of having poisoned"], "accuse somebody of + V-ing: buộc tội ai.", "said … had poisoned → accused the factory of poisoning.", "Nông dân tố cáo nhà máy đầu độc dòng sông."),
 key("Hoa is saving money because she wants to study abroad. (VIEW) → Hoa is saving money with ___ abroad.", ["a view to studying"], "with a view to + V-ing: nhằm mục đích.", "because she wants to study → with a view to studying.", "Hoa đang để dành tiền với mục đích đi du học."),
 key("I never thought that the shy girl could be a singer. (CROSSED) → It never ___ the shy girl could be a singer.", ["crossed my mind that", "crossed my mind"], "cross one's mind: chợt nghĩ tới.", "never thought → never crossed my mind.", "Tôi chưa bao giờ nghĩ cô bé nhút nhát ấy có thể làm ca sĩ."),
], """• keep an eye on: trông chừng. • take no notice of: không để ý. • accuse somebody of V-ing. • with a view to V-ing. • cross one's mind.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Maya nói về môn lặn tự do. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Maya: Hello, everyone. My name is Maya, and I'd like to tell you about free-diving.
Maya: Free-diving means going under water on a single breath, without a tank of air on your back.
Maya: People call it a new and dangerous sport, but it is really thousands of years old.
Maya: Long ago, divers on many coasts went down like this to collect shellfish for their families to eat.
Maya: Today there are competitions all over the world, and the rules are strict.
Maya: You never go into the water alone. A partner always watches you from the surface.
Maya: My own story begins on a small island. My father repaired boats, and my mother ran a cafe on the beach.
Maya: They were busy all day, so my brothers and I spent our time swimming and looking for shells.
Maya: I didn't know I was any good until I was nineteen.
Maya: A diving teacher saw me pick up a lost key from the bottom of the harbour, and he couldn't believe his eyes.
Maya: How do I train now? You may be surprised. I only dive twice a week.
Maya: Every morning, though, I do an hour of yoga, because a calm body needs less air.
Maya: If you want to try, please don't practise by yourself in a swimming pool. That is how accidents happen.
Maya: Join a club, and let a trained teacher show you how to breathe first.""",
[
 lq("Why did people practise free-diving long ago?", "To get food|To win prizes|To repair boats|To look for lost keys", "Maya nói: “divers … went down like this to collect shellfish for their families to eat” → để lấy thức ăn.", ("Các cuộc thi chỉ được nhắc tới khi nói về ngày nay.", "Sửa thuyền là nghề của bố Maya.", "Chiếc chìa khóa là chuyện của riêng Maya."), "Ngày xưa người ta lặn tự do để làm gì? – Để kiếm thức ăn."),
 lq("According to Maya, what must a free-diver always have?", "A partner who is watching|A tank of air|A boat nearby|A warm suit", "“You never go into the water alone. A partner always watches you from the surface.” → phải có bạn lặn theo dõi.", ("Lặn tự do không mang bình khí.", "Maya không nói cần thuyền.", "Bài không nhắc tới đồ lặn giữ ấm."), "Theo Maya, người lặn tự do luôn phải có gì? – Một người bạn lặn theo dõi mình."),
 lq("How did Maya spend much of her childhood?", "Playing in and near the sea|Helping in the cafe|Learning to repair boats|Travelling with her father", "“my brothers and I spent our time swimming and looking for shells” → chơi ở biển.", ("Quán cà phê là việc của mẹ.", "Sửa thuyền là việc của bố.", "Bài không nói Maya đi xa cùng bố."), "Maya dành phần lớn tuổi thơ làm gì? – Chơi đùa dưới biển và gần biển."),
 lq("How did Maya discover that she had a talent?", "A teacher noticed her in the harbour.|She won a competition at nineteen.|Her brothers told her.|She took a diving course.", "“A diving teacher saw me pick up a lost key from the bottom of the harbour, and he couldn't believe his eyes.”", ("Mười chín là tuổi lúc cô được phát hiện, không phải lúc thắng giải.", "Các anh em chỉ chơi cùng cô.", "Bài không nói cô học khóa lặn nào."), "Maya phát hiện mình có năng khiếu như thế nào? – Một người thầy để ý thấy cô ở bến cảng."),
 lq("What does Maya do every day?", "Yoga|Diving|Running|Teaching", "“Every morning, though, I do an hour of yoga” – còn lặn thì chỉ hai lần một tuần.", ("Cô chỉ lặn hai lần một tuần.", "Bài không nhắc tới chạy bộ.", "Bài không nói Maya đi dạy."), "Ngày nào Maya cũng làm gì? – Tập yoga."),
], """• on a single breath: chỉ bằng một hơi thở. • can't believe one's eyes: không tin vào mắt mình. • by yourself = alone.
Mẹo làm bài: phương án sai hay nhắc lại từ có trong bài (boats, competition, nineteen) nhưng gắn với người hoặc việc khác.""")

lb = ("Nghe và điền từ", "Em sẽ nghe cuộc nói chuyện giữa Tom và Linda. Điền vào mỗi chỗ trống KHÔNG QUÁ BA TỪ. Em được nghe hai lần.",
"""Tom: Hi, Linda. You don't look very happy. What's up?
Linda: It's my parents again. They're always complaining about my hair.
Tom: Your hair? I think it looks great.
Linda: They say the colour is too bright for school. They'd like me to look more natural.
Tom: I see. When did you dye it?
Linda: On Saturday. It cost me all my birthday money.
Tom: Perhaps they are thinking of the school rules, not of you.
Linda: Maybe. What about you? Do you ever argue with your parents?
Tom: Not about clothes or hair. We argue about my phone. They take it away at nine o'clock every evening.
Linda: Nine o'clock! That's early. Why?
Tom: They say I need more sleep. And my mother worries about my eyes.
Linda: Well, she has a point. You do look tired in the mornings.
Tom: I know. But I use my phone to learn Spanish. It isn't only for games.
Linda: Then show them. Let them see one of your lessons.
Tom: That's a good idea. And you could offer to pay for the next haircut yourself.
Linda: All right. Let's both talk to our parents at the weekend.""",
[
 ln("Linda's parents are always complaining about her ___.", "hair|hair colour|hair color", "Linda: “They're always complaining about my hair.”", "Bố mẹ Linda lúc nào cũng phàn nàn về mái tóc của bạn ấy."),
 ln("They would like Linda to look more ___.", "natural", "Linda: “They'd like me to look more natural.”", "Họ muốn Linda trông tự nhiên hơn."),
 ln("Linda paid for the hair colour with her ___ money.", "birthday", "Linda: “It cost me all my birthday money.”", "Linda trả tiền nhuộm tóc bằng tiền mừng sinh nhật."),
 ln("Tom's parents take his phone away at ___ every evening.", "nine o'clock|nine|9 o'clock|9|9 p.m.|9 pm|9pm|nine p.m.|nine pm|9:00|9.00|21:00", "Tom: “They take it away at nine o'clock every evening.”", "Bố mẹ Tom cất điện thoại của bạn ấy lúc chín giờ mỗi tối."),
 ln("Tom's mother is worried about his ___.", "eyes|eyesight", "Tom: “And my mother worries about my eyes.”", "Mẹ Tom lo cho mắt của bạn ấy."),
 ln("Tom uses his phone to learn ___.", "Spanish", "Tom: “But I use my phone to learn Spanish.”", "Tom dùng điện thoại để học tiếng Tây Ban Nha."),
], """• be always + V-ing: lúc nào cũng (phàn nàn, tỏ ý khó chịu). • have a point: nói có lí. • dye: nhuộm.
Mẹo làm bài: đọc trước dòng ghi chú để biết cần danh từ, tính từ hay giờ giấc; chép đúng từ nghe được, không tự đổi.""")

build(17, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
