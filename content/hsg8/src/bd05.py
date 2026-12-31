from kit8 import *

mcq = (
 mc(V, "My parents were pleased with my school ___ this term.", "report|period|timetable|uniform", "school report: phiếu kết quả học tập.", "pleased with my report.", ("period: tiết học.", "timetable: thời khóa biểu.", "uniform: đồng phục."), "Bố mẹ hài lòng với bảng kết quả học tập kì này của tôi."),
 mc(V, "You can see the famous painting in the art ___ on Le Loi Street.", "gallery|stadium|library|harbour", "gallery: phòng trưng bày.", "painting → gallery.", ("stadium: sân vận động.", "library: thư viện.", "harbour: bến cảng."), "Bạn có thể xem bức tranh nổi tiếng ở phòng tranh trên đường Lê Lợi."),
 mc(G, "“The Old Man and the Sea” is a book ___ Ernest Hemingway.", "by|of|from|with", "a book by + tác giả.", "by Ernest Hemingway.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "“Ông già và biển cả” là cuốn sách của Ernest Hemingway."),
 mc(G, "John ___ us to stay for lunch, but we had to leave.", "invited|suggested|insisted|made", "invite sb to V.", "invited us to stay.", ("suggest + V-ing/that.", "insist on V-ing.", "make sb V."), "John mời chúng tôi ở lại ăn trưa nhưng chúng tôi phải đi."),
 mc(G, "I love this old song ___ by a group from Liverpool.", "sung|sang|singing|was sung", "Rút gọn mệnh đề bị động: V3.", "song (which was) sung by.", ("Quá khứ đơn, không rút gọn được.", "singing: chủ động.", "Thừa was."), "Tôi thích bài hát cũ này do một nhóm nhạc Liverpool hát."),
 mc(V, "Oh no! I've ___ my homework on the kitchen table.", "left|forgotten|lost|missed", "leave sth + nơi chốn: để quên ở đâu.", "left on the table.", ("forget không đi với nơi chốn.", "lose: làm mất.", "miss: lỡ, nhớ."), "Ôi không! Mình để quên bài tập trên bàn bếp rồi."),
 mc(G, "The librarian asked us ___ in the reading room.", "not to eat|to not eating|don't eat|not eat", "ask sb not to V.", "asked us not to eat.", ("Sai cấu trúc.", "Sai cấu trúc.", "Thiếu to."), "Cô thủ thư yêu cầu chúng tôi không ăn trong phòng đọc."),
 mc(G, "Hung is ___ to solve these puzzles.", "clever enough|enough clever|clever so|too clever", "adj + enough + to V.", "clever enough to solve.", ("enough đứng sau tính từ.", "Sai cấu trúc.", "too … to: quá … không thể."), "Hùng đủ thông minh để giải những câu đố này."),
 mc(G, "Yesterday I came ___ an old photo of my grandparents in a drawer.", "across|over|along|into", "come across: tình cờ thấy.", "Tình cờ thấy ảnh cũ.", ("come over: ghé qua.", "come along: đi cùng.", "come into: thừa kế."), "Hôm qua tôi tình cờ thấy tấm ảnh cũ của ông bà trong ngăn kéo."),
 mc(C, "“How about going to the beach this Sunday?” – “___”", "That's a great idea!|I went there by bus.|Yes, I am.|It's not far.", "Đáp lời rủ: That's a great idea!", "How about → đồng ý.", ("Không trả lời lời rủ.", "Sai trợ động từ.", "Không trả lời lời rủ."), "“Chủ nhật này đi biển nhé?” – “Ý hay đấy!”"),
 """• book by. • invite sb to V. • V3 rút gọn. • leave sth at/on. • ask sb not to V. • adj + enough. • come across.""")

verbs = (
 vb("She stopped ___ (work) for a few minutes to have a cup of tea.", "working", "stop + V-ing: ngừng việc đang làm.", "Ngừng làm việc để uống trà.", "Cô ấy ngừng làm việc vài phút để uống trà."),
 vb("Lan fell asleep while she ___ (watch) the film.", "was watching", "while + quá khứ tiếp diễn.", "fell … while she was watching.", "Lan ngủ quên trong lúc đang xem phim."),
 vb("It is difficult to prevent people from ___ (park) here.", "parking", "prevent sb from + V-ing.", "from → parking.", "Khó mà ngăn mọi người đỗ xe ở đây."),
 vb("Our house ___ (paint) before we moved in last year.", "had been painted || was painted", "Việc xong trước một việc quá khứ, bị động.", "before we moved in → had been painted.", "Nhà chúng tôi đã được sơn trước khi dọn vào năm ngoái."),
 vb("I'll wait here until you ___ (finish) your phone call.", "finish || have finished", "until + hiện tại đơn (tương lai).", "until → finish.", "Mình sẽ đợi ở đây đến khi bạn gọi điện xong."),
 """• stop V-ing. • while + quá khứ tiếp diễn. • prevent from V-ing. • Bị động quá khứ hoàn thành. • until + hiện tại đơn.""")

wfs = (
 fw("There is a big ___ between the two pictures. (DIFFERENT)", "difference", "different → difference: sự khác nhau.", "a big + danh từ.", "Có khác biệt lớn giữa hai bức tranh.", ["difference|ˈdɪfrəns|sự khác nhau"]),
 fw("The ___ took a white rabbit out of his hat. (MAGIC)", "magician", "magic → magician: ảo thuật gia.", "The + danh từ chỉ người.", "Ảo thuật gia lấy con thỏ trắng ra từ mũ.", ["magician|məˈdʒɪʃn|ảo thuật gia"]),
 fw("He broke the vase because he was playing ___. (CARE)", "carelessly", "care → carelessly: bất cẩn.", "playing + trạng từ, nghĩa xấu.", "Cậu ấy làm vỡ bình vì chơi bất cẩn.", ["carelessly|ˈkeələsli|một cách bất cẩn"]),
 fw("After a big lunch I always feel ___. (SLEEP)", "sleepy", "sleep → sleepy: buồn ngủ.", "feel + tính từ.", "Ăn trưa no xong tôi luôn buồn ngủ.", ["sleepy|ˈsliːpi|buồn ngủ"]),
 fw("The New Year ___ lasted for three days. (CELEBRATE)", "celebrations|celebration", "celebrate → celebration: lễ kỉ niệm.", "The New Year + danh từ.", "Lễ mừng năm mới kéo dài ba ngày.", ["celebration|ˌselɪˈbreɪʃn|lễ kỉ niệm"]),
 """• difference. • magician. • carelessly. • sleepy. • celebration.""")

errors = (
 fix("Her maths result is [badder] than her English result.", "worse", "bad → worse.", "badder → worse.", "Điểm toán của bạn ấy kém hơn điểm tiếng Anh."),
 fix("You must keep medicine [away] of children's reach.", "out", "out of reach: ngoài tầm với.", "away → out.", "Phải để thuốc ngoài tầm với của trẻ em."),
 fix("Those buses don't go to the airport, and [so] do taxis.", "neither|nor", "Vế trước phủ định → neither/nor + trợ động từ.", "so → neither.", "Xe buýt đó không đi sân bay, taxi cũng không."),
 fix("Students should work [hardly] before the exam.", "hard", "work hard; hardly: hầu như không.", "hardly → hard.", "Học sinh nên học chăm trước kì thi."),
 fix("The news was so bad that Helen burst into [tear].", "tears", "burst into tears: òa khóc.", "tear → tears.", "Tin buồn đến mức Helen òa khóc."),
 """• worse. • out of reach. • neither + trợ động từ. • hard. • burst into tears.""")

preps = (
 pp("The little boy fell ___ his bike and hurt his knee.", "off|from", "fall off: ngã khỏi.", "fell off his bike.", "Cậu bé ngã xe đạp và đau đầu gối."),
 pp("His mother is very proud ___ him.", "of", "proud of.", "proud + of.", "Mẹ cậu ấy rất tự hào về cậu."),
 pp("My brother is saving ___ for a new guitar.", "up", "save up for: dành dụm để mua.", "saving up for.", "Anh tôi đang dành tiền mua đàn ghi-ta mới."),
 pp("We were all surprised ___ the result of the vote.", "at|by", "surprised at/by.", "surprised + at.", "Chúng tôi đều ngạc nhiên về kết quả bỏ phiếu."),
 pp("The boys took part ___ the kite festival last April.", "in", "take part in: tham gia.", "took part + in.", "Tháng Tư vừa rồi các cậu bé tham gia lễ hội thả diều."),
 """• fall off. • proud of. • save up for. • surprised at. • take part in.""")

cl = ("""Do you walk to school? If your answer is yes, you are already doing something good for your body. Doctors say that young people {1} do at least one hour of exercise every day, but fewer than one in five really does.

Exercise does not have to {2} expensive. Dancing in your bedroom, carrying the shopping and climbing the stairs all count. When you move, your heart pumps {3} blood to the brain, so you can think more clearly. In one school in Texas, pupils who had an extra break for games actually got {4} marks than before.

It is also easier to keep going if you exercise with a friend. On days when you feel lazy, your friend will knock on your door, and it is hard to say no to {5} who is already wearing running shoes.""", [
 ("should|would|might|used", "should: nên (lời khuyên).", "doctors say … should do.", ("Không phải lời khuyên.", "might: có lẽ.", "used cần to.")),
 ("be|being|to be|been", "have to + V.", "does not have to be.", ("Cần nguyên mẫu.", "Đã có to.", "Cần nguyên mẫu.")),
 ("more|many|most|few", "more blood: nhiều máu hơn.", "blood không đếm được.", ("many + số nhiều.", "Không phải so sánh nhất.", "few + số nhiều.")),
 ("better|best|good|well", "So sánh hơn + than.", "better marks than.", ("Không đi với than.", "Không đi với than.", "well là trạng từ.")),
 ("someone|something|no one|everyone", "someone: một người nào đó.", "say no to someone who.", ("something: chỉ vật.", "Trái nghĩa.", "Sai nghĩa.")),
], """• should. • have to be. • more blood. • better than. • someone who.""",
"""Bạn có đi bộ tới trường không? Nếu có, bạn đang làm điều tốt cho cơ thể rồi đấy. Bác sĩ nói người trẻ {1} nên tập thể dục ít nhất một tiếng mỗi ngày, nhưng thực tế chưa đến một phần năm làm được.

Tập thể dục không nhất thiết phải {2} đắt tiền. Nhảy múa trong phòng ngủ, xách đồ đi chợ, leo cầu thang đều được tính. Khi bạn vận động, tim bơm {3} nhiều máu hơn lên não nên bạn suy nghĩ sáng suốt hơn. Ở một trường tại Texas, học sinh có thêm giờ ra chơi vận động lại đạt điểm {4} cao hơn trước.

Cũng dễ duy trì hơn nếu bạn tập cùng bạn bè. Những hôm bạn lười, bạn của bạn sẽ gõ cửa, và thật khó từ chối {5} một người đã xỏ sẵn giày chạy.""")

reading = ("""Welcome to Green Hill Farm Camp!

Would you like to spend a week without screens? At our camp, young people aged 11 to 15 learn how a real farm works. You will get up at 6 a.m., feed the ducks, collect eggs and pick the vegetables that become your lunch.

Every afternoon there is a choice of activities: horse riding, making bread or learning to use a map in the forest. In the evenings we sit around a fire, tell stories and look at the stars. Phones are kept in the office, but parents can call the camp leader between 6 and 7 p.m.

What to bring: strong shoes, a raincoat, a torch and clothes that you don't mind getting dirty. Please do not bring sweets, because they attract ants to the tents.

Camps run every week in June and July. One week costs 2,400,000 dong. The first child in a family pays the full price, and brothers or sisters who come along pay half. If you book before 1 May, you will also get a free camp T-shirt.

“I didn't want to go,” says Khoa, 13. “On the first day I was bored without my games. On the last day I hid in the hen house because I didn't want to go home!”""", [
 ask("Who is the camp for?", "People between 11 and 15|Families with babies|Farmers' children only|Anyone who can ride", "Đọc đoạn 1.", "young people aged 11 to 15.", ("Bài không nói vậy.", "Bài không nói vậy.", "Cưỡi ngựa là hoạt động ở trại."), "Trại dành cho ai? – Người từ 11 đến 15 tuổi."),
 ask("When can parents talk to the camp leader?", "In the early evening|At 6 a.m.|At any time|Only on Sundays", "Tìm 6 and 7 p.m.", "between 6 and 7 p.m.", ("Đó là giờ dậy.", "Chỉ từ 6 đến 7 giờ tối.", "Bài không nói vậy."), "Khi nào phụ huynh gọi được? – Chập tối."),
 ask("Why shouldn't campers bring sweets?", "Insects will come into the tents.|Sweets are bad for teeth.|The shop sells cheap sweets.|The ducks will eat them.", "Đọc đoạn What to bring.", "they attract ants to the tents.", ("Bài không nêu lí do này.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao không mang kẹo? – Côn trùng sẽ vào lều."),
 ask("How much does it cost for a brother and a sister to spend one week together?", "3,600,000 dong|2,400,000 dong|4,800,000 dong|1,200,000 dong", "Một người đủ giá, một người nửa giá.", "2,400,000 + 1,200,000 = 3,600,000.", ("Chỉ một người.", "Chưa giảm giá.", "Chỉ là phần nửa giá."), "Hai anh em đi một tuần hết bao nhiêu? – 3.600.000 đồng."),
 ask("How did Khoa feel at the end of the camp?", "He wanted to stay longer.|He was still bored.|He was afraid of the hens.|He missed his games.", "Đọc đoạn cuối.", "I hid … because I didn't want to go home.", ("Chỉ ngày đầu.", "Bài không nói vậy.", "Chỉ ngày đầu."), "Cuối trại Khoa thấy thế nào? – Muốn ở lại thêm."),
], """Quảng cáo trại hè: tìm tuổi, giờ, giá, đồ mang theo.""",
"""Chào mừng đến Trại Nông trại Đồi Xanh!

Bạn có muốn sống một tuần không màn hình? Ở trại của chúng tôi, các bạn từ 11 đến 15 tuổi được học cách một nông trại thật hoạt động. Bạn sẽ dậy lúc 6 giờ sáng, cho vịt ăn, nhặt trứng và hái chính những loại rau sẽ thành bữa trưa của mình.

Mỗi chiều có các hoạt động để chọn: cưỡi ngựa, làm bánh mì hoặc học dùng bản đồ trong rừng. Buổi tối chúng ta ngồi quanh đống lửa, kể chuyện và ngắm sao. Điện thoại được giữ ở văn phòng, nhưng phụ huynh có thể gọi cho trưởng trại từ 6 đến 7 giờ tối.

Đồ cần mang: giày chắc, áo mưa, đèn pin và quần áo không ngại bẩn. Xin đừng mang kẹo vì kẹo thu hút kiến vào lều.

Trại mở hằng tuần trong tháng Sáu và tháng Bảy. Một tuần giá 2.400.000 đồng. Con đầu trong gia đình đóng đủ học phí, anh chị em đi cùng đóng một nửa. Nếu đăng kí trước ngày 1 tháng 5, bạn còn được tặng áo phông của trại.

“Em đã không muốn đi,” Khoa, 13 tuổi, kể. “Ngày đầu em chán vì không có trò chơi điện tử. Ngày cuối em trốn trong chuồng gà vì không muốn về nhà!”""")

rws = (
 rw("Although the hill is steep, many old people walk up it every morning.", "Despite", "the steep hill, many old people walk up it every morning || the hill being steep, many old people walk up it every morning || the fact that the hill is steep, many old people walk up it every morning || the steepness of the hill, many old people walk up it every morning", "despite + danh từ/V-ing.", "Although the hill is steep → Despite the steep hill.", "Dù đồi dốc, sáng nào nhiều cụ già cũng đi bộ lên."),
 rw("“Wash the grapes, but don't eat them all,” Mum said to me.", "Mum told me", "to wash the grapes but not to eat them all || to wash the grapes but not eat them all", "tell sb to V / not to V.", "Wash → to wash; don't eat → not to eat.", "Mẹ bảo tôi rửa nho nhưng đừng ăn hết."),
 rw("A man is going to repair our roof next week.", "We are going to have", "our roof repaired {next week|by a man next week}", "have sth V3.", "have our roof repaired.", "Tuần tới chúng tôi sẽ thuê người sửa mái nhà."),
 rw("It is necessary for you to check the time of your flight.", "You", "{need to|must|have to|should} check the time of your flight", "need to V.", "It is necessary for you to → You need to.", "Bạn cần kiểm tra giờ bay."),
 rw("My brother drives more carefully than I do.", "I don't drive", "as carefully as my brother {does|} || so carefully as my brother {does|}", "not as … as.", "more carefully than → not as carefully as.", "Tôi không lái xe cẩn thận bằng anh tôi."),
 """• despite + N/V-ing. • told sb (not) to V. • have sth V3. • need to. • not as … as.""")

cues = (
 cu("He / stop / smoke / save / money / his family.", "He {stopped|has stopped} smoking to save money for his family", "stop V-ing; to V chỉ mục đích.", "stopped smoking to save.", "Anh ấy bỏ thuốc lá để tiết kiệm tiền cho gia đình."),
 cu("Regular exercise / help / you / stay / healthy / and / sleep / better.", "Regular exercise helps you {to stay|stay} healthy and sleep better || Regular exercise can help you {to stay|stay} healthy and sleep better", "help sb (to) V.", "helps you stay.", "Tập thể dục đều đặn giúp bạn khỏe và ngủ ngon hơn."),
 cu("What / you / do / when / the storm / begin / last night?", "What were you doing when the storm began last night", "Quá khứ tiếp diễn + when + quá khứ đơn.", "were you doing when … began.", "Tối qua khi bão bắt đầu bạn đang làm gì?"),
 cu("The museum / which / we / visit / last week / be / very / interesting.", "The museum which we visited last week was very interesting || The museum which we visited last week is very interesting", "Mệnh đề quan hệ which.", "which we visited … was.", "Bảo tàng chúng tôi thăm tuần trước rất thú vị."),
 cu("It / be / dangerous / swim / this river / because / the water / be / deep.", "It is dangerous to swim in this river because the water is deep", "It is + adj + to V.", "dangerous to swim in.", "Bơi ở con sông này nguy hiểm vì nước sâu."),
 """• stop V-ing. • help sb V. • were you doing when. • which. • It is adj to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
