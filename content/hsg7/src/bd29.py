from kit7 import *

mcq = (
 mc(V, "Uncle Tien is very ___. He can make anybody laugh.", "humorous|serious|generous|curious", "humorous: hài hước.", "Làm mọi người cười → hài hước.", ("serious: nghiêm túc.", "generous: hào phóng.", "curious: tò mò."), "Chú Tiến rất hài hước. Chú làm ai cũng phải cười.", ["humorous|ˈhjuːmərəs|hài hước"]),
 mc(V, "We don't have to wash our clothes by hand now because we have a ___.", "washing machine|dishwasher|hair dryer|vacuum cleaner", "washing machine: máy giặt.", "Giặt quần áo → máy giặt.", ("dishwasher: máy rửa bát.", "hair dryer: máy sấy tóc.", "vacuum cleaner: máy hút bụi."), "Giờ chúng tôi không phải giặt tay vì có máy giặt."),
 mc(G, "It took me a week to get used ___ my new glasses.", "to wearing|to wear|wearing|wear", "get used to + V-ing: quen với.", "get used to wearing.", ("to là giới từ, cần V-ing.", "Thiếu to.", "Thiếu to và sai dạng."), "Tôi mất một tuần để quen đeo kính mới."),
 mc(G, "She walked round the supermarket for an hour ___ anything.", "without buying|without buy|not to buy|without bought", "without + V-ing.", "without buying anything.", ("Sau giới từ cần V-ing.", "Sai cấu trúc.", "Sau giới từ cần V-ing."), "Cô ấy đi quanh siêu thị một tiếng mà không mua gì."),
 mc(G, "The museum closes at five, so we ___ hurry.", "had better|ought|are able|have", "had better + V: nên.", "had better hurry.", ("ought to + V.", "are able to + V.", "have to + V."), "Bảo tàng đóng cửa lúc năm giờ nên chúng ta nên nhanh lên."),
 mc(G, "“What ___?” – “She's kind and patient.”", "is your aunt like|does your aunt like|is like your aunt|does your aunt look like", "What is sb like? hỏi tính cách.", "kind and patient → tính cách.", ("Hỏi sở thích.", "Sai trật tự.", "Hỏi ngoại hình."), "“Dì bạn là người thế nào?” – “Dì tốt bụng và kiên nhẫn.”"),
 mc(G, "My sister lives in a ___ house near the lake.", "beautiful new|new beautiful|beautifully new|newly beautiful", "Trật tự tính từ: ý kiến + tuổi.", "beautiful new house.", ("Ý kiến đứng trước tuổi.", "Cần tính từ beautiful.", "Sai từ loại, sai nghĩa."), "Chị tôi sống trong ngôi nhà mới rất đẹp gần hồ."),
 mc(G, "Cycling isn't expensive, and it isn't difficult, ___.", "either|too|neither|so", "either: cũng (câu phủ định).", "isn't … either.", ("too dùng câu khẳng định.", "Hai phủ định.", "so đứng đầu mệnh đề."), "Đạp xe không tốn kém và cũng không khó."),
 mc(G, "It's three weeks since I ___ Hai at the bus station.", "last saw|have last seen|last see|last seen", "It's … since + quá khứ đơn.", "since I last saw.", ("Sau since dùng quá khứ đơn.", "Cần quá khứ đơn.", "seen thiếu trợ động từ."), "Ba tuần rồi tôi chưa gặp Hải, lần cuối là ở bến xe."),
 mc(C, "“Thanks for the lovely present!” – “___”", "I'm glad you like it.|Yes, please.|Good luck!|I don't like it.", "Đáp lời cảm ơn khi tặng quà.", "I'm glad you like it.", ("Dùng nhận lời mời.", "Dùng chúc may mắn.", "Không hợp nghĩa."), "“Cảm ơn món quà đáng yêu nhé!” – “Mình vui vì bạn thích.”"),
 """• humorous. • get used to V-ing. • without V-ing. • had better V. • What is sb like? • beautiful new. • not …, either. • It's … since I last saw.""")

verbs = (
 vb("Mary and John are neighbours. They ___ (know) each other for ages.", "{have|'ve} known", "for + khoảng thời gian → hiện tại hoàn thành.", "for ages → have known.", "Mary và John là hàng xóm. Họ quen nhau từ lâu."),
 vb("My mother is too tired ___ (cook) tonight, so we are eating out.", "to cook", "too + adj + to V.", "too tired → to cook.", "Tối nay mẹ quá mệt không nấu ăn được nên chúng tôi ăn ngoài."),
 vb("Look at the sky! There ___ (be) a storm.", "{is|'s} going to be", "be going to: dự đoán có dấu hiệu.", "Look at the sky! → is going to be.", "Nhìn trời kìa! Sắp có bão."),
 vb("The largest pumpkin in the competition ___ (grow) by my grandmother last year.", "was grown", "Bị động quá khứ đơn.", "last year → was grown.", "Quả bí ngô to nhất cuộc thi năm ngoái do bà tôi trồng."),
 vb("Mr. Tan didn't go home until he ___ (check) every door.", "had checked || checked", "until + việc hoàn tất trước.", "didn't go home until he had checked.", "Ông Tân không về cho đến khi kiểm tra hết các cửa."),
 """• have known for ages. • too … to V. • is going to rain. • was grown. • until he had checked.""")

wfs = (
 fw("Please fill in this ___ form if you want to join the club. (APPLY)", "application", "apply → application: đơn đăng kí.", "application form.", "Hãy điền đơn này nếu muốn vào câu lạc bộ.", ["application|ˌæplɪˈkeɪʃn|đơn, sự đăng kí"]),
 fw("After the war the ___ took care of two hundred children. (ORPHAN)", "orphanage", "orphan → orphanage: trại trẻ mồ côi.", "the + danh từ chỉ nơi.", "Sau chiến tranh, trại trẻ mồ côi chăm sóc hai trăm em nhỏ.", ["orphanage|ˈɔːfənɪdʒ|trại trẻ mồ côi"]),
 fw("My cousin makes friends easily because she is very ___. (SOCIETY)", "sociable", "society → sociable: hòa đồng.", "very + tính từ.", "Chị họ tôi dễ kết bạn vì rất hòa đồng.", ["sociable|ˈsəʊʃəbl|hòa đồng"]),
 fw("I prefer ___ music to pop. (CLASS)", "classical", "class → classical: cổ điển.", "classical music.", "Tôi thích nhạc cổ điển hơn nhạc pop.", ["classical|ˈklæsɪkl|cổ điển"]),
 fw("What a pity! You have made the same mistake ___. (REPEAT)", "repeatedly", "repeat → repeatedly: nhiều lần.", "made … + trạng từ.", "Tiếc quá! Bạn mắc đi mắc lại cùng một lỗi.", ["repeatedly|rɪˈpiːtɪdli|nhiều lần"]),
 """• application form. • orphanage. • sociable. • classical music. • repeatedly.""")

errors = (
 fix("My aunt has been a teacher [since] twenty years.", "for", "for + khoảng thời gian.", "since → for.", "Dì tôi làm giáo viên hai mươi năm rồi."),
 fix("I told the children [do not] touch the hot stove.", "not to", "tell sb not to V.", "do not → not to.", "Tôi bảo bọn trẻ không được chạm vào bếp nóng."),
 fix("Nga plays the guitar [beautiful].", "beautifully", "plays + trạng từ.", "beautiful → beautifully.", "Nga chơi ghi-ta rất hay."),
 fix("I have never read [so] an exciting book.", "such", "such + an + adj + N.", "so → such.", "Tôi chưa từng đọc cuốn sách nào hấp dẫn đến vậy."),
 fix("Thank you very much [of] your help.", "for", "thank sb for.", "of → for.", "Cảm ơn bạn rất nhiều vì đã giúp."),
 """• for twenty years. • tell sb not to V. • play beautifully. • such an exciting book. • thank you for.""")

preps = (
 pp("We went to the airport ___ taxi because we had a lot of bags.", "by", "by + phương tiện.", "by taxi.", "Chúng tôi ra sân bay bằng taxi vì có nhiều túi."),
 pp("The bank is ___ the corner of this street.", "at|on", "at/on the corner: ở góc phố.", "at the corner.", "Ngân hàng ở góc phố này."),
 pp("I'm not very good ___ remembering dates.", "at", "good at + V-ing.", "good at remembering.", "Tôi không giỏi nhớ ngày tháng."),
 pp("This house belonged ___ a famous painter.", "to", "belong to: thuộc về.", "belonged + to.", "Ngôi nhà này từng thuộc về một họa sĩ nổi tiếng."),
 pp("We have to be at the station ___ 8.30 at the latest.", "by|before|at", "by: muộn nhất là.", "at the latest → by.", "Muộn nhất 8 giờ 30 chúng ta phải có mặt ở ga."),
 """• by taxi • at the corner • good at • belong to • by + mốc: muộn nhất""")

cl = ("""Everybody has a favourite smell. For some people it is fresh coffee, for others it is rain {1} dry earth. Smells can bring back memories faster than photographs do. This happens because the part of the brain that deals with smells is very {2} to the part that keeps our memories.

A dog's nose is at least ten thousand times better than {3}. That is why dogs can be trained to find people under snow. In some airports they look for food that travellers are not allowed to {4} into the country. Doctors in England have even discovered that certain dogs can smell an illness before a machine can see it.

If you want to improve your own nose, try this game. Close your eyes and ask a friend {5} hold different things in front of you: soap, lemon, pencil, old book. How many can you name?""", [
 ("on|in|by|at", "rain on dry earth: mưa trên đất khô.", "rơi trên mặt đất.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("close|next|nearly|beside", "close to: gần.", "close to the part.", ("next to: ngay cạnh, không đi với very.", "nearly: gần như.", "beside không đi với to.")),
 ("ours|our|us|we", "Đại từ sở hữu: ours = our noses.", "better than ours.", ("our + danh từ.", "us: tân ngữ, so sánh sai đối tượng.", "we: chủ ngữ.")),
 ("bring|brought|bringing|brings", "be allowed to + V.", "allowed to bring.", ("Cần nguyên mẫu.", "Cần nguyên mẫu.", "Cần nguyên mẫu.")),
 ("to|for|that|about", "ask sb to V.", "ask a friend to hold.", ("ask for + danh từ.", "Sai cấu trúc.", "ask about + danh từ.")),
], """• rain on earth. • close to. • ours. • allowed to V. • ask sb to V.""",
"""Ai cũng có một mùi yêu thích. Với người này là cà phê mới, với người khác là mưa {1} trên đất khô. Mùi hương gợi kỉ niệm nhanh hơn ảnh. Điều này xảy ra vì phần não xử lí mùi nằm {2} rất gần phần giữ kí ức.

Mũi chó tốt hơn {3} mũi chúng ta ít nhất mười nghìn lần. Vì thế chó có thể được huấn luyện để tìm người dưới tuyết. Ở một số sân bay chúng tìm đồ ăn mà hành khách không được phép {4} mang vào nước. Bác sĩ ở Anh còn phát hiện một số con chó ngửi được bệnh trước khi máy nhìn thấy.

Nếu muốn rèn mũi, hãy thử trò này. Nhắm mắt và nhờ một người bạn {5} cầm các thứ khác nhau trước mặt: xà phòng, chanh, bút chì, sách cũ. Bạn gọi tên được bao nhiêu?""")

reading = ("""Hello! My name is Aroha and I am twelve. I live on a sheep farm in New Zealand. Our nearest neighbours are twenty-five kilometres away, so my brother and I do not go to an ordinary school. We learn at home with an online school.

At nine o'clock I switch on my computer and see my teacher, Mrs. Hall, and seven other pupils. They all live on farms in different parts of the country. We have maths and English in the morning. In the afternoon I work alone: I read, write or draw. When I find something difficult, I send Mrs. Hall a message, and she usually answers before dinner.

I like it because I can finish early and help Dad with the lambs. In spring some of them lose their mothers, and I feed them with a bottle. The bad thing is that I sometimes feel lonely. I would like to play basketball, but you can't do that with one brother and a dog.

Twice a year all the pupils meet for a week at a camp by the sea. Last time I met my friend Tia. I had talked to her every day for two years, but I had never known that she was so tall!""", [
 ask("Why doesn't Aroha go to an ordinary school?", "She lives far from other people.|She does not like teachers.|She is too young.|She is often ill.", "Tìm nearest neighbours ở đoạn 1.", "Our nearest neighbours are twenty-five kilometres away, so …", ("Bài không nói vậy.", "Bạn ấy mười hai tuổi.", "Bài không nói vậy."), "Vì sao Aroha không học trường bình thường? – Bạn ấy sống xa mọi người."),
 ask("How many pupils are there in the class, including Aroha?", "Eight|Seven|Nine|Twelve", "seven other pupils + Aroha.", "7 + 1 = 8.", ("Bảy bạn khác, chưa tính Aroha.", "Chín giờ là giờ bắt đầu.", "Mười hai là tuổi."), "Lớp có bao nhiêu học sinh tính cả Aroha? – Tám."),
 ask("What does Aroha do when she has a problem with her work?", "She writes to her teacher.|She asks her brother.|She waits for the camp.|She telephones a neighbour.", "Tìm difficult ở đoạn 2.", "I send Mrs. Hall a message.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Khi gặp bài khó Aroha làm gì? – Nhắn tin cho cô giáo."),
 ask("What does she dislike about learning at home?", "She cannot play team sports.|She has to get up early.|She has too much homework.|She must feed the lambs.", "Tìm The bad thing ở đoạn 3.", "I would like to play basketball, but you can't.", ("Bài không nói vậy.", "Bài không nói vậy.", "Cho cừu ăn là điều bạn ấy thích."), "Điều gì Aroha không thích khi học ở nhà? – Không chơi được thể thao đồng đội."),
 ask("What surprised Aroha at the camp?", "Her friend's height|The cold sea|The number of pupils|Her teacher's voice", "Đọc câu cuối.", "I had never known that she was so tall!", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Điều gì làm Aroha ngạc nhiên ở trại? – Chiều cao của bạn mình."),
], """Bài đọc kể về một bạn gái New Zealand học qua mạng ở trang trại.""",
"""Xin chào! Mình là Aroha, mười hai tuổi. Mình sống ở một trang trại cừu tại New Zealand. Hàng xóm gần nhất cách hai mươi lăm cây số, nên anh em mình không đến trường bình thường. Chúng mình học ở nhà với một trường trực tuyến.

Chín giờ mình bật máy tính và thấy cô giáo, cô Hall, cùng bảy bạn khác. Tất cả đều sống ở các trang trại khắp đất nước. Buổi sáng chúng mình học Toán và tiếng Anh. Buổi chiều mình tự học: đọc, viết hoặc vẽ. Khi gặp điều khó, mình nhắn cho cô Hall, và cô thường trả lời trước bữa tối.

Mình thích thế vì có thể xong sớm và giúp bố chăm cừu con. Mùa xuân vài con mất mẹ, và mình cho chúng bú bình. Điều không hay là đôi khi mình thấy cô đơn. Mình muốn chơi bóng rổ, nhưng không thể chơi với một người anh và một con chó.

Mỗi năm hai lần, tất cả học sinh gặp nhau một tuần ở trại bên bờ biển. Lần trước mình gặp bạn Tia. Mình nói chuyện với bạn ấy mỗi ngày suốt hai năm, nhưng chưa bao giờ biết bạn ấy cao đến thế!""")

rws = (
 rw("Living in the city is more expensive than living in the country.", "Living in the country isn't", "{as|so} expensive as living in the city", "more … than = not as … as.", "→ isn't as expensive as.", "Sống ở quê không đắt đỏ bằng sống ở thành phố."),
 rw("When did you start learning to swim?", "How long", "have you {learned|learnt|been learning} to swim || ago did you start learning to swim || is it since you started learning to swim", "When did you start = How long have you V3.", "→ How long have you been learning.", "Bạn học bơi được bao lâu rồi?"),
 rw("The boys broke two windows with their ball.", "Two windows", "were broken by the boys with their ball || were broken by the boys", "Bị động quá khứ đơn.", "broke → were broken.", "Hai cửa sổ bị bọn trẻ làm vỡ bằng quả bóng."),
 rw("It isn't a good idea to eat before swimming.", "You", "{shouldn't|should not|had better not|'d better not} eat before swimming", "not a good idea = shouldn't.", "→ shouldn't eat.", "Bạn không nên ăn trước khi bơi."),
 rw("“I'm not going to buy the car,” my father said.", "My father said that he", "{wasn't|was not} going to buy {the|that} car", "Gián tiếp: am → was.", "I'm not → he wasn't.", "Bố tôi nói sẽ không mua chiếc xe đó."),
 """• isn't as … as. • How long have you. • were broken. • shouldn't V. • said that he wasn't going to.""")

cues = (
 cu("My sister / used / have / long hair / when / she / be / at school.", "My sister used to have long hair when she was at school", "used to V.", "used to have.", "Chị tôi từng để tóc dài khi còn đi học."),
 cu("We / live / this house / since / my brother / be / born.", "We {have|'ve} lived in this house since my brother was born || We {have|'ve} been living in this house since my brother was born", "have V3 since + quá khứ đơn; be born.", "have lived … since … was born.", "Chúng tôi sống ở ngôi nhà này từ khi em trai tôi ra đời."),
 cu("He / so / lazy / he / never / tidy / his room.", "He is so lazy that he never tidies his room", "so + adj + that.", "is so lazy that.", "Cậu ấy lười đến mức không bao giờ dọn phòng."),
 cu("Could / you / tell / me / the way / the swimming pool?", "Could you tell me the way to the swimming pool", "the way to: đường đến.", "tell me the way to.", "Bạn chỉ giúp mình đường đến bể bơi được không?"),
 cu("If / it / be / sunny / tomorrow, / we / hang / the washing / outside.", "If it is sunny tomorrow, we {will|'ll|can} hang the washing outside", "Điều kiện loại 1.", "If it is … will hang.", "Nếu mai nắng, chúng tôi sẽ phơi đồ ngoài trời."),
 """• used to V. • have lived since. • so … that. • the way to. • If loại 1.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
