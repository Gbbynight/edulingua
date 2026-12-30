from kit9 import *

mcq = ([
 mc(G, "The fire would have spread to the next house ___ so quickly.", "had the firemen not arrived|if the firemen don't arrive|were the firemen not arriving|had not the firemen arrive", "Đảo ngữ điều kiện loại 3 phủ định: had + S + not + V3.", "would have spread → had the firemen not arrived.", ("Hiện tại đơn không đi với would have + V3.", "Dạng were không đi với would have + V3 ở đây.", "Phải dùng V3 arrived, và not đứng sau chủ ngữ."), "Đám cháy đã lan sang nhà bên cạnh nếu lính cứu hỏa không đến nhanh như vậy."),
 mc(G, "___ what most people think, bats are not blind.", "Contrary to|In addition to|According to|Owing to", "contrary to: trái với.", "Điều mọi người nghĩ là sai → Contrary to.", ("In addition to: ngoài ra còn.", "According to: theo, trái với ý câu.", "Owing to: vì."), "Trái với điều phần lớn mọi người nghĩ, dơi không bị mù.", ["contrary to|ˈkɒntrəri tə|trái với"]),
 mc(G, "One should not judge ___ too severely after a single mistake.", "oneself|itself|yourself|each other", "Đại từ phản thân của one là oneself.", "Chủ ngữ One → oneself.", ("itself chỉ vật hoặc con vật.", "yourself đi với chủ ngữ you.", "each other cần chủ ngữ từ hai người trở lên."), "Ta không nên tự trách mình quá nặng nề sau chỉ một lỗi lầm."),
 mc(G, "Despite the storm, all the fishermen ___ to get back to the harbour safely.", "managed|succeeded|could|arrived", "manage to V: xoay xở làm được.", "Có to get theo sau → managed.", ("succeed in + V-ing.", "could + V nguyên mẫu, không có to.", "arrive không đi với to V theo nghĩa này."), "Bất chấp bão, tất cả ngư dân đều xoay xở về được cảng an toàn."),
 mc(V, "Your suggestion will be taken into ___ at the next meeting.", "consideration|attention|thought of|mind", "take something into consideration/account: xem xét, cân nhắc.", "taken into → consideration.", ("pay attention to.", "Không nói take into thought of.", "bear/keep in mind."), "Đề xuất của bạn sẽ được xem xét trong cuộc họp tới.", ["take into consideration|teɪk ˈɪntə kənˌsɪdəˈreɪʃn|xem xét"]),
 mc(V, "I couldn't resist the ___ to open the present a day early.", "temptation|invitation|attraction|introduction", "resist the temptation to V: cưỡng lại sự cám dỗ.", "Đi với resist → temptation.", ("invitation: lời mời.", "attraction: sức hút, điểm hấp dẫn; không đi với to V.", "introduction: lời giới thiệu."), "Tôi không cưỡng lại được sự cám dỗ mở quà sớm một ngày.", ["temptation|tempˈteɪʃn|sự cám dỗ"]),
 mc(V, "She has the right ___ for the job: a degree in biology and a teaching certificate.", "qualifications|quantities|requests|qualities of", "qualifications: bằng cấp, trình độ chuyên môn.", "Bằng đại học và chứng chỉ → qualifications.", ("quantity: số lượng.", "request: lời yêu cầu.", "quality: phẩm chất, và thừa of."), "Cô ấy có bằng cấp phù hợp với công việc: bằng đại học sinh học và chứng chỉ giảng dạy.", ["qualification|ˌkwɒlɪfɪˈkeɪʃn|bằng cấp"]),
 mc(V, "The arrival of the railway brought ___ great changes in the valley.", "about|out|up|off", "bring about: gây ra, mang lại (thay đổi).", "Đi với changes → brought about.", ("bring out: xuất bản, làm nổi bật.", "bring up: nuôi dạy; nêu ra.", "bring off: làm được việc khó."), "Sự xuất hiện của đường sắt đã mang lại những thay đổi lớn ở thung lũng.", ["bring about|brɪŋ əˈbaʊt|gây ra, mang lại"]),
 mc(V, "It was very ___ of Vinh to turn his music down while I was studying.", "considerate|considerable|considering|considered", "considerate: chu đáo, biết nghĩ cho người khác.", "Vặn nhỏ nhạc cho người khác học → considerate.", ("considerable: đáng kể.", "considering: xét rằng.", "considered: được cân nhắc kĩ."), "Vinh thật chu đáo khi vặn nhỏ nhạc lúc tôi đang học.", ["considerate|kənˈsɪdərət|chu đáo"]),
 mc(V, "You'll have to shout. My great-grandfather is as deaf as a ___.", "post|bat|mouse|bee", "Thành ngữ as deaf as a post: điếc đặc.", "Thành ngữ với deaf là post.", ("as blind as a bat: mắt rất kém.", "as quiet as a mouse: im như thóc.", "as busy as a bee: rất bận rộn."), "Bạn sẽ phải hét to lên. Cụ tôi điếc đặc.", ["as deaf as a post|əz ˌdef əz ə ˈpəʊst|điếc đặc"]),
 mc(V, "We've been painting since seven this morning. Let's ___ and have dinner.", "call it a day|make our day|save the day|have a field day", "call it a day: nghỉ tay, dừng việc trong ngày.", "Làm từ sáng, giờ nghỉ ăn tối → call it a day.", ("make somebody's day: làm ai vui cả ngày.", "save the day: cứu vãn tình thế.", "have a field day: có dịp thỏa thích làm gì."), "Chúng ta sơn từ bảy giờ sáng rồi. Nghỉ tay đi ăn tối thôi.", ["call it a day|kɔːl ɪt ə ˈdeɪ|nghỉ tay"]),
 mc(C, "“___” – “She's Canadian, but she grew up in Laos.”", "What nationality is your teacher?|How does your teacher look?|What is your teacher like?|How long has your teacher been here?", "Hỏi quốc tịch: What nationality …? / What's her nationality?", "Trả lời Canadian (quốc tịch) → What nationality.", ("Câu này hỏi trông thế nào.", "Câu này hỏi tính cách.", "Câu này hỏi khoảng thời gian."), "“Cô giáo của bạn quốc tịch gì?” – “Cô ấy là người Canada nhưng lớn lên ở Lào.”"),
], """• had + S + not + V3 = if … had not + V3. • contrary to: trái với. • one → oneself. • manage to V; succeed in + V-ing. • take into consideration; resist the temptation; qualifications; bring about.
• considerate khác considerable. • as deaf as a post; call it a day.""")

wfs = ([
 fw("The children were almost crying with ___ during the three-hour speech. (BORE)", "boredom", "bore → boredom: sự buồn chán.", "Sau giới từ with cần danh từ → boredom.", "Bọn trẻ gần như phát khóc vì chán trong suốt bài phát biểu dài ba tiếng.", ["boredom|ˈbɔːdəm|sự buồn chán"]),
 fw("There is a ___ difference between the old photo and the new one. Anyone can see it. (NOTICE)", "noticeable", "notice → noticeable: dễ nhận thấy.", "Trước difference cần tính từ → noticeable.", "Có sự khác biệt dễ nhận thấy giữa bức ảnh cũ và bức mới. Ai cũng thấy được.", ["noticeable|ˈnəʊtɪsəbl|dễ nhận thấy"]),
 fw("Don't let one bad mark ___ you. You can do better next time. (HEART)", "dishearten", "heart → dishearten (động từ): làm nản lòng.", "let + O + V nguyên mẫu; ý khuyên đừng nản → dishearten.", "Đừng để một điểm kém làm bạn nản lòng. Lần sau bạn có thể làm tốt hơn.", ["dishearten|dɪsˈhɑːtn|làm nản lòng"]),
 fw("The oil from the ship did ___ damage to the beaches. No one knows the full cost. (CALCULATE)", "incalculable", "in- + calculate + -able = incalculable: không tính xuể.", "No one knows the full cost → incalculable.", "Dầu từ con tàu gây thiệt hại không tính xuể cho các bãi biển. Không ai biết tổng thiệt hại là bao nhiêu.", ["incalculable|ɪnˈkælkjələbl|không tính xuể"]),
 fw("These shoes look nice, but they are too ___ to walk in. (COMFORT)", "uncomfortable", "un- + comfortable = uncomfortable: không thoải mái.", "but báo hiệu ý trái ngược → uncomfortable.", "Đôi giày này trông đẹp nhưng đi bộ thì rất khó chịu."),
 fw("The water is filtered twice to remove every ___. (PURE)", "impurity", "pure → impure → impurity: tạp chất.", "Sau every cần danh từ số ít; lọc bỏ → impurity.", "Nước được lọc hai lần để loại bỏ mọi tạp chất.", ["impurity|ɪmˈpjʊərəti|tạp chất"]),
 fw("Two boys were sent to the head teacher because they had ___ in the library. (BEHAVE)", "misbehaved", "mis- (sai) + behave = misbehave: cư xử không đúng.", "had + V3; bị gọi lên gặp hiệu trưởng → misbehaved.", "Hai cậu bé bị gọi lên gặp thầy hiệu trưởng vì cư xử không đúng trong thư viện.", ["misbehave|ˌmɪsbɪˈheɪv|cư xử không đúng"]),
 fw("The test was ___ easy; last year's was much harder. (COMPARE)", "comparatively", "compare → comparative → comparatively: tương đối.", "Bổ nghĩa cho tính từ easy → trạng từ.", "Bài kiểm tra tương đối dễ; bài năm ngoái khó hơn nhiều.", ["comparatively|kəmˈpærətɪvli|tương đối"]),
], """• Danh từ: boredom (-dom), impurity. • Tính từ: noticeable, incalculable, uncomfortable. • Động từ: dishearten, misbehave (mis-: sai). • Trạng từ: comparatively.""")

errors = ([
 fix("Mr Long, [that] teaches us music, used to play in a band.", "who", "Mệnh đề quan hệ có dấu phẩy: không dùng that.", "Chỉ người, sau dấu phẩy → who.", "Thầy Long, người dạy nhạc cho chúng tôi, từng chơi trong một ban nhạc."),
 fix("The longer you leave the tea, the [strong] it becomes.", "stronger", "The + so sánh hơn …, the + so sánh hơn ….", "→ stronger.", "Càng để trà lâu thì trà càng đậm."),
 fix("I don't object to [share] my room with my cousin.", "sharing", "object to + V-ing.", "to là giới từ → sharing.", "Tôi không phản đối việc ở chung phòng với em họ."),
 fix("There are too [much] cars parked outside the school gate.", "many", "too many + danh từ đếm được số nhiều.", "cars đếm được → many.", "Có quá nhiều ô tô đỗ ngoài cổng trường."),
 fix("It is important that every visitor [signs] the book at the entrance.", "sign|should sign", "It is important that + S + (should) + V nguyên mẫu (chuẩn trong đề thi).", "→ sign.", "Điều quan trọng là mọi khách tham quan phải kí vào sổ ở lối vào."),
], """• Sau dấu phẩy không dùng that. • the longer …, the stronger …. • object to + V-ing. • too many + N đếm được. • It is important that + S + V nguyên mẫu.""")

preps = ([
 pp("We all went to the airport to see my sister ___ when she left for Japan.", "off", "see somebody off: tiễn ai.", "Ra sân bay tiễn → see off.", "Cả nhà ra sân bay tiễn chị tôi sang Nhật."),
 pp("The party turned ___ to be the best one we had ever had.", "out", "turn out: hóa ra.", "turned … to be → out.", "Bữa tiệc hóa ra lại là bữa tiệc vui nhất của chúng tôi."),
 pp("My aunt set ___ her own bakery after leaving the hotel.", "up", "set up: thành lập, mở.", "Mở tiệm bánh riêng → set up.", "Dì tôi mở tiệm bánh riêng sau khi nghỉ việc ở khách sạn."),
 pp("I'm sorry, madam, but that model is ___ of stock until next week.", "out", "out of stock: hết hàng.", "until next week → chưa có hàng → out.", "Xin lỗi bà, mẫu đó hết hàng đến tuần sau mới có."),
 pp("The two men are ___ arrest and will appear in court on Monday.", "under", "under arrest: bị bắt giữ.", "Cụm cố định → under.", "Hai người đàn ông bị bắt giữ và sẽ ra tòa vào thứ Hai."),
], """• see off: tiễn; turn out: hóa ra; set up: thành lập; out of stock: hết hàng; under arrest: bị bắt giữ.""")

cl = ("Đọc bài về lịch sử giấy viết và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""It is hard to imagine a school without paper, yet for most of history people managed without it. They wrote on clay, on animal skins, or on {1} of bamboo, which were so heavy that a long letter had to be carried in a cart.

Paper as we know it was first {2} in China about two thousand years ago. Workers boiled plants and old cloth, beat them into a soft mass, and {3} it out in thin sheets to dry. The method was cheap, and it spread slowly westwards {4} trade routes. It did not reach Europe {5} about a thousand years later.

For centuries European paper was made mainly from old clothes, and when people began to read more newspapers, there were not {6} rags to go round. In the nineteenth century, factories learned to use wood instead. Paper became so cheap that almost everyone could {7} it, but forests paid the price. Today a large part of our paper is recycled. Even so, the simplest advice is still the best: use both {8} of the sheet.""",
[
 ("strips|slices|loaves|drops", "a strip of bamboo: thẻ, dải tre dài và hẹp.", "Thẻ tre để viết → strips.", ("slice: lát (bánh, thịt).", "loaf: ổ (bánh mì).", "drop: giọt.")),
 ("made|done|discovered by|grown", "be made: được làm ra.", "Giấy được làm ra ở Trung Quốc → made.", ("done: được thực hiện, không dùng cho đồ vật.", "discovered by cần người thực hiện theo sau.", "grown: được trồng.")),
 ("spread|made|found|gave", "spread out: trải ra.", "Trải thành tấm mỏng để phơi → spread out.", ("make out: nhìn ra, hiểu ra.", "find out: tìm ra.", "give out: phân phát.")),
 ("along|among|above|against", "along a route: dọc theo tuyến đường.", "Nghề làm giấy lan theo đường buôn → along.", ("among: giữa nhiều vật.", "above: phía trên.", "against: chống lại, tựa vào.")),
 ("until|since|by|from", "not … until: mãi đến … mới.", "did not reach … → until.", ("since đi với thì hoàn thành.", "by: trước, không đi với not … theo nghĩa mãi đến.", "from: từ.")),
 ("enough|plenty|too|so", "not enough + N: không đủ.", "Không đủ vải vụn → enough rags.", ("plenty cần of.", "too cần many.", "so cần many.")),
 ("afford|spend|pay|cost", "afford something: đủ tiền mua.", "Rẻ đến mức ai cũng mua được → afford.", ("spend đi với tiền, thời gian.", "pay for something.", "cost có chủ ngữ là vật.")),
 ("sides|parts|ends|corners", "both sides of the sheet: cả hai mặt giấy.", "Viết cả hai mặt → sides.", ("both parts: cả hai phần, tờ giấy không chia phần.", "ends: hai đầu.", "Tờ giấy có bốn góc, không dùng both.")),
],
"""• strips of bamboo; be made; spread out; along trade routes; not … until; not enough + N; afford; both sides of.""",
"""Thật khó hình dung một trường học không có giấy, vậy mà trong phần lớn lịch sử con người vẫn xoay xở được khi không có nó. Người ta viết lên đất sét, lên da thú, hoặc {1}lên những thẻ tre nặng đến mức một lá thư dài phải chở bằng xe.

Loại giấy như ta biết {2}được làm ra lần đầu ở Trung Quốc khoảng hai nghìn năm trước. Thợ làm giấy nấu cây và vải cũ, giã thành khối mềm rồi {3}trải thành những tấm mỏng để phơi khô. Phương pháp này rẻ và {4}lan dần về phía tây dọc theo các tuyến đường buôn bán. {5}Mãi khoảng một nghìn năm sau nó mới đến châu Âu.

Suốt nhiều thế kỉ, giấy ở châu Âu chủ yếu làm từ quần áo cũ, và {6}khi người ta đọc báo nhiều hơn thì không còn đủ vải vụn. Đến thế kỉ 19, các nhà máy học được cách dùng gỗ thay thế. {7}Giấy trở nên rẻ đến mức hầu như ai cũng mua được, nhưng rừng phải trả giá. Ngày nay một phần lớn giấy của chúng ta được tái chế. Dù vậy, lời khuyên đơn giản nhất vẫn là hay nhất: {8}hãy dùng cả hai mặt giấy.""")

reading = ("Đọc bài về hát Then của người Tày, Nùng và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""In the mountains of northern Vietnam, on the evenings before a festival, you may hear a soft, rather nasal sound coming from a stilt house. It is the tinh, a long-necked instrument whose body is made from a dried gourd. The person playing it is probably singing Then, a form of music that belongs to the Tay, Nung and Thai peoples.

Then is much more than entertainment. In the past it was performed mainly at ceremonies, when a master asked the spirits for good health, a rich harvest or a long life. The songs describe a journey from the earth to the world of heaven, and the small brass bells the singer shakes stand for the horses on the road. A complete ceremony could last from evening until the following morning, so a master had to know thousands of lines by heart. Although some masters kept hand-written books, few people could read them, and most students learned by listening to their teacher.

In the second half of the twentieth century, many young people moved away or preferred modern songs, and it was feared that Then would die with its last masters. The danger is smaller now. Clubs have opened in many towns and villages, and new words about daily life have been added to old tunes. In December 2019, UNESCO placed the practice of Then on its list of the intangible cultural heritage of humanity.

Not everybody agrees about what should happen next. Some masters worry that a five-minute song on a brightly lit stage loses the meaning of the ceremony. Others answer that a song which nobody hears is already lost. Perhaps both are right: the stage may bring people to the door, but it is in the stilt house that they will understand what they are listening to.""",
[
 ask("What is the tinh made from, according to the passage?", "A dried gourd for its body|Small brass bells|The skin of a horse|Pieces of a stilt house", "Đoạn 1: whose body is made from a dried gourd.", "Bầu đàn làm từ quả bầu khô.", ("Chuông đồng là nhạc cụ khác mà người hát lắc.", "Ngựa chỉ là hình ảnh tiếng chuông gợi ra.", "Nhà sàn là nơi biểu diễn."), "Theo bài, đàn tính làm từ gì? – Thân đàn làm từ quả bầu khô."),
 ask("What do the bells represent in a Then ceremony?", "Horses travelling on a road|The voices of the spirits|The beginning of a new day|A rich harvest", "Đoạn 2: the bells … stand for the horses on the road.", "stand for = tượng trưng cho → ngựa trên đường.", ("Bài không nói chuông là tiếng thần linh.", "Buổi lễ kéo dài đến sáng nhưng chuông không tượng trưng cho điều đó.", "Mùa màng là điều được cầu xin."), "Trong lễ Then, những quả chuông tượng trưng cho điều gì? – Đoàn ngựa trên đường."),
 ask("Why did a master need an excellent memory?", "The songs were long and had to be sung from memory.|The songs were changed every year.|He was not allowed to use an instrument.|He had to remember the names of all his students.", "Đoạn 2: a master had to know thousands of lines by heart.", "Phải thuộc hàng nghìn câu → cần trí nhớ rất tốt.", ("Bài không nói đổi bài mỗi năm.", "Người hát chơi đàn tính.", "Bài không nhắc điều này."), "Vì sao thầy Then cần trí nhớ rất tốt? – Vì lời hát dài và phải hát thuộc lòng."),
 ask("Which sentence best describes the situation of Then today?", "It is recovering, but people disagree about how to perform it.|It has completely disappeared from the villages.|It is performed only by very old people.|It may not be sung with new words.", "Đoạn 3 và 4: câu lạc bộ được mở, nhưng ý kiến về sân khấu còn khác nhau.", "Đang hồi phục, nhưng còn tranh luận.", ("Bài nói câu lạc bộ mở ở nhiều làng.", "Các câu lạc bộ đang truyền dạy và mở ra nhiều nơi, bài không nói chỉ người già hát.", "Bài nói lời mới đã được thêm vào."), "Câu nào mô tả đúng nhất tình hình hát Then hiện nay? – Đang hồi phục, nhưng mọi người chưa thống nhất cách biểu diễn."),
 ask("What does the writer suggest in the last sentence?", "A stage show can attract people, but the real meaning is found in the traditional setting.|Stage shows of Then should not be allowed.|Stilt houses should be turned into modern theatres.|Only masters are able to understand Then.", "the stage may bring people to the door, but it is in the stilt house that they will understand.", "Sân khấu thu hút, còn không gian truyền thống giúp hiểu ý nghĩa.", ("Tác giả cho rằng cả hai ý kiến có thể đều đúng.", "Bài không đề nghị điều này.", "Tác giả nói mọi người có thể hiểu khi đến nhà sàn."), "Tác giả gợi ý điều gì ở câu cuối? – Sân khấu có thể thu hút mọi người, nhưng ý nghĩa thật nằm trong không gian truyền thống."),
],
"""• stand for = represent: tượng trưng cho. • Câu hỏi why: ghép hai chi tiết (nhiều câu + phải thuộc lòng). • perhaps both are right: tác giả đứng ở giữa hai ý kiến. • Câu chẻ it is in the stilt house that … nhấn mạnh nơi chốn.""",
"""Ở vùng núi phía Bắc Việt Nam, vào những buổi tối trước lễ hội, bạn có thể nghe thấy âm thanh êm, hơi mũi vọng ra từ một ngôi nhà sàn. Đó là đàn tính, nhạc cụ cần dài có thân làm từ quả bầu khô. Người chơi đàn có lẽ đang hát Then, một loại hình âm nhạc của các dân tộc Tày, Nùng, Thái.

Then không chỉ để giải trí. Ngày trước, Then chủ yếu được biểu diễn trong nghi lễ, khi thầy Then cầu xin thần linh ban sức khỏe, mùa màng bội thu hay sống lâu. Lời hát kể về hành trình từ mặt đất lên cõi trời, và những quả chuông đồng nhỏ mà người hát lắc tượng trưng cho đoàn ngựa trên đường. Một buổi lễ đầy đủ có thể kéo dài từ tối đến sáng hôm sau, nên thầy Then phải thuộc lòng hàng nghìn câu. Tuy một số thầy Then có giữ sách chép tay, ít người đọc được, và phần lớn học trò học bằng cách nghe thầy hát.

Nửa sau thế kỉ 20, nhiều người trẻ rời quê hoặc thích nhạc hiện đại hơn, và người ta lo Then sẽ mất theo những nghệ nhân cuối cùng. Nay nguy cơ đó đã giảm. Các câu lạc bộ mở ra ở nhiều thị trấn và làng bản, và lời mới về cuộc sống hằng ngày được đặt cho những làn điệu cũ. Tháng 12 năm 2019, UNESCO ghi danh thực hành Then vào danh sách di sản văn hóa phi vật thể của nhân loại.

Không phải ai cũng đồng ý về bước tiếp theo. Một số nghệ nhân lo rằng một bài hát năm phút trên sân khấu rực rỡ ánh đèn làm mất ý nghĩa của nghi lễ. Người khác đáp rằng bài hát không ai nghe thì coi như đã mất rồi. Có lẽ cả hai đều đúng: sân khấu có thể đưa mọi người đến trước cửa, nhưng chính trong ngôi nhà sàn họ mới hiểu mình đang nghe gì.""")

op = ("Đọc đoạn văn về phong tục Tết Trung thu. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""The Mid-Autumn Festival falls {1} the fifteenth day of the eighth lunar month, when the moon is at its brightest. It is popular with everyone, but children enjoy it most {2} all. For days before the festival, they make lanterns in the shape {3} stars, fish and rabbits.

When it gets dark, the children walk around the village, singing and holding {4} own lanterns high. The lion dance follows them, and the sound of the drums can {5} heard from far away. Later, families sit in the yard to eat moon cakes and fruit, {6} the grandparents tell the story of Cuoi, the man who sits under a banyan tree on the moon.

In some places the custom is changing. Plastic lanterns that play music are sold everywhere, and fewer children know {7} to make their own. Last year our youth club held a workshop to teach them. Nobody was given a prize {8} the best lantern, because, as one little girl said, “Every lantern looks beautiful in the dark.\"""",
[
 ("on", "on + ngày cụ thể.", "the fifteenth day → on."),
 ("of", "most of all: hơn hết.", "most … all → of."),
 ("of", "in the shape of: có hình.", "in the shape … stars → of."),
 ("their", "Tính từ sở hữu của they là their.", "Đèn lồng của chính các em → their own lanterns."),
 ("be", "can be + V3: có thể được.", "can … heard → be."),
 ("while|whilst|and|as|where", "while + mệnh đề: trong khi.", "Hai việc diễn ra cùng lúc → while (and, as cũng đúng)."),
 ("how", "know how to V: biết cách làm gì.", "know … to make → how."),
 ("for", "a prize for: giải thưởng cho.", "prize đi với for."),
],
"""• on + ngày; most of all; in the shape of; can be heard; while + mệnh đề; know how to V; a prize for.""",
"""Tết Trung thu {1}rơi vào ngày rằm tháng Tám âm lịch, khi trăng sáng nhất. Ai cũng thích ngày này, nhưng {2}trẻ con thích hơn cả. Nhiều ngày trước lễ, các em {3}làm đèn lồng hình ngôi sao, con cá, con thỏ.

Khi trời tối, trẻ con đi quanh làng, {4}vừa hát vừa giơ cao đèn lồng của mình. Đoàn múa lân theo sau, và {5}tiếng trống từ xa cũng nghe thấy. Sau đó, các gia đình ngồi ngoài sân ăn bánh trung thu và trái cây, {6}trong khi ông bà kể chuyện chú Cuội ngồi gốc cây đa trên cung trăng.

Ở một số nơi phong tục đang thay đổi. Đèn lồng nhựa phát nhạc được bán khắp nơi, và {7}ngày càng ít trẻ biết cách tự làm đèn. Năm ngoái câu lạc bộ thanh niên của chúng tôi mở lớp dạy các em. {8}Không ai được trao giải cho chiếc đèn đẹp nhất, vì như lời một bé gái: “Trong bóng tối, chiếc đèn nào cũng đẹp.”""")

rws = ([
 re_("I spent two hours on this puzzle before I gave up. → I gave up after it had ___ two hours of my time.", ["taken", "taken up", "used up", "wasted", "cost me", "consumed", "eaten up"], "take (up) + thời gian: chiếm, mất thời gian.", "had + V3 → taken (up).", "Tôi bỏ cuộc sau khi mất hai tiếng với câu đố này."),
 re_("In spite of his friendly manner, nobody trusts him. → Friendly ___, nobody trusts him.", ["as he is", "though he is", "as he seems", "though he seems", "as he may be", "though he may be", "as he appears", "though he appears", "as he may seem", "as his manner is", "though his manner is"], "Adj + as/though + S + be/seem: mặc dù.", "his friendly manner → Friendly as he is.", "Dù anh ta tỏ ra thân thiện, chẳng ai tin anh ta."),
 re_("She sings well and she also writes her own songs. → Not only ___ well, but she also writes her own songs.", "does she sing|can she sing|is she able to sing", "Not only + trợ động từ + S + V, but … also ….", "sings (hiện tại đơn) → does she sing.", "Cô ấy không chỉ hát hay mà còn tự sáng tác."),
 re_("You must not open this door in any circumstances. → In no circumstances ___ this door.", ["must you open", "should you open", "may you open", "can you open", "are you to open", "are you allowed to open", "must you ever open", "should you ever open", "are you permitted to open"], "In no circumstances + trợ động từ + S + V (đảo ngữ).", "must not → In no circumstances must you open.", "Trong bất kì hoàn cảnh nào bạn cũng không được mở cánh cửa này."),
 re_("We only noticed the mistake when we read the letter again. → Not until we read the letter again ___ the mistake.", ["did we notice", "did we see", "did we realise", "did we spot", "did we realize", "did we discover", "did we find"], "Not until + mệnh đề + trợ động từ + S + V.", "noticed → did we notice.", "Mãi đến khi đọc lại lá thư chúng tôi mới nhận ra lỗi sai."),
 re_("The boy's parents were very disappointed at his behaviour. → The boy's behaviour was a great ___ his parents.", "disappointment to|disappointment for", "be a disappointment to somebody: là nỗi thất vọng với ai.", "disappointed (tính từ) → disappointment (danh từ).", "Cách cư xử của cậu bé khiến bố mẹ rất thất vọng."),
], """• take up + thời gian. • Friendly as he is: mặc dù. • Not only + đảo ngữ. • In no circumstances + đảo ngữ. • Not until … + đảo ngữ ở mệnh đề chính. • be a disappointment to.""")

kws = ([
 key("You aren't allowed to take photographs in this temple. (FORBIDDEN) → It is ___ photographs in this temple.", ["forbidden to take", "strictly forbidden to take", "forbidden for you to take", "forbidden for anyone to take", "forbidden for visitors to take"], "It is forbidden to V: bị cấm làm gì.", "aren't allowed to → is forbidden to.", "Không được chụp ảnh trong ngôi đền này."),
 key("My cousin speaks Chinese very well. (COMMAND) → My cousin has ___ Chinese.", ["a good command of", "an excellent command of", "a very good command of", "a great command of", "a strong command of", "an impressive command of", "a perfect command of", "a fine command of", "an outstanding command of", "a really good command of", "a superb command of"], "have a good command of + ngôn ngữ: thành thạo.", "speaks very well → has a good command of.", "Anh họ tôi nói tiếng Trung rất giỏi."),
 key("When did you start learning karate? (TAKE) → When ___ karate?", "did you take up|did you first take up|did you take up learning", "take up: bắt đầu (môn thể thao, sở thích).", "start learning → take up.", "Bạn bắt đầu học karate khi nào?"),
 key("I don't mind whether we eat now or later. (DIFFERENCE) → It ___ whether we eat now or later.", ["makes no difference to me", "makes no difference", "doesn't make any difference to me", "does not make any difference to me", "doesn't make any difference", "does not make any difference", "makes no difference for me", "makes little difference to me", "doesn't make a difference to me", "does not make a difference to me", "won't make any difference to me", "will make no difference to me", "makes no difference at all to me", "makes no difference to me at all"], "make no difference to somebody: không có gì khác, sao cũng được.", "don't mind → makes no difference to me.", "Ăn bây giờ hay lát nữa với tôi đều như nhau."),
 key("The team tried again and again, but they couldn't start the engine. (SUCCEED) → The team tried again and again, but they ___ the engine.", ["didn't succeed in starting", "did not succeed in starting", "failed to succeed in starting"] + ["couldn't succeed in starting", "could not succeed in starting"], "succeed in + V-ing: thành công trong việc.", "couldn't start → didn't succeed in starting.", "Đội đã thử đi thử lại nhưng không khởi động được động cơ."),
], """• It is forbidden to V. • have a good command of. • take up: bắt đầu một môn. • make no difference to. • succeed in + V-ing (giữ nguyên dạng SUCCEED → didn't succeed).""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe hai bạn Ella và Jack bàn về bài thuyết trình nhóm. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Ella: Jack, our talk about recycling is on Monday. How much have you done?
Jack: Er, I've chosen the pictures. They're really good.
Ella: Only the pictures? You said that you would write the introduction!
Jack: I know, and I'm sorry. My computer broke down on Tuesday, and I lost everything.
Ella: Why didn't you tell me? I could have lent you mine.
Jack: I didn't want you to think that it was an excuse.
Ella: Well, we've still got three days. Let's meet at the library tomorrow.
Jack: The library closes at noon on Saturdays. Come to my place. My parents will be out, so it'll be quiet.
Ella: All right. Now, I've been thinking about the beginning. A talk full of numbers is boring.
Jack: So what do you suggest?
Ella: Let's bring in a bag of rubbish, and empty it on the teacher's desk!
Jack: Ella! Mrs Dean will be furious.
Ella: Not if it's clean. I'll wash everything first. Then we'll ask the class what can be used again.
Jack: I love it. They'll never forget that.
Ella: And you can speak first, because you've got a loud voice.
Jack: OK. But you answer the questions at the end. I always get nervous.""",
[
 lq("Why hasn't Jack written the introduction?", "He had a problem with his computer.|He forgot about it.|He was ill on Tuesday.|He didn't understand the topic.", "“My computer broke down on Tuesday, and I lost everything.”", ("Jack biết mình phải viết phần mở đầu.", "Thứ Ba là ngày máy tính hỏng.", "Bài không nói Jack không hiểu chủ đề."), "Vì sao Jack chưa viết phần mở đầu? – Máy tính của cậu bị hỏng."),
 lq("Where will they work tomorrow?", "At Jack's home|At the library|At Ella's home|In the classroom", "“Come to my place. My parents will be out, so it'll be quiet.”", ("Thư viện đóng cửa lúc mười hai giờ trưa thứ Bảy.", "Người mời tới nhà là Jack.", "Lớp học là nơi thuyết trình."), "Ngày mai họ làm việc ở đâu? – Ở nhà Jack."),
 lq("How does Ella want to begin the talk?", "By showing the class some rubbish|By giving a lot of numbers|By showing a film|By asking the teacher a question", "“Let's bring in a bag of rubbish, and empty it on the teacher's desk!”", ("Ella nói bài nhiều con số thì chán.", "Bài không nhắc tới phim.", "Họ sẽ hỏi cả lớp, không hỏi cô giáo."), "Ella muốn mở đầu bài nói thế nào? – Cho cả lớp xem một túi rác."),
 lq("What does Jack worry about at first?", "The teacher may be angry.|The class may be bored.|The rubbish may be too heavy.|The talk may be too long.", "“Mrs Dean will be furious.” furious = rất tức giận.", ("Ella là người sợ lớp chán.", "Bài không nhắc tới cân nặng.", "Bài không nhắc tới độ dài."), "Lúc đầu Jack lo điều gì? – Cô giáo có thể nổi giận."),
 lq("What will Ella do during the talk?", "Answer the questions|Speak first|Choose the pictures|Clean the desk", "“you answer the questions at the end. I always get nervous.”", ("Jack nói trước vì có giọng to.", "Jack đã chọn tranh xong.", "Ella rửa sạch rác trước buổi nói, không phải lau bàn."), "Trong buổi thuyết trình, Ella sẽ làm gì? – Trả lời câu hỏi."),
], """• recycling: tái chế. • introduction: phần mở đầu. • excuse: cái cớ. • furious: rất tức giận.
Mẹo làm bài: đại từ you, I đổi người theo lượt nói: Jack nói you answer thì người trả lời là Ella.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người gọi điện hỏi mua lại chiếc đàn piano cũ. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Mr Shaw: Hello?
Lily: Hello. I'm calling about the piano that you're selling. Is it still for sale?
Mr Shaw: Yes, it is. You're the first person to ring.
Lily: Oh, good. How old is it?
Mr Shaw: It belonged to my aunt. She bought it sixty years ago, but it still plays beautifully.
Lily: What is it made of?
Mr Shaw: Dark wood. Walnut, I think. There's a small scratch on the lid, because our cat jumped on it.
Lily: That doesn't matter. Do all the keys work?
Mr Shaw: All except one, at the very top. You'll hardly notice it.
Lily: Does it come with a chair?
Mr Shaw: Not a chair, but there's a nice bench, and you can keep your music inside it.
Lily: Lovely. And how much do you want for it?
Mr Shaw: I was asking for three hundred pounds, but we're moving soon, so you can have it for two hundred and fifty.
Lily: That sounds fair. When can I see it?
Mr Shaw: Any evening this week. We're at number nine, Station Road, above the chemist's.
Lily: Above the chemist's? Then how will I get it down?
Mr Shaw: Ah. You'll need four strong friends!""",
[
 ln("First owner of the piano: Mr Shaw's ___", "aunt", "“It belonged to my aunt.”", "Chủ đầu tiên của chiếc đàn: cô (dì) của ông Shaw."),
 ln("Age of the piano: ___ years", "60|sixty", "“She bought it sixty years ago.”", "Tuổi của chiếc đàn: 60 năm."),
 ln("The lid was scratched by a ___.", "cat", "“There's a small scratch on the lid, because our cat jumped on it.”", "Nắp đàn bị một con mèo làm xước."),
 ln("The piano comes with a ___.", "bench", "“Not a chair, but there's a nice bench.”", "Đàn bán kèm một chiếc ghế băng."),
 ln("Price now: ___ pounds", "250|two hundred and fifty", "“I was asking for three hundred pounds, but we're moving soon, so you can have it for two hundred and fifty.”", "Giá hiện nay: 250 bảng."),
 ln("The flat is above the ___.", "chemist's|chemist|chemists", "“We're at number nine, Station Road, above the chemist's.”", "Căn hộ ở phía trên hiệu thuốc."),
], """• for sale: để bán. • scratch: vết xước. • lid: nắp. • bench: ghế băng. • chemist's: hiệu thuốc.
Mẹo làm bài: Not a chair, but … a bench – từ đứng sau Not là bẫy.""")

build(15, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
