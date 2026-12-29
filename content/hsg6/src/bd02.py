from dsl import m, t, group, exam, ask, rewrite, fix, order, odd

g1 = group("LANGUAGE", "Bài 1. Tìm từ khác nhóm", "Chọn từ không cùng nhóm với các từ còn lại.", [
 odd("Monday|ˈmʌndeɪ|thứ Hai", "Sunday|ˈsʌndeɪ|Chủ nhật", "birthday|ˈbɜːθdeɪ|sinh nhật", "Tuesday|ˈtjuːzdeɪ|thứ Ba", ans=2, topic="các ngày trong tuần", why="đây là một dịp kỷ niệm, không phải thứ trong tuần"),
 odd("first|fɜːst|thứ nhất", "five|faɪv|số năm", "eleven|ɪˈlevn|số mười một", "forty|ˈfɔːti|số bốn mươi", ans=0, topic="số đếm", why="đây là số thứ tự"),
 odd("geography|dʒiˈɒɡrəfi|môn Địa lí", "music|ˈmjuːzɪk|môn Âm nhạc", "math|mæθ|môn Toán", "library|ˈlaɪbrəri|thư viện", ans=3, topic="các môn học", why="đây là một địa điểm"),
 odd("swim|swɪm|bơi", "tennis|ˈtenɪs|quần vợt", "listen|ˈlɪsn|nghe", "write|raɪt|viết", ans=1, topic="động từ chỉ hoạt động", why="đây là danh từ chỉ một môn thể thao"),
 odd("breakfast|ˈbrekfəst|bữa sáng", "lunch|lʌntʃ|bữa trưa", "kitchen|ˈkɪtʃɪn|nhà bếp", "dinner|ˈdɪnə(r)|bữa tối", ans=2, topic="các bữa ăn", why="đây là một phòng trong nhà"),
], """Cách làm dạng tìm từ khác nhóm: xác định nghĩa và từ loại của cả bốn từ, sau đó tìm điểm chung của ba từ.
Các điểm chung hay gặp: cùng chủ đề (môn học, bữa ăn, ngày trong tuần), cùng từ loại (động từ, danh từ), cùng kiểu số (số đếm: five, eleven; số thứ tự: first, second).
Không chọn theo cách viết giống nhau: birthday có đuôi -day nhưng không phải là một thứ trong tuần.""")

B = "Từ vựng – Ngữ pháp"
g2 = group("LANGUAGE", "Bài 2. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành mỗi câu.", [
 m(B, "___ subject do you like best, math or English?", ["Who", "Which", "How", "Where"], 1, "Which + danh từ: hỏi lựa chọn trong một số khả năng đã cho.", "Có hai khả năng math or English nên dùng Which.", ["Who hỏi người.", "How hỏi cách thức, không đứng trước danh từ subject.", "Where hỏi nơi chốn."], "Bạn thích môn nào nhất, Toán hay Tiếng Anh?", ["subject|ˈsʌbdʒɪkt|môn học"], "Which subject do you like best, math or English?"),
 m(B, "Dad is putting his boat and sails in the car because he's going ___ this weekend.", ["jogging", "camping", "sailing", "skating"], 2, "go + V-ing: go sailing (đi thuyền buồm).", "Có boat and sails (thuyền và buồm) nên chọn sailing.", ["jogging là chạy bộ, không cần thuyền.", "camping là cắm trại, cần lều (tent).", "skating là trượt băng hoặc trượt pa-tanh."], "Bố đang xếp thuyền và buồm lên xe vì cuối tuần này bố sẽ đi chơi thuyền buồm.", ["sail|seɪl|cánh buồm; đi thuyền buồm"]),
 m(B, "On windy days, my brother ___ his kite in the field.", ["flies", "plays", "goes", "does"], 0, "fly a kite: thả diều; he + flies (y → ies).", "Cụm cố định với kite là fly.", ["play đi với môn bóng hoặc trò chơi.", "goes không đi trực tiếp với his kite.", "do không đi với kite."], "Vào những ngày có gió, em trai tôi thả diều trên cánh đồng.", ["fly a kite|flaɪ ə kaɪt|thả diều", "field|fiːld|cánh đồng"]),
 m(B, "How ___ rice does your family eat every day?", ["many", "much", "any", "often"], 1, "How much + danh từ không đếm được.", "rice không đếm được nên dùng much.", ["many đi với danh từ đếm được số nhiều.", "any không ghép với How.", "How often hỏi tần suất, không đứng trước danh từ rice."], "Mỗi ngày gia đình bạn ăn bao nhiêu gạo?", ["rice|raɪs|gạo, cơm"]),
 m(B, "“Is this your umbrella?” – “Yes, ___.”", ["this is", "it's", "it is", "they are"], 2, "Trả lời ngắn khẳng định không viết tắt: Yes, it is.", "Hỏi Is this…? thì trả lời Yes, it is.", ["Trả lời dùng it thay cho this.", "Không viết tắt it's ở cuối câu trả lời ngắn Yes.", "they are là số nhiều, không hợp với câu hỏi Is this…?"], "“Đây có phải ô của bạn không?” – “Đúng rồi.”", ["umbrella|ʌmˈbrelə|cái ô"], "Is this your umbrella? Yes, it is."),
 m(B, "“Would you like some more soup?” – “No, ___. I'm full.”", ["I don't", "I'm not", "I like", "thanks"], 3, "Từ chối lời mời Would you like…? bằng No, thanks / No, thank you.", "Từ chối lịch sự một lời mời thì nói No, thanks.", ["Không dùng don't để trả lời Would you like…?", "I'm not không trả lời cho Would you…?", "I like mâu thuẫn với No."], "“Bạn dùng thêm súp nhé?” – “Không, cảm ơn. Tôi no rồi.”", ["soup|suːp|súp"], "Would you like some more soup? No, thanks. I'm full."),
 m(B, "There is very ___ milk left, so we need to buy some today.", ["little", "few", "a few", "many"], 0, "little + danh từ không đếm được: rất ít, gần như hết.", "milk không đếm được và phải mua thêm nên dùng little.", ["few đi với danh từ đếm được.", "a few đi với danh từ đếm được.", "many đi với danh từ đếm được số nhiều."], "Còn rất ít sữa nên hôm nay chúng ta cần mua thêm.", ["left|left|còn lại"]),
 m(B, "“___” – “Yes. I'd like two kilos of tomatoes, please.”", ["What do you do?", "How are you?", "Can I help you?", "What's the matter?"], 2, "Can I help you?: câu người bán hàng hỏi khách.", "Khách đáp muốn mua cà chua nên người bán hỏi Can I help you?", ["Câu này hỏi nghề nghiệp.", "Câu này hỏi sức khỏe, không trả lời bằng Yes.", "Câu này hỏi có chuyện gì không ổn."], "“Tôi có thể giúp gì cho bạn?” – “Có. Cho tôi hai cân cà chua.”", ["tomato|təˈmɑːtəʊ|cà chua"], "Can I help you? Yes. I'd like two kilos of tomatoes, please."),
 m(B, "Grandpa ___ drinks cold water. He doesn't like it at all.", ["always", "never", "isn't", "don't"], 1, "never: không bao giờ, đứng trước động từ thường.", "Ông không thích chút nào nên không bao giờ uống → never.", ["always (luôn luôn) trái nghĩa với câu sau.", "isn't không đứng trước động từ thường drinks.", "Grandpa số ít, không dùng don't; hơn nữa sau đó động từ phải nguyên mẫu."], "Ông không bao giờ uống nước lạnh. Ông không thích nó chút nào.", ["never|ˈnevə(r)|không bao giờ"]),
 m(B, "She walks to school every day, from Monday to Saturday. She ___ walks to school.", ["never", "seldom", "sometimes", "always"], 3, "always: luôn luôn (100%).", "Ngày đi học nào cũng đi bộ nên dùng always.", ["never là không bao giờ.", "seldom là hiếm khi.", "sometimes là thỉnh thoảng."], "Cô ấy đi bộ đến trường mỗi ngày, từ thứ Hai đến thứ Bảy. Cô ấy luôn đi bộ đến trường.", ["always|ˈɔːlweɪz|luôn luôn"]),
 m(B, "___ are you going to stay in Hue? – For three days.", ["How long", "How often", "How far", "How old"], 0, "How long: hỏi khoảng thời gian bao lâu.", "Trả lời For three days nên hỏi How long.", ["How often hỏi tần suất.", "How far hỏi khoảng cách.", "How old hỏi tuổi."], "Bạn định ở Huế bao lâu? – Ba ngày.", ["how long|haʊ lɒŋ|bao lâu"], "How long are you going to stay in Hue? For three days."),
 m(B, "Let's ___ a video about our school.", ["making", "to make", "makes", "make"], 3, "Let's + động từ nguyên mẫu không to.", "Sau Let's dùng make.", ["Let's không đi với V-ing.", "Let's không đi với to.", "makes là dạng chia theo ngôi."], "Chúng mình hãy làm một video về trường mình đi.", ["make a video|meɪk ə ˈvɪdiəʊ|làm video"]),
 m(B, "“Why don't we visit the museum tomorrow?” – “___”", ["At the museum.", "Great idea!", "You're welcome.", "Yes, we don't."], 1, "Why don't we…?: lời đề nghị, đáp lại bằng Great idea! / That's a good idea.", "Đây là lời rủ, không phải câu hỏi lý do, nên đáp Great idea!", ["Đây là câu trả lời về nơi chốn, không phải đáp lại lời rủ.", "You're welcome dùng để đáp lời cảm ơn.", "Yes không đi với don't."], "“Ngày mai chúng mình đi bảo tàng nhé?” – “Ý hay đấy!”", ["museum|mjuˈziːəm|bảo tàng"], "Why don't we visit the museum tomorrow? Great idea!"),
 m(B, "They are staying ___ a small hotel near the beach.", ["on", "to", "at", "of"], 2, "stay at/in + nơi ở: ở lại tại đâu.", "Trong các phương án chỉ có at đi với stay + khách sạn.", ["on không đi với hotel.", "to chỉ hướng di chuyển.", "of không dùng chỉ nơi ở."], "Họ đang ở tại một khách sạn nhỏ gần bãi biển.", ["hotel|həʊˈtel|khách sạn"]),
 m(B, "___ to join our English club?", ["What about", "Let's", "Why don't you", "Would you like"], 3, "Would you like + to V?: mời ai làm gì.", "Sau chỗ trống là to join nên chọn Would you like.", ["What about đi với V-ing.", "Let's đi với V nguyên mẫu và không có dấu hỏi.", "Why don't you đi với V nguyên mẫu không to."], "Bạn có muốn tham gia câu lạc bộ tiếng Anh của chúng tôi không?", ["join|dʒɔɪn|tham gia"]),
 m(B, "How ___ eggs do we need? – Ten. And we need ___ flour, too.", ["much / any", "many / some", "many / any", "much / some"], 1, "How many + danh từ đếm được số nhiều; some dùng trong câu khẳng định.", "eggs đếm được → many; câu khẳng định với flour → some.", ["much không đi với eggs; any không hợp câu khẳng định này.", "any thường dùng trong câu hỏi, phủ định.", "much không đi với eggs."], "Chúng ta cần bao nhiêu quả trứng? – Mười quả. Và chúng ta cũng cần một ít bột mì.", ["flour|ˈflaʊə(r)|bột mì"], "How many eggs do we need? Ten. And we need some flour, too."),
 m(B, "I can't play the piano, but my cousin ___.", ["has", "is", "can", "can't"], 2, "Dùng lại trợ động từ để tránh lặp: can't → can.", "but nối hai ý trái ngược: tôi không biết chơi nhưng anh họ biết → can.", ["has không thay cho can play.", "is không thay cho can play.", "but cần ý trái ngược; can't lại cùng ý với vế đầu."], "Tôi không biết chơi đàn piano nhưng anh họ tôi thì biết.", ["cousin|ˈkʌzn|anh, chị, em họ"]),
 m(B, "Hoa and her sister ___ lunch at home on Sundays.", ["have", "has", "is having", "does"], 0, "Chủ ngữ số nhiều + have.", "Hoa and her sister = they → have.", ["has dùng cho chủ ngữ số ít.", "is having sai ngôi và on Sundays chỉ thói quen.", "does không đi với lunch và dùng cho chủ ngữ số ít."], "Hoa và chị gái ăn trưa ở nhà vào các ngày Chủ nhật.", ["have lunch|hæv lʌntʃ|ăn trưa"]),
 m(B, "What time ___ the film start?", ["do", "is", "are", "does"], 3, "Câu hỏi hiện tại đơn, chủ ngữ số ít: does + S + V.", "the film số ít và có động từ start nên dùng does.", ["do dùng cho chủ ngữ số nhiều hoặc I, you.", "is không đi với động từ nguyên mẫu start.", "are không đi với động từ nguyên mẫu start."], "Bộ phim bắt đầu lúc mấy giờ?", ["film|fɪlm|bộ phim"]),
 m(B, "Listen! Someone ___ at the door.", ["knocks", "is knocking", "knocking", "are knocking"], 1, "Hiện tại tiếp diễn: dấu hiệu Listen!; someone đi với động từ số ít.", "Việc đang xảy ra, someone số ít → is knocking.", ["knocks là hiện tại đơn, không hợp với Listen!", "Thiếu động từ to be.", "someone là số ít, không dùng are."], "Nghe kìa! Có ai đó đang gõ cửa.", ["knock|nɒk|gõ (cửa)"]),
], """Điểm chính của bài:
• Từ hỏi: Which (chọn lựa), How long (bao lâu), How many + đếm được, How much + không đếm được.
• Lời mời và đề nghị: Would you like + to V?; Let's + V; Why don't we + V? Đáp lại: Great idea! / No, thanks.
• Lượng từ: little + danh từ không đếm được (rất ít); few + danh từ đếm được (rất ít); some trong câu khẳng định.
• Trạng từ tần suất: always – usually – often – sometimes – seldom – never, đứng trước động từ thường.
• Cụm từ: go sailing, fly a kite, have lunch, stay at a hotel.""")

C = "Chia động từ"
g3 = group("LANGUAGE", "Bài 3. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "My parents ___ a new house next year. (build)", ["are going to build", "will build", "are building", "will be building"], "be going to + V: dự định tương lai, dấu hiệu next year.", "My parents số nhiều → are going to build.", "Năm sau bố mẹ tôi sẽ xây một ngôi nhà mới.", ["build|bɪld|xây dựng"]),
 t(C, "Where is Minh? – He ___ the dishes in the kitchen. (wash)", ["is washing", "'s washing"], "Hiện tại tiếp diễn: việc đang diễn ra lúc nói.", "Hỏi Minh đang ở đâu, trả lời việc đang làm → is washing.", "Minh đâu rồi? – Bạn ấy đang rửa bát trong bếp.", ["wash the dishes|wɒʃ ðə ˈdɪʃɪz|rửa bát"]),
 t(C, "Your sister can ___ three languages. (speak)", "speak", "can + động từ nguyên mẫu không to.", "Sau can giữ nguyên speak.", "Chị bạn có thể nói ba thứ tiếng.", ["language|ˈlæŋɡwɪdʒ|ngôn ngữ"]),
 t(C, "The twins ___ very hungry now. (be)", "are", "to be: chủ ngữ số nhiều + are.", "The twins (cặp sinh đôi) là số nhiều → are.", "Bây giờ cặp sinh đôi rất đói.", ["twins|twɪnz|cặp sinh đôi"]),
 t(C, "I'm cold. I'd like ___ some hot tea. (drink)", "to drink", "would like + to V: muốn làm gì.", "Sau I'd like dùng to drink.", "Tôi lạnh. Tôi muốn uống một ít trà nóng.", ["would like|wʊd laɪk|muốn"]),
 t(C, "Tam ___ TV on weekdays because he has a lot of homework. (not watch)", ["doesn't watch", "does not watch"], "Hiện tại đơn, phủ định: he/she/it + doesn't + V.", "on weekdays chỉ thói quen, Tam số ít → doesn't watch.", "Tâm không xem TV vào các ngày trong tuần vì bạn ấy có nhiều bài tập.", ["weekday|ˈwiːkdeɪ|ngày trong tuần"]),
 t(C, "Tam ___ TV only on Saturday evenings. (watch)", "watches", "Động từ tận cùng -ch, -sh, -s, -x, -z, -o thêm -es.", "Thói quen, chủ ngữ Tam số ít → watches.", "Tâm chỉ xem TV vào các tối thứ Bảy.", ["only|ˈəʊnli|chỉ"]),
 t(C, "Be quiet! The baby ___. (sleep)", ["is sleeping", "'s sleeping"], "Hiện tại tiếp diễn: dấu hiệu Be quiet!", "Việc đang diễn ra lúc nói, chủ ngữ số ít → is sleeping.", "Trật tự nào! Em bé đang ngủ.", ["quiet|ˈkwaɪət|yên lặng"]),
 t(C, "There ___ any chairs in this room now. (not be)", ["aren't", "are not"], "There are + danh từ số nhiều; phủ định: There aren't any.", "chairs số nhiều → aren't.", "Bây giờ trong phòng này không có cái ghế nào.", ["chair|tʃeə(r)|cái ghế"]),
 t(C, "How often ___ your father ___ his car? (clean) – Viết hai từ, cách nhau một dấu cách.", ["does clean", "does, clean", "does / clean", "does/clean", "does … clean", "does ... clean"], "Câu hỏi hiện tại đơn: How often + does + S + V?", "your father số ít → does … clean.", "Bố bạn rửa xe bao lâu một lần?", ["clean|kliːn|lau, rửa"], "How often does your father clean his car?"),
], """Ngoài ba thì quen thuộc, bài này có hai cấu trúc cần nhớ:
• can + V nguyên mẫu (can speak). • would like + to V (would like to drink).
Quy tắc thêm -es: động từ tận cùng -ch, -sh, -s, -x, -z, -o (watch → watches, buzz → buzzes, go → goes).
Dấu hiệu của hiện tại tiếp diễn: Look!, Listen!, Be quiet!, now, at the moment.
There is/are chia theo danh từ đứng sau: There aren't any chairs.""")

D = "Giới từ"
g4 = group("LANGUAGE", "Bài 4. Giới từ", "Điền MỘT giới từ thích hợp vào chỗ trống.", [
 t(D, "My grandparents have a farm ___ the countryside.", "in", "in the countryside: ở nông thôn.", "Cụm cố định dùng in.", "Ông bà tôi có một trang trại ở nông thôn.", ["countryside|ˈkʌntrisaɪd|nông thôn"]),
 t(D, "Tom is standing ___ the big tree. The tree is between us, so I can only see his hat.", "behind", "behind: ở phía sau.", "Cái cây ở giữa và che gần hết Tom nên bạn ấy đứng sau cây → behind.", "Tom đang đứng sau cái cây to. Cái cây ở giữa chúng tôi nên tôi chỉ nhìn thấy cái mũ của bạn ấy.", ["behind|bɪˈhaɪnd|phía sau", "hat|hæt|cái mũ"]),
 t(D, "Please buy me a bunch ___ bananas.", "of", "Từ chỉ đơn vị + of: a bunch of, a kilo of.", "Sau a bunch dùng of.", "Làm ơn mua cho tôi một nải chuối.", ["a bunch of|ə bʌntʃ əv|một nải, chùm, bó"]),
 t(D, "The first lesson starts ___ exactly seven o'clock.", "at", "at + giờ.", "seven o'clock là giờ cụ thể → at.", "Tiết học đầu tiên bắt đầu đúng bảy giờ.", ["exactly|ɪɡˈzæktli|chính xác, đúng"]),
 t(D, "It's not far, so I often go there ___ foot.", "on", "on foot: đi bộ.", "Cụm cố định on foot.", "Chỗ đó không xa nên tôi thường đi bộ đến.", ["on foot|ɒn fʊt|đi bộ"]),
 t(D, "Teachers' Day in Viet Nam is ___ November.", "in", "in + tháng, mùa, năm.", "November là tháng → in.", "Ngày Nhà giáo Việt Nam vào tháng Mười một.", ["Teachers' Day|ˈtiːtʃəz deɪ|ngày Nhà giáo"]),
 t(D, "Linh's birthday party is ___ Sunday evening.", "on", "on + thứ, ngày, hoặc buổi của một ngày cụ thể.", "Có thứ Sunday nên dùng on, dù theo sau là evening.", "Tiệc sinh nhật của Linh vào tối Chủ nhật.", ["party|ˈpɑːti|bữa tiệc"]),
 t(D, "My brother is waiting ___ the bus at the bus stop.", "for", "wait for + người, vật: chờ đợi.", "Động từ wait đi với for.", "Em trai tôi đang đợi xe buýt ở trạm.", ["wait for|weɪt fɔː(r)|chờ đợi"]),
 t(D, "Look ___ this photo! It's very funny.", "at", "look at: nhìn vào.", "Mời ai đó nhìn vào bức ảnh → look at.", "Nhìn bức ảnh này xem! Buồn cười lắm.", ["photo|ˈfəʊtəʊ|bức ảnh", "funny|ˈfʌni|buồn cười"]),
 t(D, "My little sister often talks ___ her doll. She says “Hello!” to it every morning.", ["to", "with"], "talk to / talk with + người: nói chuyện với ai.", "Động từ talk đi với to hoặc with.", "Em gái nhỏ của tôi hay nói chuyện với búp bê. Sáng nào em cũng nói “Xin chào!” với nó.", ["doll|dɒl|búp bê"]),
], """Ghi nhớ giới từ thời gian: at + giờ; on + thứ, ngày, buổi của ngày cụ thể (on Sunday evening); in + tháng, mùa, năm (in November).
Giới từ đi kèm động từ: wait for, look at, talk to.
Cụm cố định: in the countryside, on foot, a bunch of.""")

E = "Cấu tạo từ"
g5 = group("LANGUAGE", "Bài 5. Cấu tạo từ", "Dùng dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(E, "Lang Son has many ___ mountains and caves. (beauty)", "beautiful", "Danh từ + -ful → tính từ: beauty → beautiful.", "Trước danh từ mountains cần tính từ.", "Lạng Sơn có nhiều núi và hang động đẹp.", ["beautiful|ˈbjuːtɪfl|đẹp", "cave|keɪv|hang động"]),
 t(E, "Mrs. Thu is a ___. She sells clothes in many cities. (business)", ["businesswoman", "businessperson"], "business → businessman (nam) / businesswoman (nữ).", "Chủ ngữ là Mrs. Thu (nữ) → businesswoman.", "Cô Thu là một nữ doanh nhân. Cô bán quần áo ở nhiều thành phố.", ["businesswoman|ˈbɪznəswʊmən|nữ doanh nhân"]),
 t(E, "There are twelve candles on the cake because it is Ba's ___ birthday. (twelve)", "twelfth", "Số thứ tự: twelve → twelfth (đổi ve thành f rồi thêm th).", "Sinh nhật lần thứ mười hai dùng số thứ tự → twelfth.", "Trên bánh có mười hai cây nến vì đây là sinh nhật lần thứ mười hai của Ba.", ["twelfth|twelfθ|thứ mười hai", "candle|ˈkændl|cây nến"]),
 t(E, "Phong likes ___ in the mountains. (climb)", ["climbing", "to climb"], "like + V-ing / to V: thích làm gì.", "Sau likes dùng climbing (hoặc to climb).", "Phong thích leo núi.", ["climb|klaɪm|leo, trèo"]),
 t(E, "Be careful! There are some ___ in the box. (knife)", "knives", "Một số danh từ tận cùng -fe đổi thành -ves: knife → knives, wife → wives. Có ngoại lệ: safe (két sắt) → safes.", "Có some và are nên cần số nhiều → knives.", "Cẩn thận nhé! Trong hộp có mấy con dao.", ["knives|naɪvz|những con dao"]),
], """Các dạng biến đổi trong bài:
• beauty → beautiful (danh từ → tính từ). • business → businesswoman (chỉ người, chọn theo giới tính trong câu).
• twelve → twelfth; cần nhớ thêm: five → fifth, nine → ninth, twenty → twentieth.
• knife → knives; tương tự: leaf → leaves, wife → wives. Chỉ một số danh từ đổi như vậy; ngoại lệ: safe → safes, roof → roofs. • like + V-ing.""")

g6 = group("LANGUAGE", "Bài 6. Tìm và sửa lỗi sai", "Mỗi câu có một lỗi sai. Tìm và viết lại phần đã sửa đúng.", [
 fix("My two cousins lives in Can Tho.", "lives", "live", "Chủ ngữ số nhiều + V nguyên mẫu (hiện tại đơn).", "My two cousins là số nhiều → live.", "Hai người anh em họ của tôi sống ở Cần Thơ.", "My two cousins live in Can Tho."),
 fix("Mrs. Ha teaches a lesson at the moment.", "teaches", "is teaching", "at the moment là dấu hiệu của hiện tại tiếp diễn.", "Việc đang diễn ra → is teaching.", "Lúc này cô Hà đang dạy học.", "Mrs. Ha is teaching a lesson at the moment."),
 fix("There aren't some pens in my bag.", "some", "any", "any dùng trong câu phủ định.", "aren't là phủ định nên some → any.", "Trong cặp tôi không có cái bút nào.", "There aren't any pens in my bag.", more=[("are no", "There are no pens in my bag.")]),
 fix("How many water do you drink every day?", "many", "much", "How much + danh từ không đếm được.", "water không đếm được → much.", "Mỗi ngày bạn uống bao nhiêu nước?", "How much water do you drink every day?", more=[("glasses of water", "How many glasses of water do you drink every day?"), ("bottles of water", "How many bottles of water do you drink every day?"), ("cups of water", "How many cups of water do you drink every day?"), ("litres of water", "How many litres of water do you drink every day?")]),
 fix("Would you like playing badminton with us this afternoon?", "playing", "to play", "Would you like + to V?", "Sau would like dùng to play.", "Bạn có muốn chơi cầu lông với chúng tôi chiều nay không?", "Would you like to play badminton with us this afternoon?"),
 fix("They visit their grandparents next Sunday.", "visit", ["are going to visit", "will visit", "are visiting", "will be visiting"], "next Sunday chỉ tương lai: am/is/are going to + V.", "Dự định tương lai → are going to visit.", "Chủ nhật tới họ sẽ đi thăm ông bà.", "They are going to visit their grandparents next Sunday."),
 fix("My mother makes always cakes on Sundays.", "makes always", "always makes", "Trạng từ tần suất đứng trước động từ thường.", "always phải đứng trước makes.", "Mẹ tôi luôn làm bánh vào Chủ nhật.", "My mother always makes cakes on Sundays."),
 fix("There are three child in the garden.", "child", "children", "Số nhiều bất quy tắc: child → children.", "three nên cần số nhiều children.", "Có ba đứa trẻ trong vườn.", "There are three children in the garden."),
 fix("Jane is more tall than her sister.", "more tall", "taller", "So sánh hơn với tính từ ngắn: adj-er + than.", "tall là tính từ ngắn → taller.", "Jane cao hơn em gái.", "Jane is taller than her sister."),
 fix("Mum is buying three kilo of potatoes at the market.", "kilo", ["kilos", "kilograms"], "Số từ hai trở lên + danh từ đơn vị số nhiều.", "three nên kilo → kilos.", "Mẹ đang mua ba cân khoai tây ở chợ.", "Mum is buying three kilos of potatoes at the market."),
], """Mười lỗi trong bài thuộc các nhóm hay gặp nhất:
• Chủ ngữ – động từ: My two cousins live. • Thì: at the moment → is teaching; next Sunday → are going to visit.
• Lượng từ: aren't any; How much water. • Cấu trúc: Would you like to play. • Vị trí trạng từ: always makes.
• Danh từ số nhiều: three children, three kilos. • So sánh: taller than, không dùng more tall.""")

F = "Điền từ vào thư"
P = """Dear Mr. Nam,
I am going to visit Sa Pa with my parents (1) ___ July 5th to July 8th. (2) ___ you have a room for three people for these days? How (3) ___ does the room cost for one night? We would like a room (4) ___ a view of the mountains. My mother doesn't eat meat, but she (5) ___ (eat) vegetables and fish. We are arriving (6) ___ bus at about ten o'clock in (7) ___ morning. Is there (8) ___ restaurant near your hotel?
We look forward (9) ___ hearing from you soon.
Best wishes,
Tran Thu (10) ___"""
P_FULL = ["I am going to visit Sa Pa with my parents from July 5th to July 8th.", "Do you have a room for three people for these days?", "How much does the room cost for one night?", "We would like a room with a view of the mountains.", "My mother doesn't eat meat, but she eats vegetables and fish.", "We are arriving by bus.", "We are arriving at about ten o'clock in the morning.", "Is there a restaurant near your hotel?", "We look forward to hearing from you soon."]
P_GAP = ["I am going to visit Sa Pa with my parents ___ July 5th to July 8th.", "___ you have a room for three people for these days?", "How ___ does the room cost for one night?", "We would like a room ___ a view of the mountains.", "My mother doesn't eat meat, but she ___ vegetables and fish. (eat)", "We are arriving ___ bus at about ten o'clock.", "We are arriving at about ten o'clock in ___ morning.", "Is there ___ restaurant near your hotel?", "We look forward ___ hearing from you soon."]
P = P.replace("\nTran Thu (10) ___", "\nThu")
def c(n, acc, rule, why, vi):
    return t(F, f"Điền một từ vào chỗ trống ({n}) của lá thư:\n{P_GAP[n - 1]}", acc, rule, why, vi, None, P_FULL[n - 1], skill="Reading")
g7 = group("READING", "Bài 7. Điền từ vào lá thư", "Đọc lá thư và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 c(1, "from", "from … to …: từ … đến …", "Có to July 8th nên chỗ trống là from.", "Cháu sẽ đi thăm Sa Pa cùng bố mẹ từ ngày 5 đến ngày 8 tháng 7."),
 c(2, ["Do", "Would", "Will"], "Câu hỏi hiện tại đơn: Do + you + V?", "Chủ ngữ you và động từ have nên dùng Do.", "Chú có phòng cho ba người vào những ngày này không ạ?"),
 c(3, "much", "How much: hỏi giá tiền.", "Hỏi giá phòng một đêm → much.", "Giá phòng một đêm là bao nhiêu ạ?"),
 c(4, "with", "with: có, kèm theo đặc điểm gì.", "a room with a view: phòng có tầm nhìn.", "Gia đình cháu muốn một phòng nhìn ra núi."),
 c(5, "eats", "Hiện tại đơn: she + V-s.", "but nối ý trái ngược: không ăn thịt nhưng ăn rau và cá; she nên thêm -s.", "Mẹ cháu không ăn thịt nhưng mẹ ăn rau và cá."),
 c(6, "by", "by + phương tiện.", "Trước bus không có mạo từ → by.", "Gia đình cháu sẽ đến bằng xe buýt."),
 c(7, "the", "in the morning: vào buổi sáng.", "Cụm cố định cần the.", "Gia đình cháu đến vào khoảng mười giờ sáng."),
 c(8, ["a", "any"], "Is there a + danh từ số ít?", "restaurant số ít, bắt đầu bằng phụ âm → a.", "Có nhà hàng nào gần khách sạn của chú không ạ?"),
 c(9, "to", "look forward to + V-ing: mong chờ.", "Cụm cố định look forward to hearing from you.", "Gia đình cháu mong sớm nhận được thư của chú."),
], """Cách điền từ vào thư: đọc cả lá thư để nắm ý (đặt phòng khách sạn ở Sa Pa), sau đó xét từ đứng trước và sau mỗi chỗ trống.
Các cụm cần thuộc: from … to …; How much does … cost?; a room with a view; by bus; in the morning; look forward to + V-ing.
Câu look forward to hearing from you thường dùng để kết thư lịch sự.""", P,
"""Kính gửi chú Nam,
Cháu sẽ đi thăm Sa Pa cùng bố mẹ từ ngày 5 đến ngày 8 tháng 7. Chú có phòng cho ba người vào những ngày này không ạ? Giá phòng một đêm là bao nhiêu? Gia đình cháu muốn một phòng nhìn ra núi. Mẹ cháu không ăn thịt nhưng mẹ ăn rau và cá. Gia đình cháu sẽ đến bằng xe buýt vào khoảng mười giờ sáng. Có nhà hàng nào gần khách sạn của chú không ạ?
Gia đình cháu mong sớm nhận được thư của chú.
Thân ái,
Thu""")

g8 = group("WRITING", "Bài 8. Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối.", [
 ask("Nam goes to the library to borrow books.", "to borrow books", ["Why does Nam go to the library?", "Why does he go to the library?", "What does Nam go to the library for?", "What does he go to the library for?"], "Why: hỏi lý do, mục đích.", "to borrow books là mục đích → Why.", "Tại sao Nam đến thư viện?", "Nam đến thư viện để mượn sách."),
 ask("Mai plays volleyball with her classmates.", "her classmates", ["Who does Mai play volleyball with?", "Who does she play volleyball with?", "Whom does Mai play volleyball with?", "With whom does Mai play volleyball?", "With whom does she play volleyball?", "Whom does she play volleyball with?", "Who plays volleyball with Mai?", "Who plays volleyball with her?"], "Who … with?: hỏi cùng với ai.", "Phần gạch chân chỉ người, giữ with ở cuối câu.", "Mai chơi bóng chuyền với ai?", "Mai chơi bóng chuyền với các bạn cùng lớp."),
 ask("They go to the cinema twice a month.", "twice a month", ["How often do they go to the cinema?", "How many times a month do they go to the cinema?", "How many times do they go to the cinema a month?", "How many times do they go to the cinema every month?", "How many times do they go to the cinema per month?", "How many times do they go to the cinema each month?"], "How often: hỏi tần suất.", "twice a month là số lần → How often.", "Họ đi xem phim bao lâu một lần?", "Họ đi xem phim hai lần một tháng."),
 ask("I'd like some noodles.", "some noodles", ["What would you like?", "What would you like to eat?", "What would you like to have?", "What would you like to order?", "What do you want?", "What do you want to eat?"], "What would you like?: hỏi muốn gì.", "I'd like = I would like; đổi I → you và đảo would.", "Bạn muốn dùng gì?", "Tôi muốn một ít mì."),
 ask("He is going to stay in Da Lat for a week.", "for a week", ["How long is he going to stay in Da Lat?", "For how long is he going to stay in Da Lat?", "How long will he stay in Da Lat?", "For how long will he stay in Da Lat?", "How long is he staying in Da Lat?"], "How long: hỏi khoảng thời gian.", "for a week là khoảng thời gian → How long.", "Anh ấy sẽ ở Đà Lạt bao lâu?", "Anh ấy sẽ ở Đà Lạt một tuần."),
 ask("My sons go jogging every morning.", "go jogging", ["What do your sons do every morning?", "What do they do every morning?"], "What do + S + do?: hỏi hoạt động.", "go jogging là hoạt động; đổi my → your.", "Các con trai bác làm gì mỗi sáng?", "Các con trai tôi chạy bộ mỗi sáng."),
 ask("This tube of toothpaste is 25,000 dong.", "25,000 dong", ["How much is this tube of toothpaste?", "How much does this tube of toothpaste cost?", "What is the price of this tube of toothpaste?", "What does this tube of toothpaste cost?", "How much is that tube of toothpaste?"], "How much: hỏi giá tiền.", "Phần gạch chân là giá → How much is…?", "Tuýp kem đánh răng này giá bao nhiêu?", "Tuýp kem đánh răng này giá 25.000 đồng."),
 ask("The sky is blue today.", "blue", ["What color is the sky today?", "What colour is the sky today?", "What is the color of the sky today?"], "What color/colour: hỏi màu sắc.", "the sky số ít nên dùng is.", "Hôm nay bầu trời màu gì?", "Hôm nay trời xanh."),
 ask("Peter is going to work in Japan.", "in Japan", ["Where is Peter going to work?", "Where is he going to work?", "Which country is Peter going to work in?", "What country is Peter going to work in?", "Which country is he going to work in?", "What country is he going to work in?", "In which country is Peter going to work?", "In which country is he going to work?", "In what country is Peter going to work?", "In what country is he going to work?", "Where will Peter work?", "Where will he work?"], "Where: hỏi nơi chốn.", "in Japan là nơi chốn; đảo is lên trước Peter.", "Peter sẽ làm việc ở đâu?", "Peter sẽ làm việc ở Nhật Bản."),
 ask("They need three notebooks.", "three", ["How many notebooks do they need?"], "How many + danh từ số nhiều: hỏi số lượng.", "three là số lượng → How many notebooks.", "Họ cần bao nhiêu quyển vở?", "Họ cần ba quyển vở."),
], """Phân biệt các từ hỏi dễ nhầm:
• How often (bao lâu một lần – twice a month) khác How long (trong bao lâu – for a week).
• Why hỏi mục đích (to borrow books). • Who … with? hỏi người cùng làm, nhớ giữ with ở cuối.
• Hỏi hoạt động: What + do/does + S + do? • Khi trả lời có my, I thì câu hỏi đổi thành your, you.""")

H = "Sắp xếp hội thoại"
L = [("A", "Two kilos, please. How much are they?"), ("B", "They are sixty thousand dong. Anything else?"), ("C", "Good morning. Can I help you?"), ("D", "Yes, please. I'd like some mangoes."), ("E", "No, that's all. Here is the money."), ("F", "How many kilos would you like?"), ("G", "Thank you. Have a nice day!")]
S = "CDFABEG"
V = {"A": "Cho cháu hai cân ạ. Bao nhiêu tiền ạ?", "B": "Sáu mươi nghìn đồng. Cháu mua gì nữa không?", "C": "Chào cháu. Cô giúp gì được cho cháu?", "D": "Vâng ạ. Cháu muốn mua ít xoài.", "E": "Không ạ, thế thôi. Cháu gửi tiền ạ.", "F": "Cháu muốn mua mấy cân?", "G": "Cảm ơn cháu. Chúc cháu một ngày tốt lành!"}
ROLE = {"A": "lời khách nêu số lượng và hỏi giá", "B": "lời người bán báo giá", "C": "lời chào của người bán", "D": "lời khách nêu món muốn mua", "E": "lời khách trả tiền", "F": "câu người bán hỏi số lượng", "G": "lời cảm ơn và chúc của người bán"}
T = dict(L)
NO = {a: k for k, (a, _) in enumerate(L, 1)}  # câu thoại đánh số (1)–(7) để không lẫn với phương án A–D
W = {1: ("Người bán chào và hỏi khách trước.", "Can I help you? luôn mở đầu hội thoại mua bán."), 2: ("Khách trả lời cho Can I help you? và nêu món cần mua.", "Khách trả lời Yes, please và nói muốn mua xoài."), 3: ("Người bán hỏi số lượng.", "Sau khi biết khách mua xoài, người bán hỏi mấy cân."),
     4: ("Khách trả lời số lượng rồi hỏi giá.", "Two kilos trả lời cho How many kilos."), 5: ("Người bán báo giá, hỏi mua thêm.", "sixty thousand dong trả lời cho How much."), 6: ("Khách trả lời không mua thêm và trả tiền.", "No, that's all trả lời cho Anything else?"), 7: ("Người bán cảm ơn, chào khách.", "Lời cảm ơn và chúc kết thúc hội thoại.")}
g9 = group("READING", "Bài 9. Sắp xếp hội thoại", "Sắp xếp các câu (1)–(7) thành đoạn hội thoại hợp lí ở cửa hàng hoa quả. Mỗi câu hỏi: chọn câu đứng ở vị trí được hỏi.", [
 (lambda right, opts: m(H, f"Hội thoại ở cửa hàng hoa quả: câu nào đứng ở vị trí thứ {i}?", [f"({NO[x]}) {T[x]}" for x in opts], opts.index(right), W[i][0], W[i][1], [f"Đây là {ROLE[x]}, không hợp ở vị trí này." for x in opts if x != right], V[right], None, dict(L)[right], skill="Reading"))(S[i - 1], o)
 for i, o in [(1, ["A", "C", "G", "E"]), (2, ["B", "F", "E", "D"]), (3, ["F", "B", "A", "G"]), (4, ["D", "G", "A", "B"]), (5, ["E", "B", "F", "C"]), (6, ["G", "D", "C", "E"]), (7, ["G", "A", "D", "F"])]
], """Thứ tự đúng: (3) – (4) – (6) – (1) – (2) – (5) – (7).
Cách làm: tìm câu mở đầu (lời chào của người bán), rồi ghép từng cặp hỏi – đáp:
Can I help you? → Yes, please. | How many kilos? → Two kilos. | How much are they? → Sixty thousand dong. | Anything else? → No, that's all.
Câu cảm ơn và chúc luôn đứng cuối.""", "\n".join(f"({NO[a]}) {b}" for a, b in L), "\n".join(f"({NO[x]}) {V[x]}" for x in S))

exam(2, [g1, g2, g3, g4, g5, g6, g7, g8, g9])
