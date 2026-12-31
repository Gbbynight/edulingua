from kit9 import *

mcq = ([
 mc(G, "The kitchen walls are dirty. They need ___.", "repainting|to repaint|being repainted|repainted", "need + V-ing = need to be + V3: cần được làm gì.", "Tường cần được sơn lại → need repainting.", ("to repaint là chủ động; phải là to be repainted.", "Không dùng need being + V3.", "Sau need không dùng V3 trực tiếp."), "Tường bếp bẩn rồi. Cần sơn lại."),
 mc(G, "The old lady had the feeling that she ___ by someone in a dark coat.", "was being followed|was following|has followed|is being followed", "Bị động quá khứ tiếp diễn: was/were being + V3.", "Bà bị ai đó theo sau, lúc đó ở quá khứ → was being followed.", ("was following là chủ động, trái với by someone.", "has followed là chủ động và sai thì.", "Câu ở quá khứ (had) nên không dùng is."), "Bà cụ có cảm giác mình đang bị ai đó mặc áo khoác sẫm màu đi theo."),
 mc(G, "Hardly ___ closed the shop when three more customers arrived.", "had she|she had|did she|has she", "Hardly + had + S + V3 + when + quá khứ đơn.", "Hardly đứng đầu câu → đảo ngữ had she.", ("Sau Hardly đứng đầu câu phải đảo ngữ.", "closed ở đây là V3 đi với had; Hardly did cần động từ nguyên mẫu.", "Vế when dùng quá khứ nên cần had."), "Cô ấy vừa đóng cửa hàng thì có thêm ba khách đến."),
 mc(G, "This is ___ the most useful website for learning English pronunciation.", "by far|so far|as far|too far", "by far + the + so sánh nhất: vượt trội, … nhất hẳn.", "Nhấn mạnh the most useful → by far.", ("so far: cho đến nay, không đứng trước so sánh nhất để nhấn mạnh.", "as far (as): xa đến.", "too far: quá xa."), "Đây là trang web hữu ích nhất hẳn để học phát âm tiếng Anh."),
 mc(G, "The bridge was completed on time; ___, it cost much more than planned.", "however|therefore|moreover|otherwise", "however: tuy nhiên (nối hai ý đối lập).", "Đúng hạn nhưng tốn hơn dự kiến → however.", ("therefore: vì vậy.", "moreover: hơn nữa, thêm ý cùng chiều.", "otherwise: nếu không thì."), "Cây cầu hoàn thành đúng hạn; tuy nhiên, nó tốn kém hơn nhiều so với dự kiến."),
 mc(V, "A small motorbike is more ___ than a car because it uses less petrol.", "economical|economic|economy|economics", "economical: tiết kiệm; economic: thuộc về kinh tế.", "Tốn ít xăng → economical.", ("economic: thuộc về nền kinh tế.", "economy: nền kinh tế (danh từ).", "economics: kinh tế học."), "Xe máy nhỏ tiết kiệm hơn ô tô vì tốn ít xăng hơn.", ["economical|ˌiːkəˈnɒmɪkl|tiết kiệm"]),
 mc(V, "Whatever happens, your true friends will ___ by you.", "stand|sit|go|pass", "stand by somebody: ủng hộ, ở bên ai lúc khó khăn.", "Bạn thật sự luôn ở bên → stand by.", ("Không nói sit by theo nghĩa ủng hộ.", "go by: trôi qua.", "pass by: đi ngang qua."), "Dù có chuyện gì, những người bạn thật sự vẫn sẽ ở bên bạn.", ["stand by|stænd baɪ|ủng hộ, ở bên"]),
 mc(V, "The information in this letter is ___, so please don't show it to anyone.", "confidential|confident|confiding|considerate", "confidential: bảo mật, bí mật.", "Không cho ai xem → confidential.", ("confident: tự tin.", "confiding: hay tin người, hay tâm sự.", "considerate: chu đáo."), "Thông tin trong lá thư này là bảo mật, vì vậy xin đừng cho ai xem.", ["confidential|ˌkɒnfɪˈdenʃl|bảo mật"]),
 mc(V, "Three wooden houses were ___ away by last night's flood.", "washed|thrown|given|passed", "wash away: cuốn trôi.", "Lũ cuốn trôi nhà → washed away.", ("throw away: vứt đi.", "give away: cho đi, tiết lộ.", "pass away: qua đời."), "Ba ngôi nhà gỗ đã bị trận lũ đêm qua cuốn trôi.", ["wash away|wɒʃ əˈweɪ|cuốn trôi"]),
 mc(V, "The council is planning to ___ the museum by adding two more rooms.", "extend|spread|lengthen|stretch", "extend a building: mở rộng công trình.", "Thêm hai phòng → extend.", ("spread: lan ra, trải ra.", "lengthen: kéo dài về chiều dài.", "stretch: kéo giãn."), "Hội đồng dự định mở rộng bảo tàng bằng cách xây thêm hai phòng.", ["extend|ɪkˈstend|mở rộng"]),
 mc(V, "There has been a great ___ in his spelling since he began reading every night.", "improvement|proof|development of|advantage", "an improvement in something: sự tiến bộ về.", "Chính tả tốt lên → improvement in.", ("proof: bằng chứng.", "Đã có in nên không thêm of.", "advantage: lợi thế."), "Chính tả của cậu ấy tiến bộ rất nhiều kể từ khi cậu bắt đầu đọc sách mỗi tối."),
 mc(C, "“Do you think school uniforms are a good idea?” – “___ They save time and money.”", "Oh, absolutely.|I couldn't agree less.|You must be joking.|I doubt it.", "Absolutely: hoàn toàn đồng ý.", "Câu sau nêu lợi ích → đồng ý → Oh, absolutely.", ("I couldn't agree less: hoàn toàn không đồng ý.", "You must be joking: bạn đùa chắc, tỏ ý phản đối.", "I doubt it: tôi không nghĩ vậy."), "“Bạn có nghĩ đồng phục học sinh là ý hay không?” – “Hoàn toàn đồng ý. Đồng phục tiết kiệm thời gian và tiền bạc.”"),
], """• need + V-ing = need to be V3. • was being + V3. • Hardly had + S + V3 … when. • by far + so sánh nhất. • however: tuy nhiên. • economical (tiết kiệm) khác economic (kinh tế).
• stand by; confidential khác confident; wash away; extend a building; improvement in. • Absolutely: đồng ý; I couldn't agree less: không đồng ý.""")

wfs = ([
 fw("Our school is ___: we have students from nine different ethnic groups. (CULTURE)", "multicultural", "multi- (nhiều) + cultural: đa văn hóa.", "Học sinh từ chín dân tộc → multicultural.", "Trường tôi đa văn hóa: có học sinh của chín dân tộc khác nhau.", ["multicultural|ˌmʌltiˈkʌltʃərəl|đa văn hóa"]),
 fw("The film is about a boy with ___ powers who can talk to ghosts. (NATURE)", "supernatural|preternatural", "super- + natural = supernatural: siêu nhiên.", "Nói chuyện với ma → supernatural.", "Bộ phim kể về cậu bé có năng lực siêu nhiên, nói chuyện được với ma.", ["supernatural|ˌsuːpəˈnætʃrəl|siêu nhiên"]),
 fw("I'm rather shy, so I don't enjoy ___ with people I don't know. (SOCIAL)", "socialising|socializing", "social → socialise (động từ): giao lưu.", "enjoy + V-ing → socialising.", "Tôi khá nhút nhát nên không thích giao lưu với người lạ.", ["socialise|ˈsəʊʃəlaɪz|giao lưu"]),
 fw("Good ___ between parents and teachers helps children a lot. (COMMUNICATE)", "communication", "communicate → communication: sự trao đổi, liên lạc.", "Sau Good cần danh từ → communication.", "Sự trao đổi tốt giữa phụ huynh và giáo viên giúp ích cho trẻ rất nhiều."),
 fw("Smoked sausage is a ___ of the northern mountains. (SPECIAL)", "speciality|specialty", "special → speciality: đặc sản.", "Sau a cần danh từ → speciality.", "Lạp xưởng gác bếp là đặc sản của vùng núi phía Bắc.", ["speciality|ˌspeʃiˈæləti|đặc sản"]),
 fw("Many big cities are badly ___, so many families live in tiny flats. (POPULATE)", "overpopulated", "over- (quá mức) + populated = overpopulated: quá đông dân.", "Nhiều gia đình sống trong căn hộ bé xíu → overpopulated.", "Nhiều thành phố lớn quá đông dân, nên nhiều gia đình sống trong căn hộ bé xíu.", ["overpopulated|ˌəʊvəˈpɒpjuleɪtɪd|quá đông dân"]),
 fw("The island has only four hundred ___, and most of them are fishermen. (HABIT)", "inhabitants", "inhabit → inhabitant: cư dân.", "Sau four hundred cần danh từ số nhiều chỉ người → inhabitants.", "Hòn đảo chỉ có bốn trăm cư dân, và phần lớn là ngư dân.", ["inhabitant|ɪnˈhæbɪtənt|cư dân"]),
 fw("With only one road into town, traffic jams at rush hour are ___. (AVOID)", ["unavoidable"], "un- + avoid + -able = unavoidable: không thể tránh khỏi.", "Chỉ có một con đường → không tránh được tắc đường.", "Chỉ có một con đường vào thị trấn nên tắc đường giờ cao điểm là không tránh khỏi.", ["unavoidable|ˌʌnəˈvɔɪdəbl|không thể tránh khỏi"]),
], """• Tiền tố: multi- (nhiều), super- (siêu), over- (quá mức), un- (phủ định). • Danh từ: communication, speciality, inhabitants. • enjoy + V-ing: socialising.""")

errors = ([
 fix("If either of your brothers [call], please take a message.", "calls", "either of + danh từ số nhiều + động từ số ít.", "Chủ ngữ either → calls.", "Nếu một trong hai anh của bạn gọi thì nhớ ghi lại lời nhắn nhé."),
 fix("[Writing] in simple language, the guidebook is easy for everyone to follow.", "Written|Being written", "Phân từ quá khứ rút gọn mệnh đề bị động.", "Cuốn sách được viết → Written.", "Được viết bằng ngôn ngữ đơn giản, cuốn sách hướng dẫn dễ hiểu với mọi người."),
 fix("It was [such difficult] a puzzle that nobody could finish it.", "so difficult", "so + adj + a/an + N + that = such + a/an + adj + N + that.", "Trước a puzzle là tính từ → so difficult.", "Câu đố khó đến nỗi không ai giải xong."),
 fix("The doctor told him to give [off] sweet drinks.", "up", "give up: từ bỏ; give off: tỏa ra (mùi, nhiệt).", "Bỏ đồ uống ngọt → give up.", "Bác sĩ bảo ông ấy bỏ đồ uống ngọt."),
 fix("Lan enjoys [to collect] stamps from different countries.", "collecting", "enjoy + V-ing.", "→ collecting.", "Lan thích sưu tầm tem của các nước."),
], """• either of + N số nhiều + V số ít. • Written in … (bị động rút gọn). • so + adj + a/an + N + that. • give up khác give off. • enjoy + V-ing.""")

preps = ([
 pp("Even as a child, she had a talent ___ drawing animals.", "for", "a talent for something: năng khiếu về.", "talent đi với for.", "Ngay từ nhỏ cô ấy đã có năng khiếu vẽ động vật."),
 pp("Drivers must be aware ___ cyclists when they turn right.", "of", "be aware of: nhận biết, để ý đến.", "aware đi với of.", "Lái xe phải để ý đến người đi xe đạp khi rẽ phải."),
 pp("Turn off the television and concentrate ___ your homework.", "on|upon", "concentrate on: tập trung vào.", "concentrate đi với on.", "Tắt ti vi đi và tập trung làm bài tập."),
 pp("Owls sleep ___ day and hunt at night.", ["by"], "by day: vào ban ngày (đối với by night).", "day không có mạo từ → by day.", "Cú ngủ ban ngày và săn mồi ban đêm."),
 pp("It took the firefighters two hours to put ___ the fire at the market.", "out", "put out: dập tắt.", "Đi với the fire → put out.", "Lính cứu hỏa mất hai tiếng để dập tắt đám cháy ở chợ."),
], """• talent for; aware of; concentrate on; by day / by night; put out: dập tắt.""")

cl = ("Đọc bài về quán sửa đồ và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""When a toaster or a fan stops working, most of us throw it away and buy a new one. A group of neighbours in our town decided to {1} this habit. On the first Sunday of each month they {2} a repair café in the community hall, and anyone can come along with a broken object.

The rules are simple. The visitor and the volunteer sit down together and take the object {3}. Nobody just leaves a lamp on the table and goes for a coffee, since the {4} is to learn, not only to save money. The repairs are free, but there is a box by the door for those who would like to {5} something towards tools and tea.

Last year the café repaired over six hundred objects. That {6} about two tonnes of waste out of the local landfill. Not everything can be fixed, {7}, and some modern phones are almost impossible to open. The volunteers keep a list of such products and show it to visitors {8} they buy a new one.""",
[
 ("break|cut|destroy|miss", "break a habit: từ bỏ thói quen.", "Đi với habit → break.", ("Không nói cut a habit.", "Không nói destroy a habit.", "miss: nhớ, lỡ.")),
 ("run|do|play|work", "run a café: điều hành, tổ chức quán.", "Đi với a repair café → run.", ("Không nói do a café.", "Không nói play a café.", "work không có tân ngữ trực tiếp ở đây.")),
 ("apart|along|after|away", "take something apart: tháo rời.", "Phải tháo đồ ra mới sửa được → take apart.", ("take along: mang theo.", "take after: giống (người thân).", "take away: mang đi.")),
 ("aim|reason why|goal of|target for", "The aim is to V: mục đích là.", "… is to learn → aim.", ("reason why cần mệnh đề theo sau.", "goal of cần danh từ theo sau.", "target for cần danh từ theo sau.")),
 ("give|spend|cost|lend it", "give something towards: góp vào.", "Góp chút tiền mua dụng cụ và trà → give.", ("spend đi với on.", "cost có chủ ngữ là vật.", "Thừa tân ngữ it trước something.")),
 ("kept|held|stayed|remained", "keep something out of: giữ cho không vào.", "Giữ hai tấn rác không ra bãi rác → kept.", ("hold: cầm, tổ chức.", "stay không có tân ngữ.", "remain không có tân ngữ.")),
 ("though|although|despite|unless", "though đứng giữa hoặc cuối câu, sau dấu phẩy: tuy vậy.", "Đứng giữa hai dấu phẩy → though.", ("although phải đứng đầu mệnh đề.", "despite cần danh từ hoặc V-ing theo sau.", "unless: trừ khi, cần mệnh đề.")),
 ("before|until|while|during", "before + mệnh đề: trước khi.", "Xem danh sách trước khi mua cái mới → before.", ("until: cho đến khi, không hợp nghĩa.", "while: trong khi.", "during cần danh từ.")),
],
"""• break a habit; run a café; take apart; the aim is to V; give something towards; keep … out of. • though đứng giữa/cuối câu, although đứng đầu mệnh đề, despite + N/V-ing.""",
"""Khi máy nướng bánh mì hay cái quạt hỏng, phần lớn chúng ta vứt đi và mua cái mới. Một nhóm hàng xóm ở thị trấn tôi quyết định {1}từ bỏ thói quen này. Vào Chủ nhật đầu tiên mỗi tháng, họ {2}mở một quán sửa đồ ở nhà văn hóa, và ai cũng có thể mang đồ hỏng đến.

Quy định rất đơn giản. Khách và tình nguyện viên ngồi xuống cùng nhau và {3}tháo rời món đồ. Không ai chỉ để chiếc đèn lên bàn rồi đi uống cà phê, vì {4}mục đích là để học, không chỉ để tiết kiệm tiền. Sửa đồ miễn phí, nhưng cạnh cửa có một chiếc hộp cho những ai muốn {5}góp chút tiền mua dụng cụ và trà.

Năm ngoái quán đã sửa hơn sáu trăm món đồ. Điều đó {6}giúp khoảng hai tấn rác không phải ra bãi rác địa phương. {7}Tuy vậy, không phải thứ gì cũng sửa được, và một số điện thoại đời mới gần như không thể mở ra. Các tình nguyện viên lập danh sách những sản phẩm như thế và đưa cho khách xem {8}trước khi họ mua cái mới.""")

reading = ("Đọc bài về rừng ngập mặn và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Where rivers meet warm seas, the ground is soft, salty and covered by water twice a day. Most trees would die there within a week. Mangroves, however, have turned these difficult conditions to their advantage. Their roots rise above the mud like the legs of a spider, holding the tree steady and taking in air when the tide is low. Some kinds push salt out through their leaves, so that you can see tiny white crystals on them in the morning.

A mangrove forest is a nursery for the sea. Young fish, crabs and shrimps hide among the roots, where larger fish cannot follow them. When they are big enough, they swim out to open water. Fishermen who have never entered a mangrove forest may therefore depend on one for their income.

The trees protect people too. Their roots slow the waves down, and a wide belt of mangroves can take much of the force out of a storm before it reaches the land. They also trap mud carried by the river, so the coast slowly grows instead of being washed away. In addition, the wet soil below them stores large amounts of carbon.

In spite of all this, mangrove forests have been cut down in many countries to make room for shrimp ponds, roads and hotels. Planting new ones is possible, but it is not as easy as it looks. Seedlings that are put in the wrong place, for example where the water is too deep, usually die. Experts say that the cheapest and surest method is to protect the forests that are still standing.""",
[
 ask("How do mangrove roots help the tree?", "They hold it steady and take in air.|They push salt out in the morning.|They keep the ground dry.|They catch small fish for food.", "Đoạn 1: holding the tree steady and taking in air when the tide is low.", "Rễ vừa giữ cây vững vừa lấy không khí.", ("Lá mới là bộ phận đẩy muối ra.", "Đất vẫn ngập nước hai lần mỗi ngày.", "Cá con trú trong rễ, không bị rễ bắt."), "Rễ cây ngập mặn giúp cây thế nào? – Giữ cây đứng vững và lấy không khí."),
 ask("Why is a mangrove forest called “a nursery for the sea”?", "Young sea animals are safe there until they grow.|Children often visit it to learn about fish.|People raise fish there to sell.|Large fish go there to find food.", "nursery: nhà trẻ, nơi chăm sóc con non; đoạn 2 nói cá, cua, tôm con ẩn trong rễ.", "Con non được an toàn cho đến khi đủ lớn.", ("Bài không nói trẻ em đến tham quan.", "Ao tôm được nhắc ở đoạn 4 với ý phá rừng.", "Cá lớn không vào được giữa các rễ."), "Vì sao rừng ngập mặn được gọi là “nhà trẻ của biển”? – Vì sinh vật biển non được an toàn ở đó cho đến khi lớn."),
 ask("The word “them” in “larger fish cannot follow them” refers to ___.", "young fish, crabs and shrimps|the roots|the fishermen|bigger fish in open water", "Đại từ them thay cho danh từ số nhiều đã nhắc: các con non đang trốn.", "Cá lớn không đuổi theo được các con non.", ("Rễ không di chuyển nên không ai đuổi theo.", "Ngư dân được nhắc ở câu sau.", "Cá lớn là chủ ngữ của câu."), "Từ “them” trong câu chỉ – cá con, cua con và tôm con."),
 ask("Which benefit of mangroves is NOT mentioned?", "They provide wood for building boats.|They make storms less powerful.|They help the coast to grow.|They store carbon in the soil.", "Câu hỏi NOT: loại các ý có trong đoạn 3.", "Bài không nói đến gỗ đóng thuyền.", ("Có: take much of the force out of a storm.", "Có: the coast slowly grows.", "Có: stores large amounts of carbon."), "Lợi ích nào của rừng ngập mặn KHÔNG được nhắc đến? – Cung cấp gỗ đóng thuyền."),
 ask("What do experts recommend?", "Looking after the forests we already have|Planting seedlings in deeper water|Building shrimp ponds near hotels|Replacing mangroves with stronger trees", "Câu cuối: the cheapest and surest method is to protect the forests that are still standing.", "Bảo vệ rừng hiện có → looking after the forests we already have.", ("Trồng nơi nước quá sâu thì cây con chết.", "Ao tôm và khách sạn là lý do rừng bị phá.", "Bài không nhắc đến việc thay loại cây."), "Các chuyên gia khuyên điều gì? – Chăm sóc những khu rừng chúng ta đang có."),
],
"""• Từ quy chiếu: them = danh từ số nhiều vừa nhắc, thử thay vào câu để kiểm tra. • Hình ảnh: nursery = nơi nuôi con non. • Câu hỏi NOT: loại các ý có trong bài. • to protect the forests still standing = to look after the forests we already have.""",
"""Nơi các dòng sông gặp vùng biển ấm, đất mềm, mặn và bị nước phủ hai lần mỗi ngày. Hầu hết các loài cây sẽ chết ở đó trong vòng một tuần. Tuy nhiên, cây ngập mặn đã biến điều kiện khắc nghiệt này thành lợi thế. Rễ cây nhô lên khỏi bùn như chân nhện, giữ cây đứng vững và lấy không khí khi thủy triều xuống. Một số loài đẩy muối ra qua lá, nên buổi sáng có thể thấy những tinh thể trắng li ti trên lá.

Rừng ngập mặn là nhà trẻ của biển. Cá con, cua con và tôm con ẩn trong rễ cây, nơi cá lớn hơn không đuổi theo được. Khi đủ lớn, chúng bơi ra vùng nước rộng. Vì thế, những ngư dân chưa từng vào rừng ngập mặn vẫn có thể sống nhờ rừng.

Cây còn bảo vệ con người. Rễ cây làm sóng chậm lại, và một dải rừng ngập mặn rộng có thể làm giảm phần lớn sức mạnh của cơn bão trước khi bão vào đất liền. Chúng còn giữ lại phù sa do sông mang đến, nên bờ biển từ từ lấn ra thay vì bị cuốn trôi. Ngoài ra, lớp đất ướt bên dưới lưu giữ một lượng lớn các-bon.

Bất chấp tất cả, rừng ngập mặn ở nhiều nước đã bị chặt để lấy chỗ làm ao tôm, đường sá và khách sạn. Trồng rừng mới là việc có thể làm được, nhưng không dễ như ta tưởng. Cây con trồng sai chỗ, chẳng hạn nơi nước quá sâu, thường bị chết. Các chuyên gia nói cách rẻ nhất và chắc chắn nhất là bảo vệ những khu rừng còn lại.""")

op = ("Đọc đoạn văn về những viên gạch làm từ chai nhựa. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Our art teacher got tired {1} seeing plastic bags in the school yard, so she showed us how to make “bottle bricks”. You take an empty plastic bottle and fill it {2} clean, dry plastic waste. You keep pushing the plastic down with a stick {3} the bottle is as hard as a stone. It sounds easy, but one bottle can hold more {4} three hundred sweet wrappers, and it takes almost an hour to finish.

When we had made four hundred bricks, we used them to build a round bench. The bricks are held together {5} a mixture of clay and sand. {6} it has rained heavily many times since then, the bench has not moved.

Of course, bottle bricks are not the best answer {7} the problem of plastic. It would be better {8} to use so much of it in the first place. Making them has at least taught us how much we throw away.""",
[
 ("of", "get tired of + V-ing: chán.", "tired đi với of."),
 ("with", "fill something with: đổ đầy bằng.", "fill đi với with."),
 ("until|till", "until + mệnh đề: cho đến khi.", "Ấn nhựa xuống cho đến khi chai cứng → until."),
 ("than", "more than + số: hơn.", "more … three hundred → than."),
 ("by|with|using", "be held together by/with: được gắn kết bằng.", "Thể bị động, nêu chất kết dính → by."),
 ("Although|Though|While|Whilst", "Although + mệnh đề: mặc dù.", "Mưa to nhiều lần nhưng ghế không xê dịch → Although."),
 ("to", "the answer to a problem: lời giải cho vấn đề.", "answer đi với to."),
 ("not|never", "It would be better (not) to V: tốt hơn là (không) nên.", "Tốt hơn là đừng dùng quá nhiều nhựa ngay từ đầu → not."),
],
"""• tired of + V-ing; fill … with; until + mệnh đề; more than + số; held together by; the answer to. • Although + mệnh đề. • It would be better not to V.""",
"""Cô giáo mĩ thuật của chúng tôi {1}chán cảnh thấy túi ni lông trong sân trường, nên cô dạy chúng tôi làm “gạch chai”. Bạn lấy một chai nhựa rỗng và {2}nhồi đầy rác nhựa sạch, khô vào đó. Bạn cứ dùng que ấn nhựa xuống {3}cho đến khi chai cứng như đá. Nghe thì dễ, nhưng một chai có thể chứa {4}hơn ba trăm vỏ kẹo, và mất gần một giờ mới làm xong.

Khi làm được bốn trăm viên, chúng tôi dùng chúng để xây một chiếc ghế dài hình tròn. Các viên gạch {5}được gắn với nhau bằng hỗn hợp đất sét và cát. {6}Mặc dù từ đó đến nay trời đã nhiều lần mưa to, chiếc ghế vẫn không xê dịch.

Tất nhiên, gạch chai không phải là {7}lời giải tốt nhất cho vấn đề rác nhựa. {8}Tốt hơn là ngay từ đầu đừng dùng nhiều nhựa đến thế. Việc làm gạch ít nhất cũng cho chúng tôi thấy mình vứt đi nhiều đến mức nào.""")

rws = ([
 re_("We may lose the way, so let's take a map. → Let's take a map in case ___.", ["we lose the way", "we lose our way", "we get lost", "we should lose the way", "we should get lost", "we should lose our way"], "in case + S + hiện tại đơn: phòng khi.", "Sau in case không dùng may/will → we lose the way.", "Chúng ta mang bản đồ đi phòng khi bị lạc."),
 re_("“I won't be late again,” Phong said to his teacher. → Phong promised his teacher ___ late again.", ["not to be", "never to be", "that he wouldn't be", "that he would not be", "he wouldn't be", "he would not be", "that he would never be", "he would never be", "that he won't be", "he won't be", "that he will not be", "he will not be"], "promise somebody (not) to V: hứa với ai (không) làm gì.", "I won't be → not to be.", "Phong hứa với thầy sẽ không đến muộn nữa."),
 re_("Because of the storm, the children couldn't go to school. → The storm prevented the children ___ to school.", ["from going", "going", "from getting", "getting"], "prevent somebody from + V-ing: ngăn ai làm gì.", "couldn't go → prevented … from going.", "Cơn bão khiến bọn trẻ không đến trường được."),
 re_("I don't usually get up so early. → I'm not used to ___.", ["getting up so early", "getting up this early", "getting up that early", "getting up early", "getting up so early in the morning", "waking up so early"], "be used to + V-ing: quen với việc.", "to là giới từ → getting up so early.", "Tôi không quen dậy sớm như vậy."),
 re_("She started playing chess when she was six. → She has ___ she was six.", ["played chess since", "been playing chess since", "played chess ever since", "been playing chess ever since", "been a chess player since"], "started + V-ing + when … = has + V3 / has been + V-ing + since ….", "started … when she was six → has played chess since.", "Cô ấy chơi cờ từ khi sáu tuổi."),
 re_("They were tired because they had walked all night. → If they ___, they wouldn't have been tired.", ["hadn't walked all night", "had not walked all night", "hadn't been walking all night", "had not been walking all night", "hadn't walked the whole night", "had not walked the whole night", "hadn't walked through the night"], "Câu điều kiện loại 3: If + had (not) + V3, would (not) have + V3.", "Thực tế đã đi bộ cả đêm → hadn't walked all night.", "Nếu không đi bộ cả đêm thì họ đã không mệt."),
], """• in case + hiện tại đơn. • promise (somebody) not to V. • prevent somebody from + V-ing. • be used to + V-ing. • started when … = have done since …. • If + had not + V3, would not have + V3.""")

kws = ([
 key("They postponed the football match because of the heavy rain. (OFF) → The football match ___ because of the heavy rain.", ["was put off", "was put off by them", "had to be put off", "got put off"], "put off = postpone; bị động: was put off.", "postponed → was put off.", "Trận bóng đá bị hoãn vì mưa to."),
 key("“What is the depth of this lake?” Minh asked the guide. (DEEP) → Minh asked the guide ___.", ["how deep the lake was", "how deep this lake was", "how deep that lake was", "how deep the lake is", "how deep this lake is", "how deep that lake is"], "Câu hỏi gián tiếp: asked + O + từ hỏi + S + V (không đảo ngữ).", "What is the depth → how deep the lake was.", "Minh hỏi hướng dẫn viên hồ sâu bao nhiêu."),
 key("Quang spent three hours repairing the radio. (TOOK) → It ___ the radio.", ["took Quang three hours to repair", "took Quang three hours to fix", "took three hours for Quang to repair", "took him three hours to repair", "took Quang 3 hours to repair"], "It takes somebody + thời gian + to V.", "spent three hours repairing → took Quang three hours to repair.", "Quang mất ba tiếng để sửa chiếc đài."),
 key("“You've broken my glasses, Tam!” said Hoa. (ACCUSED) → Hoa ___ her glasses.", ["accused Tam of breaking", "accused Tam of having broken"], "accuse somebody of + V-ing: buộc tội ai làm gì.", "You've broken → accused Tam of breaking.", "Hoa trách Tâm làm vỡ kính của mình."),
 key("It was wrong of you to open my letter. (OUGHT) → You ___ my letter.", ["oughtn't to have opened", "ought not to have opened", "ought never to have opened", "ought to not have opened", "ought not have opened"], "ought not to have + V3: đáng lẽ không nên làm.", "wrong of you to open (đã mở) → ought not to have opened.", "Bạn đáng lẽ không nên mở thư của tôi."),
], """• put off = postpone. • What is the depth …? = how deep …. • It takes somebody + thời gian + to V. • accuse somebody of + V-ing. • ought not to have + V3.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe bạn Amy nói trước lớp về một tháng không dùng điện thoại thông minh. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Amy: Hi, everyone. Today I want to tell you about my month without a smartphone.
Amy: It wasn't my idea. My phone fell into a swimming pool in June, and my parents said that I had to save up for a new one.
Amy: My mum gave me her old phone. It could make calls and send messages, and that was all.
Amy: The first week was awful. I kept putting my hand in my pocket, even when I was asleep, my sister says!
Amy: The strangest thing was the bus. I had never really looked out of the window before. I discovered that we pass a pond with swans in it every day.
Amy: I was afraid that my friends would forget about me. In fact, they started coming to my house, because it was easier than sending me messages.
Amy: My marks didn't get better, I must say. But I began to sleep well, and I stopped having headaches.
Amy: Now for the bad side. I got lost twice, because I couldn't use a map on the screen. And I missed a football practice when the time was changed online.
Amy: At the end of July, I had enough money. Did I buy a new smartphone? Yes, I did.
Amy: But I leave it in the kitchen at night, and on Sundays I don't switch it on. Try it for one day, and tell me what you see from the bus!""",
[
 lq("Why did Amy stop using her smartphone?", "It was damaged by water.|Her teacher asked her to.|She had bad marks.|She wanted to try something new.", "“My phone fell into a swimming pool in June.”", ("Bài không nhắc tới giáo viên.", "Điểm số được nhắc tới sau đó, không phải lí do.", "“It wasn't my idea.”"), "Vì sao Amy ngừng dùng điện thoại thông minh? – Máy bị hỏng vì nước."),
 lq("What did Amy discover on the bus?", "Something interesting along the bus route|A new way to use her phone|A friend from her class|Her sister's old phone", "“we pass a pond with swans in it every day.” – một điều thú vị trên đường đi.", ("Chiếc điện thoại cũ chỉ gọi và nhắn tin.", "Bài không nói Amy gặp bạn cùng lớp trên xe.", "Điện thoại cũ là của mẹ."), "Amy phát hiện ra điều gì trên xe buýt? – Một cảnh thú vị trên đường xe buýt đi qua."),
 lq("What happened to Amy's friendships?", "Her friends visited her more.|Her friends forgot her.|She quarrelled with her friends.|She made friends online.", "“they started coming to my house, because it was easier than sending me messages.”", ("Đó chỉ là điều Amy lo sợ.", "Bài không nhắc tới cãi nhau.", "Amy không dùng mạng trong tháng đó."), "Tình bạn của Amy ra sao? – Các bạn tới nhà chơi nhiều hơn."),
 lq("Which of these got better during the month?", "Amy's sleep|Amy's marks|Amy's football|Amy's map reading", "“I began to sleep well, and I stopped having headaches.”", ("“My marks didn't get better.”", "Amy lỡ một buổi tập bóng.", "Amy bị lạc hai lần."), "Trong tháng đó, điều gì tốt lên? – Giấc ngủ của Amy."),
 lq("What does Amy do now?", "She has a day each week without her phone.|She has no smartphone.|She keeps her phone in her bedroom.|She only uses her mother's phone.", "“on Sundays I don't switch it on.”", ("Amy đã mua điện thoại mới.", "Ban đêm Amy để điện thoại ở bếp.", "Amy chỉ dùng máy của mẹ trong tháng đó."), "Bây giờ Amy làm gì? – Mỗi tuần có một ngày không dùng điện thoại."),
], """• save up: để dành tiền. • pond: ao. • swan: thiên nga. • headache: đau đầu.
Mẹo làm bài: I was afraid that … nói về nỗi lo, In fact … mới nói về điều đã xảy ra.""")

lb = ("Nghe và điền từ", "Em sẽ nghe cô giáo dặn học sinh về chuyến đi thăm trang trại. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Miss Hall: Listen carefully, please, everybody. This is about our visit to Green Farm.
Miss Hall: We were going to go this Tuesday, but the farmer has asked us to change the day. We are now going on Wednesday.
Miss Hall: The bus will leave at a quarter past eight, so please be here by eight o'clock. We can't wait for anybody.
Miss Hall: At the farm, we'll work in two groups. The first group will collect the eggs, and the second group will feed the goats.
Miss Hall: After an hour, you'll change over, so everybody will do both.
Miss Hall: At twelve, we'll have lunch in the barn. The farmer's wife is making soup for us, so you only need to bring some bread and fruit.
Miss Hall: In the afternoon, you'll learn how to make butter, and you can take some home.
Miss Hall: Now, clothes. It rained all last week, and there is mud everywhere. Please wear boots, not trainers.
Miss Hall: You mustn't bring any food for the animals. Last year somebody gave a cow some chocolate, and it was ill for days.
Miss Hall: Finally, I need a letter from your parents. Please give it to me by Monday.""",
[
 ln("New day of the visit: ___", "Wednesday", "“We were going to go this Tuesday” nhưng “We are now going on Wednesday.”", "Ngày đi mới: thứ Tư."),
 ln("The first group will collect the ___.", "eggs", "“The first group will collect the eggs.”", "Nhóm một sẽ nhặt trứng."),
 ln("Lunch at the farm: ___ made by the farmer's wife", "soup", "“The farmer's wife is making soup for us.”", "Bữa trưa ở trang trại: món súp do vợ người nông dân nấu."),
 ln("In the afternoon, students will learn to make ___.", "butter", "“In the afternoon, you'll learn how to make butter.”", "Buổi chiều, học sinh học làm bơ."),
 ln("Students should wear ___.", "boots", "“Please wear boots, not trainers.”", "Học sinh nên đi ủng."),
 ln("Give Miss Hall a letter from your parents by ___.", "Monday", "“I need a letter from your parents. Please give it to me by Monday.”", "Nộp cho cô Hall thư của phụ huynh chậm nhất vào thứ Hai."),
], """• barn: nhà kho ở trang trại. • mud: bùn. • trainers: giày thể thao. • change over: đổi cho nhau.
Mẹo làm bài: We were going to … nói về kế hoạch cũ đã đổi, đáp án nằm ở câu sau.""")

build(10, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
