from kit8 import *

mcq = (
 mc(G, "This castle is really ___ visiting. You mustn't miss it.", "worth|worthy|worth of|valuable", "be worth + V-ing.", "worth visiting.", ("worthy of.", "Thừa of.", "valuable: có giá trị."), "Lâu đài này rất đáng thăm. Bạn đừng bỏ lỡ."),
 mc(G, "We haven't decided when ___ again.", "to meet|meeting|we meeting|meet", "wh- + to V.", "when to meet.", ("Cần to V.", "Sai cấu trúc.", "Cần to V."), "Chúng tôi chưa quyết định khi nào gặp lại."),
 mc(V, "When Grandpa told the joke, everyone burst into ___.", "laughter|laugh|smile|happy", "burst into laughter: phá lên cười.", "into + danh từ.", ("burst out laughing.", "Sai cụm.", "Tính từ."), "Khi ông kể chuyện cười, ai cũng phá lên cười."),
 mc(V, "The traffic lights ___ red, so all the cars stopped.", "turned|exchanged|moved to|became to", "turn + màu: chuyển sang.", "turned red.", ("exchange: trao đổi.", "Sai cụm.", "Thừa to."), "Đèn giao thông chuyển đỏ nên mọi xe dừng lại."),
 mc(G, "The rain was so heavy that we could ___ see the road.", "hardly|nearly|almost|hard", "hardly: hầu như không.", "could hardly see.", ("nearly: gần như.", "almost: gần như.", "hard: vất vả."), "Mưa to đến mức chúng tôi hầu như không thấy đường."),
 mc(G, "My parents have just come back from a ___ trip to Cambodia.", "ten-day|ten-days|ten days|tenth day", "Tính từ ghép số + N số ít.", "a ten-day trip.", ("Không thêm s.", "ten days' trip.", "Sai nghĩa."), "Bố mẹ tôi vừa về sau chuyến đi Campuchia mười ngày."),
 mc(G, "Do you know the man ___ to our headmistress over there?", "talking|talked|talks|is talking", "Rút gọn chủ động: V-ing.", "the man talking to.", ("Bị động.", "Thừa động từ chính.", "Thiếu who."), "Bạn biết người đang nói chuyện với cô hiệu trưởng kia không?"),
 mc(V, "I've had a very ___ day. I've finished all my homework and cleaned the house.", "productive|producing|product|enthusiastic", "productive: năng suất.", "làm được nhiều việc → productive.", ("V-ing.", "Danh từ.", "enthusiastic: nhiệt tình."), "Hôm nay mình làm được nhiều việc. Xong hết bài tập và dọn nhà."),
 mc(G, "I'm not sure to what ___ this medicine really helps.", "extent|content|distance of|size", "to what extent: đến mức nào.", "Cụm to what extent.", ("content: nội dung.", "Sai cụm.", "size: kích cỡ."), "Tôi không chắc thuốc này thật sự có tác dụng đến mức nào."),
 mc(C, "“I'm afraid I've lost your book.” – “___”", "Don't worry about it.|With pleasure.|Here you are.|That's a good idea.", "Đáp lời xin lỗi: Don't worry.", "Tha lỗi.", ("Nhận lời giúp.", "Đưa đồ.", "Đồng ý lời rủ."), "“Mình e là làm mất sách của bạn rồi.” – “Đừng lo.”"),
 """• worth V-ing. • when to V. • burst into laughter. • turn red. • hardly. • ten-day trip. • V-ing rút gọn. • productive. • to what extent. • Don't worry.""")

verbs = (
 vb("Hoa's sister ___ (study) medicine for four years, and she has two more years to go.", "has been studying || has studied", "for + chưa xong → hiện tại hoàn thành (tiếp diễn).", "has been studying.", "Chị của Hoa học y được bốn năm, còn hai năm nữa."),
 vb("The dog must ___ (leave) out all night. Look how wet it is!", "have been left", "must have been V3: suy đoán bị động quá khứ.", "must have been left.", "Chắc con chó bị bỏ ngoài cả đêm. Nhìn nó ướt kìa!"),
 vb("If it ___ (not / rain) so much, the harvest would be better this year.", "didn't rain || did not rain || hadn't rained || had not rained", "Điều kiện loại 2/hỗn hợp.", "would be → didn't rain/hadn't rained.", "Nếu không mưa nhiều thế thì vụ mùa năm nay khá hơn."),
 vb("They apologised for ___ (keep) us waiting.", "keeping || having kept", "apologise for + V-ing.", "for keeping.", "Họ xin lỗi vì để chúng tôi đợi."),
 vb("The scientist spoke of the importance of ___ (sleep) enough.", "sleeping", "of + V-ing.", "importance of sleeping.", "Nhà khoa học nói về tầm quan trọng của việc ngủ đủ."),
 """• has been studying. • must have been V3. • Điều kiện loại 2/hỗn hợp. • apologise for V-ing. • importance of V-ing.""")

wfs = (
 fw("The insects have become ___ to this chemical. It doesn't kill them any more. (RESIST)", "resistant", "resist → resistant: kháng.", "become + tính từ + to.", "Côn trùng đã kháng hóa chất này. Nó không giết được chúng nữa.", ["resistant|rɪˈzɪstənt|có sức đề kháng"]),
 fw("The ___ of the tower took three years. (BUILD)", "building", "build → building: việc xây.", "The + danh từ + of.", "Việc xây tháp mất ba năm.", ["tower|ˈtaʊə(r)|tháp"]),
 fw("You look very smart. Your new jacket is really ___. (FASHION)", "fashionable", "fashion → fashionable: hợp mốt.", "be + tính từ.", "Trông bạn bảnh lắm. Áo khoác mới rất hợp mốt.", ["fashionable|ˈfæʃnəbl|hợp mốt"]),
 fw("The new film didn't come up to our ___. We had hoped for more. (EXPECT)", "expectations|expectation", "expect → expectation: sự kì vọng.", "come up to our + danh từ.", "Bộ phim mới không như kì vọng. Chúng tôi mong nhiều hơn.", ["expectation|ˌekspekˈteɪʃn|kì vọng"]),
 fw("There was great ___ in the crowd before the match. (EXCITE)", "excitement", "excite → excitement: sự hào hứng.", "great + danh từ.", "Đám đông vô cùng hào hứng trước trận đấu.", ["excitement|ɪkˈsaɪtmənt|sự phấn khích"]),
 """• resistant to. • building. • fashionable. • expectations. • excitement.""")

errors = (
 fix("[Because] the heavy rain, the road to the village was closed.", "Because of|Due to|Owing to", "because of + N.", "Because → Because of.", "Vì mưa to, đường vào làng bị đóng."),
 fix("The city has spent a large [number] of money on new buses.", "amount|sum", "amount/sum of + không đếm được.", "number → amount.", "Thành phố chi số tiền lớn mua xe buýt mới."),
 fix("[Comparing] with last year, prices are much higher.", "Compared", "compared with: so với.", "Comparing → Compared.", "So với năm ngoái, giá cao hơn nhiều."),
 fix("Good [healthy] is more important than money.", "health", "good + danh từ.", "healthy → health.", "Sức khỏe tốt quan trọng hơn tiền bạc."),
 fix("We were so late that we [nearly] had time to buy a ticket.", "hardly|barely|scarcely", "hardly: hầu như không.", "nearly → hardly.", "Chúng tôi muộn đến mức hầu như không có thời gian mua vé."),
 """• because of. • amount of money. • compared with. • good health. • hardly.""")

preps = (
 pp("Did your aunt benefit ___ her stay in the mountains?", "from", "benefit from: được lợi từ.", "benefit + from.", "Dì bạn có khỏe hơn nhờ thời gian ở vùng núi không?"),
 pp("The inspector wanted to become familiar ___ our school.", "with", "familiar with: quen với.", "familiar + with.", "Thanh tra muốn làm quen với trường chúng tôi."),
 pp("___ general, girls start to speak earlier than boys.", "In", "in general: nói chung.", "Cụm In general.", "Nói chung bé gái biết nói sớm hơn bé trai."),
 pp("The police officer assisted the old man ___ crossing the road.", "in|with", "assist sb in V-ing.", "assisted + in.", "Chú công an giúp ông cụ qua đường."),
 pp("The museum is open to the public ___ Tuesday to Sunday.", "from", "from … to.", "from Tuesday to Sunday.", "Bảo tàng mở cửa từ thứ Ba đến Chủ nhật."),
 """• benefit from. • familiar with. • in general. • assist in. • from … to.""")

cl = ("""Most of us cannot remember anything from before our third birthday. You learnt to walk, you said your first word, your grandmother sang to you every night, {1} it is all gone. Scientists call this “childhood amnesia”.

For a long time they thought that babies' brains were simply too young to store memories. That can't be the whole answer. If you show a one-year-old how a toy works, the child can still remember {2} a few months later.

Perhaps the memories are there, but we have lost the key. Babies have no words, and later we look for memories {3} words. It's like looking for a book in a library where the catalogue is written in {4} language.

Culture plays a part, too. In New Zealand, Maori children hear a great many stories about their family and their birth, and as adults they can remember things from the age of two and a half. That is a year {5} than most other people.

So if you want your little brother to remember today, do one simple thing this evening: ask him to tell you about it.""", [
 ("but|yet|and", "but: nhưng.", "Đối lập: đã có nhưng mất hết."),
 ("it|this|that|how", "Thay cho cách đồ chơi hoạt động.", "remember it."),
 ("with|using|through|in|by", "with words: bằng từ ngữ.", "look for memories with words."),
 ("another", "another + N số ít: một … khác.", "another language."),
 ("earlier|younger|sooner", "earlier than: sớm hơn.", "a year earlier than."),
], """• but. • it. • with words. • another. • earlier than.""",
"""Phần lớn chúng ta không nhớ gì trước sinh nhật ba tuổi. Bạn đã tập đi, đã nói từ đầu tiên, bà hát cho bạn nghe mỗi tối, {1} nhưng tất cả đã mất. Các nhà khoa học gọi đó là “chứng quên thời thơ ấu”.

Rất lâu họ nghĩ não trẻ sơ sinh đơn giản là quá non để lưu kí ức. Đó không thể là toàn bộ câu trả lời. Nếu bạn chỉ cho bé một tuổi cách chơi một món đồ chơi, vài tháng sau bé vẫn nhớ {2} điều đó.

Có lẽ kí ức vẫn ở đó, nhưng ta đã mất chìa khóa. Trẻ sơ sinh không có từ ngữ, còn sau này ta tìm kí ức {3} bằng từ ngữ. Giống như tìm sách trong thư viện mà danh mục viết bằng ngôn ngữ {4} khác.

Văn hóa cũng góp phần. Ở New Zealand, trẻ em Maori nghe rất nhiều chuyện về gia đình và ngày chào đời, và khi lớn các em nhớ được chuyện từ lúc hai tuổi rưỡi. Như vậy là {5} sớm hơn phần lớn người khác một năm.

Vậy nếu muốn em trai nhớ ngày hôm nay, tối nay hãy làm một việc đơn giản: bảo em kể cho bạn nghe.""")

reading = ("""Three years ago the street where I live was grey. Now people come from other districts to take photographs of it, and it's all the fault of Mr. Cuong's cat.

The cat, Miu, used to sleep on the wall opposite number 14. It was an ugly wall. Someone had written telephone numbers all over it, and rubbish collected in the corner. When Miu died, Mr. Cuong, who is a retired bus driver and had never held a brush in his life, painted her on the wall in the exact place where she had always slept. It wasn't a very good cat. It looked like a potato with ears. But the next morning there were flowers under it.

Then the noodle seller asked for a dragon. The twins from number 20 wanted an elephant. A student of art who rented a room in our street saw Mr. Cuong on his ladder, struggling with the dragon's feet, and offered to help. By the summer there were thirty-one paintings, and people began to pick up the rubbish, because who throws a bag at an elephant?

Not everyone was pleased. The owner of number 9 said that nobody had asked him, and he was right. So now there is a rule: no paint without a signature. Last month he signed. He wanted a ship.

The rent has gone up a little, and on Sundays it's hard to park a motorbike. But I know the names of all my neighbours now. I didn't before.

The potato with ears is still there. The art student has offered to improve it three times. Mr. Cuong always says no.""", [
 ask("Why did Mr. Cuong paint the first picture?", "To remember his cat|To earn some money|To hide his telephone number|To help an art student", "Đọc đoạn 2.", "When Miu died, Mr. Cuong … painted her on the wall.", ("Bài không nói vậy.", "Bài không nói vậy.", "Sinh viên đến sau."), "Vì sao ông Cường vẽ bức đầu tiên? – Để nhớ con mèo."),
 ask("How good was the first painting?", "It was rather clumsy.|It was perfect.|It was painted by a student.|It was a real photograph.", "Đọc đoạn 2.", "It looked like a potato with ears.", ("Trái ý.", "Ông Cường vẽ.", "Bài không nói vậy."), "Bức đầu tiên đẹp không? – Khá vụng."),
 ask("What was one effect of the paintings?", "The street became cleaner.|The bus stopped there.|The cat came back.|Everybody moved away.", "Đọc đoạn 3.", "people began to pick up the rubbish.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Một tác động của tranh? – Phố sạch hơn."),
 ask("What was the owner of number 9 unhappy about?", "His permission had not been asked.|He disliked ships.|The paint was too expensive.|His wall was too small.", "Đọc đoạn 4.", "said that nobody had asked him.", ("Ông muốn vẽ con tàu.", "Bài không nói vậy.", "Bài không nói vậy."), "Chủ nhà số 9 không vui vì sao? – Không ai xin phép."),
 ask("Why does Mr. Cuong refuse the student's offer?", "The picture is dear to him as it is.|He is angry with the student.|He wants to paint a dragon there.|There is no paint left.", "Suy luận.", "Mr. Cuong always says no → giữ kỉ niệm.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ông Cường từ chối? – Bức tranh vốn đã thân thương."),
], """Con phố tranh tường: nguyên nhân, tác động, tình cảm.""",
"""Ba năm trước con phố nhà tôi xám xịt. Nay người quận khác đến chụp ảnh, và tất cả là tại con mèo của ông Cường.

Con mèo tên Miu hay ngủ trên bức tường đối diện số 14. Bức tường xấu xí. Ai đó viết số điện thoại chi chít, rác dồn ở góc. Khi Miu chết, ông Cường, tài xế xe buýt về hưu chưa từng cầm cọ, vẽ nó lên tường đúng chỗ nó hay ngủ. Con mèo không đẹp lắm. Trông như củ khoai tây có tai. Nhưng sáng hôm sau có hoa đặt bên dưới.

Rồi chị bán phở xin một con rồng. Cặp sinh đôi nhà số 20 muốn con voi. Một sinh viên mĩ thuật thuê trọ thấy ông Cường trên thang đang vật lộn với chân rồng bèn đề nghị giúp. Đến hè có ba mươi mốt bức tranh, và mọi người bắt đầu nhặt rác, vì ai lại ném túi rác vào con voi?

Không phải ai cũng hài lòng. Chủ nhà số 9 nói chẳng ai hỏi ông, và ông nói đúng. Thế nên giờ có quy định: không có chữ kí thì không vẽ. Tháng trước ông đã kí. Ông muốn một con tàu.

Tiền thuê nhà tăng chút ít, Chủ nhật khó đỗ xe máy. Nhưng giờ tôi biết tên mọi hàng xóm. Trước đây thì không.

Củ khoai có tai vẫn ở đó. Bạn sinh viên ba lần đề nghị sửa cho đẹp. Lần nào ông Cường cũng từ chối.""")

rws = (
 rw("It's a waste of time to repair this radio.", "This radio isn't", "worth repairing", "be worth V-ing.", "waste of time → isn't worth.", "Chiếc đài này không đáng sửa."),
 rw("He is not only clever but also hard-working.", "He is both", "clever and hard-working", "both … and.", "not only … but also → both … and.", "Cậu ấy vừa thông minh vừa chăm chỉ."),
 rw("“Why don't we take a taxi?” said Phong.", "Phong suggested", "taking a taxi || (that) we (should) take a taxi || (that) they (should) take a taxi", "suggest + V-ing.", "Why don't we → suggested taking.", "Phong gợi ý đi taxi."),
 rw("We can't go out because it is so cold.", "If it", "{weren't|wasn't|were not|was not} so cold, we could go out", "Điều kiện loại 2.", "can't → could; is → weren't.", "Nếu trời không lạnh thế thì ta đã ra ngoài được."),
 rw("That's the girl. Her father drives our school bus.", "That's the girl", "whose father drives our school bus", "whose: của người mà.", "Her father → whose father.", "Đó là bạn gái có bố lái xe buýt trường mình."),
 """• isn't worth V-ing. • both … and. • suggest V-ing. • Điều kiện loại 2. • whose.""")

cues = (
 cu("You / should / dress / smartly / when / you / go / an interview.", "You should dress smartly when you go {for|to} an interview", "should V; go for an interview.", "dress smartly … go for.", "Bạn nên ăn mặc lịch sự khi đi phỏng vấn."),
 cu("My father / not / smoke / for / three years.", "My father {hasn't|has not} smoked for three years", "hasn't V3 for.", "for → hasn't smoked.", "Bố tôi bỏ hút thuốc ba năm rồi."),
 cu("We / go / Ha Giang / a five-day / trip / last spring.", "We went to Ha Giang {for|on} a five-day trip last spring", "go on a trip; tính từ ghép.", "went … on a five-day trip.", "Mùa xuân trước chúng tôi đi Hà Giang năm ngày."),
 cu("Farmers / used / kill / insects / dangerous / chemicals.", "Farmers used to kill insects with dangerous chemicals || Farmers used to kill insects {by |}using dangerous chemicals", "used to V; with + công cụ.", "used to kill … with.", "Nông dân từng diệt côn trùng bằng hóa chất nguy hiểm."),
 cu("Can / you / tell / me / how / get / the bus station?", "Can you tell me how to get to the bus station", "how to V; get to.", "how to get to.", "Bạn chỉ mình đường đến bến xe được không?"),
 """• dress smartly. • hasn't V3 for. • five-day trip. • used to V. • how to get to.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
