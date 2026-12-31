from kit7 import *

mcq = (
 mc(V, "When you come to the picnic tomorrow, please ___ some fruit with you.", "bring|remove|throw|lend", "bring: mang đến.", "come … bring.", ("remove: dời đi, bỏ đi.", "throw: ném.", "lend: cho mượn."), "Mai khi đến buổi dã ngoại, hãy mang theo ít hoa quả."),
 mc(G, "Dad is so busy this month that he has ___ free time.", "hardly any|hardly some|almost not|a lot", "hardly any: hầu như không có.", "Rất bận → hardly any.", ("hardly không đi với some.", "Phải là almost no.", "Thiếu of và trái nghĩa."), "Tháng này bố bận đến mức hầu như không có thời gian rảnh."),
 mc(G, "Is there anything on TV tonight? – No, there's ___ worth watching.", "nothing|anything|something|everything", "nothing: không có gì (câu khẳng định, nghĩa phủ định).", "No → nothing.", ("anything cần not.", "something trái với No.", "everything trái với No."), "Tối nay ti-vi có gì không? – Không, chẳng có gì đáng xem."),
 mc(G, "The boy ___ bike was stolen went to the police.", "whose|who|which|whom", "whose + danh từ: của người mà.", "xe của cậu bé → whose bike.", ("who + động từ.", "which chỉ vật.", "whom là tân ngữ."), "Cậu bé bị mất xe đã đến đồn công an."),
 mc(V, "The knife is ___; it can't cut anything.", "useless|useful|harmful|careful", "useless: vô dụng.", "Không cắt được gì → vô dụng.", ("useful: hữu ích.", "harmful: có hại.", "careful: cẩn thận."), "Con dao này vô dụng; nó chẳng cắt được gì."),
 mc(G, "My parents will let me ___ my uncle in Da Nang next summer.", "visit|to visit|visiting|visited", "let sb + V.", "let me → visit.", ("let không đi với to V.", "let không đi với V-ing.", "Cần nguyên mẫu."), "Hè tới bố mẹ sẽ cho tôi đến thăm chú ở Đà Nẵng."),
 mc(G, "How many times ___ Hoi An?", "have you been to|have you been|did you been to|are you been to", "have been to + nơi: đã từng đến.", "How many times + hiện tại hoàn thành.", ("Thiếu to.", "did đi với nguyên mẫu.", "Sai cấu trúc."), "Bạn đã đến Hội An mấy lần rồi?"),
 mc(V, "The nurse put ___ on the cut to stop the bleeding.", "pressure|pressing|presser|pleasure", "put pressure on: ấn, ép lên.", "Ép vết thương để cầm máu.", ("Phải là put pressure on.", "Sai từ, sai nghĩa.", "pleasure: niềm vui."), "Y tá ấn lên vết cắt để cầm máu.", ["pressure|ˈpreʃə(r)|áp lực, sức ép"]),
 mc(G, "Sorry, but I must go now. Mum ___ dinner and I promised to help.", "is cooking|cooks|cooked|was cooking", "Việc đang diễn ra → hiện tại tiếp diễn.", "now → is cooking.", ("Không phải thói quen.", "Không phải quá khứ.", "Không phải quá khứ."), "Xin lỗi, giờ mình phải về. Mẹ đang nấu bữa tối và mình đã hứa giúp."),
 mc(C, "“Why don't we send Grandma a card?” – “___”", "That's a nice idea.|Because she is old.|No, we don't.|She sent it.", "Why don't we …? là lời gợi ý.", "Đồng ý với gợi ý.", ("Không phải câu hỏi lí do.", "Không đáp lời gợi ý như vậy.", "Không liên quan."), "“Sao chúng ta không gửi thiệp cho bà nhỉ?” – “Ý hay đấy.”"),
 """• bring: mang đến. • hardly any. • nothing worth V-ing. • whose + N. • useless. • let sb V. • have been to. • put pressure on. • Why don't we …?""")

verbs = (
 vb("I ___ (spend) two hours doing my homework last night.", "spent", "last night → quá khứ đơn.", "spend → spent.", "Tối qua tôi mất hai giờ làm bài tập."),
 vb("Mrs. Lam had her son ___ (take) the letters to the post office.", "take", "have sb + V: nhờ ai làm gì.", "had her son → take.", "Bà Lâm bảo con trai mang thư ra bưu điện."),
 vb("You'd better ___ (not leave) your phone on the beach.", "not leave", "had better (not) + V.", "'d better → not leave.", "Bạn đừng nên để điện thoại trên bãi biển."),
 vb("Water ___ (freeze) at zero degrees.", "freezes", "Sự thật hiển nhiên → hiện tại đơn.", "Water số ít → freezes.", "Nước đóng băng ở không độ."),
 vb("The room was dark because someone ___ (turn) off the light.", "had turned || turned", "Việc xảy ra trước → quá khứ hoàn thành.", "was dark → had turned.", "Căn phòng tối vì ai đó đã tắt đèn."),
 """• last night + quá khứ đơn. • have sb V. • had better not V. • Sự thật → hiện tại đơn. • had V3.""")

wfs = (
 fw("Tigers are ___ from many forests in Asia. (APPEAR)", "disappearing", "appear → disappear: biến mất; are + V-ing.", "are … from the forests.", "Hổ đang biến mất khỏi nhiều khu rừng châu Á.", ["disappear|ˌdɪsəˈpɪə(r)|biến mất"]),
 fw("It's not ___ to know the answer. Just try your best. (IMPORTANCE)", "important", "importance → important: quan trọng.", "It's not + tính từ.", "Biết đáp án không quan trọng. Cứ cố hết sức.", ["important|ɪmˈpɔːtnt|quan trọng"]),
 fw("Every student has a ___ check-up in September. (MEDICINE)", "medical", "medicine → medical: thuộc y tế.", "medical check-up: khám sức khỏe.", "Tháng Chín học sinh nào cũng được khám sức khỏe.", ["medical|ˈmedɪkl|thuộc y tế"]),
 fw("We had a ___ welcome from the villagers. (FRIEND)", "friendly", "friend → friendly (tính từ): thân thiện.", "a + tính từ + welcome.", "Chúng tôi được dân làng chào đón thân thiện.", ["friendly|ˈfrendli|thân thiện"]),
 fw("There was a long ___ about the best place for the new bridge. (DISCUSS)", "discussion", "discuss → discussion: cuộc thảo luận.", "a long + danh từ.", "Có cuộc thảo luận dài về vị trí tốt nhất cho cây cầu mới.", ["discussion|dɪˈskʌʃn|cuộc thảo luận"]),
 """• disappear. • important. • medicine → medical. • friend → friendly. • discuss → discussion.""")

errors = (
 fix("There isn't [no] sugar in my tea.", "any", "Không dùng hai phủ định.", "isn't … any.", "Trà của tôi không có đường."),
 fix("The news on the radio [were] very sad this morning.", "was", "news không đếm được → động từ số ít.", "were → was.", "Tin trên đài sáng nay rất buồn."),
 fix("I would rather [to stay] at home than go shopping.", "stay", "would rather + V.", "to stay → stay.", "Tôi thích ở nhà hơn đi mua sắm."),
 fix("Bac is the [most tall] boy in the basketball team.", "tallest", "Tính từ ngắn: the + adj-est.", "most tall → tallest.", "Bắc là cậu bé cao nhất đội bóng rổ."),
 fix("He was made [clean] the board after class.", "to clean", "be made + to V.", "clean → to clean.", "Bạn ấy bị bắt lau bảng sau giờ học."),
 """• not … any. • news + was. • would rather V. • the tallest. • be made to V.""")

preps = (
 pp("Mr. Thanh has worked ___ a cook for twenty years.", "as", "work as + nghề nghiệp.", "as a cook.", "Ông Thành làm đầu bếp hai mươi năm nay."),
 pp("There was a beautiful picture of a lake ___ the wall.", "on", "on the wall: trên tường.", "on + bề mặt.", "Trên tường có bức tranh hồ nước rất đẹp."),
 pp("I have to look ___ this word in the dictionary.", "up", "look up: tra (từ điển).", "look up a word.", "Tôi phải tra từ này trong từ điển."),
 pp("We shared the cake ___ the six of us.", "among|between", "among: giữa nhiều người.", "six → among.", "Sáu chúng tôi chia nhau chiếc bánh."),
 pp("My brother has been absent ___ school for two days.", "from", "absent from: vắng mặt.", "absent + from.", "Em tôi nghỉ học hai ngày rồi."),
 """• work as • on the wall • look up • among • absent from""")

cl = ("""Have you ever wondered why flamingos are pink? Baby flamingos are not. When they come out {1} the egg, they are grey, and they stay grey for two or three years. The secret is in their food. Flamingos eat tiny plants and shrimps {2} contain a natural colour, the same one that makes carrots orange. The more of these they eat, the pinker they become.

Zoos discovered this {3} accident. Many years ago their flamingos slowly turned white, and nobody knew the reason. Then the keepers {4} their food and the pink came back.

These birds have another strange habit: they often sleep on one leg. Scientists have found that standing in this way uses {5} energy than standing on two. Try it yourself, but do not fall asleep!""", [
 ("of|off|for|at", "come out of: chui ra khỏi.", "come out of the egg.", ("come off: rời ra.", "Sai giới từ.", "Sai giới từ.")),
 ("which|who|what|whose", "which chỉ vật làm chủ ngữ.", "plants and shrimps which contain.", ("who chỉ người.", "what không đứng sau danh từ.", "whose + danh từ.")),
 ("by|on|in|with", "by accident: tình cờ.", "Cụm cố định.", ("on purpose mới dùng on.", "Sai giới từ.", "Sai giới từ.")),
 ("changed|change|were changed|changing", "Quá khứ đơn, chủ động.", "the keepers changed their food.", ("Câu ở quá khứ.", "Người trông thú đổi, không bị đổi.", "Cần động từ chia thì.")),
 ("less|fewer|little|least", "less + danh từ không đếm được + than.", "less energy than.", ("fewer + danh từ đếm được.", "Có than nên cần so sánh hơn.", "least là so sánh nhất.")),
], """• come out of. • which contain. • by accident. • changed. • less energy than.""",
"""Bạn có bao giờ thắc mắc vì sao hồng hạc màu hồng không? Hồng hạc con thì không. Khi chui {1} ra khỏi trứng, chúng màu xám, và giữ màu xám hai ba năm. Bí mật nằm ở thức ăn. Hồng hạc ăn những loài cây nhỏ xíu và tôm {2} có chứa một chất màu tự nhiên, chính là chất làm cà rốt có màu cam. Ăn càng nhiều, chúng càng hồng.

Các vườn thú phát hiện điều này một cách {3} tình cờ. Nhiều năm trước, hồng hạc của họ dần chuyển màu trắng, và không ai biết lí do. Rồi người trông thú {4} đã đổi thức ăn và màu hồng trở lại.

Loài chim này còn có một thói quen lạ: chúng thường ngủ bằng một chân. Các nhà khoa học phát hiện đứng kiểu này tốn {5} ít năng lượng hơn đứng hai chân. Bạn hãy thử xem, nhưng đừng ngủ gật nhé!""")

reading = ("""Green Hill Youth Club – Summer Courses

Are you between 11 and 15? Do you want to do something new this July? Join one of our four courses!

Cooking for Beginners: Mondays and Wednesdays, 9.00–11.00. Learn to make ten easy dishes. Bring an apron. We give you everything else. Fee: 300,000 dong.

Street Photography: Tuesdays, 7.00–9.00. We walk around the old town and take pictures in the early morning light. You need a camera or a phone. Fee: free, but there are only twelve places.

First Aid: Thursdays, 14.00–16.00. A nurse from the town hospital shows you how to help people who are hurt. You will get a certificate at the end. Fee: 100,000 dong.

Skateboarding: Saturdays, 16.00–18.00. Helmets are lent by the club. A letter from your parents is necessary. Fee: 200,000 dong.

To join, come to the club office at 12 Hoa Mai Street before the 25th of June. Members of the club pay half price for all courses. If it rains, the outdoor courses will move to the following day.""", [
 ask("Who are the courses for?", "Young teenagers|Primary school teachers|People over fifteen|Whole families", "Tìm between 11 and 15.", "Dành cho người từ 11 đến 15 tuổi.", ("Không phải cho giáo viên.", "Giới hạn đến 15 tuổi.", "Bài không nói vậy."), "Các khóa học dành cho ai? – Thiếu niên."),
 ask("Which course does not cost anything?", "Street Photography|Cooking for Beginners|First Aid|Skateboarding", "Tìm Fee: free.", "Street Photography: Fee: free.", ("300.000 đồng.", "100.000 đồng.", "200.000 đồng."), "Khóa nào miễn phí? – Chụp ảnh đường phố."),
 ask("What do you need from home for the cooking course?", "An apron|Vegetables|A helmet|A certificate", "Tìm Bring ở mục nấu ăn.", "Bring an apron. We give you everything else.", ("Câu lạc bộ lo mọi thứ khác.", "Mũ dùng cho trượt ván, câu lạc bộ cho mượn.", "Chứng chỉ nhận ở khóa sơ cứu."), "Khóa nấu ăn cần mang gì từ nhà? – Tạp dề."),
 ask("How much does a club member pay for the skateboarding course?", "100,000 dong|200,000 dong|150,000 dong|50,000 dong", "Members pay half price.", "Một nửa của 200.000 là 100.000.", ("Đó là giá đầy đủ.", "Đó là nửa giá khóa nấu ăn.", "Đó là nửa giá khóa sơ cứu."), "Thành viên trả bao nhiêu cho khóa trượt ván? – 100.000 đồng."),
 ask("If it rains on a Tuesday, when will the photography course be?", "On Wednesday|On Thursday|The next Tuesday|It will not take place.", "Đọc câu cuối.", "move to the following day: thứ Ba → thứ Tư.", ("Chỉ dời một ngày.", "Chỉ dời một ngày.", "Khóa học được dời, không hủy."), "Nếu thứ Ba mưa thì khóa chụp ảnh học khi nào? – Thứ Tư."),
], """Thông báo các khóa học hè của câu lạc bộ thanh thiếu niên.""",
"""Câu lạc bộ Thanh thiếu niên Green Hill – Các khóa học hè

Bạn từ 11 đến 15 tuổi? Bạn muốn làm điều gì mới trong tháng Bảy? Hãy tham gia một trong bốn khóa học của chúng tôi!

Nấu ăn cho người mới: thứ Hai và thứ Tư, 9.00–11.00. Học làm mười món dễ. Mang theo tạp dề. Chúng tôi lo mọi thứ khác. Học phí: 300.000 đồng.

Chụp ảnh đường phố: thứ Ba, 7.00–9.00. Chúng ta đi quanh phố cổ và chụp ảnh trong ánh sáng sớm. Bạn cần máy ảnh hoặc điện thoại. Miễn phí, nhưng chỉ có mười hai chỗ.

Sơ cứu: thứ Năm, 14.00–16.00. Một y tá của bệnh viện thị trấn hướng dẫn cách giúp người bị thương. Cuối khóa bạn được nhận chứng chỉ. Học phí: 100.000 đồng.

Trượt ván: thứ Bảy, 16.00–18.00. Câu lạc bộ cho mượn mũ bảo hiểm. Cần có thư của bố mẹ. Học phí: 200.000 đồng.

Để đăng kí, hãy đến văn phòng câu lạc bộ ở số 12 phố Hoa Mai trước ngày 25 tháng Sáu. Thành viên câu lạc bộ trả nửa giá cho mọi khóa. Nếu trời mưa, các khóa ngoài trời sẽ dời sang ngày hôm sau.""")

rws = (
 rw("My mother is a better cook than my aunt.", "My aunt can't", "cook as well as my mother || cook {as|so} well as my mother || cook as well as my mother {does|can}", "better cook than → can't cook as well as.", "a better cook → cook well.", "Dì tôi không nấu ăn giỏi bằng mẹ tôi."),
 rw("Turn off the tap or the water will run over.", "Unless you", "turn off the tap, the water will run over || turn the tap off, the water will run over", "Unless = If … not.", "or → Unless.", "Nếu bạn không khóa vòi, nước sẽ tràn."),
 rw("We couldn't go sailing because of the strong wind.", "The wind was so", "strong that we {couldn't|could not} go sailing", "so + adj + that.", "because of the strong wind → so strong that.", "Gió mạnh đến mức chúng tôi không đi thuyền buồm được."),
 rw("“Did you enjoy the concert?” Mary asked me.", "Mary asked me", "{if|whether} I {had enjoyed|enjoyed} the concert", "Gián tiếp: if/whether; did → had V3.", "Did you enjoy → if I had enjoyed.", "Mary hỏi tôi có thích buổi hòa nhạc không."),
 rw("They speak French in this part of Switzerland.", "French", "is spoken in this part of Switzerland", "Bị động hiện tại đơn.", "speak → is spoken.", "Người ta nói tiếng Pháp ở vùng này của Thụy Sĩ."),
 """• can't cook as well as. • Unless. • so strong that. • asked if I had. • is spoken.""")

cues = (
 cu("My sister / learn / drive / a car / at the moment.", "My sister is learning {to|how to} drive a car at the moment || At the moment my sister is learning {to|how to} drive a car || At the moment, my sister is learning {to|how to} drive a car", "at the moment → tiếp diễn; learn to V.", "is learning to drive.", "Hiện chị tôi đang học lái ô tô."),
 cu("I / be / sorry / keep / you / wait.", "I am sorry {to keep|for keeping} you waiting || I'm sorry {to keep|for keeping} you waiting || {I'm|I am} sorry to have kept you waiting || {I'm|I am} sorry for having kept you waiting", "sorry to V/for V-ing; keep sb V-ing.", "sorry to keep you waiting.", "Xin lỗi vì để bạn phải đợi."),
 cu("People / believe / the number 8 / bring / good luck.", "People believe {that |}the number 8 brings good luck", "believe that; hiện tại đơn số ít.", "the number 8 brings.", "Người ta tin số 8 mang lại may mắn."),
 cu("This / be / the girl / win / the singing contest / last month.", "This is the girl {who|that} won the singing contest last month", "who + V: mệnh đề quan hệ.", "the girl who won.", "Đây là cô bé thắng cuộc thi hát tháng trước."),
 cu("It / take / Lan / an hour / clean / her bicycle / yesterday.", "It took Lan an hour to clean her bicycle yesterday || Yesterday it took Lan an hour to clean her bicycle || Yesterday, it took Lan an hour to clean her bicycle", "It took sb time to V.", "took Lan an hour to clean.", "Hôm qua Lan mất một giờ lau xe đạp."),
 """• is learning to V. • keep sb V-ing. • believe that. • the girl who won. • It took sb time to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
