from kit9 import *

mcq = ([
 mc(G, "Having missed the last bus, ___.", "we had to walk home|our walk home was long|home was too far to walk|there was no way to get home", "Chủ ngữ của mệnh đề chính phải là người thực hiện hành động ở cụm phân từ đứng đầu.", "Người lỡ xe là chúng tôi → we had to walk home.", ("our walk không thể lỡ xe buýt.", "home không thể lỡ xe buýt.", "there was không cho biết ai lỡ xe."), "Vì lỡ chuyến xe buýt cuối, chúng tôi phải đi bộ về nhà."),
 mc(G, "The children ___ by the coach to take part in the camp should bring a sleeping bag.", "chosen|choosing|chose|who chosen", "Rút gọn mệnh đề quan hệ bị động: who are chosen → chosen.", "Bọn trẻ được huấn luyện viên chọn (by the coach) → chosen.", ("choosing là chủ động.", "chose là quá khứ đơn, làm câu có hai động từ chính.", "who chosen thiếu are/were."), "Những em được huấn luyện viên chọn tham gia trại nên mang theo túi ngủ."),
 mc(G, "Out of the cave ___ hundreds of bats as soon as it got dark.", "flew|did fly|they flew|were flown", "Cụm chỉ hướng đứng đầu + động từ + chủ ngữ là danh từ (đảo ngữ hoàn toàn).", "Chủ ngữ hundreds of bats đứng sau động từ → flew.", ("Đảo ngữ này không mượn did.", "Đã có chủ ngữ hundreds of bats nên không thêm they.", "Dơi tự bay ra, không dùng bị động."), "Trời vừa tối, hàng trăm con dơi bay ra khỏi hang."),
 mc(G, "The match was cancelled ___ the bad condition of the field.", "on account of|on behalf of|in spite of|instead of", "on account of = because of: vì.", "Nêu lý do hủy trận đấu → on account of.", ("on behalf of: thay mặt cho.", "in spite of: mặc dù.", "instead of: thay vì."), "Trận đấu bị hủy vì tình trạng sân xấu."),
 mc(G, "The school invited ten former students, two of ___ are now famous doctors.", "whom|who|them|which", "Số từ + of + whom: đại từ quan hệ chỉ người sau giới từ.", "Thay cho students, sau of → whom.", ("Sau giới từ không dùng who.", "them không nối được hai mệnh đề.", "which chỉ vật."), "Trường mời mười cựu học sinh, trong đó hai người nay là bác sĩ nổi tiếng."),
 mc(V, "Could I ___ this shirt for a larger size, please?", "exchange|replace|convert|transfer", "exchange A for B: đổi A lấy B.", "Đổi áo lấy cỡ lớn hơn, đi với for → exchange.", ("replace A with B: thay A bằng B.", "convert A into B: chuyển thành.", "transfer: chuyển (tiền, chỗ)."), "Cho tôi đổi chiếc áo này lấy cỡ lớn hơn được không?", ["exchange|ɪksˈtʃeɪndʒ|đổi"]),
 mc(V, "The guard was ___ for sleeping on duty and had to look for another job.", "dismissed|resigned|retired|promoted", "dismiss somebody: sa thải.", "Ngủ khi làm việc và phải tìm việc khác → was dismissed.", ("resign: tự xin thôi việc, không dùng bị động ở đây.", "retire: nghỉ hưu.", "promote: thăng chức, trái nghĩa."), "Người bảo vệ bị sa thải vì ngủ trong giờ trực và phải đi tìm việc khác.", ["dismiss|dɪsˈmɪs|sa thải"]),
 mc(V, "We waited for an hour, but only three people turned ___ for the rehearsal.", "up|in|off|over", "turn up: xuất hiện, đến.", "Chỉ ba người đến → turned up.", ("turn in: nộp; đi ngủ.", "turn off: tắt.", "turn over: lật lại."), "Chúng tôi đợi một tiếng nhưng chỉ có ba người đến buổi diễn tập.", ["rehearsal|rɪˈhɜːsl|buổi diễn tập"]),
 mc(V, "Grandpa is getting ___; he put his glasses in the fridge yesterday.", "forgetful|forgettable|forgotten|unforgettable", "forgetful: hay quên.", "Tả người để kính vào tủ lạnh → forgetful.", ("forgettable: dễ bị quên, không đáng nhớ.", "forgotten: bị lãng quên.", "unforgettable: không thể quên."), "Ông dạo này hay quên; hôm qua ông để kính trong tủ lạnh.", ["forgetful|fəˈɡetfl|hay quên"]),
 mc(V, "It hasn't rained for two months, and the rice field is as dry as a ___.", "bone|stone|leaf|bell", "Thành ngữ as dry as a bone: khô khốc.", "Thành ngữ với dry là bone.", ("Không có thành ngữ as dry as a stone.", "Không có thành ngữ as dry as a leaf.", "as clear as a bell: (âm thanh) rất rõ."), "Hai tháng nay trời không mưa, ruộng lúa khô khốc.", ["as dry as a bone|əz ˌdraɪ əz ə ˈbəʊn|khô khốc"]),
 mc(V, "Nurses worked round the ___ to look after the people hurt in the accident.", "clock|day|hour|time", "round the clock: suốt ngày đêm.", "Cụm cố định → clock.", ("Không nói round the day.", "Không nói round the hour với nghĩa này.", "Không nói round the time."), "Các y tá làm việc suốt ngày đêm để chăm sóc người bị thương trong vụ tai nạn.", ["round the clock|ˌraʊnd ðə ˈklɒk|suốt ngày đêm"]),
 mc(C, "“Who makes the decisions in your band?” – “Our drummer does. She ___.”", "calls the shots|is all ears|pulls my leg|is under the weather", "call the shots: là người quyết định.", "Người ra quyết định → calls the shots.", ("be all ears: lắng nghe chăm chú.", "pull somebody's leg: trêu ai.", "be under the weather: không khỏe."), "“Trong ban nhạc của bạn ai là người quyết định?” – “Bạn chơi trống. Cô ấy là người quyết định mọi việc.”", ["call the shots|kɔːl ðə ˈʃɒts|là người quyết định"]),
], """• Having + V3, S + V: hai vế cùng chủ ngữ. • Rút gọn quan hệ bị động: chosen. • Out of the cave flew + N. • on account of = because of. • two of whom. • exchange A for B; replace A with B.
• dismiss khác resign; turn up; forgetful khác forgettable. • as dry as a bone; round the clock; call the shots.""")

wfs = ([
 fw("The clown's show was so ___ that even the teachers couldn't stop laughing. (ENTERTAIN)", "entertaining", "entertain → entertaining: thú vị, mang tính giải trí.", "Tả buổi diễn → tính từ -ing entertaining.", "Tiết mục của chú hề vui đến mức cả các thầy cô cũng không nhịn được cười.", ["entertaining|ˌentəˈteɪnɪŋ|thú vị"]),
 fw("The laboratory needs new ___, such as microscopes and scales. (EQUIP)", "equipment", "equip → equipment (không đếm được): thiết bị.", "Sau new cần danh từ → equipment (không thêm s).", "Phòng thí nghiệm cần thiết bị mới như kính hiển vi và cân.", ["equipment|ɪˈkwɪpmənt|thiết bị"]),
 fw("Local people have raised strong ___ to the plan for a new airport. (OBJECT)", "objections|objection", "object (phản đối) → objection: sự phản đối; an objection to.", "raise objections to → objections.", "Người dân địa phương phản đối mạnh mẽ kế hoạch xây sân bay mới.", ["objection|əbˈdʒekʃn|sự phản đối"]),
 fw("The dancers gave a wonderful ___ on the last night of the festival. (PERFORM)", "performance", "perform → performance: màn trình diễn.", "Sau a wonderful cần danh từ → performance.", "Các vũ công có màn trình diễn tuyệt vời vào đêm cuối của lễ hội."),
 fw("The ___ of online courses has grown quickly in recent years. (POPULAR)", "popularity", "popular → popularity: sự phổ biến.", "Giữa The và of cần danh từ → popularity.", "Mức độ phổ biến của các khóa học trực tuyến tăng nhanh trong những năm gần đây.", ["popularity|ˌpɒpjuˈlærəti|sự phổ biến"]),
 fw("She received a prize for her ___ work in science. (STAND)", ["outstanding", "standout"], "out + stand + -ing = outstanding: xuất sắc.", "Trước work cần tính từ; được giải → outstanding.", "Cô ấy nhận giải thưởng vì thành tích xuất sắc trong khoa học.", ["outstanding|aʊtˈstændɪŋ|xuất sắc"]),
 fw("We were completely ___ for the cold; nobody had brought a coat. (PREPARE)", ["unprepared", "underprepared"], "un- + prepared = unprepared: không chuẩn bị trước.", "Không ai mang áo khoác → unprepared.", "Chúng tôi hoàn toàn không chuẩn bị cho cái lạnh; chẳng ai mang áo khoác."),
 fw("The kitten looked soft and ___, so the little boy wasn't afraid to touch it. (HARM)", "harmless", "harm → harmless: vô hại.", "Cậu bé không sợ → harmless.", "Chú mèo con trông mềm mại và vô hại nên cậu bé không sợ chạm vào.", ["harmless|ˈhɑːmləs|vô hại"]),
], """• Danh từ: equipment (không đếm được), objection to, performance, popularity. • Tính từ: entertaining, outstanding, harmless. • Phủ định: unprepared.""")

errors = ([
 fix("Fruit goes bad quickly when [exposing] to strong sunlight.", "exposed|it is exposed|it's exposed|being exposed", "when + V3: rút gọn mệnh đề bị động (when it is exposed).", "Trái cây bị phơi nắng → exposed.", "Trái cây nhanh hỏng khi bị phơi dưới nắng gắt."),
 fix("Would your father be angry if we [use] his tools?", "used|were to use", "Câu điều kiện loại 2: If + quá khứ đơn, would + V.", "Vế chính Would … be → used.", "Bố bạn có giận nếu bọn mình dùng dụng cụ của bác không?"),
 fix("My aunt made a great [many] progress in her French last year.", ["deal of", "amount of"], "a great deal of + danh từ không đếm được; a great many + danh từ đếm được.", "progress không đếm được → a great deal of.", "Năm ngoái dì tôi tiến bộ rất nhiều về tiếng Pháp."),
 fix("The puppy has [apparent] been living under our stairs for a week.", "apparently", "Trạng từ bổ nghĩa cho động từ hoặc cả câu.", "Đứng giữa has và been living → apparently.", "Có vẻ như chú chó con đã sống dưới cầu thang nhà tôi cả tuần nay."),
 fix("I'm not hungry because I [have already ate] lunch.", "have already eaten|'ve already eaten|already ate|have eaten", "Hiện tại hoàn thành: have/has + V3 (eat – ate – eaten).", "V3 của eat là eaten → have already eaten.", "Tôi không đói vì đã ăn trưa rồi."),
], """• when + V3 (bị động rút gọn). • if + quá khứ đơn, would + V. • a great deal of + không đếm được. • Trạng từ -ly bổ nghĩa cho động từ. • eat – ate – eaten.""")

preps = ([
 pp("Bright colours usually appeal ___ very young children.", "to", "appeal to somebody: hấp dẫn, thu hút ai.", "appeal đi với to.", "Màu sắc tươi sáng thường thu hút trẻ nhỏ."),
 pp("The names on this list were chosen ___ random by a computer.", "at", "at random: ngẫu nhiên.", "random đi với at.", "Tên trong danh sách này được máy tính chọn ngẫu nhiên."),
 pp("I know our new neighbour only ___ sight; we have never talked.", "by", "know somebody by sight: biết mặt (chưa quen).", "Chưa từng nói chuyện → by sight.", "Tôi chỉ biết mặt người hàng xóm mới; chúng tôi chưa từng nói chuyện."),
 pp("There is now a ban ___ plastic bags at the local market.", "on", "a ban on something: lệnh cấm.", "ban (danh từ) đi với on.", "Giờ chợ địa phương có lệnh cấm túi ni lông."),
 pp("The mayor has promised to put a stop ___ illegal parking.", "to", "put a stop to: chấm dứt.", "put a stop đi với to.", "Thị trưởng hứa sẽ chấm dứt việc đỗ xe trái phép."),
], """• appeal to; at random; know by sight; a ban on; put a stop to.""")

cl = ("Đọc bài về thời gian rảnh thời điện thoại thông minh và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Ask people how they spend their free time, and most will mention sport, reading or friends. Ask their phones, and the answer may be quite {1}. A small study in our district compared what two hundred adults said with what their phones recorded. On average, people believed they used their phones for two hours a day. The true {2} was almost four.

What surprised the researchers most was not the total, but the way it was {3} up. Very few people sat down for a long session. Instead, they looked at the screen about eighty times a day, often {4} less than a minute. Each look seemed harmless, {5} together they left no space for anything that needs quiet attention.

The researchers did not advise people to throw their phones away. They suggested {6} the phone in another room during meals and for the last hour before bed. Those who tried this for a month said they slept better, and several had {7} up old hobbies again. "I haven't got more time than before," one man explained. "I've simply {8} getting it in small pieces.\"""",
[
 ("different|difference|differently|differ", "be quite + tính từ.", "Sau may be quite → tính từ different.", ("difference là danh từ.", "differently là trạng từ, không đứng sau be ở đây.", "differ là động từ.")),
 ("figure|amount of|sum|quantity", "figure: con số.", "Con số thực là gần bốn (giờ) → figure.", ("amount of cần danh từ theo sau.", "sum: tổng tiền hoặc phép tính.", "quantity: số lượng hàng, vật.")),
 ("made|got|put|grown", "be made up: được tạo thành.", "Cách tổng số đó được tạo thành → made up.", ("get up: thức dậy.", "put up: dựng lên.", "grow up: lớn lên.")),
 ("for|since|during|by", "for + khoảng thời gian.", "less than a minute là khoảng thời gian → for.", ("since + mốc thời gian.", "during + danh từ chỉ sự kiện, giai đoạn.", "by + mốc hạn chót.")),
 ("but|so|because|or", "but: nhưng (đối lập).", "Từng lần thì vô hại, nhưng cộng lại thì không → but.", ("so chỉ kết quả.", "because chỉ lý do.", "or: hoặc, nếu không thì.")),
 ("leaving|to leave|leave it|to leaving", "suggest + V-ing.", "suggested → leaving.", ("suggest không đi với to V.", "Thừa it vì đã có tân ngữ the phone.", "Không có suggest to V-ing.")),
 ("taken|picked out|brought|given", "take up a hobby: bắt đầu một sở thích.", "Sau had, đi với up … hobbies → taken up.", ("pick out: chọn ra, không đi thêm up.", "bring up: nuôi dạy, nêu ra.", "give up: từ bỏ, trái nghĩa với again ở đây.")),
 ("stopped|finished off|prevented|refused", "stop + V-ing: thôi không làm nữa.", "Thôi không nhận thời gian thành từng mẩu nhỏ → stopped getting.", ("finish off: làm nốt, không hợp nghĩa.", "prevent cần tân ngữ + from.", "refuse + to V.")),
],
"""• be + tính từ; figure: con số; be made up of; for + khoảng thời gian; suggest + V-ing; take up a hobby; stop + V-ing (thôi làm).""",
"""Hỏi mọi người dùng thời gian rảnh thế nào, phần lớn sẽ nhắc đến thể thao, đọc sách hoặc bạn bè. {1}Hỏi điện thoại của họ thì câu trả lời có thể khá khác. Một nghiên cứu nhỏ ở huyện tôi so sánh điều hai trăm người lớn nói với điều điện thoại của họ ghi lại. Trung bình, mọi người tin rằng họ dùng điện thoại hai giờ mỗi ngày. {2}Con số thực là gần bốn.

Điều khiến các nhà nghiên cứu ngạc nhiên nhất không phải là tổng số mà là {3}cách nó được tạo thành. Rất ít người ngồi dùng một mạch lâu. Thay vào đó, họ nhìn màn hình khoảng tám mươi lần mỗi ngày, {4}mỗi lần thường chưa đến một phút. {5}Từng lần nhìn có vẻ vô hại, nhưng cộng lại chúng không chừa chỗ cho bất cứ việc gì cần sự tập trung yên tĩnh.

Các nhà nghiên cứu không khuyên mọi người vứt điện thoại đi. {6}Họ gợi ý để điện thoại ở phòng khác trong bữa ăn và trong một giờ trước khi ngủ. Những người thử làm vậy một tháng nói họ ngủ ngon hơn, và {7}vài người đã quay lại với những sở thích cũ. “Tôi không có nhiều thời gian hơn trước,” một người đàn ông giải thích. “{8}Chỉ là tôi thôi không nhận nó thành từng mẩu nhỏ nữa.”""")

reading = ("Đọc bài về giấc ngủ của thanh thiếu niên và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Parents often complain that teenagers are lazy because they cannot get out of bed. Scientists who study sleep are kinder. They point out that the body has an inner clock, and that during the teenage years this clock runs late. A chemical called melatonin, which makes us feel sleepy in the evening, is released later in teenagers than in young children or adults. A sixteen-year-old who is sent to bed at nine may therefore lie awake for hours through no fault of their own.

The trouble is that school does not start any later. Most teenagers need between eight and ten hours of sleep, but on school nights many get fewer than seven. The missing hours have an effect. While we sleep, the brain sorts the day's information and stores what is important. Students who stay up all night before an exam are working against themselves, because the facts they have read have had no chance to settle.

Sleeping until noon on Sunday looks like a sensible way to catch up. Unfortunately, it moves the inner clock even further, so that Monday morning feels like arriving in another country. Doctors recommend getting up no more than an hour later than usual at weekends, and going outside soon after waking, since daylight tells the clock that the day has begun.

Some schools in other countries have tried starting half an hour or an hour later. Many of them report that students are absent less often and more cheerful, although bus timetables and parents' working hours can make the change difficult.""",
[
 ask("According to the passage, why do teenagers go to sleep late?", "Their bodies release melatonin later.|They are lazier than young children.|Their parents send them to bed too late.|They need less sleep than adults.", "Đoạn 1: melatonin … is released later in teenagers.", "Đồng hồ sinh học của thanh thiếu niên chạy muộn.", ("Các nhà khoa học không đồng ý với ý kiến này.", "Ví dụ trong bài: đi nằm lúc chín giờ vẫn không ngủ được.", "Các em cần tám đến mười tiếng."), "Theo bài, vì sao thanh thiếu niên ngủ muộn? – Vì cơ thể các em tiết melatonin muộn hơn."),
 ask("The phrase “through no fault of their own” means that the teenager ___.", "should not be blamed|has made a mistake|is not feeling well|does not want to sleep", "through no fault of one's own: không phải do lỗi của mình.", "→ không nên bị trách.", ("Ngược nghĩa: không phải lỗi của em ấy.", "Bài không nói em ấy ốm.", "Em ấy không ngủ được chứ không phải không muốn."), "Cụm “through no fault of their own” có nghĩa là em ấy – không đáng bị trách."),
 ask("Why is staying up all night before an exam a bad idea?", "The brain needs sleep to store what we have learned.|Exams usually start very early in the morning.|Students read more slowly at night.|It is difficult to find a quiet place to study.", "Đoạn 2: While we sleep, the brain sorts … and stores what is important.", "Không ngủ thì kiến thức không kịp lưu lại.", ("Bài không nói về giờ thi.", "Bài không nói về tốc độ đọc.", "Bài không nói về chỗ học."), "Vì sao thức trắng đêm trước kì thi là ý tồi? – Vì não cần ngủ để lưu điều đã học."),
 ask("What does the writer compare a Monday morning after a long Sunday sleep to?", "Travelling to a place with a different time|Taking a difficult examination|Moving to a new school|Getting up in the middle of winter", "Đoạn 3: Monday morning feels like arriving in another country, tức là như bị lệch múi giờ.", "Đồng hồ sinh học bị lệch như khi đến nơi khác múi giờ.", ("Bài không so sánh với kì thi.", "Bài không nhắc đến chuyển trường.", "Bài không nhắc đến mùa đông."), "Tác giả so sánh sáng thứ Hai sau khi ngủ nướng Chủ nhật với điều gì? – Đi đến nơi lệch múi giờ."),
 ask("What is said about schools that start later?", "The change has benefits, but it is not simple to make.|Their students get much better exam results.|Most parents have asked for the old timetable back.|They have solved the problem of traffic jams.", "Đoạn 4: học sinh ít nghỉ và vui vẻ hơn, although lịch xe buýt và giờ làm của phụ huynh gây khó khăn.", "Có lợi nhưng không dễ thực hiện.", ("Bài không nhắc đến kết quả thi.", "Bài chỉ nói giờ làm của phụ huynh gây khó khăn.", "Bài không nhắc đến tắc đường."), "Bài nói gì về những trường vào học muộn hơn? – Có lợi, nhưng không dễ thay đổi."),
],
"""• Đoán nghĩa cụm từ qua ngữ cảnh: through no fault of their own. • Ý suy luận: arriving in another country = lệch múi giờ. • although nối lợi ích với khó khăn. • Không chọn ý nghe hợp lí nhưng bài không nói (kết quả thi).""",
"""Phụ huynh thường phàn nàn rằng thanh thiếu niên lười vì không dậy nổi. Các nhà khoa học nghiên cứu giấc ngủ thì thông cảm hơn. Họ chỉ ra rằng cơ thể có một chiếc đồng hồ bên trong, và ở tuổi thiếu niên đồng hồ này chạy muộn. Một chất tên là melatonin, làm ta buồn ngủ vào buổi tối, được tiết ra ở thanh thiếu niên muộn hơn so với trẻ nhỏ và người lớn. Vì thế một bạn mười sáu tuổi bị bắt đi ngủ lúc chín giờ có thể nằm thao thức hàng giờ mà không phải lỗi của mình.

Rắc rối là trường học không vào muộn hơn. Phần lớn thanh thiếu niên cần ngủ tám đến mười tiếng, nhưng vào những đêm trước ngày đi học, nhiều em ngủ chưa đến bảy tiếng. Những giờ thiếu ấy gây ảnh hưởng. Khi ta ngủ, não sắp xếp thông tin trong ngày và lưu lại điều quan trọng. Học sinh thức trắng đêm trước kì thi là đang tự làm khó mình, vì kiến thức vừa đọc chưa có dịp lắng lại.

Ngủ đến trưa Chủ nhật có vẻ là cách ngủ bù hợp lí. Tiếc là nó đẩy đồng hồ bên trong lệch thêm, khiến sáng thứ Hai giống như vừa đặt chân đến một nước khác. Bác sĩ khuyên cuối tuần chỉ nên dậy muộn hơn thường ngày không quá một tiếng, và ra ngoài trời ngay sau khi thức dậy, vì ánh sáng ban ngày báo cho đồng hồ biết ngày đã bắt đầu.

Một số trường ở các nước khác đã thử vào học muộn hơn nửa tiếng hoặc một tiếng. Nhiều trường cho biết học sinh ít nghỉ học và vui vẻ hơn, mặc dù lịch xe buýt và giờ làm của phụ huynh có thể khiến việc thay đổi gặp khó khăn.""")

op = ("Đọc đoạn văn về ngôn ngữ kí hiệu. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Many people think that there is only one sign language in the world. {1} fact, there are more than a hundred, and a deaf person from Vietnam cannot easily understand {2} from Britain. Sign languages are not simply spoken languages shown with the hands. They have grammar {3} their own, and the face is just {4} important as the fingers.

My cousin Vy has been deaf {5} birth. When she joined our class two years ago, only the teacher {6} sign to her. We felt ashamed, so we asked Vy to teach us five signs a day. We made hundreds of mistakes, and she laughed {7} most of them. By the end of the term, we were able to chat with her about almost {8}. We also discovered a great advantage: it is the only language you can use to talk during a silent reading lesson.""",
[
 ("In", "In fact: thật ra.", "… fact → In."),
 ("one|those|someone|somebody|another|people|others|anyone|anybody", "one thay cho a deaf person đã nhắc.", "a deaf person from Vietnam … one from Britain → one."),
 ("of", "of one's own: của riêng.", "grammar … their own → of."),
 ("as", "as + adj + as: bằng, như.", "just … important as → as."),
 ("from|since", "from birth: từ khi sinh ra.", "deaf … birth → from (since cũng đúng)."),
 ("could|would", "could + V: đã có thể.", "Hai năm trước, sign là động từ nguyên mẫu → could."),
 ("at|off", "laugh at: cười (ai, điều gì).", "laughed đi với at."),
 ("everything|anything", "almost everything/anything: gần như mọi thứ.", "chat about almost … → everything hoặc anything."),
],
"""• In fact; one thay danh từ đã nhắc; of their own; just as … as; from birth; laugh at; almost everything/anything.""",
"""Nhiều người nghĩ trên thế giới chỉ có một ngôn ngữ kí hiệu. {1}Thật ra có hơn một trăm, và {2}một người khiếm thính Việt Nam không dễ hiểu được một người khiếm thính đến từ nước Anh. Ngôn ngữ kí hiệu không đơn giản là ngôn ngữ nói được thể hiện bằng tay. {3}Chúng có ngữ pháp riêng, và {4}nét mặt cũng quan trọng không kém những ngón tay.

Chị họ tôi, Vy, {5}khiếm thính từ khi sinh ra. Khi chị vào lớp tôi hai năm trước, {6}chỉ có cô giáo biết ra kí hiệu với chị. Chúng tôi thấy xấu hổ nên nhờ Vy dạy năm kí hiệu mỗi ngày. Chúng tôi mắc hàng trăm lỗi, và {7}chị cười hầu hết những lỗi ấy. Đến cuối học kì, chúng tôi đã có thể {8}trò chuyện với chị về gần như mọi thứ. Chúng tôi còn phát hiện một lợi thế lớn: đó là ngôn ngữ duy nhất dùng để nói chuyện được trong giờ đọc thầm.""")

rws = ([
 re_("We haven't been to the seaside for two years. → The last ___ to the seaside was two years ago.", ["time we went", "time we were", "time that we went", "time when we went", "trip we made", "visit we made"], "S + haven't + V3 + for … = The last time + S + quá khứ đơn + was … ago.", "haven't been for two years → the last time we went.", "Lần cuối chúng tôi đi biển là cách đây hai năm."),
 re_("You cannot succeed if you don't work hard. → You cannot succeed ___ hard.", "unless you work|without working", "unless = if … not: trừ khi.", "if you don't work → unless you work.", "Bạn không thể thành công nếu không chăm chỉ."),
 re_("They think that the thief lived here for a year. → The thief is thought ___ here for a year.", "to have lived|to have been living|to have stayed", "be thought to have + V3: được cho là đã (trong quá khứ).", "lived (quá khứ) → to have lived.", "Người ta nghĩ tên trộm đã sống ở đây một năm."),
 re_("We won the game because the goalkeeper played brilliantly. → But for the goalkeeper's brilliant performance, we ___ the game.", ["wouldn't have won", "would not have won", "would have lost", "couldn't have won", "could not have won", "might not have won", "would never have won", "might have lost", "could have lost", "mightn't have won"], "But for + N, S + would (not) have + V3: nếu không nhờ.", "Thực tế đã thắng → wouldn't have won.", "Nếu không nhờ thủ môn chơi xuất sắc thì chúng tôi đã không thắng trận đó."),
 re_("Much as she loves animals, she can't keep a dog in her flat. → Although she ___ much, she can't keep a dog in her flat.", ["loves animals very", "loves animals so", "likes animals very"], "Much as + S + V = Although + S + V + very much.", "Much as she loves animals → she loves animals very much.", "Dù rất yêu động vật, cô ấy không thể nuôi chó trong căn hộ."),
 re_("“Please help me carry this box, Nam,” said Mai. → Mai asked ___ this box.", ["Nam to help her carry", "Nam to help her to carry", "Nam to help her with", "Nam to help carry", "Nam to help to carry", "Nam for help carrying", "Nam for help with"], "ask somebody to V: nhờ ai làm gì.", "Please help me → asked Nam to help her.", "Mai nhờ Nam giúp mang chiếc hộp."),
], """• The last time + S + quá khứ đơn + was … ago. • unless = if not. • be thought to have + V3. • But for + N, would (not) have + V3. • Much as = Although … very much. • ask somebody to V.""")

kws = ([
 key("I last got a letter from Kate in March. (HEARD) → I ___ March.", ["haven't heard from Kate since", "have not heard from Kate since", "last heard from Kate in", "'ve not heard from Kate since", "haven't heard from her since", "have not heard from her since", "last heard from her in", "heard from Kate last in", "haven't heard anything from Kate since", "have not heard anything from Kate since"], "hear from somebody: nhận tin của ai; since + mốc thời gian.", "last … in March → haven't heard from Kate since.", "Từ tháng Ba đến nay tôi chưa nhận được tin của Kate."),
 key("The number of tourists has increased sharply this year. (RISE) → There has been ___ the number of tourists this year.", ["a sharp rise in", "a steep rise in", "a big rise in", "a dramatic rise in", "a rapid rise in", "a significant rise in"], "increase sharply → a sharp rise in + N.", "Trạng từ sharply → tính từ sharp; rise đi với in.", "Năm nay lượng khách du lịch tăng mạnh."),
 key("My uncle started this small company in 2012. (SET) → This small company ___ my uncle in 2012.", "was set up by", "set up: thành lập; bị động: was set up by.", "started → was set up by.", "Công ty nhỏ này do chú tôi thành lập năm 2012."),
 key("I have never seen such a big fish. (BIGGEST) → This is ___ seen.", ["the biggest fish I have ever", "the biggest fish I've ever", "the biggest fish that I have ever", "the biggest fish that I've ever", "the biggest fish which I have ever", "the very biggest fish I have ever"], "never … such a + adj + N = the + so sánh nhất + N + S + have ever + V3.", "never such a big fish → the biggest fish I have ever seen.", "Đây là con cá to nhất tôi từng thấy."),
 key("Very few people came to the talk. (HARDLY) → ___ came to the talk.", ["Hardly anyone", "Hardly anybody", "Hardly any people"], "hardly anyone = very few people: hầu như không ai.", "Very few people → Hardly anyone.", "Hầu như không ai đến nghe buổi nói chuyện."),
], """• hear from; since + mốc. • increase sharply = a sharp rise in. • be set up by: được thành lập bởi. • the biggest … I have ever seen. • Hardly anyone = very few people.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe hai anh em Leo và Ruby bàn về bữa tiệc cho bà. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Ruby: Leo, Grandma's birthday is in two weeks. We need to plan the party.
Leo: I know. She'll be seventy-five. Shall we take her to a restaurant?
Ruby: She doesn't enjoy restaurants. She always says that the music is too loud. What about our garden?
Leo: Good idea. But how can we keep it a secret? She comes here every day.
Ruby: Mum will take her shopping in the morning. We'll have three hours to get everything ready.
Leo: Who's going to cook?
Ruby: Dad wanted to, but the last time he burned the rice! Aunt Jo has promised to do it.
Leo: Thank goodness. Now, the present. I was thinking of a scarf.
Ruby: She has eleven scarves, Leo! I've got a better idea. Do you remember the box of old photographs in the cupboard?
Leo: Yes. They're all mixed up, and some of them are torn.
Ruby: Exactly. Let's repair them and put them in a book, with a story under each one.
Leo: She'll love that. But we don't know who all the people are.
Ruby: Great-uncle Bill does. I'll ring him tonight.
Leo: And I'll go and buy the glue. This is going to be fun.
Ruby: Just don't say anything at dinner. You're terrible at keeping secrets!""",
[
 lq("Why don't they choose a restaurant?", "Grandma finds restaurants noisy.|Restaurants are too expensive.|Grandma can't walk very far.|There are no free tables.", "“She always says that the music is too loud.”", ("Bài không nhắc tới giá.", "Bài không nói bà đi lại khó.", "Bài không nhắc tới việc hết bàn."), "Vì sao họ không chọn nhà hàng? – Bà thấy nhà hàng ồn."),
 lq("What will Mum do on the day of the party?", "Go out with Grandma|Cook the meal|Clean the garden|Ring Great-uncle Bill", "“Mum will take her shopping in the morning.”", ("Cô Jo sẽ nấu ăn.", "Bài không nói mẹ dọn vườn.", "Ruby sẽ gọi cho ông Bill."), "Hôm tổ chức tiệc mẹ sẽ làm gì? – Đưa bà ra ngoài."),
 lq("Who will do the cooking?", "Aunt Jo|Dad|Ruby|Leo", "“Aunt Jo has promised to do it.”", ("Bố muốn nấu nhưng lần trước làm cháy cơm.", "Ruby sẽ gọi điện và làm sách ảnh.", "Leo đi mua keo dán."), "Ai sẽ nấu ăn? – Cô Jo."),
 lq("What present will they give Grandma?", "A book of family photographs|A new scarf|A wooden box|A storybook from a shop", "“Let's repair them and put them in a book, with a story under each one.” them = những tấm ảnh cũ.", ("Bà đã có mười một chiếc khăn.", "Chiếc hộp chỉ đựng ảnh cũ.", "Họ tự làm cuốn sách ảnh."), "Họ sẽ tặng bà món quà gì? – Một cuốn sách ảnh gia đình."),
 lq("Why does Ruby want to speak to Great-uncle Bill?", "He can name the people in the pictures.|He has some more photographs.|He is good at repairing things.|He wants to come to the party.", "Leo nói không biết hết mọi người trong ảnh, Ruby đáp: “Great-uncle Bill does.”", ("Bài không nói ông Bill có thêm ảnh.", "Leo và Ruby tự sửa ảnh.", "Bài không nhắc tới điều này."), "Vì sao Ruby muốn nói chuyện với ông Bill? – Ông biết tên những người trong ảnh."),
], """• keep a secret: giữ bí mật. • torn: bị rách (tear – tore – torn). • glue: keo dán. • Thank goodness!: May quá!
Mẹo làm bài: nhiều gợi ý bị gạt đi (restaurant, scarf); hãy chờ tới khi hai người cùng đồng ý.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người gọi thợ sửa máy giặt. Hoàn thành phiếu yêu cầu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Man: Quick Fix Repairs. Good morning.
Diana: Good morning. My washing machine has stopped working. Can you send somebody?
Man: Certainly, madam. What exactly is the problem?
Diana: Well, it washes the clothes, but then the water stays inside. And it makes a terrible noise, like a train.
Man: I see. How old is the machine?
Diana: We bought it when we moved here, so it's about seven years old.
Man: Right. Where do you live?
Diana: At number thirty, Garden Street. It's the house with the yellow door.
Man: And is the machine in the kitchen?
Diana: No, it's in the bathroom, upstairs.
Man: Thank you. I can send someone this afternoon, between two and four.
Diana: I'm afraid I'll be at work then. Could he come tomorrow?
Man: Tomorrow at nine in the morning?
Diana: That's perfect. How much will it cost?
Man: The visit is twenty-five pounds. If he needs new parts, you pay for those as well.
Diana: All right. Oh, please tell him to be careful. We have a parrot, and it flies around the house!""",
[
 ln("Problem: noise, and the ___ stays in the machine", "water", "“it washes the clothes, but then the water stays inside.”", "Sự cố: có tiếng ồn, và nước đọng lại trong máy."),
 ln("Age of the machine: about ___ years", "7|seven", "“it's about seven years old.”", "Tuổi của máy: khoảng 7 năm."),
 ln("Address: 30 Garden Street, the house with the yellow ___", "door", "“It's the house with the yellow door.”", "Địa chỉ: số 30 phố Garden, ngôi nhà có cửa màu vàng."),
 ln("The machine is upstairs, in the ___.", "bathroom", "“No, it's in the bathroom, upstairs.”", "Máy đặt ở tầng trên, trong phòng tắm."),
 ln("The repair man will come tomorrow at ___ o'clock.", "9|nine", "“Tomorrow at nine in the morning?” – “That's perfect.”", "Thợ sửa sẽ đến lúc 9 giờ ngày mai."),
 ln("Be careful: the family has a ___.", "parrot", "“We have a parrot, and it flies around the house!”", "Lưu ý: gia đình có nuôi một con vẹt."),
], """• parts: linh kiện. • parrot: con vẹt. • as well: cũng, nữa.
Mẹo làm bài: khi một bên từ chối giờ hẹn đầu tiên (I'll be at work then), hãy nghe tiếp giờ hẹn mới.""")

build(11, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
