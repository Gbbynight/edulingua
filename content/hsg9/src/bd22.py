from kit9 import *

mcq = ([
 mc(G, "The parcel was sent two weeks ago. It ___ by now, but there is still no sign of it.", "should have arrived|must have arrived|should arrive|can have arrived", "should have + V3: đáng lẽ đã xảy ra (nhưng chưa).", "by now, nhưng vẫn chưa thấy → should have arrived.", ("must have arrived: chắc chắn đã đến, trái với vế sau.", "by now cần dạng hoàn thành.", "Không dùng can have + V3 trong câu khẳng định như vậy."), "Bưu kiện đã được gửi hai tuần trước. Đáng lẽ giờ này nó phải tới rồi, nhưng vẫn chưa thấy đâu."),
 mc(G, "___ as he was, the boatman went back into the water to save the dog.", "Exhausted|Exhausting|Exhaust|He exhausted", "Adj/V3 + as + S + be: mặc dù.", "Người chèo thuyền kiệt sức → Exhausted.", ("exhausting: gây mệt mỏi (việc, vật).", "Động từ nguyên mẫu, không hợp cấu trúc.", "Thừa chủ ngữ."), "Dù đã kiệt sức, người chèo thuyền vẫn lao xuống nước lần nữa để cứu con chó."),
 mc(G, "We tried five recipes from the book, ___ worked.", "none of which|none of them|which none|and none of which", "none of which: mệnh đề quan hệ chỉ vật, có từ chỉ số lượng.", "Nối bằng dấu phẩy → none of which.", ("Hai mệnh đề độc lập không nối bằng dấu phẩy.", "Sai trật tự.", "Đã có which thì không dùng and."), "Chúng tôi thử năm công thức trong sách, chẳng công thức nào thành công."),
 mc(G, "___ with his neighbour about the fence last night, Mr Ba didn't say hello this morning.", "Having argued|Having been argued|Because having argued|Argued", "Having + V3: rút gọn mệnh đề chỉ việc xảy ra trước.", "Cãi nhau tối qua, sáng nay không chào → Having argued.", ("Nghĩa bị động, sai.", "Because cần mệnh đề đầy đủ.", "V3 đứng đầu mang nghĩa bị động."), "Vì tối qua cãi nhau với hàng xóm về cái hàng rào, sáng nay ông Ba không chào."),
 mc(G, "The hall was full of ___ tables for the wedding.", "beautifully decorated|beautiful decorated|beautifully decorating|decorated beautiful", "Trạng từ + V3 (làm tính từ) + danh từ.", "Bàn được trang trí đẹp → beautifully decorated.", ("Bổ nghĩa cho decorated phải là trạng từ.", "decorating mang nghĩa chủ động.", "Sai trật tự và thiếu -ly."), "Hội trường đầy những chiếc bàn được trang trí đẹp mắt cho đám cưới."),
 mc(G, "___ reaching the top of the hill, the runners could see the sea.", "On|At|Since|During", "On/Upon + V-ing: ngay khi.", "Ngay khi lên đến đỉnh → On.", ("at + V-ing không dùng chỉ thời điểm.", "since + V-ing: kể từ khi, cần thì hoàn thành.", "during + danh từ."), "Vừa lên đến đỉnh đồi, những người chạy đã nhìn thấy biển."),
 mc(V, "The new teacher knows a lot, but she finds it hard to get her ideas ___ to the class.", "across|along|away|by", "get something across: truyền đạt cho người khác hiểu.", "Truyền đạt ý → get across.", ("get along: hòa thuận.", "get away: trốn thoát.", "get by: xoay xở."), "Cô giáo mới biết nhiều, nhưng cô thấy khó truyền đạt ý tưởng cho cả lớp."),
 mc(V, "Look at those roses! Your mother really has green ___.", "fingers|hands|toes|arms", "have green fingers: mát tay trồng cây.", "Thành ngữ → green fingers.", ("Không nói green hands theo nghĩa này.", "Không có thành ngữ này; người Mỹ nói a green thumb.", "Không có thành ngữ này."), "Nhìn những bông hồng kìa! Mẹ bạn đúng là mát tay trồng cây."),
 mc(V, "The museum had to close because of ___ money.", "insufficient|ineffective|unavailable|inconvenient", "insufficient: không đủ.", "Đóng cửa vì thiếu tiền → insufficient.", ("ineffective: không hiệu quả.", "unavailable: không có sẵn, không đứng trước money theo nghĩa thiếu.", "inconvenient: bất tiện."), "Bảo tàng phải đóng cửa vì không đủ kinh phí.", ["insufficient|ˌɪnsəˈfɪʃnt|không đủ"]),
 mc(V, "The sun was shining when we left, but an hour later it was ___ with rain.", "pouring|falling|dropping|flowing", "pour with rain: mưa như trút.", "Cụm cố định → pouring.", ("Nói rain is falling, không nói it is falling with rain.", "Không nói dropping with rain.", "flow: chảy (sông)."), "Lúc chúng tôi đi trời còn nắng, nhưng một tiếng sau thì mưa như trút."),
 mc(V, "The ring looks expensive, but it is made of plastic and is quite ___.", "worthless|priceless|invaluable|precious", "worthless: vô giá trị; priceless, invaluable: vô giá, rất quý.", "Làm bằng nhựa → worthless.", ("priceless: vô giá, cực kì quý.", "invaluable: vô cùng quý giá.", "precious: quý giá."), "Chiếc nhẫn trông đắt tiền nhưng làm bằng nhựa và chẳng đáng giá gì.", ["worthless|ˈwɜːθləs|vô giá trị"]),
 mc(C, "“Do you mind if I sit here?” – “___ My friend is coming back in a minute.”", "I'm sorry, but this seat is taken.|Not at all. Please sit down.|Of course not.|Yes, please do.", "Từ chối lịch sự khi được hỏi Do you mind if …?", "Bạn sắp quay lại → ghế đã có người.", ("Đồng ý cho ngồi, trái với câu sau.", "Đồng ý cho ngồi, trái với câu sau.", "Mời ngồi, trái với câu sau."), "“Mình ngồi đây được không?” – “Xin lỗi, chỗ này có người rồi. Bạn mình sắp quay lại.”"),
], """• should have V3: đáng lẽ đã. • Adj + as + S + be: mặc dù. • none of which. • Having V3. • Trạng từ + V3 + danh từ. • On + V-ing. • get across; green fingers; insufficient; pour with rain; worthless khác priceless.""")

wfs = ([
 fw("___ of the chess club is free for students under sixteen. (MEMBER)", "Membership", "member → membership: tư cách hội viên.", "Chủ ngữ của is free → danh từ membership.", "Học sinh dưới mười sáu tuổi được làm hội viên câu lạc bộ cờ miễn phí.", ["membership|ˈmembəʃɪp|tư cách hội viên"]),
 fw("The old printer has become so ___ that nobody wants to use it any more. (TROUBLE)", "troublesome", "trouble → troublesome: gây phiền phức.", "Sau become so cần tính từ → troublesome.", "Cái máy in cũ phiền phức đến mức chẳng ai muốn dùng nữa.", ["troublesome|ˈtrʌblsəm|gây phiền phức"]),
 fw("It was ___ of you to leave the baby alone near the pool. (RESPONSIBLE)", "irresponsible", "responsible → irresponsible: vô trách nhiệm.", "It was + tính từ + of you; nghĩa chê trách → irresponsible.", "Bạn thật vô trách nhiệm khi để em bé một mình gần bể bơi.", ["irresponsible|ˌɪrɪˈspɒnsəbl|vô trách nhiệm"]),
 fw("The winner was later ___ because he had taken a short cut through the park. (QUALIFY)", "disqualified", "qualify → disqualify: loại khỏi cuộc thi; bị động → disqualified.", "Chạy tắt → bị loại.", "Người về nhất sau đó bị loại vì đã chạy tắt qua công viên.", ["disqualify|dɪsˈkwɒlɪfaɪ|loại khỏi cuộc thi"]),
 fw("The referee was ___: he punished one player and only smiled at the other for the same mistake. (CONSIST)", "inconsistent", "consist → consistent → inconsistent: không nhất quán.", "Cùng lỗi mà xử khác nhau → inconsistent.", "Trọng tài không nhất quán: cùng một lỗi mà ông phạt cầu thủ này còn chỉ cười với cầu thủ kia.", ["inconsistent|ˌɪnkənˈsɪstənt|không nhất quán"]),
 fw("The hunting of tigers has put the whole species in great ___. (DANGEROUS)", "danger", "dangerous → danger: mối nguy hiểm.", "Sau great cần danh từ → danger.", "Việc săn hổ đã đẩy cả loài vào tình thế rất nguy hiểm.", ["danger|ˈdeɪndʒə|mối nguy hiểm"]),
 fw("Because of the storm, we had to ___ the whole festival in two days. (ORGANISE)", "reorganise|reorganize", "organise → reorganise: tổ chức lại.", "Sau had to cần động từ nguyên mẫu; vì bão nên phải tổ chức lại.", "Vì cơn bão, chúng tôi phải tổ chức lại toàn bộ lễ hội trong hai ngày.", ["reorganise|riˈɔːɡənaɪz|tổ chức lại"]),
 fw("The ___ of wild birds is the main job of this national park. (CONSERVE)", "conservation", "conserve → conservation: sự bảo tồn.", "Giữa the và of cần danh từ → conservation.", "Bảo tồn chim hoang dã là nhiệm vụ chính của vườn quốc gia này.", ["conservation|ˌkɒnsəˈveɪʃn|sự bảo tồn"]),
], """• Danh từ: membership, danger, conservation. • Tính từ: troublesome, irresponsible, inconsistent. • Động từ: disqualify (loại), reorganise (tổ chức lại).
Tiền tố phủ định: ir- (irresponsible), in- (inconsistent), dis- (disqualify).""")

errors = ([
 fix("The plumber promised to come on Monday without [failure].", "fail", "without fail: chắc chắn, nhất định.", "Cụm cố định → without fail.", "Người thợ sửa ống nước hứa thứ Hai nhất định sẽ tới."),
 fix("There are [any] useful tips on the last page of this guidebook.", "some|many|several|a few|a lot of|lots of|plenty of|a number of|quite a few|numerous|a couple of", "Câu khẳng định dùng some.", "There are + danh từ số nhiều (khẳng định) → some.", "Có vài mẹo hữu ích ở trang cuối cuốn sách hướng dẫn này."),
 fix("I wish my grandfather [is] here to see this garden now.", "were|was|could be", "wish + quá khứ đơn (be → were/was).", "now → were.", "Tôi ước gì bây giờ ông có ở đây để ngắm khu vườn này."),
 fix("[Million] of birds rest in this wetland every winter.", "Millions", "Millions of + danh từ; two million (không s).", "Không có số đứng trước, có of → Millions.", "Mỗi mùa đông có hàng triệu con chim nghỉ chân ở vùng đất ngập nước này."),
 fix("He paid for his studies by [sold] vegetables at the market.", "selling", "Giới từ + V-ing.", "by selling.", "Anh ấy trả tiền học bằng cách bán rau ở chợ."),
], """• without fail. • some trong câu khẳng định. • wish + were. • millions of. • by + V-ing.""")

preps = ([
 pp("You must make ___ your own mind. I can't decide for you.", "up", "make up one's mind: quyết định.", "→ make up your own mind.", "Bạn phải tự quyết định. Tôi không quyết định thay bạn được."),
 pp("After three attempts, she finally succeeded ___ lighting the fire.", "in", "succeed in + V-ing: thành công trong việc.", "succeed đi với in.", "Sau ba lần thử, cuối cùng cô ấy cũng nhóm được lửa."),
 pp("My parents don't approve ___ my riding a motorbike to school.", "of", "approve of: tán thành.", "approve đi với of.", "Bố mẹ không tán thành việc tôi đi xe máy tới trường."),
 pp("They blamed the accident ___ the bad weather.", "on", "blame something on somebody/something: đổ lỗi cho.", "blame A on B.", "Họ đổ lỗi vụ tai nạn cho thời tiết xấu."),
 pp("The village has no other source ___ clean water.", "of", "a source of: nguồn.", "source đi với of.", "Ngôi làng không có nguồn nước sạch nào khác."),
], """• make up one's mind; succeed in V-ing; approve of; blame something on; a source of.""")

cl = ("Đọc bài về cái bắt tay và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""In many countries, people shake hands when they meet. Few of us ever stop to wonder {1} we do it. A popular explanation is that the handshake began as a sign of peace. By {2} out an empty right hand, a stranger showed that he was not carrying a weapon.

Nobody can be sure that this story is {3}, but the custom is certainly very old. Pictures of people shaking hands were cut in stone in Ancient Greece {4} than two thousand years ago. On some gravestones a husband and wife hold hands in this way, as if to say goodbye.

Today the handshake is also a silent message. A weak one may make people think that you are shy, {5} one that is too strong can seem rude. {6} is not the same everywhere, either. In Japan and Thailand people often greet {7} other without touching at all. So when you travel, watch what local people do first. It is always better to {8} their example than to put your hand out and wait.""",
[
 ("why|what|which|who", "wonder why: tự hỏi vì sao.", "Đoạn sau đưa ra lời giải thích → why.", ("what cần đóng vai chủ ngữ hoặc tân ngữ; do đã có it.", "which cần danh từ để chọn.", "who chỉ người.")),
 ("holding|taking|giving|turning", "hold out one's hand: chìa tay ra.", "Chìa bàn tay không cầm gì → holding out.", ("take out: lấy ra.", "give out: phân phát.", "turn out: hóa ra.")),
 ("true|truly|trust|fair", "a story is true: câu chuyện có thật.", "story đi với true.", ("truly là trạng từ; sau is cần tính từ.", "trust: tin tưởng, lòng tin; không phải tính từ.", "fair: công bằng.")),
 ("more|most|many|much", "more than + số: hơn.", "than → more.", ("So sánh nhất không đi với than.", "Trước than cần dạng so sánh hơn.", "Trước than cần dạng so sánh hơn.")),
 ("while|because|unless|until", "while: trong khi, còn (đối lập hai vế).", "Yếu … còn quá mạnh … → while.", ("because chỉ lí do.", "unless: trừ khi.", "until: cho tới khi.")),
 ("It|There|This one|What", "It: đại từ thay cho cái bắt tay.", "It (the handshake) is not the same everywhere.", ("There is … không hợp với the same everywhere.", "This one chỉ một cái cụ thể, sai nghĩa.", "What tạo thành mệnh đề, câu thiếu động từ chính.")),
 ("each|one|every|some", "each other: lẫn nhau.", "greet each other.", ("Nói one another, không nói one other.", "every other: cách một.", "some other: một … khác nào đó.")),
 ("follow|do|make|go", "follow somebody's example: làm theo ai.", "Kết hợp từ → follow.", ("Không nói do an example.", "make an example of somebody: phạt để làm gương.", "Không nói go an example.")),
],
"""• wonder why; hold out a hand: chìa tay; more than; while: còn; each other; follow somebody's example: làm theo ai.""",
"""Ở nhiều nước, người ta bắt tay khi gặp nhau. {1}Ít ai trong chúng ta dừng lại tự hỏi vì sao mình làm vậy. Một lời giải thích phổ biến là cái bắt tay khởi đầu như một dấu hiệu hòa bình. {2}Bằng cách chìa bàn tay phải trống không, một người lạ cho thấy mình không mang vũ khí.

{3}Không ai dám chắc câu chuyện này là thật, nhưng tập tục này chắc chắn rất lâu đời. {4}Hình người bắt tay đã được khắc vào đá ở Hy Lạp cổ đại hơn hai nghìn năm trước. Trên một số bia mộ, hai vợ chồng nắm tay nhau như thế, như để nói lời tạm biệt.

Ngày nay, cái bắt tay cũng là một thông điệp không lời. {5}Bắt tay hờ hững có thể khiến người ta nghĩ bạn nhút nhát, còn bắt tay quá mạnh thì có vẻ thô lỗ. {6}Nó cũng không giống nhau ở mọi nơi. {7}Ở Nhật Bản và Thái Lan, người ta thường chào nhau mà không hề chạm vào nhau. Vì vậy khi đi du lịch, trước hết hãy quan sát người địa phương. {8}Làm theo họ bao giờ cũng tốt hơn là chìa tay ra rồi đứng chờ.""")

reading = ("Đọc bài về một tuyến phố trước cổng trường và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Every morning at half past seven, the street in front of Linden School used to disappear in smoke. Two hundred cars and motorbikes stopped outside the gate, engines running, while children coughed their way to class. Everyone agreed that it was terrible. Everyone also agreed that somebody else should do something.

It was a science project that changed things. For two weeks, a class of fourteen-year-olds measured the dirt in the air at five places near the school. They expected the main road to be the worst. To their surprise, the dirtiest place of all was the little gate where parents waited. The students put their results on a large map and hung it there, without a word of explanation.

Then they asked the town for an experiment: no cars in the street for one hour each morning and afternoon. Shopkeepers were worried about losing customers, and some parents complained that they would be late for work. The town said yes, but only for a month.

By the end of that month, the air at the gate was cleaner by a third. More surprisingly, the baker was selling more, because parents who now came on foot had time to stop. When the town asked people to vote, eighty per cent wanted to keep the "school street".

It has not solved every problem. Traffic in the next street has grown, and the students are measuring there now. "People don't change because you tell them they are wrong," says Ines, who drew the map. "They change when they can see it for themselves.\"""",
[
 ask("What was the problem with people's attitude at the beginning?", "They waited for others to act.|They did not notice the smoke.|They thought that the air was clean.|They blamed the students.", "Tìm ý: Everyone also agreed that somebody else should do something.", "Ai cũng cho rằng người khác phải làm → chờ người khác hành động.", ("Ai cũng thấy và cho là khủng khiếp.", "Bài viết “Everyone agreed that it was terrible.”", "Bài không nói đổ lỗi cho học sinh."), "Lúc đầu, thái độ của mọi người có vấn đề gì? – Họ chờ người khác hành động."),
 ask("What did the students discover?", "The air was worst at the school gate.|The main road was the dirtiest place.|The air was equally dirty everywhere.|The science room had the cleanest air.", "Tìm ý: To their surprise, ….", "“the dirtiest place of all was the little gate where parents waited.”", ("Đó là điều các bạn dự đoán, thực tế thì khác.", "Bài có nơi bẩn nhất, tức là không như nhau.", "Bài không nhắc tới phòng khoa học."), "Các bạn học sinh phát hiện ra điều gì? – Không khí tệ nhất là ở cổng trường."),
 ask("Why was the baker happy with the change?", "Parents walking past had time to buy something.|He could drive to work faster.|He opened a second shop.|The students worked for him.", "Tìm ý: the baker was selling more, because ….", "Phụ huynh đi bộ có thời gian ghé vào → bán được nhiều hơn.", ("Bài không nói người bán bánh lái xe.", "Bài không nói mở cửa hàng thứ hai.", "Bài không nói học sinh làm việc cho ông."), "Vì sao người bán bánh hài lòng với sự thay đổi? – Phụ huynh đi bộ ngang qua có thời gian mua đồ."),
 ask("What does the writer say in the last paragraph?", "The plan has moved some of the traffic to another place.|The plan has solved every problem.|The students have stopped measuring the air.|The town has closed the next street, too.", "Tìm ý: Traffic in the next street has grown.", "Xe cộ ở phố bên cạnh tăng lên → một phần xe chuyển sang đó.", ("“It has not solved every problem.”", "“the students are measuring there now.”", "Bài không nói cấm xe ở phố bên cạnh."), "Tác giả nói gì ở đoạn cuối? – Kế hoạch khiến một phần xe cộ chuyển sang nơi khác."),
 ask("Which sentence best gives Ines's idea?", "Showing people facts works better than criticising them.|Only children can change the world.|People never change their habits.|Laws are the best way to clean the air.", "Suy luận từ lời của Ines ở cuối bài.", "Người ta thay đổi khi tự mình nhìn thấy → đưa sự thật ra hiệu quả hơn chỉ trích.", ("Bạn ấy không nói chỉ trẻ em mới làm được.", "Bạn ấy nói người ta có thay đổi.", "Bạn ấy không nhắc tới luật."), "Câu nào nói đúng nhất ý của Ines? – Cho người ta thấy sự thật hiệu quả hơn là chỉ trích họ."),
], """• engines running: máy vẫn nổ. • cough: ho. • by a third: một phần ba. • for oneself: tự mình.
Mẹo làm bài: To their surprise, More surprisingly báo hiệu kết quả khác với dự đoán, rất hay được hỏi.""",
"""Sáng nào lúc bảy rưỡi, con phố trước cổng Trường Linden cũng từng chìm trong khói. Hai trăm ô tô, xe máy dừng ngoài cổng, máy vẫn nổ, trong khi lũ trẻ vừa đi vào lớp vừa ho. Ai cũng đồng ý rằng thật khủng khiếp. Ai cũng đồng ý rằng người khác phải làm gì đó.

Chính một dự án khoa học đã làm thay đổi mọi chuyện. Trong hai tuần, một lớp học sinh mười bốn tuổi đo bụi bẩn trong không khí ở năm địa điểm gần trường. Các bạn nghĩ đường lớn sẽ tệ nhất. Thật bất ngờ, nơi bẩn nhất lại là cái cổng nhỏ nơi phụ huynh đứng chờ. Các bạn ghi kết quả lên một tấm bản đồ lớn rồi treo ngay ở đó, không một lời giải thích.

Sau đó các bạn đề nghị thị trấn làm một thử nghiệm: cấm xe trên phố một tiếng mỗi sáng và mỗi chiều. Chủ cửa hàng lo mất khách, còn một số phụ huynh phàn nàn sẽ bị muộn làm. Thị trấn đồng ý, nhưng chỉ trong một tháng.

Đến cuối tháng đó, không khí ở cổng trường sạch hơn một phần ba. Bất ngờ hơn, người bán bánh bán được nhiều hơn, vì phụ huynh giờ đi bộ nên có thời gian ghé vào. Khi thị trấn cho bỏ phiếu, tám mươi phần trăm muốn giữ "con phố trường học".

Nó chưa giải quyết được mọi vấn đề. Xe cộ ở phố bên cạnh tăng lên, và giờ các bạn học sinh đang đo ở đó. "Người ta không thay đổi vì bạn bảo họ sai," Ines, người vẽ tấm bản đồ, nói. "Họ thay đổi khi tự mình nhìn thấy.\"""")

op = ("Đọc bài về thói quen vận động và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Many students say that they would like to exercise more but do not have {1} time. In fact, you do not need an hour in a gym. Doctors now believe that several short walks a day can be just {2} good for you as one long run.

The secret is to make movement a part of your normal day. Get {3} the bus one stop early and walk the rest of the way. Use the stairs instead {4} the lift. When a friend rings, stand up and walk around {5} you are talking.

It also helps to find something you enjoy. If you hate running, don't run! Dance, skip or play badminton. You are much more likely {6} keep doing something that makes you happy. And don't worry if you miss a day. {7} matters is what you do most of the time, {8} what you do every single day.""",
[
 ("enough|the|much|any|sufficient|spare|free", "have enough time: có đủ thời gian.", "do not have enough time (the time, much time cũng đúng)."),
 ("as", "as + adj + as: bằng.", "just as good for you as."),
 ("off", "get off the bus: xuống xe buýt.", "Get off the bus one stop early."),
 ("of", "instead of: thay vì.", "instead of the lift."),
 ("while|when|as|whilst", "while: trong khi.", "walk around while you are talking."),
 ("to", "be likely to V: có khả năng, dễ làm gì.", "more likely to keep."),
 ("What", "What matters is …: điều quan trọng là.", "Mệnh đề danh từ làm chủ ngữ → What."),
 ("not", "A, not B: là A chứ không phải B.", "what you do most of the time, not what you do every single day."),
],
"""• enough time; as good as; get off; instead of; be likely to V; What matters is …, not ….""",
"""{1}Nhiều học sinh nói rằng các bạn muốn tập thể dục nhiều hơn nhưng không có đủ thời gian. Thật ra, bạn không cần một tiếng trong phòng tập. {2}Bác sĩ ngày nay cho rằng vài lần đi bộ ngắn trong ngày có thể tốt cho bạn ngang với một lần chạy dài.

Bí quyết là biến vận động thành một phần của ngày bình thường. {3}Hãy xuống xe buýt sớm một bến và đi bộ nốt quãng còn lại. {4}Dùng cầu thang bộ thay vì thang máy. {5}Khi bạn bè gọi điện, hãy đứng dậy đi lại trong lúc nói chuyện.

Tìm một thứ mình thích cũng rất có ích. Nếu bạn ghét chạy, đừng chạy! Hãy nhảy múa, nhảy dây hoặc chơi cầu lông. {6}Bạn sẽ dễ duy trì hơn nhiều một việc làm mình vui. Và đừng lo nếu bạn lỡ một ngày. {7}{8}Điều quan trọng là việc bạn làm trong phần lớn thời gian, chứ không phải việc bạn làm từng ngày một.""")

rws = ([
 re_("“I'm sorry I forgot your birthday,” Lan said to me. → Lan apologised ___ my birthday.", ["for forgetting", "to me for forgetting", "for having forgotten", "to me for having forgotten", "for not remembering", "to me for not remembering"], "apologise (to somebody) for + V-ing.", "→ for forgetting.", "Lan xin lỗi vì đã quên sinh nhật tôi."),
 re_("You really should clean your room now. → It's high time ___ your room.", ["you cleaned", "for you to clean", "to clean"], "It's high time + S + quá khứ đơn: đã đến lúc.", "→ you cleaned.", "Đã đến lúc con phải dọn phòng rồi."),
 re_("It's a pity that you told her the secret. → I'd rather ___ her the secret.", ["you hadn't told", "you had not told"], "would rather + S + had V3: ước việc quá khứ đã khác.", "told (quá khứ) → hadn't told.", "Giá mà bạn đừng kể bí mật cho cô ấy."),
 re_("I'm sure that he didn't see the red light. → He can't ___ the red light.", ["have seen"], "can't have + V3: chắc chắn đã không.", "I'm sure … didn't see → can't have seen.", "Chắc chắn anh ấy đã không nhìn thấy đèn đỏ."),
 re_("The only way to learn to swim is by getting into the water. → Only by getting into the water ___ to swim.", ["can you learn", "can we learn", "can one learn", "do you learn", "will you learn", "can people learn", "do we learn", "do people learn", "is it possible to learn", "can anyone learn", "can someone learn", "will we learn"], "Only by + V-ing + trợ động từ + S + V (đảo ngữ).", "→ can you learn.", "Chỉ bằng cách xuống nước bạn mới học bơi được."),
 re_("As soon as she sat down, the phone rang. → No sooner ___ than the phone rang.", ["had she sat down"], "No sooner had + S + V3 + than …: vừa mới … thì.", "→ had she sat down.", "Cô ấy vừa ngồi xuống thì điện thoại reo."),
], """• apologise for V-ing. • It's high time + quá khứ đơn. • would rather + S + had V3. • can't have V3. • Only by V-ing can you …. • No sooner had … than ….""")

kws = ([
 key("The carpenter mended the door for us yesterday. (HAD) → We ___ by the carpenter yesterday.", ["had the door mended", "had our door mended"], "have something + V3: nhờ, thuê ai làm.", "→ had the door mended.", "Hôm qua chúng tôi nhờ thợ mộc sửa cửa."),
 key("I haven't spoken to my old teacher for a year. (CONTACT) → I haven't been ___ my old teacher for a year.", ["in contact with"], "be in contact with: liên lạc với.", "→ in contact with.", "Đã một năm tôi không liên lạc với cô giáo cũ."),
 key("I couldn't understand the instructions at all. (SENSE) → I couldn't ___ the instructions at all.", ["make sense of", "make any sense of", "make sense out of", "make any sense out of"], "make sense of: hiểu được.", "understand → make sense of.", "Tôi hoàn toàn không hiểu nổi bản hướng dẫn."),
 key("Visitors without a ticket will not be able to enter the castle. (PREVENTED) → Visitors without a ticket will ___ the castle.", ["be prevented from entering"], "be prevented from + V-ing: bị ngăn không cho làm gì.", "→ be prevented from entering.", "Khách không có vé sẽ không được vào lâu đài."),
 key("Mr Tam always talks proudly about his grandson. (BOASTS) → Mr Tam ___ his grandson.", ["always boasts about", "always boasts of", "boasts about", "boasts of"], "boast about/of: khoe khoang về.", "talks proudly → boasts about.", "Ông Tâm lúc nào cũng khoe cháu trai."),
], """• have something V3. • be in contact with. • make sense of. • be prevented from V-ing. • boast about.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Kate nói chuyện với bạn về một sở thích khác thường. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Peter: Kate, is it true that you make cakes that look like buildings?
Kate: Yes! Last month I made the old railway station. It was a metre long.
Peter: That's amazing. How did it all begin?
Kate: My little brother wanted a birthday cake like a castle. The shops were too expensive, so I tried it myself.
Peter: Was it good?
Kate: It was terrible! One side fell down before the party. But my brother loved it, and I was hooked.
Peter: Did you take lessons?
Kate: No. I read a few books, but I learned most of it from my own mistakes.
Peter: What's the most difficult part? The baking?
Kate: Baking is easy. Carrying the cake is the real problem. Once I sat in the back of a van for two hours, holding a bridge.
Peter: Do you sell them?
Kate: People often ask me to, but I say no. If it became a job, I think I'd stop enjoying it. I make them for friends, and for the children's hospital.
Peter: And do you like eating them?
Kate: To be honest, I can't stand sweet things. Give me a bag of crisps any day!""",
[
 lq("Why did Kate make her first cake?", "Cakes in the shops cost too much.|She wanted to win a prize.|Her brother asked her to teach him.|She was opening a shop.", "“The shops were too expensive, so I tried it myself.”", ("Bài không nhắc tới giải thưởng.", "Em trai muốn có bánh, không muốn học làm bánh.", "Kate không bán bánh."), "Vì sao Kate làm chiếc bánh đầu tiên? – Bánh ở cửa hàng quá đắt."),
 lq("How did Kate learn to make these cakes?", "By trying and making mistakes|By taking lessons|By working in a bakery|By watching her mother", "“I learned most of it from my own mistakes.”", ("Kate không đi học lớp nào.", "Bài không nói Kate làm ở tiệm bánh.", "Bài không nhắc tới mẹ."), "Kate học làm bánh bằng cách nào? – Vừa làm vừa rút kinh nghiệm từ lỗi sai."),
 lq("What does Kate find most difficult?", "Moving the cakes|Baking the cakes|Drawing the buildings|Finding cheap sugar", "“Baking is easy. Carrying the cake is the real problem.”", ("Kate nói nướng bánh thì dễ.", "Bài không nhắc tới việc vẽ.", "Bài không nhắc tới đường."), "Kate thấy điều gì khó nhất? – Vận chuyển bánh."),
 lq("Why doesn't Kate sell her cakes?", "She is afraid that it would be less fun.|Nobody wants to buy them.|They fall down too easily.|She doesn't have a shop.", "“If it became a job, I think I'd stop enjoying it.”", ("Nhiều người muốn mua.", "Chỉ chiếc bánh đầu tiên bị đổ một bên.", "Bài không nói đó là lí do."), "Vì sao Kate không bán bánh? – Cô ấy sợ sẽ mất vui."),
 lq("What does Kate say about sweet food?", "She doesn't like it.|She eats it every day.|She only eats it at parties.|She prefers it to crisps.", "“I can't stand sweet things.” can't stand = rất ghét.", ("Trái với bài.", "Bài không nói vậy.", "Kate thích khoai tây chiên lát hơn."), "Kate nói gì về đồ ngọt? – Cô ấy không thích."),
], """• hooked: mê, nghiện. • can't stand: không chịu nổi, rất ghét. • van: xe tải nhỏ. • crisps: khoai tây chiên lát.
Mẹo làm bài: To be honest, In fact thường báo trước một điều bất ngờ, hay được hỏi.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một cuộc khảo sát du khách. Hoàn thành phiếu khảo sát, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Girl: Excuse me, sir. I'm a student, and I'm asking tourists a few questions. Do you have two minutes?
Man: Sure. I'm just waiting for my wife.
Girl: Thank you. Where do you come from?
Man: I was born in Ireland, but we live in Canada now.
Girl: And how long are you staying in our town?
Man: We planned to stay for three days, but we like it so much that we've changed it to six.
Girl: That's wonderful. How did you travel here?
Man: By train. We wanted to see the mountains on the way.
Girl: What do you like best about the town?
Man: The market, without a doubt. The fruit is delicious, and everybody is so friendly.
Girl: Is there anything that we should improve?
Man: Well, it's hard to find our way. You need more signs in English.
Girl: That's a good point. Last question. What are you going to buy to take home?
Man: My wife wants a scarf, but I'd like some honey for my mother.""",
[
 ln("Country where he lives: ___", "Canada", "“I was born in Ireland, but we live in Canada now.”", "Nước đang sống: Canada."),
 ln("Length of stay: ___ days", "6|six", "“We planned to stay for three days, but … we've changed it to six.”", "Thời gian ở lại: 6 ngày."),
 ln("Travelled by: ___", "train", "“By train. We wanted to see the mountains on the way.”", "Phương tiện: tàu hỏa."),
 ln("Likes best: the ___", "market", "“The market, without a doubt.”", "Thích nhất: khu chợ."),
 ln("The town needs more ___ in English.", "signs", "“You need more signs in English.”", "Thị trấn cần thêm biển chỉ dẫn bằng tiếng Anh."),
 ln("Present for his mother: ___", "honey", "“I'd like some honey for my mother.” Khăn quàng là thứ vợ ông muốn mua.", "Quà cho mẹ: mật ong."),
], """• without a doubt: chắc chắn, không nghi ngờ gì. • sign: biển chỉ dẫn. • improve: cải thiện.
Mẹo làm bài: chú ý câu hỏi về ai (vợ ông, hay mẹ ông) để không điền nhầm.""")

build(22, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
