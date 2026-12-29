import re
from dsl import ph, m, t, group, exam, cues, fix

D = "Đọc – Điền từ"
P1 = """My grandfather loves gardening. There is a small garden (1) ___ front of his house. (2) ___ Saturday mornings, he gets up early, drinks a cup (3) ___ tea and goes to the garden. He waters the flowers and picks vegetables for lunch. He usually works there (4) ___ two hours, from six to eight. My grandmother likes the garden, (5) ___, but she doesn't work there. She just sits under a big tree and (6) ___ (listen) to the birds.
Sometimes my grandfather asks my sister and me to help (7) ___ with the flowers. We aren't very good (8) ___ gardening, but he always smiles and says, “Slow down! Plants need time.” I don't like getting my hands dirty, but I love the garden (9) ___ it is quiet and beautiful. When the roses are red, we cut some and (10) ___ them to our mother."""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, re.sub(r"___( \(\w+\))?", acc[0], sent), skill="Reading")
g1 = group("READING", "Bài 1. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống. Chỗ có từ trong ngoặc thì cho dạng đúng của từ đó.", [
 b(1, "There is a small garden ___ front of his house.", "in", "in front of: ở phía trước.", "Cụm cố định in front of.", "Trước nhà ông có một khu vườn nhỏ."),
 b(2, "___ Saturday mornings, he gets up early.", ["On", "Most", "Some"], "on + buổi của ngày có tên thứ.", "Saturday mornings có tên thứ → On.", "Các sáng thứ Bảy, ông dậy sớm."),
 b(3, "He drinks a cup ___ tea and goes to the garden.", "of", "a cup of: một tách.", "Từ chỉ vật đựng + of.", "Ông uống một tách trà rồi ra vườn."),
 b(4, "He usually works there ___ two hours, from six to eight.", ["for", "about"], "for + khoảng thời gian.", "two hours là khoảng thời gian → for.", "Ông thường làm việc ở đó hai tiếng, từ sáu giờ đến tám giờ."),
 b(5, "My grandmother likes the garden, ___, but she doesn't work there.", ["too", "also"], "too đứng sau, có dấu phẩy: cũng.", "Ông thích, bà cũng thích → too.", "Bà tôi cũng thích khu vườn nhưng bà không làm vườn."),
 b(6, "She just sits under a big tree and ___ (listen) to the birds.", "listens", "Hai động từ nối bằng and cùng chủ ngữ thì cùng dạng.", "She sits … and listens.", "Bà chỉ ngồi dưới gốc cây to và nghe chim hót."),
 b(7, "Sometimes my grandfather asks my sister and me to help ___ with the flowers.", ["him", "out"], "Sau động từ dùng đại từ tân ngữ.", "Giúp ông (he) → him.", "Đôi khi ông nhờ chị em tôi giúp ông chăm hoa."),
 b(8, "We aren't very good ___ gardening, but he always smiles.", "at", "good at + V-ing/danh từ: giỏi về.", "good đi với at.", "Chúng tôi làm vườn không giỏi lắm nhưng ông luôn mỉm cười."),
 b(9, "I love the garden ___ it is quiet and beautiful.", ["because", "as", "since"], "because + lý do.", "Yên tĩnh và đẹp là lý do yêu khu vườn → because.", "Tôi yêu khu vườn vì nó yên tĩnh và đẹp."),
 b(10, "When the roses are red, we cut some and ___ them to our mother.", ["give", "bring", "take", "offer", "hand", "send", "show", "present"], "give something to somebody: tặng, đưa cho ai.", "Cắt hoa hồng rồi tặng mẹ → give.", "Khi hoa hồng đỏ, chúng tôi cắt mấy bông tặng mẹ."),
], """Từ cần điền gồm:
• Giới từ: in front of, on Saturday mornings, a cup of, for two hours, good at. • Từ nối: because. • too: cũng, đứng sau dấu phẩy.
• Đại từ tân ngữ: help him. • Động từ: sits … and listens; give … to.""", P1,
"""Ông tôi rất thích làm vườn. Trước nhà ông có một khu vườn nhỏ. Các sáng thứ Bảy, ông dậy sớm, uống một tách trà rồi ra vườn. Ông tưới hoa và hái rau cho bữa trưa. Ông thường làm việc ở đó hai tiếng, từ sáu giờ đến tám giờ. Bà tôi cũng thích khu vườn nhưng bà không làm vườn. Bà chỉ ngồi dưới gốc cây to và nghe chim hót.
Đôi khi ông nhờ chị em tôi giúp ông chăm hoa. Chúng tôi làm vườn không giỏi lắm, nhưng ông luôn mỉm cười và nói: “Từ từ thôi! Cây cần có thời gian.” Tôi không thích bị bẩn tay, nhưng tôi yêu khu vườn vì nó yên tĩnh và đẹp. Khi hoa hồng đỏ, chúng tôi cắt mấy bông tặng mẹ.""")

R = "Đọc hiểu"
P2 = """Oliver is twelve years old. He lives in Wellington, the capital city of New Zealand. He is short and strong, and he has curly red hair and green eyes. His birthday is on the fifth of May.
Oliver loves being outdoors. In the summer, he goes to the beach with his family nearly every weekend. He can swim very well, but he doesn't like surfing because the waves are too big for him. In the winter, he usually plays rugby on Saturdays. When it rains, he stays at home and reads comic books. He never feels bored!"""
def q(ques, opts, ans, rule, why, wrong, vi, full):
    return m(R, ques, opts, ans, rule, why, wrong, vi, None, f"{ques} {full}", skill="Reading")
g2 = group("READING", "Bài 2. Đọc hiểu", "Đọc đoạn văn và chọn phương án đúng.", [
 q("Which country does Oliver live in?", ["England", "Australia", "Canada", "New Zealand"], 3, "Which country: hỏi nước nào.", "Bài viết “Wellington, the capital city of New Zealand”.", ["Bài không nhắc đến nước Anh.", "Bài không nhắc đến nước Úc.", "Bài không nhắc đến Ca-na-đa."], "Oliver sống ở nước nào? – Niu Di-lân.", "He lives in New Zealand."),
 q("What does Oliver look like?", ["He is tall and thin.", "He is short and strong.", "He is tall and strong.", "He is short and thin."], 1, "What … look like?: hỏi ngoại hình.", "Bài viết “He is short and strong”.", ["Cả hai chi tiết đều sai.", "Oliver thấp, không cao.", "Oliver khỏe, không gầy."], "Oliver trông như thế nào? – Thấp và khỏe.", "He is short and strong."),
 q("Why doesn't Oliver like surfing?", ["Because the waves are too big for him.", "Because he can't swim.", "Because the beach is far away.", "Because it always rains."], 0, "Why: hỏi lý do.", "Bài viết “because the waves are too big for him”.", ["Oliver bơi rất giỏi.", "Bài không nói bãi biển xa.", "Bài không nói trời luôn mưa."], "Vì sao Oliver không thích lướt sóng? – Vì sóng quá to đối với bạn ấy.", "Because the waves are too big for him."),
 q("What does Oliver do when it rains?", ["He plays rugby.", "He goes to the beach.", "He reads comic books at home.", "He goes swimming."], 2, "Tìm cụm When it rains.", "Bài viết “he stays at home and reads comic books”.", ["Bạn ấy chơi bóng bầu dục vào các thứ Bảy mùa đông.", "Bạn ấy ra biển vào mùa hè.", "Bài không nói bạn ấy đi bơi khi trời mưa."], "Khi trời mưa Oliver làm gì? – Ở nhà đọc truyện tranh.", "He reads comic books at home."),
 q("Which sentence is NOT true?", ["Oliver has green eyes.", "Oliver swims very well.", "Oliver's birthday is in May.", "Oliver usually plays rugby in the summer."], 3, "Câu hỏi NOT true: tìm câu sai so với bài.", "Bài viết “In the winter, he usually plays rugby”: mùa đông, không phải mùa hè.", ["Câu này đúng: “green eyes”.", "Câu này đúng: “He can swim very well”.", "Câu này đúng: “the fifth of May”."], "Câu nào KHÔNG đúng? – Oliver thường chơi bóng bầu dục vào mùa hè.", "Oliver usually plays rugby in the summer."),
], """Bài tả một bạn nhỏ: nơi sống, ngoại hình, ngày sinh, sở thích theo mùa và khi trời mưa.
Cặp dễ nhầm: look like (ngoại hình); In the summer → beach; In the winter → rugby. Câu NOT true: chi tiết mùa bị đổi.""", P2,
"""Oliver mười hai tuổi. Bạn ấy sống ở Wellington, thủ đô của Niu Di-lân. Bạn ấy thấp và khỏe, tóc đỏ xoăn và mắt màu xanh lá cây. Sinh nhật bạn ấy là ngày mồng năm tháng Năm.
Oliver thích ở ngoài trời. Mùa hè, gần như cuối tuần nào bạn ấy cũng ra biển với gia đình. Bạn ấy bơi rất giỏi nhưng không thích lướt sóng vì sóng quá to đối với bạn ấy. Mùa đông, bạn ấy thường chơi bóng bầu dục vào các thứ Bảy. Khi trời mưa, bạn ấy ở nhà đọc truyện tranh. Bạn ấy không bao giờ thấy chán!""")

P = "Phát âm"
g3 = group("LANGUAGE", "Bài 3. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "ball**oo**n|bəˈluːn|uː|bóng bay", "bamb**oo**|ˌbæmˈbuː|uː|cây tre", "childh**oo**d|ˈtʃaɪldhʊd|ʊ|tuổi thơ", "sh**oo**t|ʃuːt|uː|bắn, sút", ans=2),
 ph(P, "slic**es**|ˈslaɪsɪz|ɪz|lát", "glov**es**|ɡlʌvz|z|găng tay", "messag**es**|ˈmesɪdʒɪz|ɪz|tin nhắn", "wish**es**|ˈwɪʃɪz|ɪz|điều ước", ans=1),
 ph(P, "o**th**er|ˈʌðə(r)|ð|khác", "bo**th**|bəʊθ|θ|cả hai", "pa**th**|pɑːθ|θ|đường mòn", "**th**ief|θiːf|θ|kẻ trộm", ans=0),
 ph(P, "plea**s**ure|ˈpleʒə(r)|ʒ|niềm vui", "mea**s**ure|ˈmeʒə(r)|ʒ|đo", "televi**s**ion|ˈtelɪvɪʒn|ʒ|ti vi", "re**s**ult|rɪˈzʌlt|z|kết quả", ans=3),
 ph(P, "**ch**aracter|ˈkærəktə(r)|k|nhân vật, tính cách", "**ch**alk|tʃɔːk|tʃ|phấn viết", "tor**ch**|tɔːtʃ|tʃ|đèn pin", "**ch**in|tʃɪn|tʃ|cằm", ans=0),
 ph(P, "**a**nt|ænt|æ|con kiến", "pl**a**net|ˈplænɪt|æ|hành tinh", "r**a**dio|ˈreɪdiəʊ|eɪ|đài", "h**a**mmer|ˈhæmə(r)|æ|cái búa", ans=2),
 ph(P, "l**ea**ve|liːv|iː|rời đi", "pl**ea**sant|ˈpleznt|e|dễ chịu", "r**ea**son|ˈriːzn|iː|lý do", "r**ea**ch|riːtʃ|iː|với tới", ans=1),
 ph(P, "sh**ar**p|ʃɑːp|ɑː|sắc", "st**ar**t|stɑːt|ɑː|bắt đầu", "sm**ar**t|smɑːt|ɑː|thông minh", "aw**ar**d|əˈwɔːd|ɔː|giải thưởng", ans=3),
 ph(P, "w**o**lf|wʊlf|ʊ|chó sói", "r**o**ck|rɒk|ɒ|tảng đá", "s**o**ng|sɒŋ|ɒ|bài hát", "d**o**ll|dɒl|ɒ|búp bê", ans=0),
 ph(P, "bl**ou**se|blaʊz|aʊ|áo cánh nữ", "t**ou**ch|tʌtʃ|ʌ|chạm", "l**ou**d|laʊd|aʊ|to (âm thanh)", "pr**ou**d|praʊd|aʊ|tự hào", ans=1),
], """Điểm cần nhớ:
• oo thường đọc /uː/; đuôi -hood đọc /hʊd/ (childhood). • s trong pleasure, measure, television đọc /ʒ/.
• ch trong character đọc /k/. • ar thường đọc /ɑː/; sau w thường đọc /ɔː/ (award).
• ou thường đọc /aʊ/; touch đọc /ʌ/. • ea thường đọc /iː/; pleasant đọc /e/.
• Đuôi -es đọc /ɪz/ sau /s/, /dʒ/, /ʃ/ (slices, messages, wishes); gloves đọc /z/ sau /v/.""")

G = "Chọn đáp án đúng"
g4 = group("LANGUAGE", "Bài 4. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "My mother ___ to the news on the radio every morning.", ["watches", "listens", "hears", "looks"], 1, "listen to: nghe.", "the radio và giới từ to → listens.", ["watch không đi với to và dùng cho ti vi.", "hear không đi với to trong nghĩa này.", "look đi với at."], "Sáng nào mẹ tôi cũng nghe tin tức trên đài."),
 m(G, "“___ does your uncle work?” – “In a bank.”", ["Where", "What", "When", "Who"], 0, "Where: hỏi nơi chốn.", "In a bank là nơi chốn → Where.", ["What hỏi vật, việc.", "When hỏi thời gian.", "Who hỏi người."], "“Chú bạn làm việc ở đâu?” – “Ở ngân hàng.”"),
 m(G, "I'm going to the ___. I need some stamps.", ["bakery", "stadium", "museum", "post office"], 3, "stamp: tem thư.", "Mua tem ở bưu điện → post office.", ["bakery: tiệm bánh.", "stadium: sân vận động.", "museum: bảo tàng."], "Tôi sắp đến bưu điện. Tôi cần mấy con tem.", ["stamp|stæmp|con tem"]),
 m(G, "Are there ___ swans on this lake?", ["a", "much", "any", "an"], 2, "any + danh từ số nhiều trong câu hỏi.", "swans số nhiều, câu hỏi → any.", ["a đi với danh từ số ít.", "much đi với danh từ không đếm được.", "an đi với danh từ số ít."], "Trên hồ này có con thiên nga nào không?", ["swan|swɒn|thiên nga"]),
 m(G, "She can't buy the car because she doesn't have ___ money.", ["much", "many", "a few", "a"], 0, "much + danh từ không đếm được trong câu phủ định.", "money không đếm được → much.", ["many đi với danh từ đếm được số nhiều.", "a few đi với danh từ đếm được số nhiều.", "a đi với danh từ đếm được số ít."], "Cô ấy không mua được ô tô vì không có nhiều tiền."),
 m(G, "“___ a ticket for the show?” – “Yes, please. I'd love one.”", ["Do you like", "Would you like", "Are you like", "What would you like"], 1, "Would you like + danh từ?: mời.", "Trả lời Yes, please → lời mời.", ["Do you like hỏi sở thích.", "Không dùng Are you like để mời.", "What would you like không đi với a ticket phía sau."], "“Bạn có muốn một vé xem buổi diễn không?” – “Có chứ. Tôi rất muốn.”", ["ticket|ˈtɪkɪt|vé"]),
 m(G, "There are three ___ of cola in the fridge.", ["loaves", "bars", "slices", "cans"], 3, "a can of cola: một lon cô-ca.", "Nước ngọt đựng trong lon → cans.", ["loaves đi với bread.", "bars đi với chocolate, soap.", "slices đi với bread, cake."], "Trong tủ lạnh có ba lon cô-ca.", ["can|kæn|lon"]),
 m(G, "What about ___ the beds before we go out?", ["make", "to make", "making", "makes"], 2, "What about + V-ing?; make the bed: dọn giường.", "Sau about dùng making.", ["Sau about không dùng động từ nguyên mẫu.", "Sau about không dùng to V.", "makes là động từ đã chia."], "Mình dọn giường trước khi ra ngoài nhé?", ["make the bed|ˌmeɪk ðə ˈbed|dọn giường"]),
 m(G, "My new school ___ a library, a gym and a large playground.", ["has", "have", "is", "there is"], 0, "S số ít + has.", "My new school số ít → has.", ["have đi với chủ ngữ số nhiều.", "Trường không phải “là” thư viện.", "there is không đứng sau chủ ngữ My new school."], "Trường mới của tôi có thư viện, phòng tập và sân chơi rộng."),
 m(G, "There is ___ lemonade in the jug. Help yourself!", ["any", "some", "a", "an"], 1, "some + danh từ không đếm được trong câu khẳng định.", "lemonade không đếm được, câu khẳng định → some.", ["any thường dùng trong câu phủ định, câu hỏi.", "a không đi với danh từ không đếm được.", "an không đi với danh từ không đếm được."], "Trong bình có nước chanh. Bạn cứ tự nhiên nhé!", ["jug|dʒʌɡ|cái bình", "help yourself|ˌhelp jɔːˈself|cứ tự nhiên"]),
 m(G, "My cousin and I ___ a funny story at the moment.", ["am writing", "is writing", "write", "are writing"], 3, "Hiện tại tiếp diễn: at the moment.", "My cousin and I = we → are writing.", ["am chỉ đi với I.", "is đi với chủ ngữ số ít.", "at the moment không dùng hiện tại đơn ở đây."], "Lúc này em họ tôi và tôi đang viết một truyện cười."),
 m(G, "How many ___ of sugar do you take in your tea?", ["spoon", "loaves", "spoons", "sugar"], 2, "How many + danh từ số nhiều.", "spoons of sugar: thìa đường.", ["Sau How many cần danh từ số nhiều.", "loaves đi với bread.", "sugar không đếm được, không đi với How many."], "Bạn cho mấy thìa đường vào trà?"),
 m(G, "He hopes ___ a football player one day.", ["be", "to be", "being", "is"], 1, "hope + to V: hi vọng.", "Sau hopes → to be.", ["Thiếu to.", "hope không đi với V-ing.", "is là động từ đã chia, thiếu chủ ngữ."], "Cậu ấy hi vọng một ngày nào đó sẽ là cầu thủ bóng đá.", ["hope|həʊp|hi vọng"]),
 m(G, "I usually ___ a shower before breakfast.", ["take", "do", "make", "go"], 0, "take a shower: tắm vòi sen.", "Cụm cố định take a shower.", ["Không nói do a shower.", "Không nói make a shower.", "go không có tân ngữ a shower."], "Tôi thường tắm trước bữa sáng."),
 m(G, "“___ does she practice the violin?” – “Every day except Sunday.”", ["How long", "How far", "What time", "How often"], 3, "How often: hỏi tần suất.", "Every day except Sunday chỉ mức độ thường xuyên → How often.", ["How long hỏi khoảng thời gian.", "How far hỏi khoảng cách.", "What time hỏi giờ."], "“Cô ấy tập đàn vi-ô-lông bao lâu một lần?” – “Hằng ngày trừ Chủ nhật.”", ["except|ɪkˈsept|trừ"]),
 m(G, "We go swimming on Tuesdays, Thursdays and Saturdays. We swim ___ a week.", ["twice", "third time", "three times", "three time"], 2, "số từ + times + a week.", "Ba ngày → three times a week.", ["twice là hai lần.", "third là số thứ tự.", "Sau three danh từ phải ở số nhiều."], "Chúng tôi đi bơi vào thứ Ba, thứ Năm và thứ Bảy. Chúng tôi bơi ba lần một tuần."),
 m(G, "The train arrives ___ the station at noon.", ["to", "at", "on", "for"], 1, "arrive at + địa điểm (ga, trường, nhà).", "the station → at.", ["arrive không đi với to.", "arrive on không đi với nhà ga.", "for không dùng để chỉ nơi đến sau arrive."], "Tàu đến ga lúc giữa trưa.", ["at noon|æt ˈnuːn|lúc giữa trưa"]),
 m(G, "I'm thirsty. I'd like ___ a glass of water.", ["to have", "have", "having", "to having"], 0, "would like + to V.", "Sau I'd like → to have.", ["Thiếu to.", "would like không đi với V-ing.", "Sau to dùng động từ nguyên mẫu."], "Tôi khát. Tôi muốn uống một cốc nước."),
 m(G, "There is a small pond ___ our house. We can't see it from the front gate.", ["in front", "left", "right", "behind"], 3, "behind + nơi chốn: phía sau.", "Từ cổng trước không nhìn thấy → ao ở phía sau.", ["in front thiếu of và không hợp nghĩa.", "Cần cụm to the left of.", "Cần cụm to the right of."], "Phía sau nhà chúng tôi có một cái ao nhỏ. Từ cổng trước không nhìn thấy nó."),
 m(G, "American people say “candy”, but British people say “___”.", ["biscuits", "cakes", "sweets", "fruit"], 2, "Từ vựng Anh–Mỹ và Anh–Anh.", "candy (Mỹ) = sweets (Anh): kẹo.", ["biscuits (Anh) = cookies (Mỹ).", "cakes: bánh ngọt.", "fruit: hoa quả."], "Người Mỹ nói “candy”, còn người Anh nói “sweets”."),
 m(G, "Look! That boy ___ up the tree.", ["climbs", "is climbing", "climb", "are climbing"], 1, "Hiện tại tiếp diễn: dấu hiệu Look!", "That boy số ít → is climbing.", ["Look! không dùng hiện tại đơn.", "climb không đi với chủ ngữ số ít.", "are đi với chủ ngữ số nhiều."], "Nhìn kìa! Cậu bé kia đang trèo cây."),
 m(G, "Pierre comes from France. He ___ French.", ["speaks", "speak", "is speaking", "tells"], 0, "speak + tên ngôn ngữ.", "Sự thật, He số ít → speaks.", ["speak không đi với He.", "Khả năng nói một thứ tiếng dùng hiện tại đơn.", "tell (kể, bảo) không đi với tên ngôn ngữ."], "Pierre đến từ Pháp. Anh ấy nói tiếng Pháp."),
 m(G, "___ join us for a game of chess?", ["What about", "Let's", "Would you like", "Why don't you"], 3, "Why don't you + V?: gợi ý.", "join nguyên mẫu, câu hỏi → Why don't you.", ["What about cần V-ing.", "Let's không dùng để hỏi, và không đi với us ở đây.", "Would you like cần to V."], "Sao bạn không chơi cờ cùng chúng tôi?"),
 m(G, "What do people usually do when ___ foggy?", ["its", "there's", "it's", "they're"], 2, "It's + tính từ chỉ thời tiết.", "foggy là tính từ → it's.", ["its (của nó) cần danh từ theo sau.", "there's cần danh từ theo sau.", "Nói về thời tiết dùng it, không dùng they."], "Mọi người thường làm gì khi trời có sương mù?", ["foggy|ˈfɒɡi|có sương mù"]),
], """Các điểm chính:
• Động từ đi với giới từ: listen to, arrive at. • hope / would like + to V; What about + V-ing.
• How often (tần suất), Where (nơi chốn). • Từ chỉ lượng: a can of cola, a spoon of sugar.
• My cousin and I = we → are. • Anh–Mỹ: candy; Anh–Anh: sweets. • its (của nó) khác it's (= it is).""")

g5 = group("LANGUAGE", "Bài 5. Tìm và sửa lỗi sai", "Mỗi câu có một lỗi sai. Viết lại từ hoặc cụm từ đã sửa đúng.", [
 fix("Lan is playing with hers friends in the yard.", "hers", "her", "her + danh từ; hers đứng một mình.", "Trước friends cần tính từ sở hữu → her.", "Lan đang chơi với các bạn ngoài sân.", "Lan is playing with her friends in the yard."),
 fix("My father drives his taxi to the airport at the moment.", "drives", ["is driving", "'s driving"], "Hiện tại tiếp diễn: at the moment.", "Việc đang diễn ra → is driving.", "Lúc này bố tôi đang lái taxi ra sân bay.", "My father is driving his taxi to the airport at the moment."),
 fix("How many money do we need for this project?", "many", "much", "money là danh từ không đếm được.", "Danh từ không đếm được đi với How much.", "Chúng ta cần bao nhiêu tiền cho dự án này?", "How much money do we need for this project?", more=[("How much", "How much money do we need for this project?")]),
 fix("The Smiths are traveling to Da Nang in plane.", "in", "by", "by + phương tiện.", "by plane: bằng máy bay.", "Gia đình Smith đang đi Đà Nẵng bằng máy bay.", "The Smiths are traveling to Da Nang by plane.", more=[("on a plane", "The Smiths are traveling to Da Nang on a plane."), ("in a plane", "The Smiths are traveling to Da Nang in a plane."), ("by", "The Smiths are travelling to Da Nang by plane.")]),
 fix("My uncle is a engineer in a car factory.", "a", "an", "an + âm nguyên âm.", "engineer bắt đầu bằng âm nguyên âm → an.", "Chú tôi là kỹ sư ở một nhà máy ô tô.", "My uncle is an engineer in a car factory."),
 fix("The new student has eyes blue and a small nose.", "eyes blue", "blue eyes", "Tính từ đứng trước danh từ.", "blue đứng trước eyes.", "Bạn học sinh mới có đôi mắt xanh và chiếc mũi nhỏ.", "The new student has blue eyes and a small nose."),
 fix("My grandparents doesn't live with us.", "doesn't", ["don't", "do not"], "S số nhiều + don't + V.", "My grandparents số nhiều → don't.", "Ông bà tôi không sống cùng chúng tôi.", "My grandparents don't live with us."),
 fix("My sister goes for school by bus every day.", "for", "to", "go to school: đi học.", "goes đi với to khi chỉ nơi đến.", "Hằng ngày chị tôi đi học bằng xe buýt.", "My sister goes to school by bus every day."),
], """Các lỗi trong bài:
• her + danh từ, hers đứng một mình. • at the moment → tiếp diễn. • money không đếm được → How much.
• by plane; go to school. • an engineer. • Tính từ trước danh từ: blue eyes. • My grandparents don't.""")

g6 = group("WRITING", "Bài 6. Viết câu theo gợi ý", "Dùng các từ gợi ý viết thành câu hoàn chỉnh. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("My grandfather / often / work / the garden / Saturday mornings.", ["My grandfather often works in the garden on Saturday mornings."], "Hiện tại đơn; in the garden; on + buổi có tên thứ.", "work → works; thêm in, on.", "Ông tôi thường làm vườn vào các sáng thứ Bảy."),
 cues("What / you / usually / do / when / it / rain?", ["What do you usually do when it rains?", "What do you usually do when it is raining?"], "What + do + you + usually + do + when …?", "Mượn do; rain → rains.", "Bạn thường làm gì khi trời mưa?"),
 cues("Lan / want / buy / a loaf / bread / and / some / egg.", ["Lan wants to buy a loaf of bread and some eggs."], "want + to V; a loaf of bread; some + danh từ số nhiều.", "want → wants to; thêm of; egg → eggs.", "Lan muốn mua một ổ bánh mì và mấy quả trứng."),
 cues("We / go / camping / the mountains / next weekend.", ["We are going to go camping in the mountains next weekend.", "We are going camping in the mountains next weekend.", "We will go camping in the mountains next weekend.", "We will be going camping in the mountains next weekend."], "next weekend → be going to + V.", "Thêm are going to, in.", "Cuối tuần tới chúng tôi sẽ đi cắm trại trên núi."),
 cues("Oliver / not like / surf / because / the waves / be / big.", ["Oliver doesn't like surfing because the waves are big.", "Oliver doesn't like to surf because the waves are big."], "like + V-ing; doesn't + V.", "not like → doesn't like; surf → surfing; be → are.", "Oliver không thích lướt sóng vì sóng to."),
 cues("There / be / any / sheep / your uncle's farm?", ["Are there any sheep on your uncle's farm?", "Are there any sheep at your uncle's farm?"], "Are there any + danh từ số nhiều …?; on a farm.", "Đưa Are lên đầu; sheep số nhiều không đổi; thêm on.", "Ở trang trại của chú bạn có cừu không?"),
], """Kiểm tra: dấu hiệu often, usually → hiện tại đơn; next weekend → be going to.
Từ hay thiếu: to sau want; of trong a loaf of bread; giới từ in, on. Danh từ sau some, any phải ở số nhiều nếu đếm được: eggs; riêng sheep số ít và số nhiều giống nhau.""")

exam(18, [g1, g2, g3, g4, g5, g6])
