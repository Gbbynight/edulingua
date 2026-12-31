from kit9 import *

mcq = ([
 mc(G, "___ hard you shake this bottle, the oil and the water will separate again.", "However|Whatever|Somehow|Although", "However + adj/adv + S + V: dù … đến đâu.", "hard là trạng từ → However hard.", ("whatever + danh từ/mệnh đề.", "somehow: bằng cách nào đó.", "although không đứng ngay trước hard you shake."), "Dù bạn lắc chai này mạnh đến đâu, dầu và nước cũng sẽ lại tách ra."),
 mc(G, "Nobody could explain ___ such a heavy piano to the third floor.", "how they had carried|how had they carried|that they had carried|they had carried", "Câu hỏi gián tiếp: từ hỏi + S + V.", "→ how they had carried.", ("Không đảo ngữ trong câu hỏi gián tiếp.", "Cần từ hỏi chỉ cách thức.", "Thiếu từ nối."), "Không ai giải thích được họ đã khiêng cây đàn piano nặng như vậy lên tầng ba bằng cách nào."),
 mc(G, "In spite of ___ no map, we found the temple before dark.", "having|we had|had|have", "in spite of + V-ing/N.", "→ having no map.", ("in spite of không đi với mệnh đề.", "Sau of cần V-ing.", "Sau of cần V-ing."), "Dù không có bản đồ, chúng tôi vẫn tìm được ngôi đền trước khi trời tối."),
 mc(G, "They live in a ___ building near the old harbour.", "ten-storey|ten-storeys|ten storeys|tenth-storey", "Số + danh từ số ít, có gạch nối, làm tính từ.", "→ a ten-storey building.", ("Danh từ trong tính từ ghép không thêm s.", "Đứng trước danh từ phải là tính từ ghép.", "tenth-storey: ở tầng thứ mười, sai nghĩa."), "Họ sống trong một tòa nhà mười tầng gần bến cảng cũ."),
 mc(G, "That's not my umbrella. Mine is blue, so this one must be ___.", "yours|your|your's|you", "Đại từ sở hữu đứng một mình: yours.", "= your umbrella → yours.", ("your + danh từ.", "yours không có dấu nháy.", "you không chỉ sở hữu."), "Đó không phải ô của tôi. Ô tôi màu xanh, nên chiếc này chắc là của bạn."),
 mc(V, "The city has taken strict ___ to keep lorries out of the centre.", "measures|steps up|ways|acts", "take measures to do something: thực hiện biện pháp.", "Cụm cố định → take measures.", ("take steps, không có up.", "Không nói take ways.", "Không nói take acts."), "Thành phố đã thực hiện các biện pháp nghiêm ngặt để xe tải không vào trung tâm."),
 mc(V, "Safety must always be our first ___ on the mountain.", "priority|prior|privilege|principal", "first priority: ưu tiên hàng đầu.", "→ first priority.", ("prior: trước (tính từ).", "privilege: đặc quyền.", "principal: hiệu trưởng; chính."), "An toàn phải luôn là ưu tiên hàng đầu của chúng ta khi ở trên núi.", ["priority|praɪˈɒrəti|sự ưu tiên"]),
 mc(V, "The fire alarm ___ in the middle of the maths test, and everybody ran outside.", "went off|got off|rang off|took off", "go off: (chuông) reo.", "alarm → went off.", ("get off: xuống xe.", "ring off: cúp máy.", "take off: cất cánh, cởi ra."), "Chuông báo cháy reo giữa giờ kiểm tra toán và mọi người chạy ra ngoài."),
 mc(V, "She is very rich, but she is kind to everyone and never looks ___ people who are poor.", "down on|up at|forward to|into", "look down on: coi thường.", "kind to everyone → không coi thường.", ("look up at: ngước nhìn.", "look forward to: mong chờ.", "look into: điều tra, xem xét."), "Bà rất giàu nhưng tử tế với mọi người và không bao giờ coi thường người nghèo."),
 mc(V, "He is learning Portuguese with a ___ to working in Brazil.", "view|look|sight|plan", "with a view to V-ing: nhằm mục đích.", "Cụm cố định → with a view to.", ("Không nói with a look to.", "Không nói with a sight to.", "Không nói with a plan to working."), "Anh ấy học tiếng Bồ Đào Nha với mục đích sang Brazil làm việc."),
 mc(V, "Many schools have done ___ with morning bells altogether.", "away|up|down|out", "do away with: bỏ hẳn.", "+ with, altogether → away.", ("do up: sửa sang, cài cúc.", "Không nói do down with.", "Không nói do out with."), "Nhiều trường đã bỏ hẳn chuông buổi sáng."),
 mc(C, "“Would you mind if I opened the window?” – “___ It's really hot in here.”", "Not at all.|Yes, I would.|Yes, please don't.|Never again.", "Đồng ý với Would you mind …?: Not at all.", "Trời nóng nên đồng ý mở cửa sổ → Not at all.", ("Nghĩa là có phiền, trái với câu sau.", "Trái nghĩa với câu sau.", "Không dùng để đáp lời xin phép."), "“Bạn có phiền nếu mình mở cửa sổ không?” – “Không hề. Trong này nóng thật.”"),
], """• However + adv + S + V. • Câu hỏi gián tiếp không đảo ngữ. • in spite of + V-ing. • a ten-storey building. • yours. • take measures; first priority; go off; look down on; with a view to V-ing; do away with.""")

wfs = ([
 fw("Of all her business ideas, the noodle bar was the most ___. (SUCCESS)", "successful", "success → successful: thành công.", "the most + tính từ.", "Trong mọi ý tưởng kinh doanh của cô, quán mì là thành công nhất.", ["successful|səkˈsesfl|thành công"]),
 fw("The ___ of a new kind of frog has excited biologists. (DISCOVER)", "discovery", "discover → discovery: sự phát hiện.", "The … of → danh từ.", "Việc phát hiện một loài ếch mới khiến các nhà sinh học phấn khích.", ["discovery|dɪˈskʌvəri|sự phát hiện"]),
 fw("There is no easy ___ to the problem of plastic waste. (SOLVE)", "solution", "solve → solution: giải pháp.", "solution to: giải pháp cho.", "Không có giải pháp dễ dàng nào cho vấn đề rác thải nhựa.", ["solution|səˈluːʃn|giải pháp"]),
 fw("His pronunciation shows a great ___ since last term. (IMPROVE)", "improvement", "improve → improvement: sự tiến bộ.", "a great + danh từ.", "Phát âm của cậu ấy tiến bộ nhiều so với học kì trước.", ["improvement|ɪmˈpruːvmənt|sự cải thiện"]),
 fw("I'm still ___ whether to study art or medicine. (CERTAIN)", "uncertain", "certain → uncertain: không chắc.", "still … whether → chưa chắc chắn.", "Tôi vẫn chưa chắc nên học mĩ thuật hay y khoa.", ["uncertain|ʌnˈsɜːtn|không chắc chắn"]),
 fw("The dancers gave a wonderful ___ in the rain. (PERFORM)", "performance", "perform → performance: buổi biểu diễn.", "a wonderful + danh từ.", "Các vũ công đã có một màn biểu diễn tuyệt vời dưới mưa.", ["performance|pəˈfɔːməns|buổi biểu diễn"]),
 fw("To tell you the ___, I have never finished that book. (TRUE)", "truth", "true → truth: sự thật.", "to tell you the truth: nói thật.", "Nói thật với bạn, tôi chưa bao giờ đọc hết cuốn sách đó.", ["truth|truːθ|sự thật"]),
 fw("The two sisters have always had a close ___. (RELATION)", "relationship", "relation → relationship: mối quan hệ.", "a close relationship: quan hệ gần gũi.", "Hai chị em luôn có mối quan hệ thân thiết.", ["relationship|rɪˈleɪʃnʃɪp|mối quan hệ"]),
], """• successful, uncertain. • discovery, solution, improvement, performance, truth, relationship.""")

errors = ([
 fix("There [would be] a cinema on this corner, but it closed in 2005.", "used to be", "used to be: tình trạng đã từng có; would không dùng cho trạng thái.", "→ There used to be.", "Từng có một rạp chiếu phim ở góc phố này, nhưng nó đóng cửa năm 2005."),
 fix("After a [three-hours] flight we were all hungry.", "three-hour|three hour|3-hour", "Số + danh từ số ít làm tính từ.", "→ a three-hour flight.", "Sau chuyến bay ba tiếng, chúng tôi ai cũng đói."),
 fix("The chairs are [arranging] in a circle before every meeting.", "arranged", "Bị động: be + V3.", "Ghế được xếp → are arranged.", "Ghế được xếp thành vòng tròn trước mỗi cuộc họp."),
 fix("Only a [little] tickets are left, so hurry up.", "few", "a few + danh từ đếm được số nhiều.", "tickets → a few.", "Chỉ còn vài vé thôi, nhanh lên nhé."),
 fix("Neither of my brothers [know] how to swim.", "knows", "Neither of + N số nhiều + V số ít.", "→ knows.", "Cả hai anh em trai tôi đều không biết bơi."),
], """• used to be (trạng thái). • a three-hour flight. • be + V3. • a few + N đếm được. • Neither of … + V số ít.""")

preps = ([
 pp("That song was written ___ a sixteen-year-old girl.", "by", "Bị động + by + người làm.", "→ written by.", "Bài hát đó do một cô gái mười sáu tuổi viết."),
 pp("I was ___ the impression that the shop was open on Sundays.", "under", "be under the impression that: cứ tưởng rằng.", "→ under the impression.", "Tôi cứ tưởng cửa hàng mở cửa Chủ nhật."),
 pp("The children put a lot of work ___ their puppet show.", "into", "put work into: bỏ công sức vào.", "→ into their puppet show.", "Bọn trẻ đã bỏ nhiều công sức vào vở múa rối."),
 pp("When her aunt died, she came ___ a small house by the sea.", "into", "come into: thừa kế.", "→ came into a small house.", "Khi dì mất, cô được thừa kế một ngôi nhà nhỏ ven biển."),
 pp("Khoa was brought ___ by his grandparents in Bac Kan.", "up", "bring up: nuôi dạy.", "→ brought up.", "Khoa được ông bà nuôi dạy ở Bắc Kạn."),
], """• written by; under the impression; put work into; come into (thừa kế); bring up.""")

cl = ("Đọc bài về một con rô-bốt gấp quần áo và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""My uncle works for a company that wants to build a robot for the home. For three years his team has been trying to {1} a machine to do one simple thing: fold a T-shirt.

It sounds easy. A six-year-old can do it. But a robot in a car factory does the same movement again and again, {2} somebody changes the program. Every door is exactly like the last one. Clothes are different. A T-shirt {3} its shape each time you drop it, and a sock can hide inside a sleeve. The robot has to look, think and guess. My uncle's first machine needed twenty minutes for one shirt. It also {4} a tablecloth for a very large shirt and looked for the arms.

Last month the new robot folded ten shirts {5} two minutes. The whole team stood round it and cheered. {6}, when they gave it a pair of trousers, it stopped and did nothing at all.

“People think that hard jobs are hard and easy jobs are easy,” my uncle says. “For robots, it's the other way {7}.” He still folds his own shirts, and {8} he does it, he looks at his hands with great respect.""",
[
 ("teach|learn|study|explain", "teach somebody/something to do: dạy … làm.", "Đội dạy máy gấp áo → teach.", ("learn: học.", "study: nghiên cứu, học.", "explain … to, không đi với to V như vậy.")),
 ("until|while|since|during", "until: cho tới khi.", "Lặp lại cho tới khi có người đổi chương trình.", ("while: trong khi.", "since: từ khi.", "during + danh từ.")),
 ("changes|turns|exchanges|moves", "change shape: đổi hình dạng.", "its shape → changes.", ("turn: quay, trở nên.", "exchange: trao đổi.", "move: di chuyển.")),
 ("mistook|thought|confused|believed", "mistake A for B: nhầm A với B.", "+ for → mistook.", ("think không đi với for theo nghĩa này.", "confuse A with B.", "believe không đi với for.")),
 ("in|for|since|by", "in + khoảng thời gian: trong vòng.", "Hoàn thành trong hai phút → in.", ("for: kéo dài suốt.", "since + mốc thời gian.", "by + mốc thời gian.")),
 ("However|Therefore|Besides|Moreover", "However: tuy nhiên.", "Gấp áo giỏi nhưng gặp quần thì đứng im → However.", ("Therefore: vì vậy.", "Besides: ngoài ra.", "Moreover: hơn nữa.")),
 ("round|back|out|over", "the other way round: ngược lại.", "Cụm cố định → round.", ("Không nói the other way back.", "Không nói the other way out.", "Không nói the other way over.")),
 ("whenever|whatever|wherever|whoever", "whenever: mỗi khi.", "Mỗi khi gấp áo → whenever.", ("whatever: bất cứ cái gì.", "wherever: bất cứ đâu.", "whoever: bất cứ ai.")),
],
"""• teach … to V; until; change shape; mistake A for B; in two minutes; the other way round; whenever.""",
"""Chú tôi làm cho một công ty muốn chế tạo rô-bốt dùng trong nhà. {1}Suốt ba năm nay, nhóm của chú cố dạy một cỗ máy làm một việc đơn giản: gấp áo phông.

Nghe thì dễ. Một đứa trẻ sáu tuổi cũng làm được. {2}Nhưng một con rô-bốt trong nhà máy ô tô lặp đi lặp lại cùng một động tác, cho tới khi có người đổi chương trình. Cánh cửa nào cũng giống hệt cánh cửa trước. Quần áo thì khác. {3}Áo phông đổi hình dạng mỗi lần bạn thả nó xuống, và một chiếc tất có thể trốn trong ống tay áo. Rô-bốt phải nhìn, suy nghĩ và đoán. Cỗ máy đầu tiên của chú tôi cần hai mươi phút cho một chiếc áo. {4}Nó còn nhầm một tấm khăn trải bàn với một chiếc áo rất to và đi tìm hai ống tay.

{5}Tháng trước, con rô-bốt mới gấp được mười chiếc áo trong hai phút. Cả nhóm đứng quanh nó và reo hò. {6}Tuy nhiên, khi họ đưa cho nó một chiếc quần dài, nó dừng lại và chẳng làm gì cả.

“Mọi người nghĩ việc khó thì khó, việc dễ thì dễ,” chú tôi nói. {7}“Với rô-bốt thì ngược lại.” {8}Chú vẫn tự gấp áo của mình, và mỗi khi gấp, chú lại nhìn đôi tay mình với lòng kính trọng lớn.""")

reading = ("Đọc bài về những vạch kẻ trên thân tàu và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""If you look at the side of a large cargo ship, you will see a circle with a line through it, painted not far above the water. It looks like a badge, but it has saved thousands of lives.

A ship floats because it pushes water out of the way, and the water pushes back. The more goods you put on board, the deeper the ship sits. There is always a point at which one more box is one too many. In the nineteenth century some owners passed that point on purpose. Extra goods meant extra money, and if an old ship was lost in a storm, the insurance company paid. Sailors called these vessels "coffin ships".

Samuel Plimsoll, a British politician, was not a sailor. He had been a coal merchant, and he had once been so poor that he knew how it felt to have no choice. He wrote a book about the ships, and it made him many enemies in Parliament. In 1875, when a new law was delayed, he lost his temper there and shouted at the other members. He later had to say sorry, but the public loved him for it. The following year the law was passed, and every British ship had to carry a line on its side. If you could not see the line, the ship was carrying too much.

At first there was a weakness in the law: the owners themselves decided where to put the line. One captain is said to have painted his on the funnel. It took until the 1890s for the position to be fixed by rules.

Next to the circle there are now several short lines, because ships float higher in cold, salty sea than in warm rivers. The same ship, with the same goods, may be safe in one place and in danger in another. A coat of paint tells the captain the difference.""",
[
 ask("What happens when more goods are put on a ship?", "It sits lower in the water.|It moves faster.|It pushes away less water.|It costs less to insure.", "Tìm ý: “The more goods you put on board, the deeper the ship sits.”", "Càng nhiều hàng, tàu càng chìm sâu xuống.", ("Bài không nói về tốc độ.", "Tàu đẩy đi nhiều nước hơn.", "Bài không nói bảo hiểm rẻ đi."), "Khi chất thêm hàng lên tàu thì điều gì xảy ra? – Tàu nằm thấp hơn trong nước."),
 ask("Why did some owners overload their ships?", "They earned more and lost nothing if the ship sank.|They wanted to help the sailors.|They did not know that it was dangerous.|The law told them to do it.", "Tìm ý: “Extra goods meant extra money… the insurance company paid.”", "Chở thêm thì được thêm tiền, tàu chìm thì có bảo hiểm trả.", ("Thủy thủ là người chịu nguy hiểm.", "Họ làm vậy có chủ ý (on purpose).", "Lúc đó chưa có luật."), "Vì sao một số chủ tàu chở quá tải? – Họ kiếm được nhiều hơn mà tàu chìm cũng không mất gì."),
 ask("What do we learn about Samuel Plimsoll?", "He got angry in Parliament.|He owned several ships.|He worked as a captain.|He refused to say sorry.", "Tìm ý: “he lost his temper there and shouted at the other members”.", "Ông nổi nóng trong Nghị viện.", ("Bài không nói ông có tàu.", "“was not a sailor”.", "“He later had to say sorry”."), "Ta biết gì về Samuel Plimsoll? – Ông từng nổi nóng trong Nghị viện."),
 ask("What was wrong with the first law?", "Owners could choose the position of the line.|The line was too small to see.|Captains were not allowed to paint.|It was only for new ships.", "Tìm ý: “the owners themselves decided where to put the line”.", "Chủ tàu tự quyết định chỗ kẻ vạch.", ("Bài không nói vạch quá nhỏ.", "Có thuyền trưởng còn sơn lên ống khói.", "“every British ship”."), "Luật đầu tiên có gì chưa ổn? – Chủ tàu được tự chọn vị trí vạch."),
 ask("Why are there several short lines next to the circle?", "Water is not the same everywhere.|Ships are painted many times.|Each line shows a different kind of goods.|One line may disappear in a storm.", "Suy luận: “ships float higher in cold, salty sea than in warm rivers”.", "Nước mỗi nơi mỗi khác nên cần nhiều vạch.", ("Bài không nói về số lần sơn.", "Vạch cho biết loại nước, không phải loại hàng.", "Bài không nói vạch bị mất."), "Vì sao có nhiều vạch ngắn cạnh vòng tròn? – Nước ở mỗi nơi không giống nhau."),
], """• cargo ship: tàu chở hàng. • on purpose: cố ý. • insurance: bảo hiểm. • coffin: quan tài. • lose one's temper: nổi nóng. • funnel: ống khói tàu.
Mẹo làm bài: đáp án thường diễn đạt lại ý trong bài bằng từ khác (sits deeper = sits lower in the water).""",
"""Nếu nhìn vào mạn một con tàu chở hàng lớn, bạn sẽ thấy một vòng tròn có một vạch ngang qua, sơn không xa phía trên mặt nước. Trông nó như một tấm phù hiệu, nhưng nó đã cứu hàng nghìn mạng người.

Tàu nổi vì nó đẩy nước ra, và nước đẩy lại. Càng chất nhiều hàng, tàu càng chìm sâu. Luôn có một điểm mà thêm một thùng nữa là quá nhiều. Vào thế kỉ mười chín, một số chủ tàu cố ý vượt qua điểm đó. Thêm hàng là thêm tiền, và nếu một con tàu cũ mất trong bão thì công ty bảo hiểm trả tiền. Thủy thủ gọi những con tàu này là "tàu quan tài".

Samuel Plimsoll, một chính trị gia người Anh, không phải thủy thủ. Ông từng buôn than, và từng nghèo đến mức hiểu cảm giác không có lựa chọn nào. Ông viết một cuốn sách về những con tàu ấy, và nó khiến ông có nhiều kẻ thù trong Nghị viện. Năm 1875, khi một đạo luật mới bị trì hoãn, ông nổi nóng ngay tại đó và hét vào các nghị sĩ khác. Sau này ông phải xin lỗi, nhưng công chúng yêu mến ông vì chuyện đó. Năm sau, luật được thông qua, và mọi tàu của Anh phải có một vạch kẻ trên mạn. Nếu không nhìn thấy vạch nghĩa là tàu chở quá nhiều.

Ban đầu luật có một điểm yếu: chính chủ tàu quyết định kẻ vạch ở đâu. Người ta kể rằng có thuyền trưởng sơn vạch của mình lên ống khói. Phải tới những năm 1890, vị trí vạch mới được quy định rõ.

Cạnh vòng tròn giờ có vài vạch ngắn, vì tàu nổi cao hơn ở vùng biển lạnh, mặn so với ở những dòng sông ấm. Cùng một con tàu, cùng số hàng đó, có thể an toàn ở nơi này và nguy hiểm ở nơi khác. Một lớp sơn cho thuyền trưởng biết sự khác biệt.""")

op = ("Đọc bài về những ngày Chủ nhật không ô tô và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Once a month our street is closed {1} traffic from eight in the morning to five in the afternoon. The first car-free Sunday was a surprise. People stood on the pavement, as if they were afraid {2} the empty road. Then a small girl rode her bicycle down the middle of it, and nobody shouted {3} her.

Now the old men bring out {4} chess tables, and the noodle shop puts chairs outside. My mother, {5} has lived here for twenty years, says that she has met more neighbours in six months {6} in all the years before.

Of course, not everyone is happy. The man with the car wash loses a day's work, and visitors have to park a long way {7}. But last week, when it rained and the police opened the road again, a lot of people complained. We had got used {8} the sound of our own street.""",
[
 ("to", "closed to traffic: cấm xe cộ.", "→ closed to traffic."),
 ("of", "afraid of: sợ.", "→ afraid of the empty road."),
 ("at", "shout at somebody: quát ai.", "→ shouted at her."),
 ("their|the|some", "Tính từ sở hữu/mạo từ trước danh từ.", "bàn cờ của các ông → their."),
 ("who", "Mệnh đề quan hệ không xác định chỉ người.", "My mother, who has lived …."),
 ("than", "more … than.", "So sánh hơn → than."),
 ("away|off", "a long way away: ở xa.", "→ park a long way away."),
 ("to", "get used to: quen với.", "→ got used to the sound."),
],
"""• closed to; afraid of; shout at; who; more … than; a long way away; get used to.""",
"""{1}Mỗi tháng một lần, phố chúng tôi cấm xe từ tám giờ sáng tới năm giờ chiều. Chủ nhật không ô tô đầu tiên là một điều bất ngờ. {2}Mọi người đứng trên vỉa hè, như thể sợ con đường trống trơn. {3}Rồi một cô bé đạp xe ra giữa đường, và không ai quát cô cả.

{4}Giờ đây các cụ ông mang bàn cờ của mình ra, còn quán mì kê ghế ngoài trời. {5}{6}Mẹ tôi, người đã sống ở đây hai mươi năm, nói rằng trong sáu tháng mẹ gặp nhiều hàng xóm hơn tất cả những năm trước cộng lại.

Tất nhiên, không phải ai cũng vui. {7}Chủ tiệm rửa xe mất một ngày công, và khách tới chơi phải đỗ xe ở xa. Nhưng tuần trước, khi trời mưa và công an mở lại đường, rất nhiều người phàn nàn. {8}Chúng tôi đã quen với âm thanh của chính con phố mình.""")

rws = ([
 re_("People think that the fox took all our chickens. → The fox is thought ___ all our chickens.", ["to have taken"], "S + is thought + to have V3 (việc đã xảy ra).", "took → to have taken.", "Người ta nghĩ con cáo đã bắt hết gà nhà tôi."),
 re_("They never realised at any time that they were being filmed. → At no time ___ that they were being filmed.", ["did they realise", "did they realize"], "At no time + trợ động từ + S + V.", "→ did they realise.", "Không lúc nào họ nhận ra mình đang bị quay phim."),
 re_("As soon as the lights went out, the baby started to cry. → No sooner ___ out than the baby started to cry.", ["had the lights gone"], "No sooner had S V3 than ….", "→ had the lights gone.", "Đèn vừa tắt thì em bé bắt đầu khóc."),
 re_("It is late, but the library is still open. → Late ___, the library is still open.", ["as it is", "though it is"], "Adj + as/though + S + V: mặc dù.", "→ as it is.", "Dù đã muộn, thư viện vẫn mở cửa."),
 re_("The fog was so thick that the plane couldn't land. → If the fog ___ so thick, the plane could have landed.", ["hadn't been", "had not been"], "Điều kiện loại 3: If + had V3.", "was → hadn't been.", "Nếu sương mù không dày như vậy thì máy bay đã hạ cánh được."),
 re_("We decided to sell the old boat. → We made ___ the old boat.", ["a decision to sell", "the decision to sell", "our decision to sell"], "make a decision to V = decide to V.", "→ a decision to sell.", "Chúng tôi quyết định bán con thuyền cũ."),
], """• is thought to have V3. • At no time did …. • No sooner had … than. • Adj + as + S + be. • If … hadn't been. • make a decision to V.""")

kws = ([
 key("My cousin and I are completely different. (COMMON) → My cousin and I have ___.", ["nothing in common", "nothing at all in common", "absolutely nothing in common"], "have nothing in common: không có điểm chung.", "completely different → nothing in common.", "Anh họ tôi và tôi hoàn toàn khác nhau."),
 key("How can you bear that noise all day? (PUT) → How can you ___ that noise all day?", ["put up with"], "put up with: chịu đựng.", "bear → put up with.", "Sao bạn chịu được tiếng ồn đó cả ngày?"),
 key("We had no problem finding a hotel. (DIFFICULTY) → We ___ a hotel.", ["had no difficulty finding", "had no difficulty in finding", "didn't have any difficulty finding", "didn't have any difficulty in finding", "did not have any difficulty finding", "did not have any difficulty in finding"], "have no difficulty (in) V-ing.", "→ had no difficulty (in) finding.", "Chúng tôi tìm khách sạn không khó khăn gì."),
 key("They have cancelled the picnic because of the storm. (OFF) → The picnic ___ because of the storm.", ["has been called off"], "call off: hủy; bị động hiện tại hoàn thành.", "→ has been called off.", "Buổi dã ngoại đã bị hủy vì bão."),
 key("I can't possibly lend you my bike this week. (QUESTION) → Lending you my bike this week is ___.", ["out of the question", "completely out of the question", "absolutely out of the question"], "out of the question: không thể được.", "→ out of the question.", "Tuần này tôi không thể nào cho bạn mượn xe đạp."),
], """• have nothing in common. • put up with. • have no difficulty V-ing. • be called off. • out of the question.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe một cô thủ thư giới thiệu sách mới trên đài. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: With me today is Joanna, who works at the town library. Joanna, which new books are people fighting over?
Joanna: The first is called The Glass Road. It's about two brothers on a planet of ice.
Host: And is it a good story?
Joanna: To be honest, the story is rather ordinary. But I believed in those two brothers completely. I could hear their voices.
Host: What about The Last Lighthouse? Everyone's talking about it.
Joanna: I love the idea, and the writing is beautiful. But it has seven hundred pages, and it only needs three hundred.
Host: Is there anything for people who like to be frightened?
Joanna: Yes, Night School. The teachers in it are ghosts, and the students are trying to help them pass an exam. So it's frightening and funny.
Host: And for children?
Joanna: My Grandmother's Suitcase. It's a book of stories from fifteen countries, and each one is told by a grandmother. They're all true.
Host: Lovely. And your own favourite?
Joanna: A cookbook, I'm afraid. The Honest Kitchen. In every photograph the food looks a little bit burnt. At last, a book for people like me!""",
[
 lq("What does Joanna like about The Glass Road?", "The people in it seem real.|The story is unusual.|It is set in a hot country.|It has beautiful pictures.", "“But I believed in those two brothers completely.”", ("Cô nói cốt truyện khá bình thường.", "Truyện ở một hành tinh băng.", "Bài không nhắc tới tranh."), "Joanna thích điều gì ở The Glass Road? – Nhân vật trông như thật."),
 lq("What is wrong with The Last Lighthouse?", "It is too long.|The idea is bad.|The writing is poor.|It is too sad.", "“it has seven hundred pages, and it only needs three hundred”", ("Cô thích ý tưởng.", "Cô nói văn viết rất hay.", "Bài không nói truyện buồn."), "The Last Lighthouse dở ở đâu? – Quá dài."),
 lq("What is Night School about?", "Students who help some ghosts|Ghosts who attack a school|Teachers who fail an exam on purpose|Children who are afraid of the dark", "“The teachers in it are ghosts, and the students are trying to help them pass an exam.”", ("Hồn ma là giáo viên, không tấn công trường.", "Họ đang cố thi đỗ.", "Bài không nhắc tới."), "Night School kể về gì? – Những học sinh giúp mấy hồn ma."),
 lq("What is true of the stories in My Grandmother's Suitcase?", "They really happened.|They all come from one country.|They were written by children.|They are about travelling.", "“They're all true.”", ("Truyện đến từ mười lăm nước.", "Các bà kể chuyện.", "Vali chỉ có trong tên sách."), "Điều gì đúng về các truyện trong My Grandmother's Suitcase? – Chúng có thật."),
 lq("Why does Joanna like The Honest Kitchen?", "It shows food that isn't perfect.|It is cheaper than other cookbooks.|The recipes are very quick.|She took the photographs herself.", "“In every photograph the food looks a little bit burnt.”", ("Bài không nói về giá.", "Bài không nói món ăn nấu nhanh.", "Bài không nói cô chụp ảnh."), "Vì sao Joanna thích The Honest Kitchen? – Sách cho thấy những món ăn không hoàn hảo."),
], """• fight over: tranh nhau. • ordinary: bình thường. • lighthouse: ngọn hải đăng. • ghost: ma. • burnt: cháy, khét.
Mẹo làm bài: nghe kĩ câu sau But, vì ý kiến thật của người nói thường nằm ở đó.""")

lb = ("Nghe và điền từ", "Em sẽ nghe thông tin về dịch vụ thuyền chở khách trên sông. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Presenter: If you're tired of traffic, why not go to work by boat? Here's what you need to know about the new river taxis.
Presenter: They're easy to see, because they're all painted yellow. The boats run every day except Monday, when they're cleaned and checked.
Presenter: The first boat leaves at half past six in the morning, and the last one goes at ten at night.
Presenter: You can pay by phone or by card, but the drivers don't take cash.
Presenter: A single trip costs four pounds. Children under twelve travel free if they're with an adult.
Presenter: You don't have to book, but there are only twenty seats, so in summer it's a good idea to come early.
Presenter: Bicycles are welcome. Just leave them at the back of the boat. Dogs may travel too, but not on the seats, please.
Presenter: One last thing. If the river is very high, the boats can't go under the old bridge, so check the website after heavy rain.""",
[
 ln("Colour of the boats: ___", "yellow", "“they're all painted yellow”", "Màu của thuyền: vàng."),
 ln("No boats on ___", "Monday|Mondays", "“The boats run every day except Monday”", "Không có thuyền vào thứ Hai."),
 ln("How to pay: by phone or by ___", "card", "“You can pay by phone or by card, but the drivers don't take cash.”", "Cách trả tiền: bằng điện thoại hoặc bằng thẻ."),
 ln("Free for children under ___", "12|twelve", "“Children under twelve travel free if they're with an adult.”", "Miễn phí cho trẻ dưới 12 tuổi."),
 ln("Seats on the boat: ___", "20|twenty", "“there are only twenty seats”", "Số ghế: 20."),
 ln("Bicycles go at the ___ of the boat.", "back", "“Just leave them at the back of the boat.”", "Xe đạp để ở phía sau thuyền."),
], """• traffic: xe cộ, giao thông. • except: trừ. • single trip: chuyến một chiều. • adult: người lớn.
Mẹo làm bài: “by phone or by card” rồi mới tới “don't take cash” – từ sau but thường là bẫy.""")

build(37, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
