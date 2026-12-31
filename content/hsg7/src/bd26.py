from kit7 import *

mcq = (
 mc(G, "We should be more concerned ___ the food we eat.", "about|of|to|at", "concerned about: quan tâm, lo lắng về.", "concerned about the food.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Chúng ta nên quan tâm hơn đến thực phẩm mình ăn."),
 mc(G, "At Tet the streets are ___ with lights and flags.", "decorated|dressed up|put|made", "decorated with: được trang trí bằng.", "decorated with lights.", ("dress up: ăn diện.", "Sai cụm.", "Sai cụm."), "Tết đến, đường phố được trang trí đèn và cờ."),
 mc(G, "___ at people is thought to be rude in many countries.", "Pointing|Point|Pointed|Points", "V-ing làm chủ ngữ.", "Pointing … is rude.", ("Động từ nguyên mẫu không làm chủ ngữ.", "Cần V-ing hoặc to V.", "Động từ đã chia không làm chủ ngữ."), "Chỉ tay vào người khác bị coi là bất lịch sự ở nhiều nước."),
 mc(G, "My brother forgot my birthday, ___ made me sad.", "which|that|who|it", "which thay cho cả mệnh đề phía trước.", ", which made me sad.", ("Sau dấu phẩy không dùng that.", "who chỉ người.", "Thiếu từ nối giữa hai mệnh đề."), "Anh tôi quên sinh nhật tôi, điều đó làm tôi buồn."),
 mc(V, "The ___ of Japan is the yen.", "currency|current|population|capital", "currency: đơn vị tiền tệ.", "the yen → tiền tệ.", ("current: hiện tại; dòng chảy.", "population: dân số.", "capital: thủ đô."), "Đơn vị tiền tệ của Nhật Bản là đồng yên.", ["currency|ˈkʌrənsi|đơn vị tiền tệ"]),
 mc(G, "There is a good film ___ Channel Three tonight.", "on|in|at|by", "on + kênh truyền hình.", "on Channel Three.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Tối nay kênh Ba có phim hay."),
 mc(G, "“Do the Browns still live here?” – “No, they ___ to London.”", "have just moved|are just moving|just move|will just move", "Hiện tại hoàn thành với just.", "Vừa chuyển đi → have just moved.", ("No … cho biết họ đã đi rồi.", "Cần hoàn thành.", "Việc đã xảy ra."), "“Gia đình Brown còn sống ở đây không?” – “Không, họ vừa chuyển đến Luân Đôn.”"),
 mc(G, "What will you do if the last bus ___ already?", "has left|will leave|would leave|had left", "Mệnh đề if loại 1 không dùng will; already + hoàn thành.", "if the last bus has left.", ("Sau if không dùng will.", "Sau if không dùng would.", "Không phải quá khứ."), "Bạn sẽ làm gì nếu chuyến xe cuối đã chạy?"),
 mc(G, "Some Scottish men still wear kilts, especially ___ weddings.", "at|on|to|of", "at weddings: ở đám cưới.", "at + sự kiện.", ("on + ngày.", "Sai giới từ.", "Sai giới từ."), "Một số đàn ông Scotland vẫn mặc váy ca-rô, nhất là ở đám cưới."),
 mc(C, "“Do you think it will rain tomorrow?” – “___”", "I hope not.|I hope to.|It's raining.|You're right to hope.", "I hope not: tôi mong là không.", "Đáp lại dự đoán xấu.", ("Sai nghĩa: I hope to do.", "Câu hỏi về ngày mai.", "Không đáp đúng câu hỏi."), "“Bạn có nghĩ mai trời mưa không?” – “Mình mong là không.”"),
 """• concerned about. • decorated with. • V-ing làm chủ ngữ. • , which + V. • currency. • on Channel …. • have just V3. • I hope not.""")

verbs = (
 vb("While Mum was cutting onions, Dad ___ (make) the soup.", "was making || made", "while: hai việc song song.", "was cutting → was making.", "Trong khi mẹ thái hành, bố nấu súp."),
 vb("I haven't decided what ___ (wear) to the party.", "to wear", "what + to V.", "decided what → to wear.", "Mình chưa quyết định mặc gì đi dự tiệc."),
 vb("The windows of this house ___ (not open) for years.", "{have not|haven't} been opened", "Bị động hiện tại hoàn thành.", "for years → haven't been opened.", "Cửa sổ ngôi nhà này nhiều năm chưa được mở."),
 vb("If people used bicycles, there ___ (be) less smoke in our cities.", "would be", "Điều kiện loại 2: would + V.", "used → would be.", "Nếu mọi người dùng xe đạp, thành phố sẽ ít khói hơn."),
 vb("My sister ___ (always / dream) of being a pilot since she was little.", "{has|'s} always dreamed || {has|'s} always dreamt", "since → hiện tại hoàn thành.", "has always dreamed.", "Từ nhỏ chị tôi luôn mơ làm phi công."),
 """• while + was V-ing. • what to V. • haven't been V3 for. • would + V. • has always V3.""")

wfs = (
 fw("The boss likes Mai because of her ___. She can do many kinds of work. (FLEXIBLE)", "flexibility", "flexible → flexibility: sự linh hoạt.", "her + danh từ.", "Sếp thích Mai vì sự linh hoạt. Cô ấy làm được nhiều việc.", ["flexibility|ˌfleksəˈbɪləti|sự linh hoạt"]),
 fw("Earthquakes and floods are natural ___. (DISASTROUS)", "disasters", "disastrous → disaster: thảm họa; số nhiều.", "natural + danh từ số nhiều.", "Động đất và lũ lụt là thảm họa thiên nhiên.", ["disaster|dɪˈzɑːstə(r)|thảm họa"]),
 fw("My uncle has a strong ___ accent; he comes from Edinburgh. (SCOTLAND)", "Scottish", "Scotland → Scottish: thuộc Scotland.", "a strong + tính từ + accent.", "Chú tôi nói giọng Scotland nặng; chú đến từ Edinburgh.", ["Scottish|ˈskɒtɪʃ|thuộc Scotland"]),
 fw("The film was ___ sad; I cried from beginning to end. (TERRIBLE)", "terribly", "terrible → terribly (trạng từ): vô cùng.", "trạng từ + tính từ.", "Phim buồn vô cùng; tôi khóc từ đầu đến cuối.", ["terribly|ˈterəbli|vô cùng"]),
 fw("There was a ___ cake with fourteen candles on the table. (BIRTH)", "birthday", "birth → birthday: sinh nhật.", "birthday cake.", "Trên bàn có bánh sinh nhật với mười bốn ngọn nến.", ["birthday|ˈbɜːθdeɪ|sinh nhật"]),
 """• flexible → flexibility. • disaster(s). • Scotland → Scottish. • terribly sad. • birthday cake.""")

errors = (
 fix("Nobody knows the exact [high] of this tree.", "height", "Cần danh từ: height.", "high → height.", "Không ai biết chính xác chiều cao của cái cây này."),
 fix("There are fifty [state] in the USA.", "states", "fifty + danh từ số nhiều.", "state → states.", "Nước Mỹ có năm mươi bang."),
 fix("Air pollution [cause] many diseases every year.", "causes", "Chủ ngữ số ít.", "cause → causes.", "Ô nhiễm không khí gây nhiều bệnh mỗi năm."),
 fix("When I was young, I used to [going] fishing with my father.", "go", "used to + V.", "going → go.", "Hồi nhỏ tôi hay đi câu với bố."),
 fix("The teacher made us [to rewrite] the whole story.", "rewrite", "make sb + V.", "to rewrite → rewrite.", "Cô giáo bắt chúng tôi viết lại cả câu chuyện."),
 """• height. • fifty states. • pollution causes. • used to V. • make sb V.""")

preps = (
 pp("The hotel is near the beach, only five minutes ___ foot.", "on", "on foot: đi bộ.", "five minutes on foot.", "Khách sạn gần bãi biển, chỉ đi bộ năm phút."),
 pp("We were shocked ___ the news of the fire.", "by|at", "shocked by/at: sốc vì.", "shocked by the news.", "Chúng tôi sốc vì tin về vụ cháy."),
 pp("The leaves turn red and yellow ___ autumn.", "in", "in + mùa.", "in autumn.", "Mùa thu lá chuyển màu đỏ và vàng."),
 pp("Would you like to go ___ a walk with me?", "for|on", "go for a walk: đi dạo.", "Cụm cố định.", "Bạn đi dạo với mình nhé?"),
 pp("The teacher divided the class ___ four groups.", "into", "divide into: chia thành.", "divided … into.", "Cô giáo chia lớp thành bốn nhóm."),
 """• on foot • shocked by • in autumn • go for a walk • divide into""")

cl = ("""Scotland is a small country with a big personality. About five and a half million people live there, but there are even {1} sheep. Its most famous musical instrument is the bagpipes, which can be heard more than a kilometre {2}. In the past they were played before battles to make the enemy afraid.

Every summer, Scottish people hold the Highland Games. Men and women in colourful kilts dance, run and {3} part in unusual sports. In one of them a player picks up a tree trunk almost six metres long and throws it. The aim is not to throw it far {4} to make it land in a straight line.

Visitors who prefer quiet things can look for the monster of Loch Ness. Nobody has proved that it exists, but the lake is so deep that nobody can be completely {5}.""", [
 ("more|most|many|much", "even + so sánh hơn.", "even more sheep: còn nhiều cừu hơn.", ("Cần so sánh hơn.", "even đi với so sánh hơn.", "sheep đếm được.")),
 ("away|far|long|out", "khoảng cách + away: cách xa.", "a kilometre away.", ("Không nói a kilometre far.", "long: dài.", "out: ra ngoài.")),
 ("take|have|make|join", "take part in: tham gia.", "take part in unusual sports.", ("Sai cụm.", "Sai cụm.", "join không đi với part in.")),
 ("but|and|so|or", "not … but …: không phải … mà ….", "not to throw it far but to make it land.", ("Sai cặp.", "Sai cặp.", "Sai cặp.")),
 ("sure|true|right|real", "be sure: chắc chắn.", "nobody can be completely sure.", ("true chỉ sự việc.", "right: đúng.", "real: thật.")),
], """• even more. • a kilometre away. • take part in. • not … but …. • be sure.""",
"""Scotland là đất nước nhỏ có cá tính lớn. Khoảng năm triệu rưỡi người sống ở đó, nhưng cừu còn {1} nhiều hơn. Nhạc cụ nổi tiếng nhất là kèn túi, có thể nghe thấy từ {2} cách xa hơn một cây số. Ngày xưa kèn được thổi trước trận đánh để làm kẻ thù sợ.

Mỗi mùa hè người Scotland tổ chức Đại hội Highland. Đàn ông và phụ nữ mặc váy ca-rô sặc sỡ nhảy múa, chạy và {3} tham gia những môn thể thao lạ. Ở một môn, người chơi nhấc thân cây dài gần sáu mét và ném đi. Mục đích không phải ném xa {4} mà làm nó rơi thành đường thẳng.

Du khách thích những điều yên tĩnh có thể tìm quái vật hồ Loch Ness. Chưa ai chứng minh nó tồn tại, nhưng hồ sâu đến mức không ai có thể hoàn toàn {5} chắc chắn.""")

reading = ("""At 2.46 p.m. on the eleventh of March 2011, the ground under the Japanese town of Kamaishi began to shake. The shaking went on for almost six minutes. The students of the junior high school ran out of the building at once. The loudspeaker was not working, so no teacher could tell them what to do. They did not wait. They had practised many times.

As they ran up the hill, they shouted to the children of the primary school next door, who came out and joined them. The older students held the hands of the little ones. When they reached the usual meeting place, a boy noticed that part of the cliff was falling. “Higher!” he shouted. They ran again.

Behind them the sea was coming. Thirty minutes after the earthquake a wall of water covered both schools. All the students who were at school that day, almost six hundred of them, were safe.

Their teacher had taught them three simple rules: do not believe that the map is always right, do your best, and be the first to run. “When one person runs,” he used to say, “others will follow.”""", [
 ask("Why did the students leave without being told?", "They had learnt what to do.|A teacher used the loudspeaker.|They saw the water.|The primary school called them.", "Đọc cuối đoạn 1.", "They had practised many times.", ("The loudspeaker was not working.", "Nước đến sau ba mươi phút.", "Học sinh lớn gọi các em nhỏ."), "Vì sao học sinh ra ngoài mà không chờ lệnh? – Các em đã được luyện tập."),
 ask("What did the older students do for the younger ones?", "They held their hands.|They carried their bags.|They waited for their parents.|They showed them a map.", "Tìm The older students ở đoạn 2.", "Đoạn 2: held the hands of the little ones.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Học sinh lớn làm gì cho các em nhỏ? – Nắm tay các em."),
 ask("Why didn't they stay at the usual meeting place?", "It did not look safe.|It was too crowded.|It was locked.|It was covered with water already.", "Tìm cliff ở đoạn 2.", "part of the cliff was falling.", ("Bài không nói vậy.", "Bài không nói vậy.", "Nước đến sau đó."), "Vì sao các em không ở lại chỗ tập trung? – Trông không an toàn."),
 ask("When did the water reach the schools?", "At about a quarter past three|At a quarter to three|At half past two|Six minutes after the shaking", "2.46 cộng ba mươi phút.", "Khoảng 3.16 chiều.", ("Đó là lúc động đất.", "Trước động đất.", "Sáu phút là thời gian rung."), "Nước tràn đến trường lúc nào? – Khoảng ba giờ mười lăm."),
 ask("What did the teacher believe?", "One person's action can save others.|The map always shows the safe places.|It is best to wait for help.|Children should not run.", "Đọc đoạn cuối.", "When one person runs, others will follow.", ("do not believe that the map is always right.", "be the first to run.", "Trái với lời thầy."), "Thầy giáo tin điều gì? – Hành động của một người có thể cứu người khác."),
], """Bài đọc kể chuyện học sinh Kamaishi thoát sóng thần nhờ luyện tập.""",
"""Lúc 2 giờ 46 chiều ngày 11 tháng Ba năm 2011, mặt đất ở thị trấn Kamaishi của Nhật bắt đầu rung. Rung lắc kéo dài gần sáu phút. Học sinh trường trung học cơ sở lập tức chạy ra khỏi tòa nhà. Loa không hoạt động nên không giáo viên nào có thể bảo các em phải làm gì. Các em không đợi. Các em đã luyện tập nhiều lần.

Khi chạy lên đồi, các em gọi học sinh trường tiểu học bên cạnh, và các em nhỏ chạy ra cùng. Học sinh lớn nắm tay các em bé. Khi đến chỗ tập trung thường lệ, một cậu bé thấy một phần vách đá đang sạt. “Lên cao nữa!” cậu hét. Các em lại chạy.

Phía sau, biển đang tràn vào. Ba mươi phút sau trận động đất, một bức tường nước phủ kín cả hai trường. Tất cả học sinh có mặt ở trường hôm đó, gần sáu trăm em, đều an toàn.

Thầy giáo đã dạy các em ba quy tắc đơn giản: đừng tin bản đồ lúc nào cũng đúng, hãy cố hết sức, và hãy là người chạy đầu tiên. “Khi một người chạy,” thầy thường nói, “những người khác sẽ theo.”""")

rws = (
 rw("It's two years since I last ate ice cream.", "I haven't", "eaten ice cream for two years", "It's … since + quá khứ = haven't V3 for.", "last ate → haven't eaten for.", "Hai năm rồi tôi chưa ăn kem."),
 rw("The car was so expensive that my uncle couldn't buy it.", "The car was too", "expensive for my uncle to buy", "so … that couldn't = too … for sb to V.", "Bỏ it.", "Chiếc xe quá đắt chú tôi không mua được."),
 rw("People don't use this road very often.", "This road", "{isn't|is not} used very often || {isn't|is not} very often used", "Bị động hiện tại đơn phủ định.", "don't use → isn't used.", "Con đường này ít khi được sử dụng."),
 rw("Must we finish this today?", "Is it", "necessary {for us |}to finish this today", "must = It is necessary to.", "→ Is it necessary to finish.", "Chúng tôi có cần làm xong việc này hôm nay không?"),
 rw("“I don't like this colour,” said Trang.", "Trang said that", "she {didn't|did not} like {that|this} colour", "Gián tiếp: hiện tại đơn → quá khứ đơn.", "don't like → didn't like.", "Trang nói không thích màu đó."),
 """• haven't V3 for. • too … for sb to V. • isn't used. • Is it necessary to V. • said that she didn't.""")

cues = (
 cu("Many people / die / because of / the flood / last year.", "Many people died because of the flood last year || Last year many people died because of the flood", "because of + danh từ; last year → quá khứ.", "died because of.", "Năm ngoái nhiều người chết vì lũ lụt."),
 cu("He / be / one / the best footballers / our country.", "He is one of the best footballers in our country", "one of the + so sánh nhất + N số nhiều.", "one of the best footballers in.", "Anh ấy là một trong những cầu thủ giỏi nhất nước ta."),
 cu("We / be / going / have / a picnic / if / the weather / be / fine.", "We are going to have a picnic if the weather is fine", "be going to V; if + hiện tại đơn.", "are going to have.", "Chúng tôi sẽ đi dã ngoại nếu trời đẹp."),
 cu("My brother / would like / become / a pilot / in the future.", "My brother would like to become a pilot in the future", "would like + to V.", "would like to become.", "Anh tôi muốn trở thành phi công trong tương lai."),
 cu("What / you / usually / do / your free time?", "What do you usually do in your free time", "in your free time; do + S + V?", "do you usually do.", "Bạn thường làm gì lúc rảnh?"),
 """• because of + N. • one of the best. • be going to V. • would like to V. • in your free time.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
