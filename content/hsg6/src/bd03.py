from dsl import ph, odd, m, t, group, exam, fix, rewrite, order, cues, two

A = "Phát âm"
g1 = group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(A, "**ch**air|tʃeə(r)|tʃ|cái ghế", "s**ch**ool|skuːl|k|trường học", "**ch**icken|ˈtʃɪkɪn|tʃ|gà, thịt gà", "lun**ch**|lʌntʃ|tʃ|bữa trưa", ans=1),
 ph(A, "r**u**ler|ˈruːlə(r)|uː|thước kẻ", "b**u**tter|ˈbʌtə(r)|ʌ|bơ", "s**u**mmer|ˈsʌmə(r)|ʌ|mùa hè", "n**u**mber|ˈnʌmbə(r)|ʌ|con số", ans=0),
 ph(A, "h**ou**se|haʊs|aʊ|ngôi nhà", "m**ou**th|maʊθ|aʊ|miệng", "y**ou**ng|jʌŋ|ʌ|trẻ", "cl**ou**d|klaʊd|aʊ|đám mây", ans=2),
 ph(A, "box**es**|ˈbɒksɪz|ɪz|những cái hộp", "bus**es**|ˈbʌsɪz|ɪz|những chiếc xe buýt", "glass**es**|ˈɡlɑːsɪz|ɪz|cốc thủy tinh; kính", "tabl**es**|ˈteɪblz|z|những cái bàn", ans=3),
 ph(A, "pen**c**il|ˈpensl|s|bút chì", "**c**andle|ˈkændl|k|cây nến", "**c**offee|ˈkɒfi|k|cà phê", "**c**ousin|ˈkʌzn|k|anh, chị, em họ", ans=0),
 ph(A, "h**a**nd|hænd|æ|bàn tay", "m**a**p|mæp|æ|bản đồ", "b**a**by|ˈbeɪbi|eɪ|em bé", "**a**pple|ˈæpl|æ|quả táo", ans=2),
 ph(A, "b**o**x|bɒks|ɒ|cái hộp", "sh**o**p|ʃɒp|ɒ|cửa hàng", "h**o**t|hɒt|ɒ|nóng", "n**o**se|nəʊz|əʊ|cái mũi", ans=3),
 ph(A, "s**ea**t|siːt|iː|chỗ ngồi", "br**ea**kfast|ˈbrekfəst|e|bữa sáng", "p**ea**s|piːz|iː|đậu Hà Lan", "b**ea**ch|biːtʃ|iː|bãi biển", ans=1),
 ph(A, "f**oo**d|fuːd|uː|thức ăn", "s**oo**n|suːn|uː|sớm", "m**oo**n|muːn|uː|mặt trăng", "b**oo**k|bʊk|ʊ|quyển sách", ans=3),
 ph(A, "**th**in|θɪn|θ|gầy, mỏng", "**th**irsty|ˈθɜːsti|θ|khát nước", "**th**ey|ðeɪ|ð|họ", "ba**th**room|ˈbɑːθruːm|θ|phòng tắm", ans=2),
], """Các quy tắc trong bài:
• ch thường đọc /tʃ/ (chair, lunch); đọc /k/ trong school, chemistry, Christmas.
• c đứng trước e, i, y đọc /s/ (pencil, city); còn lại thường đọc /k/ (candle, coffee).
• ou thường đọc /aʊ/ (house, cloud); đọc /ʌ/ trong young, country, cousin.
• Đuôi -es đọc /ɪz/ khi danh từ gốc tận cùng bằng âm /s/, /z/, /ʃ/, /tʃ/, /dʒ/ (boxes, buses). Từ tables chỉ thêm -s nên đọc /z/.
• th đọc /ð/ trong they, this, mother; đọc /θ/ trong thin, thirsty, bathroom.""")

g2 = group("LANGUAGE", "Bài 2. Tìm từ khác nhóm", "Chọn từ không cùng nhóm với các từ còn lại.", [
 odd("nurse|nɜːs|y tá", "engineer|ˌendʒɪˈnɪə(r)|kỹ sư", "uncle|ˈʌŋkl|chú, bác, cậu", "farmer|ˈfɑːmə(r)|nông dân", ans=2, topic="nghề nghiệp", why="đây là người trong gia đình"),
 odd("rice|raɪs|cơm, gạo", "milk|mɪlk|sữa", "bread|bred|bánh mì", "noodles|ˈnuːdlz|mì", ans=1, topic="đồ ăn", why="đây là đồ uống"),
 odd("ear|ɪə(r)|tai", "hand|hænd|bàn tay", "leg|leɡ|chân", "green|ɡriːn|màu xanh lá", ans=3, topic="bộ phận cơ thể", why="đây là màu sắc"),
 odd("winter|ˈwɪntə(r)|mùa đông", "cold|kəʊld|lạnh", "warm|wɔːm|ấm", "hot|hɒt|nóng", ans=0, topic="tính từ chỉ nhiệt độ", why="đây là danh từ chỉ mùa"),
 odd("city|ˈsɪti|thành phố", "town|taʊn|thị trấn", "river|ˈrɪvə(r)|dòng sông", "village|ˈvɪlɪdʒ|ngôi làng", ans=2, topic="nơi có người sinh sống", why="đây là cảnh vật thiên nhiên"),
], """Muốn tìm từ khác nhóm, hãy gọi tên nhóm của ba từ còn lại bằng một cụm ngắn: nghề nghiệp, đồ ăn, bộ phận cơ thể, nhiệt độ, nơi sinh sống.
Có khi điểm khác nằm ở từ loại: winter là danh từ, còn cold, warm, hot là tính từ.""")

B = "Từ vựng – Ngữ pháp"
g3 = group("LANGUAGE", "Bài 3. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành mỗi câu.", [
 m(B, "___ in the library, please!", ["Don't talk", "Not talk", "No talk", "Doesn't talk"], 0, "Câu mệnh lệnh phủ định: Don't + động từ nguyên mẫu.", "Yêu cầu không nói chuyện → Don't talk.", ["Thiếu trợ động từ do.", "No không đứng trước động từ nguyên mẫu trong câu mệnh lệnh.", "Câu mệnh lệnh không dùng doesn't."], "Xin đừng nói chuyện trong thư viện!", ["library|ˈlaɪbrəri|thư viện"]),
 m(B, "We have English ___: on Tuesdays and Fridays.", ["once a week", "one a week", "two time a week", "twice a week"], 3, "once a week: một lần một tuần; twice a week: hai lần một tuần.", "Có hai ngày Tuesdays and Fridays → twice a week.", ["once là một lần, nhưng câu có hai ngày.", "Không có cách nói one a week để chỉ số lần.", "Sai số ít; phải viết two times a week."], "Chúng tôi học tiếng Anh hai lần một tuần: vào thứ Ba và thứ Sáu.", ["twice a week|twaɪs ə wiːk|hai lần một tuần"]),
 m(B, "Which animal is ___, an elephant or a horse?", ["biggest", "bigger", "more big", "big than"], 1, "So sánh hai đối tượng: dùng so sánh hơn (adj-er).", "So sánh hai con vật → bigger (gấp đôi g).", ["So sánh nhất dùng cho ba đối tượng trở lên.", "big là tính từ ngắn, không dùng more.", "Thiếu -er và than không đứng ở đây."], "Con vật nào to hơn, voi hay ngựa?", ["elephant|ˈelɪfənt|con voi", "horse|hɔːs|con ngựa"], "Which animal is bigger, an elephant or a horse?"),
 m(B, "There aren't ___ buses in the evening, so we usually take a taxi.", ["a", "some", "many", "much"], 2, "many + danh từ đếm được số nhiều, hay dùng trong câu phủ định.", "buses là danh từ đếm được số nhiều → many.", ["a đi với danh từ số ít.", "some thường dùng trong câu khẳng định.", "much đi với danh từ không đếm được."], "Buổi tối không có nhiều xe buýt nên chúng tôi thường đi taxi.", ["taxi|ˈtæksi|xe taxi"]),
 m(B, "“How about going to the circus tonight?” – “___ a good idea.”", ["Let's", "That's", "I'm", "They're"], 1, "Đáp lại lời đề nghị: That's a good idea.", "That thay cho lời đề nghị vừa nêu → That's.", ["Let's đi với động từ, không đi với a good idea.", "I'm nói về bản thân người nói.", "They're là số nhiều, không hợp với a good idea."], "“Tối nay đi xem xiếc nhé?” – “Ý hay đấy.”", ["circus|ˈsɜːkəs|rạp xiếc"], "How about going to the circus tonight? That's a good idea."),
 m(B, "We wear shoes on our ___.", ["hands", "heads", "feet", "ears"], 2, "Từ vựng bộ phận cơ thể: foot (số ít) – feet (số nhiều).", "Giày đi ở chân → feet.", ["hands là bàn tay, đeo găng tay.", "heads là đầu, đội mũ.", "ears là tai."], "Chúng ta đi giày ở chân.", ["feet|fiːt|bàn chân (số nhiều)"]),
 m(B, "The traffic light is red. All cars ___ stop.", ["can't", "can", "mustn't", "must"], 3, "must + V: phải làm gì (bắt buộc).", "Đèn đỏ thì xe bắt buộc dừng → must.", ["can't là không thể, trái với luật.", "can chỉ khả năng, không phải bắt buộc.", "mustn't là không được phép, trái nghĩa."], "Đèn giao thông đang đỏ. Tất cả ô tô phải dừng lại.", ["traffic light|ˈtræfɪk laɪt|đèn giao thông"]),
 m(B, "“What is your favorite drink?” – “___”", ["I favorite lemonade.", "I like lemonade best.", "My favorite drink lemonade.", "Lemonade favorite me."], 1, "favorite (yêu thích nhất) = like … best.", "I like lemonade best đúng ngữ pháp và đúng ý hỏi.", ["favorite là tính từ, không làm động từ.", "Thiếu động từ is.", "favorite không phải động từ, sai trật tự."], "“Đồ uống yêu thích của bạn là gì?” – “Tôi thích nước chanh nhất.”", ["lemonade|ˌleməˈneɪd|nước chanh"], "What is your favorite drink? I like lemonade best."),
 m(B, "Nga ___ her teeth after every meal.", ["brushes", "brush", "brushing", "are brushing"], 0, "Hiện tại đơn: he/she/it + V-s/es; động từ tận cùng -sh thêm -es.", "Thói quen, chủ ngữ Nga số ít → brushes.", ["Thiếu -es.", "V-ing không đứng một mình làm động từ chính.", "are không đi với chủ ngữ số ít."], "Nga đánh răng sau mỗi bữa ăn.", ["brush one's teeth|brʌʃ wʌnz tiːθ|đánh răng", "meal|miːl|bữa ăn"]),
 m(B, "It takes me half ___ hour to finish my homework.", ["a", "an", "these", "many"], 1, "an đứng trước âm nguyên âm; hour có h câm, đọc /ˈaʊə(r)/.", "hour bắt đầu bằng âm /aʊ/ → half an hour.", ["a đứng trước âm phụ âm; h trong hour không đọc.", "these đi với danh từ số nhiều.", "many đi với danh từ số nhiều."], "Tôi mất nửa tiếng để làm xong bài tập.", ["half an hour|hɑːf ən ˈaʊə(r)|nửa tiếng"]),
 m(B, "Does your father go to work ___ motorbike?", ["on", "in", "by", "with"], 2, "by + phương tiện (không mạo từ).", "motorbike không có mạo từ → by.", ["on cần mạo từ: on a motorbike.", "in dùng với car, taxi khi có mạo từ.", "with không dùng để chỉ phương tiện đi lại."], "Bố bạn đi làm bằng xe máy phải không?", ["motorbike|ˈməʊtəbaɪk|xe máy"]),
 m(B, "My sister is very good ___ drawing.", ["for", "at", "on", "to"], 1, "good at + danh từ / V-ing: giỏi về.", "Cụm cố định good at.", ["good for là tốt cho.", "good không đi với on theo nghĩa này.", "good to là tốt với ai."], "Chị gái tôi vẽ rất giỏi.", ["good at|ɡʊd æt|giỏi về"]),
 m(B, "My brother likes fish, but I ___.", ["don't", "am not", "doesn't", "aren't"], 0, "Dùng trợ động từ để tránh lặp động từ: like → don't.", "Động từ thường like, chủ ngữ I, nghĩa trái ngược → don't.", ["Câu dùng động từ thường nên không dùng to be.", "doesn't đi với he, she, it.", "I không đi với aren't trong câu kể."], "Anh trai tôi thích cá nhưng tôi thì không.", ["fish|fɪʃ|cá"]),
 m(B, "My parents want me ___ harder.", ["studying", "study", "to studying", "to study"], 3, "want + somebody + to V: muốn ai làm gì.", "Sau want me dùng to study.", ["want somebody không đi với V-ing theo nghĩa này.", "Thiếu to.", "Sau to phải là động từ nguyên mẫu."], "Bố mẹ muốn tôi học chăm hơn.", ["study hard|ˈstʌdi hɑːd|học chăm"]),
 m(B, "Who ___ the plants every morning? – My grandpa.", ["water", "watering", "is water", "waters"], 3, "Who làm chủ ngữ: động từ chia số ít, không cần do/does.", "every morning → hiện tại đơn; Who đi với động từ số ít → waters.", ["Who làm chủ ngữ cần động từ thêm -s.", "Thiếu to be, và every morning không dùng tiếp diễn.", "is không đi với động từ nguyên mẫu."], "Ai tưới cây mỗi sáng? – Ông tôi.", ["water the plants|ˈwɔːtə ðə plɑːnts|tưới cây"], "Who waters the plants every morning? My grandpa."),
], """Kiến thức chính:
• Mệnh lệnh phủ định: Don't + V. • Số lần: once, twice a week. • So sánh hai vật: bigger than.
• must + V: bắt buộc. • like … best = favorite. • want somebody to V. • good at + V-ing.
• an hour (h câm). • Who làm chủ ngữ + động từ số ít: Who waters…?
• Tránh lặp động từ: likes … but I don't.""")

C = "Chia động từ"
g4 = group("LANGUAGE", "Bài 4. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "Where is Dad? – He is in the garage. He ___ the car now. (repair)", ["is repairing", "'s repairing"], "Hiện tại tiếp diễn: am/is/are + V-ing, dấu hiệu now.", "now và chủ ngữ He → is repairing.", "Bố đâu rồi? – Bố ở trong nhà xe. Bố đang sửa xe.", ["repair|rɪˈpeə(r)|sửa chữa", "garage|ˈɡærɑːʒ|nhà để xe"]),
 t(C, "___ your brother ___ to school on foot every day? (go) – Viết hai từ, cách nhau một dấu cách.", two("Does", "go"), "Câu hỏi hiện tại đơn: Does + chủ ngữ số ít + V nguyên mẫu?", "every day → hiện tại đơn; your brother số ít → Does … go.", "Em trai bạn đi bộ đến trường mỗi ngày à?", ["on foot|ɒn fʊt|đi bộ"], "Does your brother go to school on foot every day?"),
 t(C, "Don't make any noise! Grandma ___ in the next room. (rest)", ["is resting", "'s resting"], "Hiện tại tiếp diễn: việc đang diễn ra lúc nói.", "Lời nhắc giữ yên lặng cho biết bà đang nghỉ → is resting.", "Đừng làm ồn! Bà đang nghỉ ở phòng bên cạnh.", ["rest|rest|nghỉ ngơi", "noise|nɔɪz|tiếng ồn"]),
 t(C, "He ___ thirsty now, so he doesn't need any water. (not be)", ["isn't", "is not", "'s not"], "to be phủ định: he/she/it + isn't.", "Không cần nước nên không khát; chủ ngữ He → isn't.", "Bây giờ anh ấy không khát nên không cần nước.", ["thirsty|ˈθɜːsti|khát nước"]),
 t(C, "She ___ any ice cream today because she has a sore throat. (not want)", ["doesn't want", "does not want"], "Hiện tại đơn phủ định: he/she/it + doesn't + V.", "want là động từ chỉ mong muốn, không chia tiếp diễn → doesn't want.", "Hôm nay cô ấy không muốn ăn kem vì bị đau họng.", ["sore throat|sɔː θrəʊt|đau họng"]),
 t(C, "Listen! The birds ___ in the tree. (sing)", ["are singing", "'re singing"], "Hiện tại tiếp diễn: dấu hiệu Listen!", "The birds số nhiều → are singing.", "Nghe kìa! Những chú chim đang hót trên cây.", ["bird|bɜːd|con chim"], "Listen! The birds are singing in the tree."),
 t(C, "We ___ a picnic next Sunday. (have)", ["are going to have", "will have", "are having", "'re going to have", "'ll have", "'re having", "will be having"], "be going to + V: dự định tương lai, dấu hiệu next Sunday.", "next Sunday chỉ tương lai → are going to have.", "Chủ nhật tới chúng tôi sẽ đi dã ngoại.", ["picnic|ˈpɪknɪk|chuyến dã ngoại"]),
 t(C, "We are going to the zoo. Would you like ___ with us? (come)", "to come", "would like + to V.", "Sau Would you like dùng to come.", "Chúng tôi sắp đi sở thú. Bạn có muốn đi cùng không?", ["zoo|zuː|sở thú"]),
 t(C, "Drink this hot lemon tea and you ___ better soon. (feel)", ["will feel", "'ll feel", "are going to feel", "'re going to feel"], "Câu mệnh lệnh + and + S + will + V: làm việc này thì sẽ có kết quả kia.", "soon và ý kết quả trong tương lai → will feel.", "Hãy uống cốc trà chanh nóng này, bạn sẽ sớm thấy khỏe hơn.", ["lemon tea|ˈlemən tiː|trà chanh"], "Drink this hot lemon tea and you will feel better soon."),
 t(C, "My parents ___ usually at home on Sundays. (be)", "are", "to be hiện tại: chủ ngữ số nhiều + are.", "My parents số nhiều, usually chỉ thói quen → are.", "Bố mẹ tôi thường ở nhà vào Chủ nhật.", ["at home|ət həʊm|ở nhà"]),
], """Nhìn dấu hiệu để chọn thì:
• now, Listen!, Don't make any noise! → hiện tại tiếp diễn. • every day, usually → hiện tại đơn.
• next Sunday, soon → tương lai (be going to hoặc will).
Hai điểm cần nhớ thêm: want là động từ chỉ mong muốn nên không chia tiếp diễn (doesn't want); would like + to V.""")

D = "Cấu tạo từ"
g5 = group("LANGUAGE", "Bài 5. Cấu tạo từ", "Dùng dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(D, "Don't swim in this river. It is very ___. (danger)", "dangerous", "Danh từ + -ous → tính từ: danger → dangerous.", "Sau is very cần tính từ.", "Đừng bơi ở con sông này. Rất nguy hiểm.", ["dangerous|ˈdeɪndʒərəs|nguy hiểm"]),
 t(D, "Ha Long Bay is a ___ place to visit. (wonder)", "wonderful", "Danh từ + -ful → tính từ: wonder → wonderful.", "Trước danh từ place cần tính từ.", "Vịnh Hạ Long là một nơi tuyệt vời để tham quan.", ["wonderful|ˈwʌndəfl|tuyệt vời"]),
 t(D, "Lang Son is ___ for roast duck. (fame)", "famous", "fame (danh tiếng) → famous (nổi tiếng); be famous for: nổi tiếng về.", "Sau is và trước for cần tính từ → famous.", "Lạng Sơn nổi tiếng về món vịt quay.", ["famous for|ˈfeɪməs fɔː(r)|nổi tiếng về", "roast duck|rəʊst dʌk|vịt quay"]),
 t(D, "In autumn, the ___ on this tree turn yellow. (leaf)", "leaves", "Một số danh từ tận cùng -f đổi thành -ves: leaf → leaves.", "Động từ turn không có -s nên chủ ngữ số nhiều → leaves.", "Vào mùa thu, lá trên cây này chuyển sang màu vàng.", ["leaves|liːvz|những chiếc lá", "turn yellow|tɜːn ˈjeləʊ|chuyển vàng"]),
 t(D, "My uncle and aunt are factory ___. (work)", "workers", "V + -er → người làm việc đó; hai người nên thêm -s.", "Sau factory cần danh từ chỉ người, chủ ngữ là hai người → workers.", "Chú và dì tôi là công nhân nhà máy.", ["worker|ˈwɜːkə(r)|công nhân"]),
 t(D, "It is ___ today, so remember to wear a hat. (sun)", "sunny", "Danh từ chỉ thời tiết + -y → tính từ: sun → sunny (gấp đôi n).", "Sau It is cần tính từ tả thời tiết.", "Hôm nay trời nắng nên nhớ đội mũ.", ["sunny|ˈsʌni|có nắng"]),
 t(D, "Nam is only six, but he can wash his clothes by ___. (he)", "himself", "by + đại từ phản thân: tự mình. he → himself.", "Chủ ngữ he nên dùng himself.", "Nam mới sáu tuổi nhưng có thể tự giặt quần áo.", ["by himself|baɪ hɪmˈself|tự mình (cậu ấy)"]),
 t(D, "Please be ___! The floor is wet. (care)", "careful", "Danh từ + -ful → tính từ: care → careful (cẩn thận); careless là bất cẩn.", "Sàn ướt nên phải cẩn thận → careful, không phải careless.", "Hãy cẩn thận! Sàn nhà ướt đấy.", ["careful|ˈkeəfl|cẩn thận", "wet|wet|ướt"]),
 t(D, "Linh is a good ___ of English. (speak)", "speaker", "V + -er → người làm việc đó: speak → speaker.", "Sau a good cần danh từ chỉ người.", "Linh là người nói tiếng Anh giỏi.", ["speaker|ˈspiːkə(r)|người nói"]),
 t(D, "Her father is a ___. He helps to keep our streets safe. (police)", ["policeman", "police officer"], "police (lực lượng cảnh sát) → policeman / police officer (một cảnh sát).", "Sau a cần danh từ chỉ một người; bố là nam → policeman.", "Bố cô ấy là cảnh sát. Chú ấy giúp giữ an toàn cho đường phố của chúng tôi.", ["policeman|pəˈliːsmən|cảnh sát (nam)"]),
], """Các hậu tố trong bài:
• -ous: danger → dangerous; fame → famous. • -ful: wonder → wonderful; care → careful. • -y: sun → sunny. • -er: work → worker; speak → speaker.
Luôn đọc cả câu để chọn đúng nghĩa: “The floor is wet” cần careful, không phải careless; hai người thì dùng workers.
Đại từ phản thân: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.""")

g6 = group("LANGUAGE", "Bài 6. Tìm và sửa lỗi sai", "Mỗi câu có một lỗi sai. Tìm và viết lại phần đã sửa đúng.", [
 fix("Lan always does her homeworks after dinner.", "homeworks", "homework", "homework là danh từ không đếm được, không thêm -s.", "homeworks → homework.", "Lan luôn làm bài tập về nhà sau bữa tối.", "Lan always does her homework after dinner."),
 fix("They don't go to school in Sundays.", "in", "on", "on + ngày trong tuần.", "Sundays là ngày trong tuần → on.", "Họ không đi học vào Chủ nhật.", "They don't go to school on Sundays."),
 fix("Look! My father washes his car over there.", "washes", "is washing", "Look! là dấu hiệu của hiện tại tiếp diễn.", "Việc đang diễn ra → is washing.", "Nhìn kìa! Bố tôi đang rửa xe ở đằng kia.", "Look! My father is washing his car over there."),
 fix("Mr. Long has a car new.", "car new", "new car", "Tính từ đứng trước danh từ.", "new là tính từ nên đứng trước car.", "Ông Long có một chiếc ô tô mới.", "Mr. Long has a new car."),
 fix("She is waiting to her friend at the school gate.", "to", "for", "wait for + người: chờ ai.", "wait đi với for.", "Cô ấy đang đợi bạn ở cổng trường.", "She is waiting for her friend at the school gate."),
 fix("My sister never drink coffee in the evening.", "drink", "drinks", "Hiện tại đơn: he/she/it + V-s, dù có never đứng giữa.", "My sister số ít → drinks.", "Chị tôi không bao giờ uống cà phê vào buổi tối.", "My sister never drinks coffee in the evening."),
 fix("I'd like a bottle of milks, please.", "milks", "milk", "milk là danh từ không đếm được, không thêm -s.", "Chỉ đơn vị (bottle) mới có số nhiều; milks → milk.", "Cho tôi một chai sữa ạ.", "I'd like a bottle of milk, please.", more=[("I would like a bottle of milk", "I would like a bottle of milk, please.")]),
 fix("How many students does your class has?", "has", "have", "Sau does động từ ở dạng nguyên mẫu.", "Đã có does nên has → have.", "Lớp bạn có bao nhiêu học sinh?", "How many students does your class have?"),
 fix("What are you going to eating for lunch?", "eating", "eat", "be going to + V nguyên mẫu.", "Sau going to dùng eat.", "Bạn định ăn gì vào bữa trưa?", "What are you going to eat for lunch?", more=[("are you eating", "What are you eating for lunch?")]),
 fix("There is any water in the bottle, so you can have a drink.", "any", "some", "some thường dùng trong câu khẳng định; any thường dùng trong câu hỏi và câu phủ định.", "Câu khẳng định → some.", "Trong chai có một ít nước nên bạn có thể uống.", "There is some water in the bottle, so you can have a drink.", more=[("a little", "There is a little water in the bottle, so you can have a drink."), ("a lot of", "There is a lot of water in the bottle, so you can have a drink.")]),
], """Mười lỗi trong bài thuộc năm nhóm:
• Danh từ không đếm được không thêm -s: homework, milk. • Giới từ: on Sundays, wait for.
• Thì và cách chia: Look! → is washing; never drinks; does … have; going to eat.
• Trật tự: tính từ đứng trước danh từ (a new car). • some thường dùng trong câu khẳng định, any trong câu hỏi và phủ định.""")

G = "Đọc – Điền từ"
P7 = """It is seven o'clock on Saturday morning. Hoa and her father are at (1) ___ market near their house. They want to cook lunch (2) ___ Grandma because today is her birthday. Grandma (3) ___ fish very much, so Father buys a big fish. Hoa needs (4) ___ vegetables for the soup. She chooses cabbages and carrots because they (5) ___ very fresh. “How (6) ___ are the carrots?” she asks. “Fifteen thousand dong a kilo,” the seller says. Then they buy a (7) ___ of flowers.
At home, Hoa washes the vegetables and her father (8) ___ the fish. Everybody in the family (9) ___ happy at lunch. Grandma says, “This is the (10) ___ birthday lunch of my life!”"""
def q(n, sent, opts, ans, rule, why, wrong, vi):
    return m(G, f"Chỗ trống ({n}): {sent}", opts, ans, rule, why, wrong, vi, None, sent.replace("___", opts[ans]), skill="Reading")
g7 = group("READING", "Bài 7. Đọc và chọn từ điền vào chỗ trống", "Đọc đoạn văn và chọn phương án đúng cho mỗi chỗ trống.", [
 q(1, "Hoa and her father are at ___ market near their house.", ["the", "an", "these", "any"], 0, "the + danh từ đã xác định (chợ gần nhà họ).", "Cái chợ cụ thể gần nhà → the.", ["an đứng trước âm nguyên âm.", "these đi với danh từ số nhiều.", "any không hợp trong câu khẳng định này."], "Hoa và bố đang ở khu chợ gần nhà."),
 q(2, "They want to cook lunch ___ Grandma.", ["at", "of", "from", "for"], 3, "cook something for somebody: nấu món gì cho ai.", "Nấu bữa trưa cho bà → for.", ["at đi với nơi chốn hoặc giờ.", "of chỉ sở hữu.", "from chỉ nơi xuất phát."], "Họ muốn nấu bữa trưa cho bà."),
 q(3, "Grandma ___ fish very much.", ["like", "likes", "liking", "to like"], 1, "Hiện tại đơn: he/she/it + V-s.", "Grandma số ít → likes.", ["Thiếu -s.", "V-ing không đứng một mình làm động từ chính.", "to V không làm động từ chính."], "Bà rất thích cá."),
 q(4, "Hoa needs ___ vegetables for the soup.", ["a", "an", "some", "much"], 2, "some + danh từ số nhiều trong câu khẳng định.", "vegetables số nhiều → some.", ["a đi với danh từ số ít.", "an đi với danh từ số ít.", "much đi với danh từ không đếm được."], "Hoa cần một ít rau để nấu súp."),
 q(5, "She chooses cabbages and carrots because they ___ very fresh.", ["is", "have", "do", "are"], 3, "they + are + tính từ.", "they thay cho cabbages and carrots, sau là tính từ fresh → are.", ["is đi với chủ ngữ số ít.", "have không đi với tính từ fresh.", "do không đi với tính từ."], "Hoa chọn bắp cải và cà rốt vì chúng rất tươi."),
 q(6, "“How ___ are the carrots?” – “Fifteen thousand dong a kilo.”", ["much", "many", "often", "long"], 0, "How much: hỏi giá tiền.", "Câu trả lời là giá tiền → much.", ["How many hỏi số lượng, câu trả lời ở đây là giá.", "How often hỏi tần suất.", "How long hỏi độ dài, thời gian."], "“Cà rốt giá bao nhiêu ạ?” – “Mười lăm nghìn đồng một cân.”"),
 q(7, "Then they buy a ___ of flowers.", ["loaf", "tube", "bunch", "bar"], 2, "a bunch of flowers: một bó hoa.", "Hoa đi với bunch.", ["loaf đi với bread.", "tube đi với toothpaste.", "bar đi với soap, chocolate."], "Sau đó họ mua một bó hoa."),
 q(8, "Hoa washes the vegetables and her father ___ the fish.", ["cook", "cooks", "cooking", "to cook"], 1, "Hai vế nối bằng and dùng cùng thì.", "washes … and … cooks; her father số ít → cooks.", ["Thiếu -s.", "V-ing không đứng một mình làm động từ chính.", "to V không làm động từ chính."], "Hoa rửa rau còn bố nấu cá."),
 q(9, "Everybody in the family ___ happy at lunch.", ["is", "are", "have", "do"], 0, "everybody, everyone đi với động từ số ít.", "Everybody số ít, sau là tính từ happy → is.", ["are không đi với everybody.", "have không đi với tính từ happy.", "do không đi với tính từ."], "Mọi người trong gia đình đều vui trong bữa trưa."),
 q(10, "This is the ___ birthday lunch of my life!", ["good", "better", "best", "well"], 2, "So sánh nhất bất quy tắc: good → better → the best.", "Có the và of my life → best.", ["good không diễn tả ý nhất trong đời.", "better là so sánh hơn, cần than.", "well là trạng từ, không đứng trước danh từ."], "Đây là bữa trưa sinh nhật tuyệt nhất trong đời bà!"),
], """Đoạn văn kể Hoa và bố đi chợ, nấu bữa trưa sinh nhật cho bà.
Kiến thức cần nhớ: cook something for somebody; likes, cooks (chủ ngữ số ít); some + danh từ số nhiều; How much hỏi giá; a bunch of flowers; everybody + is; good → better → the best.""", P7,
"""Bây giờ là bảy giờ sáng thứ Bảy. Hoa và bố đang ở khu chợ gần nhà. Họ muốn nấu bữa trưa cho bà vì hôm nay là sinh nhật bà. Bà rất thích cá nên bố mua một con cá to. Hoa cần một ít rau để nấu súp. Hoa chọn bắp cải và cà rốt vì chúng rất tươi. “Cà rốt giá bao nhiêu ạ?”, Hoa hỏi. “Mười lăm nghìn đồng một cân”, người bán trả lời. Sau đó họ mua một bó hoa.
Về đến nhà, Hoa rửa rau còn bố nấu cá. Mọi người trong gia đình đều vui trong bữa trưa. Bà nói: “Đây là bữa trưa sinh nhật tuyệt nhất trong đời bà!”""")

P8 = """My name is Binh. I (1) ___ in a stilt house near a stream with my grandparents. It is (2) ___ old but beautiful house. My grandfather is seventy years (3) ___ and the house is older than him. There (4) ___ three bedrooms in the house, but there is only one kitchen. (5) ___ the evening, my grandmother tells us stories by the fire.
We have a dog. (6) ___ name is Vang. He is very friendly, so all my friends like (7) ___. My school is near my house. I don't have a bike, so I go to school (8) ___ foot.
My favorite place is the small balcony. The view (9) ___ the balcony is beautiful: I can see green hills and rice fields. Every morning, I sit there and listen (10) ___ the birds."""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(G, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")
g8 = group("READING", "Bài 8. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "I ___ in a stilt house near a stream with my grandparents.", ["live", "stay"], "live in + nơi ở.", "Nói về nơi ở, chủ ngữ I → live.", "Tôi sống trong một ngôi nhà sàn gần con suối cùng ông bà."),
 b(2, "It is ___ old but beautiful house.", "an", "an + từ bắt đầu bằng âm nguyên âm.", "old bắt đầu bằng âm nguyên âm → an.", "Đó là một ngôi nhà cũ nhưng đẹp."),
 b(3, "My grandfather is seventy years ___.", "old", "Số + years old: … tuổi.", "Cụm chỉ tuổi seventy years old.", "Ông tôi bảy mươi tuổi."),
 b(4, "There ___ three bedrooms in the house, but there is only one kitchen.", "are", "There are + danh từ số nhiều.", "three bedrooms số nhiều; vế sau dùng is nên vế này ở hiện tại → are.", "Trong nhà có ba phòng ngủ nhưng chỉ có một phòng bếp."),
 b(5, "___ the evening, my grandmother tells us stories by the fire.", ["In", "During"], "in the evening: vào buổi tối.", "Cụm chỉ buổi trong ngày dùng In.", "Buổi tối, bà kể chuyện cho chúng tôi nghe bên bếp lửa."),
 b(6, "We have a dog. ___ name is Vang.", ["His", "Its"], "Tính từ sở hữu đứng trước danh từ: his, her, its…", "Nói tên của con chó; câu sau gọi nó là He → His (hoặc Its).", "Nhà tôi có một con chó. Tên nó là Vàng."),
 b(7, "He is very friendly, so all my friends like ___.", ["him", "it"], "Sau động từ dùng đại từ tân ngữ: me, him, her, it, us, them.", "Thay cho con chó (He) → him.", "Nó rất thân thiện nên tất cả bạn tôi đều thích nó."),
 b(8, "I don't have a bike, so I go to school ___ foot.", "on", "on foot: đi bộ.", "Cụm cố định on foot.", "Tôi không có xe đạp nên tôi đi bộ đến trường."),
 b(9, "The view ___ the balcony is beautiful: I can see green hills and rice fields.", "from", "the view from + nơi đứng nhìn: cảnh nhìn từ đâu.", "Đứng ở ban công nhìn ra đồi và ruộng → from.", "Cảnh nhìn từ ban công rất đẹp: tôi có thể thấy đồi xanh và ruộng lúa."),
 b(10, "Every morning, I sit there and listen ___ the birds.", "to", "listen to: lắng nghe.", "listen luôn đi với to khi có tân ngữ.", "Mỗi sáng, tôi ngồi đó và nghe chim hót."),
], """Đoạn văn tả ngôi nhà sàn của Bình. Với dạng điền một từ, hãy xác định chỗ trống cần loại từ nào:
• Động từ: I live, There are. • Mạo từ: an old … house. • Giới từ: In the evening, on foot, the view from, listen to.
• Tính từ sở hữu đứng trước danh từ (His name); đại từ tân ngữ đứng sau động từ (like him).""", P8,
"""Tên tôi là Bình. Tôi sống trong một ngôi nhà sàn gần con suối cùng ông bà. Đó là một ngôi nhà cũ nhưng đẹp. Ông tôi bảy mươi tuổi và ngôi nhà còn nhiều tuổi hơn ông. Trong nhà có ba phòng ngủ nhưng chỉ có một phòng bếp. Buổi tối, bà kể chuyện cho chúng tôi nghe bên bếp lửa.
Nhà tôi có một con chó. Tên nó là Vàng. Nó rất thân thiện nên tất cả bạn tôi đều thích nó. Trường tôi ở gần nhà. Tôi không có xe đạp nên tôi đi bộ đến trường.
Chỗ tôi thích nhất là ban công nhỏ. Cảnh nhìn từ ban công rất đẹp: tôi có thể thấy đồi xanh và ruộng lúa. Mỗi sáng, tôi ngồi đó và nghe chim hót.""")

g9 = group("WRITING", "Bài 9. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("Minh's bike is new.", "Minh has", ["a new bike", "got a new bike"], "N's + noun + is + adj = S + has + a/an + adj + noun.", "Tính từ new đứng trước danh từ bike.", "Minh có một chiếc xe đạp mới.", "Minh has a new bike."),
 rewrite("Does your school have twenty classrooms?", "Are", ["there twenty classrooms in your school", "there 20 classrooms in your school", "there twenty classrooms at your school", "there 20 classrooms at your school"], "Does S have + N? = Are there + N + in S?", "twenty classrooms số nhiều → Are there….", "Trường bạn có hai mươi phòng học phải không?", "Are there twenty classrooms in your school?"),
 rewrite("Mai has a sister, Hoa.", "Mai is", ["Hoa's sister", "the sister of Hoa", "a sister of Hoa"], "Sở hữu cách: tên người + 's + danh từ.", "Mai có chị/em gái là Hoa nên Mai cũng là chị/em gái của Hoa.", "Mai là chị (em) gái của Hoa.", "Mai is Hoa's sister."),
 rewrite("No river in our country is longer than this river.", "This river is", ["the longest river in our country", "the longest in our country", "the longest one in our country", "longer than any other river in our country", "longer than all other rivers in our country", "longer than all the other rivers in our country"], "No + N + is + so sánh hơn = so sánh nhất.", "Không sông nào dài hơn nghĩa là sông này dài nhất.", "Con sông này dài nhất nước ta.", "This river is the longest river in our country."),
 rewrite("How many pens does he want?", "How many pens would", ["he like", "he like to have"], "want = would like.", "would đã đứng trước chủ ngữ, tiếp theo là he like.", "Cậu ấy muốn bao nhiêu cái bút?", "How many pens would he like?"),
 rewrite("Learning to swim is not difficult.", "It is", ["not difficult to learn to swim", "not difficult to learn how to swim", "easy to learn to swim", "easy to learn how to swim", "not hard to learn to swim", "not hard to learn how to swim", "easy to learn swimming", "not difficult to learn swimming"], "V-ing + is + adj = It is + adj + to V.", "Đổi Learning thành to learn; not difficult = easy.", "Học bơi không khó.", "It is not difficult to learn to swim."),
 rewrite("She sings beautifully.", "She is", ["a beautiful singer"], "V + trạng từ = be + a/an + tính từ + danh từ chỉ người.", "sings → singer; beautifully → beautiful.", "Cô ấy là một người hát hay.", "She is a beautiful singer."),
 rewrite("Why don't we play chess after dinner?", "How about", ["playing chess after dinner", "we play chess after dinner"], "Why don't we + V? = How about + V-ing?", "Sau How about dùng playing.", "Chơi cờ sau bữa tối nhé?", "How about playing chess after dinner?"),
 rewrite("How much are these shoes?", "What", ["is the price of these shoes", "'s the price of these shoes", "do these shoes cost", "is the cost of these shoes"], "How much is/are…? = What is the price of…?", "the price là danh từ số ít nên dùng is.", "Đôi giày này giá bao nhiêu?", "What is the price of these shoes?"),
 rewrite("It is always cold here in January.", "It is never", ["hot here in January", "warm here in January", "hot in January here", "warm in January here"], "always + adj = never + tính từ trái nghĩa.", "cold trái nghĩa với hot (hoặc warm).", "Ở đây tháng Một không bao giờ nóng.", "It is never hot here in January."),
], """Các mẫu viết lại câu trong bài:
• Minh's bike is new ↔ Minh has a new bike. • No … longer than ↔ the longest. • want ↔ would like.
• Learning to swim is … ↔ It is … to learn to swim. • sings beautifully ↔ a beautiful singer.
• Why don't we + V? ↔ How about + V-ing? • How much are…? ↔ What is the price of…? • always cold ↔ never hot.""")

g10 = group("WRITING", "Bài 10. Sắp xếp câu", "Sắp xếp các từ thành câu có nghĩa. Viết cả câu, dùng hết các từ đã cho, không thêm, không bớt. Dạng viết tắt (I'm, there're) vẫn được chấp nhận.", [
 order("many / behind / flowers / our / are / house / there (câu kể)", ["There are many flowers behind our house.", "Behind our house there are many flowers.", "Behind our house, there are many flowers."], "There are + danh từ số nhiều + nơi chốn.", "many đứng trước flowers; behind đứng trước our house.", "Có nhiều hoa phía sau nhà chúng tôi."),
 order("bookstores / there / your / any / near / are / school", ["Are there any bookstores near your school?"], "Are there any + danh từ số nhiều + nơi chốn?", "any cho biết đây là câu hỏi → Are đứng đầu.", "Có hiệu sách nào gần trường bạn không?"),
 order("nurse / hospital / aunt / a / big / my / is / a / in (câu kể)", ["My aunt is a nurse in a big hospital.", "My aunt's a nurse in a big hospital."], "S + is + a + nghề nghiệp + nơi làm việc.", "big là tính từ của hospital.", "Dì tôi là y tá ở một bệnh viện lớn."),
 order("students / Nam's / how / there / class / many / are / in", ["How many students are there in Nam's class?"], "How many + danh từ số nhiều + are there + nơi chốn?", "are đứng trước there trong câu hỏi.", "Lớp của Nam có bao nhiêu học sinh?"),
 order("swimming pool / summer / we / go / usually / the / to / in / the (câu kể)", ["We usually go to the swimming pool in the summer.", "In the summer, we usually go to the swimming pool.", "In the summer we usually go to the swimming pool.", "Usually we go to the swimming pool in the summer.", "Usually, we go to the swimming pool in the summer."], "Trạng từ tần suất đứng trước động từ thường.", "usually đứng trước go; in the summer ở cuối hoặc đầu câu.", "Chúng tôi thường đến bể bơi vào mùa hè."),
 order("brother / I / younger / my / am / than (câu kể)", ["I am younger than my brother."], "So sánh hơn: S + be + adj-er + than + …", "am đi với I nên I là chủ ngữ.", "Tôi ít tuổi hơn anh trai tôi."),
], """Tìm từ khóa để đoán mẫu câu: there + are → There are…; any → câu hỏi Are there any…?; how + many → How many … are there…?; than → so sánh hơn.
Tính từ và số lượng đứng trước danh từ (a big hospital, many flowers). Trạng từ usually đứng trước động từ go.""")

g11 = group("WRITING", "Bài 11. Viết câu theo gợi ý", "Dùng các từ gợi ý viết thành câu hoàn chỉnh. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("Hoa / go / supermarket / buy / vegetables / now.", ["Hoa is going to the supermarket to buy vegetables now.", "Hoa is going to the supermarket to buy some vegetables now.", "Hoa is going to a supermarket to buy vegetables now.", "Hoa is going to a supermarket to buy some vegetables now."], "now → hiện tại tiếp diễn; to V chỉ mục đích.", "go → is going; thêm to the trước supermarket, to trước buy.", "Bây giờ Hoa đang đi siêu thị để mua rau."),
 cues("I / not like / summer / because / it / be / very hot.", ["I don't like summer because it is very hot.", "I don't like the summer because it is very hot."], "Hiện tại đơn phủ định: I + don't + V; it is + tính từ.", "not like → don't like; be → is.", "Tôi không thích mùa hè vì trời rất nóng."),
 cues("My father / usually / get up / 5 o'clock.", ["My father usually gets up at 5 o'clock.", "My father usually gets up at five o'clock."], "Hiện tại đơn; at + giờ.", "My father số ít → gets up; thêm at trước giờ.", "Bố tôi thường dậy lúc 5 giờ."),
 cues("There / not be / any eggs / fridge.", ["There aren't any eggs in the fridge.", "There aren't any eggs in our fridge.", "There aren't any eggs in my fridge."], "There aren't any + danh từ số nhiều.", "eggs số nhiều → aren't; thêm in the trước fridge.", "Trong tủ lạnh không có quả trứng nào."),
 cues("She / would like / dozen eggs / and / kilo / beef.", ["She would like a dozen eggs and a kilo of beef.", "She'd like a dozen eggs and a kilo of beef.", "She would like one dozen eggs and one kilo of beef.", "She'd like one dozen eggs and one kilo of beef.", "She would like a dozen eggs and one kilo of beef.", "She'd like a dozen eggs and one kilo of beef.", "She would like one dozen eggs and a kilo of beef.", "She'd like one dozen eggs and a kilo of beef."], "a dozen + danh từ số nhiều (không có of); a kilo of + danh từ.", "Thêm a trước dozen và kilo, thêm of sau kilo.", "Cô ấy muốn mua một tá trứng và một cân thịt bò."),
], """Khi viết câu theo gợi ý, làm theo bốn bước:
1. Xem dấu hiệu thời gian để chọn thì (now → is going; usually → gets up).
2. Chia động từ theo chủ ngữ. 3. Thêm mạo từ và giới từ còn thiếu (to the supermarket, at 5 o'clock, in the fridge). 4. Kiểm tra đơn vị: a dozen eggs, a kilo of beef.""")

exam(3, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11])
