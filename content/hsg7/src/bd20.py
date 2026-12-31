from kit7 import *

mcq = (
 mc(G, "Quan gets up at five every day ___ practise swimming before school.", "in order to|for|so that|because", "in order to + V: để.", "practise là động từ → in order to.", ("for + danh từ/V-ing.", "so that + mệnh đề.", "because + mệnh đề."), "Ngày nào Quân cũng dậy lúc năm giờ để tập bơi trước giờ học."),
 mc(G, "The shop stays open ___ nine o'clock in the evening.", "until|since|by|during", "until: cho đến.", "mở cửa đến chín giờ.", ("since + mốc, dùng với hoàn thành.", "by: trước lúc, không dùng cho việc kéo dài.", "during + danh từ chỉ khoảng."), "Cửa hàng mở cửa đến chín giờ tối."),
 mc(V, "Marta grew up in Spain, so Spanish is her mother ___.", "tongue|word|speech|voice", "mother tongue: tiếng mẹ đẻ.", "Cụm mother tongue.", ("word: từ; không tạo thành cụm.", "speech: bài phát biểu.", "voice: giọng nói."), "Marta lớn lên ở Tây Ban Nha nên tiếng Tây Ban Nha là tiếng mẹ đẻ."),
 mc(G, "___ to an island before?", "Have you ever been|Did you ever gone|Were you ever|Are you ever been", "Have you ever + V3?: đã từng.", "before → Have you ever been.", ("Sai dạng động từ.", "Không nói Were you ever to.", "Sai trợ động từ."), "Bạn đã bao giờ ra đảo chưa?"),
 mc(G, "The postman was ___ by our neighbour's dog last week.", "bitten|bit|biting|bite", "was + V3: bị động.", "bite → bitten.", ("bit là quá khứ đơn.", "Người đưa thư không cắn.", "Cần V3."), "Tuần trước bác đưa thư bị chó hàng xóm cắn."),
 mc(G, "I'd like ___ information about trains to Hue, please.", "some|an|many|a few", "information không đếm được → some.", "some information.", ("an + danh từ đếm được số ít.", "many + danh từ đếm được.", "a few + danh từ đếm được."), "Cho tôi xin ít thông tin về tàu đi Huế."),
 mc(G, "Thanh has to do the washing ___ because his mother is away.", "himself|him|his|itself", "Đại từ phản thân: himself (tự mình).", "Thanh → himself.", ("him là tân ngữ.", "his: của cậu ấy.", "itself dùng cho vật."), "Thanh phải tự giặt đồ vì mẹ đi vắng."),
 mc(G, "The man ___ next to me on the plane snored all the way.", "sitting|sat|sits|to sit", "V-ing rút gọn mệnh đề quan hệ chủ động.", "The man who was sitting → sitting.", ("Câu đã có động từ snored.", "Câu đã có động từ snored.", "Sai cấu trúc."), "Người đàn ông ngồi cạnh tôi trên máy bay ngáy suốt chuyến đi."),
 mc(V, "My alarm clock didn't go ___ this morning, so I missed the bus.", "off|on|up|out", "go off: (chuông) reo.", "Đồng hồ không reo.", ("go on: tiếp tục.", "go up: tăng.", "go out: tắt, đi ra."), "Sáng nay đồng hồ báo thức không reo nên tôi lỡ xe buýt.", ["go off|ˌɡəʊ ˈɒf|reo (chuông)"]),
 mc(C, "“Would you like some more rice?” – “___”", "No, thanks. I'm full.|Yes, I do.|No, I wouldn't like.|You're full.", "Từ chối lịch sự: No, thanks.", "I'm full: tôi no rồi.", ("Would you like không trả lời bằng do.", "Thiếu tân ngữ, không tự nhiên.", "Sai ngôi."), "“Bạn ăn thêm cơm nhé?” – “Không, cảm ơn. Mình no rồi.”"),
 """• in order to V. • until. • mother tongue. • Have you ever been. • was bitten. • some information. • himself. • the man sitting. • go off. • No, thanks.""")

verbs = (
 vb("We ___ (learn) about volcanoes in geography at the moment.", "{are|'re} learning", "at the moment → hiện tại tiếp diễn.", "are learning.", "Hiện chúng tôi đang học về núi lửa trong môn Địa lí."),
 vb("Mr. Hung told me ___ (tell) him the truth.", "to tell", "tell sb to V.", "told me → to tell.", "Ông Hùng bảo tôi nói sự thật."),
 vb("The bread ___ (keep) in this box stays fresh for days.", "kept", "V3 rút gọn mệnh đề quan hệ bị động.", "bread which is kept → kept.", "Bánh mì để trong hộp này tươi được nhiều ngày."),
 vb("When he was four, Jack ___ (come) to live with his aunt.", "came", "Quá khứ đơn.", "When he was four → came.", "Năm bốn tuổi, Jack đến sống với dì."),
 vb("My mother ___ (not be) to the cinema since I was born.", "{has not|hasn't} been", "since → hiện tại hoàn thành.", "since I was born → hasn't been.", "Mẹ tôi chưa đi xem phim từ khi tôi ra đời."),
 """• are learning at the moment. • tell sb to V. • bread kept in. • came. • hasn't been since.""")

wfs = (
 fw("Air travel is ___ now than it was twenty years ago. (CHEAP)", "cheaper", "Tính từ ngắn: cheap → cheaper.", "than → so sánh hơn.", "Đi máy bay giờ rẻ hơn hai mươi năm trước.", ["cheaper|ˈtʃiːpə(r)|rẻ hơn"]),
 fw("The ___ of the light bulb changed people's evenings. (INVENT)", "invention", "invent → invention: phát minh.", "The + danh từ + of.", "Việc phát minh ra bóng đèn đã thay đổi buổi tối của con người.", ["invention|ɪnˈvenʃn|phát minh"]),
 fw("Please speak ___. The baby is asleep. (QUIET)", "quietly", "quiet → quietly (trạng từ).", "speak + trạng từ.", "Hãy nói khẽ. Em bé đang ngủ.", ["quietly|ˈkwaɪətli|một cách khẽ khàng"]),
 fw("The villagers are proud of their ___ dances. (TRADITION)", "traditional", "tradition → traditional: truyền thống.", "their + tính từ + dances.", "Dân làng tự hào về những điệu múa truyền thống.", ["traditional|trəˈdɪʃənl|truyền thống"]),
 fw("We need more ___ to clean the beach on Sunday. (HELP)", "helpers", "help → helper: người giúp; more + số nhiều.", "more + danh từ chỉ người.", "Chúng tôi cần thêm người giúp dọn bãi biển hôm Chủ nhật.", ["helper|ˈhelpə(r)|người giúp"]),
 """• cheap → cheaper. • invent → invention. • quiet → quietly. • tradition → traditional. • help → helper(s).""")

errors = (
 fix("My garden is not as [larger] as yours.", "large", "not as + tính từ nguyên + as.", "larger → large.", "Vườn nhà tôi không rộng bằng vườn nhà bạn."),
 fix("We haven't talked to our old neighbours [since] a long time.", "for", "for + khoảng thời gian.", "a long time → for.", "Đã lâu chúng tôi không nói chuyện với hàng xóm cũ."),
 fix("The teacher didn't let them [to leave] early.", "leave", "let sb + V.", "to leave → leave.", "Cô giáo không cho họ về sớm."),
 fix("There are [much] than fifty shops in this shopping centre.", "more", "more than: hơn.", "much → more.", "Có hơn năm mươi cửa hàng trong trung tâm mua sắm này."),
 fix("How long [have you living] in this street?", "have you lived|have you been living", "How long + have + S + V3.", "→ have you lived.", "Bạn sống ở phố này bao lâu rồi?"),
 """• not as large as. • for a long time. • let sb V. • more than. • How long have you lived.""")

preps = (
 pp("The ambulance will be here ___ about ten minutes.", "in|within", "in + khoảng thời gian: sau.", "in ten minutes.", "Khoảng mười phút nữa xe cứu thương sẽ đến."),
 pp("My cousin is very keen ___ music. She plays three instruments.", "on", "keen on: say mê.", "keen + on.", "Chị họ tôi rất mê âm nhạc. Chị chơi ba nhạc cụ."),
 pp("Could I help you ___ your bags?", "with", "help sb with sth.", "help you with.", "Để tôi giúp bạn xách túi nhé?"),
 pp("This restaurant is famous ___ its seafood.", "for", "famous for: nổi tiếng về.", "famous + for.", "Nhà hàng này nổi tiếng về hải sản."),
 pp("I haven't got any money ___ me. Can you pay?", "on|with", "on me: mang theo người.", "money on me.", "Tôi không mang tiền theo. Bạn trả giúp được không?"),
 """• in ten minutes • keen on • help sb with • famous for • on me""")

cl = ("""Tea is the most popular drink in the world after water. A Chinese story says that it was discovered almost five thousand years ago, {1} some leaves fell into an emperor's pot of hot water. He tasted the water and liked it.

For many centuries only the Chinese knew how to {2} tea. Then monks took the plant to Japan, and ships carried the dried leaves to Europe. In England in the 1600s tea was so {3} that rich families kept it in locked boxes, away from their servants.

There are many kinds of tea, but green tea, black tea and white tea all come from the {4} plant. The difference is in the way the leaves are dried. In Viet Nam, a glass of iced tea costs {5} nothing, and it is often given free with a meal.""", [
 ("when|so|until|if", "when: khi.", "được phát hiện khi lá rơi vào nồi.", ("so: vì vậy.", "until: cho đến khi.", "if: nếu.")),
 ("grow|grown|growing|grew", "how to + V.", "how to grow tea.", ("Cần nguyên mẫu.", "Cần nguyên mẫu.", "Cần nguyên mẫu.")),
 ("expensive|cheap|expense|expensively", "so + tính từ + that.", "Cất trong hộp khóa → đắt.", ("cheap trái nghĩa.", "Cần tính từ.", "Cần tính từ.")),
 ("same|different|like|alike", "the same + danh từ: cùng.", "đều từ cùng một loại cây.", ("different trái nghĩa.", "like không đứng sau the.", "alike không đứng trước danh từ.")),
 ("almost|most|mostly|more", "almost nothing: gần như không gì.", "costs almost nothing.", ("most không đứng trước nothing.", "mostly: phần lớn.", "more: nhiều hơn.")),
], """• when. • how to grow. • so expensive that. • the same plant. • almost nothing.""",
"""Trà là đồ uống phổ biến nhất thế giới sau nước. Một câu chuyện Trung Quốc kể rằng trà được phát hiện gần năm nghìn năm trước, {1} khi vài chiếc lá rơi vào nồi nước nóng của một vị hoàng đế. Ông nếm thử nước và thích nó.

Nhiều thế kỉ, chỉ người Trung Quốc biết cách {2} trồng trà. Rồi các nhà sư mang cây sang Nhật Bản, và tàu thuyền chở lá khô đến châu Âu. Ở Anh những năm 1600, trà {3} đắt đến mức các gia đình giàu cất trong hộp khóa, tránh xa người hầu.

Có nhiều loại trà, nhưng trà xanh, trà đen và trà trắng đều đến từ {4} cùng một loại cây. Khác nhau ở cách làm khô lá. Ở Việt Nam, một cốc trà đá {5} gần như không mất tiền, và thường được mời miễn phí kèm bữa ăn.""")

reading = ("""My grandmother sells sticky rice at a night market. She starts work when other people finish. At nine in the evening she soaks the rice, at midnight she lights the stove, and by two in the morning the first customers arrive: lorry drivers, flower sellers and nurses on their way home.

During the summer holiday I went with her for a week. The first night was exciting. The market was as bright as day, and there were mountains of roses and carrots everywhere. By the third night my feet hurt and my eyes were closing. Grandmother, who is sixty-eight, laughed and gave me a small chair.

I learnt a lot that week. I learnt that the flower sellers always give each other the flowers they cannot sell. I learnt that a driver called Uncle Thach pays for two portions but takes only one, because once, years ago, he had no money and Grandmother gave him breakfast. And I learnt that she knows more than a hundred people by name.

I used to feel a little shy when friends asked what my grandmother did. Now I tell them to come and taste her sticky rice, if they can wake up in time.""", [
 ask("When does the grandmother light the stove?", "At midnight|At nine in the evening|At two in the morning|When the first customer comes", "Tìm lights the stove ở đoạn 1.", "Đoạn 1: at midnight she lights the stove.", ("Chín giờ là lúc ngâm gạo.", "Hai giờ sáng khách đầu tiên đến.", "Bếp được nhóm trước khi khách đến."), "Bà nhóm bếp lúc nào? – Nửa đêm."),
 ask("Why did the grandmother give the writer a chair?", "The writer was very tired.|The customers wanted to sit.|The market was too bright.|She wanted to go home.", "Đọc cuối đoạn 2.", "my feet hurt and my eyes were closing.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao bà đưa cho người viết chiếc ghế? – Người viết rất mệt."),
 ask("Why does Uncle Thach pay for two portions?", "To thank her for her help in the past|To take one to his friend|Because he is always hungry|Because the rice is cheap", "Tìm Uncle Thach ở đoạn 3.", "once he had no money and Grandmother gave him breakfast.", ("takes only one.", "Chú chỉ lấy một suất.", "Bài không nói vậy."), "Vì sao chú Thạch trả tiền hai suất? – Để cảm ơn bà đã giúp ngày trước."),
 ask("What do the flower sellers do with unsold flowers?", "Give them to one another|Throw them away|Sell them the next day|Bring them to the hospital", "Tìm cannot sell.", "always give each other the flowers they cannot sell.", ("Bài không nói vậy.", "Bài không nói vậy.", "Y tá là khách hàng."), "Người bán hoa làm gì với hoa ế? – Tặng nhau."),
 ask("How have the writer's feelings changed?", "From shy to proud|From proud to shy|From happy to angry|From bored to afraid", "Đọc đoạn cuối.", "used to feel shy … Now I tell them to come.", ("Ngược lại với bài.", "Bài không nói tức giận.", "Bài không nói sợ."), "Cảm xúc của người viết thay đổi thế nào? – Từ ngại ngùng sang tự hào."),
], """Người viết kể về một tuần đi bán xôi ở chợ đêm cùng bà.""",
"""Bà tôi bán xôi ở chợ đêm. Bà bắt đầu làm việc khi người khác tan làm. Chín giờ tối bà ngâm gạo, nửa đêm nhóm bếp, và đến hai giờ sáng những khách đầu tiên đến: tài xế xe tải, người bán hoa và y tá trên đường về nhà.

Kì nghỉ hè tôi đi cùng bà một tuần. Đêm đầu thật thú vị. Chợ sáng như ban ngày, khắp nơi là những núi hoa hồng và cà rốt. Đến đêm thứ ba chân tôi đau và mắt díp lại. Bà tôi, sáu mươi tám tuổi, cười và đưa tôi chiếc ghế nhỏ.

Tuần đó tôi học được nhiều điều. Tôi biết người bán hoa luôn tặng nhau những bông không bán được. Tôi biết một tài xế tên là chú Thạch trả tiền hai suất nhưng chỉ lấy một, vì có lần, nhiều năm trước, chú không có tiền và bà đã cho chú bữa sáng. Và tôi biết bà nhớ tên hơn một trăm người.

Trước đây tôi hơi ngại khi bạn bè hỏi bà làm nghề gì. Giờ tôi bảo các bạn đến nếm xôi của bà, nếu họ dậy kịp.""")

rws = (
 rw("Mai can't come to the phone because she is having a bath.", "Mai is having", "a bath, so she {can't|cannot} come to the phone", "because (lí do) = so (kết quả).", "→ so she can't come.", "Mai đang tắm nên không nghe điện thoại được."),
 rw("The boy is not tall enough to reach the shelf.", "The boy is too", "short to reach the shelf", "not + adj + enough = too + tính từ trái nghĩa.", "not tall enough → too short.", "Cậu bé quá thấp không với tới giá."),
 rw("My uncle has a son. His son is studying in Japan.", "My uncle has a son", "{who|that} is studying in Japan || studying in Japan", "Mệnh đề quan hệ với who.", "His son → who.", "Chú tôi có con trai đang học ở Nhật."),
 rw("Nobody has cleaned the windows this month.", "The windows", "{haven't|have not} been cleaned this month", "Bị động hiện tại hoàn thành.", "Nobody → phủ định.", "Tháng này cửa sổ chưa được lau."),
 rw("“Please wait for me at the gate,” Hoa told Nam.", "Hoa asked Nam", "to wait for her at the gate", "Please … → asked sb to V.", "me → her.", "Hoa nhờ Nam đợi mình ở cổng."),
 """• because = so. • not tall enough = too short. • who. • haven't been V3. • asked sb to V.""")

cues = (
 cu("She / usually / go / work / motorbike / but / today / take / a bus.", "She usually goes to work by motorbike but today she is taking a bus || She usually goes to work by motorbike but today she takes a bus || She usually goes to work by motorbike but today she's taking a bus || She usually goes to work by motorbike but today she is going to take a bus", "usually + hiện tại đơn; today + tiếp diễn.", "goes to work by.", "Cô ấy thường đi làm bằng xe máy nhưng hôm nay đi xe buýt."),
 cu("Let's / buy / some flowers / Mum / her birthday.", "Let's buy {some flowers for Mum|Mum some flowers} {on|for} her birthday", "Let's + V; buy sth for sb.", "buy some flowers for Mum.", "Chúng ta mua hoa tặng mẹ nhân sinh nhật nhé."),
 cu("This exercise / be / much more difficult / that one.", "This exercise is much more difficult than that one", "much + so sánh hơn + than.", "more difficult than.", "Bài tập này khó hơn bài kia nhiều."),
 cu("He / fall / asleep / while / he / watch / TV / last night.", "He fell asleep while he was watching TV last night", "quá khứ đơn + while + quá khứ tiếp diễn.", "fell asleep while he was watching.", "Tối qua anh ấy ngủ quên khi đang xem ti-vi."),
 cu("You / not have to / wear / a uniform / Saturdays.", "You {do not|don't} have to wear a uniform on Saturdays", "don't have to V: không cần; on + thứ.", "don't have to wear.", "Thứ Bảy bạn không cần mặc đồng phục."),
 """• usually/today. • Let's buy. • much more … than. • fell asleep while. • don't have to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
