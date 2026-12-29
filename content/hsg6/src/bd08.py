from dsl import ph, odd, m, t, group, exam, ask, rewrite, cues, stress, two

g1 = group("LANGUAGE", "Bài 1. Tìm từ khác nhóm", "Chọn từ không cùng nhóm với các từ còn lại.", [
 odd("sofa|ˈsəʊfə|ghế sô-pha", "desk|desk|bàn học", "wardrobe|ˈwɔːdrəʊb|tủ quần áo", "ceiling|ˈsiːlɪŋ|trần nhà", ans=3, topic="đồ nội thất", why="đây là một phần của căn phòng, không phải đồ nội thất"),
 odd("orange|ˈɒrɪndʒ|quả cam", "cabbage|ˈkæbɪdʒ|bắp cải", "grape|ɡreɪp|quả nho", "pear|peə(r)|quả lê", ans=1, topic="hoa quả", why="đây là một loại rau"),
 odd("clock|klɒk|đồng hồ", "hour|ˈaʊə(r)|giờ", "minute|ˈmɪnɪt|phút", "second|ˈsekənd|giây", ans=0, topic="đơn vị thời gian", why="đây là đồ vật dùng để xem giờ"),
 odd("spring|sprɪŋ|mùa xuân", "autumn|ˈɔːtəm|mùa thu", "season|ˈsiːzn|mùa", "summer|ˈsʌmə(r)|mùa hè", ans=2, topic="tên các mùa trong năm", why="đây là từ gọi chung cho cả bốn mùa"),
 odd("arm|ɑːm|cánh tay", "glove|ɡlʌv|găng tay", "hand|hænd|bàn tay", "finger|ˈfɪŋɡə(r)|ngón tay", ans=1, topic="bộ phận cơ thể", why="đây là đồ mặc, đeo vào tay"),
], """Có hai kiểu “bẫy” trong bài này:
• Từ khác nhóm vẫn liên quan đến chủ đề: glove (găng tay) đi với hand nhưng không phải bộ phận cơ thể; clock đi với hour, minute nhưng là đồ vật.
• Từ khác nhóm là từ gọi chung: season (mùa) bao gồm spring, summer, autumn, winter.
Vì vậy hãy đặt tên nhóm thật chính xác trước khi chọn.""")

R = "Đọc hiểu"
P2 = """Nam and four of his friends are going to go camping in Ba Vi National Park this weekend. They are going to stay there for two nights. Nam is going to bring a big tent. Phong is going to bring a football because the boys want to play games. Lan likes taking photos, so she is going to bring her camera.
Hoa and Mai are going to buy the food: bread, eggs, fruit and ten bottles of water. They aren't going to buy any soft drinks because soft drinks are bad for their teeth. Nam's father is going to drive them to the park at seven o'clock on Saturday morning."""
def tf(sent, true, why, wrong, vi):
    return m(R, f"Đọc bài và cho biết câu sau đúng (True) hay sai (False):\n{sent}", ["True", "False"], 0 if true else 1, "Đối chiếu từng chi tiết của câu với bài đọc: người, số lượng, thời gian, phương tiện.", why, [wrong], vi, None, sent, skill="Reading")
g2 = group("READING", "Bài 2. Đọc và chọn đúng hoặc sai", "Đọc đoạn văn, sau đó chọn True (đúng) hoặc False (sai) cho mỗi câu.", [
 tf("There are five children in the camping group.", True, "Bài viết “Nam and four of his friends”: 1 + 4 = 5 bạn → True.", "Tính cả Nam thì nhóm có đúng năm bạn nên câu này không sai.", "Nhóm cắm trại có năm bạn. (Đúng)"),
 tf("They are going to stay in the park for one night.", False, "Bài viết “They are going to stay there for two nights” → False.", "Bài nói hai đêm, không phải một đêm.", "Các bạn sẽ ở lại công viên một đêm. (Sai: hai đêm)"),
 tf("Lan is going to bring a camera.", True, "Bài viết “she is going to bring her camera”, she là Lan → True.", "Chi tiết này có trong bài nên không sai.", "Lan sẽ mang máy ảnh. (Đúng)"),
 tf("Hoa and Mai are going to buy some soft drinks.", False, "Bài viết “They aren't going to buy any soft drinks” → False.", "Về đồ uống, hai bạn chỉ mua nước, không mua nước ngọt.", "Hoa và Mai sẽ mua nước ngọt. (Sai)"),
 tf("They are going to travel to the park by bus.", False, "Bài viết “Nam's father is going to drive them to the park”: bố Nam lái xe đưa đi → False.", "Bài không nhắc đến xe buýt; bố Nam lái xe đưa các bạn đi.", "Các bạn sẽ đến công viên bằng xe buýt. (Sai)"),
], """Cách làm bài True/False: gạch chân chi tiết quan trọng trong câu hỏi (five, one night, camera, soft drinks, by bus), rồi tìm chi tiết tương ứng trong bài.
Có khi phải suy luận: Nam and four of his friends = 5 bạn; Nam's father is going to drive them = đi bằng ô tô, không phải xe buýt.
Chú ý từ phủ định: aren't going to buy any soft drinks.""", P2,
"""Cuối tuần này Nam và bốn người bạn sẽ đi cắm trại ở Vườn quốc gia Ba Vì. Các bạn sẽ ở lại đó hai đêm. Nam sẽ mang một chiếc lều to. Phong sẽ mang bóng đá vì các bạn nam muốn chơi trò chơi. Lan thích chụp ảnh nên bạn ấy sẽ mang máy ảnh.
Hoa và Mai sẽ mua đồ ăn: bánh mì, trứng, hoa quả và mười chai nước. Hai bạn không mua nước ngọt vì nước ngọt có hại cho răng. Bố Nam sẽ lái xe đưa các bạn đến công viên lúc bảy giờ sáng thứ Bảy.""")

g3 = group("WRITING", "Bài 3. Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối.", [
 ask("My mother is making a cake in the kitchen.", "making a cake", ["What is your mother doing in the kitchen?", "What is she doing in the kitchen?", "What is your mom doing in the kitchen?", "What is your mum doing in the kitchen?"], "What + is + S + doing?: hỏi việc đang làm.", "making a cake là hoạt động → dùng doing; my → your.", "Mẹ bạn đang làm gì trong bếp?", "Mẹ tôi đang làm bánh trong bếp."),
 ask("I'd like two kilos of rice.", "two", ["How many kilos of rice would you like?", "How many kilos of rice do you want?", "How many kilos of rice do you need?"], "How many + danh từ đếm được số nhiều.", "two là số cân → How many kilos of rice.", "Bạn muốn mấy cân gạo?", "Tôi muốn hai cân gạo."),
 ask("Mr. Phong keeps his car behind the house.", "behind the house", ["Where does Mr. Phong keep his car?", "Where does he keep his car?"], "Where: hỏi nơi chốn.", "Cụm gạch chân là nơi chốn; mượn does, keep về nguyên mẫu.", "Ông Phong để ô tô ở đâu?", "Ông Phong để ô tô phía sau nhà."),
 ask("Nam never eats fish.", "Nam", ["Who never eats fish?"], "Who làm chủ ngữ: Who + động từ số ít, không cần do/does.", "Phần gạch chân là chủ ngữ chỉ người → Who.", "Ai không bao giờ ăn cá?", "Nam không bao giờ ăn cá."),
 ask("We have Math on Monday and Thursday.", "on Monday and Thursday", ["When do you have Math?", "What days do you have Math?", "Which days do you have Math?", "On what days do you have Math?", "On which days do you have Math?"], "When: hỏi thời gian.", "Phần gạch chân là các ngày → When; We → you.", "Khi nào các bạn có môn Toán?", "Chúng tôi có môn Toán vào thứ Hai và thứ Năm."),
 ask("My sister is ten years old.", "ten years old", ["How old is your sister?", "How old is she?"], "How old: hỏi tuổi.", "ten years old là tuổi; my → your.", "Em gái bạn mấy tuổi?", "Em gái tôi mười tuổi."),
 ask("Tuan always gets up at half past five.", "at half past five", [f"{w} does {s} {x}get up?" for w in ("What time", "When", "At what time") for s in ("Tuan", "he") for x in ("always ", "")], "What time: hỏi giờ.", "Mượn does, gets → get.", "Tuấn thức dậy lúc mấy giờ?", "Tuấn luôn thức dậy lúc năm rưỡi."),
 ask("My brother is in the garden.", "in the garden", ["Where is your brother?", "Where is he?"], "Where: hỏi nơi chốn.", "Câu có to be nên đảo is lên trước chủ ngữ.", "Anh trai bạn ở đâu?", "Anh trai tôi ở trong vườn."),
 ask("This bag is Lan's.", "Lan's", ["Whose bag is this?", "Whose is this bag?", "Who does this bag belong to?"], "Whose: hỏi của ai.", "Lan's là sở hữu → Whose.", "Cái túi này của ai?", "Cái túi này của Lan."),
 ask("They go to the park on foot.", "on foot", ["How do they go to the park?", "How do they get to the park?", "How do they travel to the park?"], "How: hỏi cách đi lại.", "on foot (đi bộ) là cách đi → How.", "Họ đến công viên bằng cách nào?", "Họ đi bộ đến công viên."),
], """Chọn từ hỏi theo phần gạch chân: hoạt động → What … doing; số lượng → How many; nơi chốn → Where; người làm chủ ngữ → Who; ngày → When; tuổi → How old; giờ → What time; sở hữu → Whose; cách đi → How.
Riêng Who làm chủ ngữ thì giữ nguyên trật tự câu kể: Who never eats fish? Các câu khác phải đảo to be hoặc would lên trước chủ ngữ, hoặc mượn do/does.""")

g4 = group("WRITING", "Bài 4. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("What time does the film start?", "When", ["does the film start"], "What time = When khi hỏi thời điểm.", "Giữ nguyên does the film start.", "Khi nào bộ phim bắt đầu?", "When does the film start?"),
 rewrite("Minh's favorite season is summer.", "Minh likes", ["summer best", "summer the best", "summer most", "summer the most", "the summer best", "the summer the best", "the summer most", "the summer the most"], "favorite + N = like + N + best.", "favorite → likes … best.", "Minh thích mùa hè nhất.", "Minh likes summer best."),
 rewrite("What is the price of this umbrella?", "How much", ["is this umbrella", "does this umbrella cost"], "What is the price of…? = How much is/are…?", "this umbrella số ít → is.", "Chiếc ô này giá bao nhiêu?", "How much is this umbrella?"),
 rewrite("This motorbike is blue.", "This is", ["a blue motorbike"], "This + N + is + adj = This is + a/an + adj + N.", "blue đứng trước motorbike, thêm a.", "Đây là một chiếc xe máy màu xanh.", "This is a blue motorbike."),
 rewrite("My house is near the school.", "My house is not", ["far from the school", "far away from the school", "a long way from the school"], "near = not far from.", "Câu mới có not nên dùng từ trái nghĩa far from.", "Nhà tôi không xa trường.", "My house is not far from the school."),
], """Các cặp viết lại câu trong bài: What time ↔ When; favorite season ↔ likes … best; the price of ↔ How much; This motorbike is blue ↔ This is a blue motorbike; near ↔ not far from.
Khi câu mới có not, hãy tìm từ trái nghĩa.""")

C = "Chia động từ"
g5 = group("LANGUAGE", "Bài 5. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "I ___ often at my grandparents' house at the weekend. (be)", ["am", "'m"], "to be hiện tại: I am.", "often chỉ thói quen, chủ ngữ I → am.", "Cuối tuần tôi thường ở nhà ông bà.", ["grandparents|ˈɡrænpeərənts|ông bà"]),
 t(C, "Where ___ the scissors? – They are on the desk. (be)", "are", "scissors (cái kéo) luôn ở dạng số nhiều → are.", "Trả lời They are nên câu hỏi dùng are.", "Cái kéo ở đâu? – Nó ở trên bàn.", ["scissors|ˈsɪzəz|cái kéo"]),
 t(C, "Listen! The teacher ___ your name. (call)", ["is calling", "'s calling"], "Hiện tại tiếp diễn: dấu hiệu Listen!", "The teacher số ít → is calling.", "Nghe kìa! Cô giáo đang gọi tên bạn.", ["call|kɔːl|gọi"]),
 t(C, "My sister ___ English for an hour every evening. (study)", "studies", "Động từ tận cùng phụ âm + y: đổi y thành ies.", "every evening, chủ ngữ số ít → studies.", "Tối nào chị tôi cũng học tiếng Anh một tiếng.", ["study|ˈstʌdi|học"]),
 t(C, "The children ___ kites in the field now. (fly)", ["are flying", "'re flying"], "Hiện tại tiếp diễn: dấu hiệu now.", "The children số nhiều → are flying.", "Bây giờ bọn trẻ đang thả diều trên cánh đồng.", ["fly a kite|flaɪ ə kaɪt|thả diều"]),
 t(C, "We ___ a film at the cinema tomorrow evening. (see)", ["are going to see", "will see", "are seeing", "'re going to see", "'ll see", "'re seeing", "will be seeing"], "be going to + V: dự định tương lai.", "tomorrow evening → are going to see.", "Tối mai chúng tôi sẽ xem phim ở rạp.", ["cinema|ˈsɪnəmə|rạp chiếu phim"]),
 t(C, "Where is Nam? – He is in the garden. He ___ a hole for the new tree. (dig)", ["is digging", "'s digging"], "Hiện tại tiếp diễn; dig gấp đôi g.", "Việc đang diễn ra → is digging.", "Nam đâu rồi? – Bạn ấy ở trong vườn. Bạn ấy đang đào hố để trồng cây mới.", ["dig|dɪɡ|đào", "hole|həʊl|cái hố"]),
 t(C, "What ___ your mother usually ___ at the weekend? (do) – Viết hai từ, cách nhau một dấu cách.", two("does", "do"), "Câu hỏi hiện tại đơn: What + does + S + V?", "usually, your mother số ít → does … do.", "Cuối tuần mẹ bạn thường làm gì?", ["usually|ˈjuːʒuəli|thường"], "What does your mother usually do at the weekend?"),
 t(C, "My pen pal ___ to me every month. (write)", "writes", "Hiện tại đơn: he/she/it + V-s.", "every month, My pen pal số ít → writes.", "Tháng nào bạn qua thư của tôi cũng viết thư cho tôi.", ["pen pal|ˈpen pæl|bạn qua thư"]),
 t(C, "It's late and the baby ___ to sleep now. (want)", "wants", "want chỉ mong muốn, không chia tiếp diễn dù có now.", "The baby số ít → wants.", "Muộn rồi, bây giờ em bé muốn ngủ.", ["late|leɪt|muộn"]),
], """Lưu ý trong bài:
• now, Listen! → hiện tại tiếp diễn, trừ động từ chỉ mong muốn, sở thích như want, like, need: The baby wants to sleep now.
• Quy tắc viết: study → studies; fly → flying; dig → digging (gấp đôi g).
• scissors, trousers, glasses (kính) luôn đi với động từ số nhiều. • usually, every + thời gian → hiện tại đơn.""")

P6 = """Kate lives in a small town in the north of England. In spring, it is often rainy, but there are a lot of flowers in her garden. Kate goes cycling with her father when the sun shines.
Summer is her favorite season because the days are long. She goes swimming in the lake and has ice cream every day. In autumn, the weather is cool and windy, so Kate flies her kite on the hill.
Winter is very cold there. It often snows in January. Kate wears a thick coat and makes snowmen with her brother."""
def sa(n, ques, acc, rule, why, vi, full):
    return t(R, f"Trả lời câu hỏi, dùng từ trong bài:\n{ques}", acc, rule, why, vi, None, f"{ques} {full}", skill="Reading")
g6 = group("READING", "Bài 6. Đọc và trả lời câu hỏi", "Đọc đoạn văn và trả lời câu hỏi bằng từ ngữ trong bài. Có thể trả lời ngắn gọn hoặc viết cả câu.", [
 sa(1, "What is the weather like in spring?", ["rainy", "often rainy", "It is rainy.", "It is often rainy.", "It is often rainy in spring.", "It is rainy in spring.", "The weather is rainy.", "The weather is often rainy.", "In spring, it is often rainy.", "In spring it is often rainy.", "The weather is rainy in spring.", "The weather is often rainy in spring.", "The weather in spring is rainy.", "The weather in spring is often rainy.", "In spring, the weather is rainy.", "In spring, the weather is often rainy.", "It often rains.", "It often rains in spring.", "In spring, it often rains.", "In spring the weather is rainy.", "In spring the weather is often rainy.", "In spring it often rains."], "What … like?: hỏi thời tiết; tìm cụm In spring.", "Bài viết “In spring, it is often rainy”.", "Thời tiết mùa xuân thế nào? – Trời thường mưa.", "It is often rainy."),
 sa(2, "Which season does Kate like best?", ["summer", "the summer", "She likes summer best.", "Kate likes summer best.", "She likes summer.", "Kate likes summer.", "She likes the summer best.", "It is summer.", "Summer is her favorite season.", "Her favorite season is summer.", "Kate's favorite season is summer.", "Summer is Kate's favorite season.", "She likes summer the best.", "Kate likes summer the best.", "She likes summer most.", "Kate likes summer most.", "She likes summer the most.", "Kate likes summer the most.", "Kate likes the summer best.", "The season Kate likes best is summer."], "like best = favorite.", "Bài viết “Summer is her favorite season”.", "Kate thích mùa nào nhất? – Mùa hè.", "She likes summer best."),
 sa(3, "Where does Kate go swimming?", ["in the lake", "the lake", "in a lake", "She goes swimming in the lake.", "Kate goes swimming in the lake.", "She goes swimming in a lake.", "at the lake", "She swims in the lake.", "Kate swims in the lake.", "Kate goes swimming in a lake.", "She goes swimming at the lake.", "Kate goes swimming at the lake."], "Where: hỏi nơi chốn.", "Bài viết “She goes swimming in the lake”.", "Kate đi bơi ở đâu? – Ở hồ.", "She goes swimming in the lake."),
 sa(4, "What does Kate do on the hill in autumn?", ["flies her kite", "fly her kite", "flies a kite", "fly a kite", "flies her kite on the hill", "fly her kite on the hill", "flies a kite on the hill", "fly a kite on the hill", "She flies her kite.", "She flies a kite.", "Kate flies her kite.", "Kate flies a kite.", "She flies her kite on the hill.", "Kate flies her kite on the hill.", "She flies a kite on the hill.", "Kate flies a kite on the hill.", "She flies kites.", "flying her kite", "flying a kite", "She flies her kite on the hill in autumn.", "She flies her kite in autumn.", "She flies a kite on the hill in autumn.", "She flies a kite in autumn.", "Kate flies her kite on the hill in autumn.", "Kate flies her kite in autumn.", "Kate flies a kite on the hill in autumn.", "Kate flies a kite in autumn.", "In autumn, she flies her kite.", "In autumn, Kate flies her kite.", "In autumn, she flies her kite on the hill.", "In autumn, Kate flies her kite on the hill.", "Kate flies kites.", "flies kites", "In autumn she flies her kite.", "In autumn Kate flies her kite.", "In autumn she flies her kite on the hill.", "In autumn Kate flies her kite on the hill."], "What does S do?: hỏi hoạt động.", "Bài viết “Kate flies her kite on the hill”.", "Mùa thu Kate làm gì trên đồi? – Bạn ấy thả diều.", "She flies her kite."),
 sa(5, "Who does Kate make snowmen with?", ["her brother", "with her brother", "She makes snowmen with her brother.", "Kate makes snowmen with her brother.", "She makes them with her brother.", "Kate makes them with her brother.", "It is her brother.", "She makes snowmen with her brother in winter.", "Kate makes snowmen with her brother in winter."], "Who … with?: hỏi cùng với ai.", "Bài viết “makes snowmen with her brother”.", "Kate đắp người tuyết với ai? – Với anh (em) trai.", "She makes snowmen with her brother."),
], """Bài đọc kể bốn mùa ở nơi Kate sống. Mỗi mùa có hai thông tin: thời tiết và hoạt động.
• spring: rainy, go cycling. • summer: long days, go swimming, have ice cream. • autumn: cool, windy, fly a kite. • winter: cold, snowy, make snowmen.
Khi trả lời cả câu, đổi chủ ngữ và chia động từ: What does Kate do? → She flies her kite.""", P6,
"""Kate sống ở một thị trấn nhỏ miền Bắc nước Anh. Mùa xuân trời thường mưa nhưng trong vườn nhà bạn ấy có rất nhiều hoa. Kate đi xe đạp với bố khi trời nắng.
Mùa hè là mùa bạn ấy thích nhất vì ngày dài. Bạn ấy đi bơi ở hồ và ngày nào cũng ăn kem. Mùa thu, thời tiết mát mẻ và có gió nên Kate thả diều trên đồi.
Mùa đông ở đó rất lạnh. Tháng Một thường có tuyết. Kate mặc áo khoác dày và đắp người tuyết với anh (em) trai.""")

g7 = group("WRITING", "Bài 7. Viết câu theo gợi ý", "Dùng các từ gợi ý viết thành câu hoàn chỉnh. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("They / often / go / the park / Sunday mornings.", ["They often go to the park on Sunday mornings."], "Hiện tại đơn; go to + nơi chốn; on + buổi của ngày cụ thể.", "Thêm to, on.", "Họ thường đến công viên vào các sáng Chủ nhật."),
 cues("What / the weather / like / Hue / today?", ["What is the weather like in Hue today?"], "What + is + the weather + like?", "Thêm is sau What, in trước Hue.", "Hôm nay thời tiết ở Huế thế nào?"),
 cues("When / it / be / hot, / I / often / go swimming.", ["When it is hot, I often go swimming.", "When it is hot I often go swimming."], "when + hiện tại đơn, hiện tại đơn: thói quen.", "be → is.", "Khi trời nóng, tôi thường đi bơi."),
 cues("Our class / go / visit / Hoa Lu / next Saturday.", ["Our class is going to visit Hoa Lu next Saturday.", "Our class are going to visit Hoa Lu next Saturday.", "Our class will go to visit Hoa Lu next Saturday.", "Our class will go and visit Hoa Lu next Saturday.", "Our class is going to go to visit Hoa Lu next Saturday.", "Our class is going to go and visit Hoa Lu next Saturday."], "next Saturday → be going to + V.", "go / visit → is going to visit.", "Thứ Bảy tới lớp chúng tôi sẽ đi thăm Hoa Lư."),
 cues("What time / the library / open / Saturdays?", ["What time does the library open on Saturdays?"], "What time + does + S số ít + V?: hỏi giờ; on + ngày.", "the library số ít → does; thêm on trước Saturdays.", "Các thứ Bảy thư viện mở cửa lúc mấy giờ?"),
 cues("How often / your brother / wash / his car?", ["How often does your brother wash his car?"], "How often + does + S số ít + V?: hỏi tần suất.", "your brother số ít → does; wash nguyên mẫu.", "Anh trai bạn rửa xe bao lâu một lần?"),
 cues("Lan / can / speak / three / language.", ["Lan can speak three languages.", "Lan can speak 3 languages."], "can + V nguyên mẫu; số từ + danh từ số nhiều.", "language → languages.", "Lan có thể nói ba thứ tiếng."),
 cues("My brother / like / play / computer games.", ["My brother likes playing computer games.", "My brother likes to play computer games."], "like + V-ing / to V.", "My brother số ít → likes; play → playing.", "Em trai tôi thích chơi trò chơi máy tính."),
], """Trước khi viết, xác định câu kể hay câu hỏi (có dấu ? và từ hỏi). Câu hỏi cần thêm is, do hoặc does: What is…?, What time does…?, How often does…?
Các chỗ hay quên: to (go to the park), giới từ thời gian (on Sunday mornings), -s của động từ (likes) và của danh từ số nhiều (three languages).""")

G = "Đọc – Điền từ"
P8 = """Dear Anna,
Thank you (1) ___ your letter. I'm (2) ___ Grade 6 at Le Loi School now. My school has (3) ___ lot of trees and a big playground. We have classes (4) ___ Monday to Friday. Our first class begins (5) ___ exactly a quarter past seven. My favorite subject (6) ___ English because our teacher is very funny. (7) ___ you like English, too?
After school, I often play badminton with (8) ___ best friend, Lan. She and I are very good (9) ___ it. Please write to (10) ___ soon and tell me about your school.
Love,
Vy"""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(G, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")
g8 = group("READING", "Bài 8. Điền một từ vào lá thư", "Đọc lá thư và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "Thank you ___ your letter.", "for", "thank somebody for something: cảm ơn ai về điều gì.", "Cụm cố định thank you for.", "Cảm ơn bạn về lá thư."),
 b(2, "I'm ___ Grade 6 at Le Loi School now.", "in", "be in Grade + số: học lớp mấy.", "Cụm chỉ khối lớp dùng in.", "Bây giờ mình học lớp 6 ở trường Lê Lợi."),
 b(3, "My school has ___ lot of trees and a big playground.", "a", "a lot of + danh từ: rất nhiều.", "Trước lot of cần a.", "Trường mình có rất nhiều cây và một sân chơi rộng."),
 b(4, "We have classes ___ Monday to Friday.", "from", "from … to …: từ … đến …", "Đã có to Friday → from.", "Chúng mình học từ thứ Hai đến thứ Sáu."),
 b(5, "Our first class begins ___ exactly a quarter past seven.", "at", "at + giờ.", "a quarter past seven là giờ cụ thể → at.", "Tiết đầu tiên bắt đầu đúng bảy giờ mười lăm."),
 b(6, "My favorite subject ___ English because our teacher is very funny.", "is", "Chủ ngữ số ít + is.", "My favorite subject số ít, thư viết ở hiện tại → is.", "Môn học mình thích nhất là Tiếng Anh vì cô giáo rất vui tính."),
 b(7, "___ you like English, too?", ["Do", "Don't"], "Câu hỏi hiện tại đơn: Do + you + V?", "Động từ thường like, chủ ngữ you → Do.", "Bạn cũng thích môn Tiếng Anh chứ?"),
 b(8, "I often play badminton with ___ best friend, Lan.", "my", "Tính từ sở hữu + danh từ.", "Vy nói về bạn thân của mình (I) → my.", "Mình thường chơi cầu lông với bạn thân của mình là Lan."),
 b(9, "She and I are very good ___ it.", "at", "good at: giỏi về.", "Cụm cố định good at.", "Bạn ấy và mình chơi rất giỏi."),
 b(10, "Please write to ___ soon and tell me about your school.", "me", "Sau giới từ dùng đại từ tân ngữ.", "Vy nhờ Anna viết thư cho mình → me.", "Hãy sớm viết thư cho mình và kể về trường của bạn nhé."),
], """Cụm từ cần thuộc để viết thư giới thiệu trường học: Thank you for your letter; I'm in Grade 6; My school has a lot of trees; We have classes from Monday to Friday; My favorite subject is …; I'm good at …; Please write to me soon.
Mở đầu thư bạn bè bằng Dear + tên, kết thúc bằng Love hoặc Best wishes.""", P8,
"""Anna thân mến,
Cảm ơn bạn về lá thư. Bây giờ mình học lớp 6 ở trường Lê Lợi. Trường mình có rất nhiều cây và một sân chơi rộng. Chúng mình học từ thứ Hai đến thứ Sáu. Tiết đầu tiên bắt đầu đúng bảy giờ mười lăm. Môn học mình thích nhất là Tiếng Anh vì cô giáo rất vui tính. Bạn cũng thích môn Tiếng Anh chứ?
Tan học, mình thường chơi cầu lông với bạn thân của mình là Lan. Bạn ấy và mình chơi rất giỏi. Hãy sớm viết thư cho mình và kể về trường của bạn nhé.
Thân mến,
Vy""")

A = "Phát âm"
g9 = group("LANGUAGE", "Bài 9. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(A, "bir**th**day|ˈbɜːθdeɪ|θ|sinh nhật", "**th**ank|θæŋk|θ|cảm ơn", "fa**th**er|ˈfɑːðə(r)|ð|bố", "too**th**|tuːθ|θ|răng", ans=2),
 ph(A, "live**s**|lɪvz|z|sống", "stop**s**|stɒps|s|dừng lại", "play**s**|pleɪz|z|chơi", "read**s**|riːdz|z|đọc", ans=1),
 ph(A, "yell**ow**|ˈjeləʊ|əʊ|màu vàng", "sn**ow**|snəʊ|əʊ|tuyết", "tomorr**ow**|təˈmɒrəʊ|əʊ|ngày mai", "cr**ow**d|kraʊd|aʊ|đám đông", ans=3),
 ph(A, "b**e**st|best|e|tốt nhất", "b**e**hind|bɪˈhaɪnd|ɪ|phía sau", "b**e**gin|bɪˈɡɪn|ɪ|bắt đầu", "b**e**fore|bɪˈfɔː(r)|ɪ|trước khi", ans=0),
 ph(A, "**s**ugar|ˈʃʊɡə(r)|ʃ|đường", "**s**ing|sɪŋ|s|hát", "**s**ix|sɪks|s|số sáu", "**s**oup|suːp|s|súp", ans=0),
 ph(A, "w**a**ter|ˈwɔːtə(r)|ɔː|nước", "t**a**lk|tɔːk|ɔː|nói chuyện", "w**a**ll|wɔːl|ɔː|bức tường", "w**a**tch|wɒtʃ|ɒ|xem; đồng hồ đeo tay", ans=3),
], """Quy tắc trong bài:
• th đọc /ð/ trong father, mother, this; đọc /θ/ trong birthday, thank, tooth.
• Đuôi -s đọc /s/ sau /p/, /t/, /k/, /f/, /θ/ (stops); đọc /z/ sau nguyên âm và các phụ âm như /v/, /d/, /n/, /m/, /ɡ/ (lives, plays, reads).
• ow đọc /əʊ/ (yellow, snow) hoặc /aʊ/ (crowd, town). • s ở đầu từ thường đọc /s/; sugar và sure đọc /ʃ/.
• a trong cụm -all, -alk thường đọc /ɔː/ (wall, talk); water cũng đọc /ɔː/, còn watch, want đọc /ɒ/.""")

g10 = group("LANGUAGE", "Bài 10. Trọng âm", "Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại.", [
 stress("kitchen|ˈkɪtʃɪn|1|nhà bếp", "July|dʒuˈlaɪ|2|tháng Bảy", "summer|ˈsʌmə(r)|1|mùa hè", "doctor|ˈdɒktə(r)|1|bác sĩ", ans=1),
 stress("hotel|həʊˈtel|2|khách sạn", "lemon|ˈlemən|1|quả chanh", "pencil|ˈpensl|1|bút chì", "market|ˈmɑːkɪt|1|chợ", ans=0),
 stress("hospital|ˈhɒspɪtl|1|bệnh viện", "holiday|ˈhɒlədeɪ|1|ngày nghỉ", "volunteer|ˌvɒlənˈtɪə(r)|3|tình nguyện viên", "difficult|ˈdɪfɪkəlt|1|khó", ans=2),
 stress("September|sepˈtembə(r)|2|tháng Chín", "tomato|təˈmɑːtəʊ|2|cà chua", "computer|kəmˈpjuːtə(r)|2|máy tính", "Saturday|ˈsætədeɪ|1|thứ Bảy", ans=3),
], """Gợi ý về trọng âm:
• Phần lớn danh từ và tính từ hai âm tiết nhấn âm tiết đầu (kitchen, market, lemon); một số từ phải học thuộc: hotel, July, idea.
• Từ tận cùng -eer thường nhấn chính đuôi đó: volunteer, engineer. • Các ngày trong tuần nhấn âm tiết đầu: Saturday, Monday.
• September, October, November, December nhấn âm tiết thứ hai.
Khi tra từ điển, dấu ˈ đứng ngay trước âm tiết mang trọng âm.""")

B = "Từ vựng – Ngữ pháp"
g11 = group("LANGUAGE", "Bài 11. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành mỗi câu.", [
 m(B, "“How often does he play tennis?” – “___”", ["At the club.", "Twice a week.", "Yes, he does.", "With his brother."], 1, "How often: hỏi tần suất.", "Twice a week (hai lần một tuần) là tần suất.", ["Đây là nơi chốn, trả lời cho Where.", "Yes, he does trả lời cho Does he…?", "Đây là người cùng chơi, trả lời cho Who … with."], "“Anh ấy chơi quần vợt bao lâu một lần?” – “Hai lần một tuần.”", ["twice|twaɪs|hai lần"], "How often does he play tennis? Twice a week."),
 m(B, "We are going to have a test ___ May 5th.", ["in", "at", "on", "to"], 2, "on + ngày cụ thể.", "May 5th là ngày cụ thể → on.", ["in đi với tháng, năm: in May.", "at đi với giờ.", "to không chỉ thời điểm."], "Chúng tôi sẽ có bài kiểm tra vào ngày 5 tháng Năm.", ["test|test|bài kiểm tra"]),
 m(B, "There is a lot of ___ here in July, so bring an umbrella.", ["rainy", "rain", "raining", "rains"], 1, "a lot of + danh từ.", "Sau a lot of cần danh từ không đếm được → rain.", ["rainy là tính từ.", "raining là dạng V-ing.", "rains là động từ chia ngôi."], "Tháng Bảy ở đây có nhiều mưa nên hãy mang ô.", ["rain|reɪn|mưa"]),
 m(B, "My friend Linh ___ eats meat. She only eats vegetables.", ["always", "doesn't", "isn't", "never"], 3, "never + động từ chia ngôi: không bao giờ.", "Chỉ ăn rau nên không bao giờ ăn thịt; eats có -s → never.", ["always trái nghĩa với câu sau.", "Sau doesn't phải là động từ nguyên mẫu eat.", "isn't không đi với eats."], "Bạn Linh của tôi không bao giờ ăn thịt. Bạn ấy chỉ ăn rau.", ["meat|miːt|thịt"]),
 m(B, "___ are you going to stay at the camp? – ___ two weeks.", ["How far / For", "How long / At", "How often / In", "How long / For"], 3, "How long: hỏi bao lâu; for + khoảng thời gian.", "two weeks là khoảng thời gian → How long / For.", ["How far hỏi khoảng cách.", "at đi với giờ, không đi với two weeks.", "How often hỏi tần suất."], "Bạn sẽ ở trại hè bao lâu? – Hai tuần.", ["for two weeks|fɔː tuː wiːks|trong hai tuần"], "How long are you going to stay at the camp? For two weeks."),
 m(B, "___ do they go to school? – By bus.", ["How", "When", "Why", "Who"], 0, "How: hỏi phương tiện.", "Trả lời By bus → How.", ["When hỏi thời gian.", "Why hỏi lý do.", "Who hỏi người."], "Họ đi học bằng gì? – Bằng xe buýt.", ["by bus|baɪ bʌs|bằng xe buýt"], "How do they go to school? By bus."),
 m(B, "“How are you today?” – “___”", ["I'm fine, thanks. And you?", "I'm eleven years old.", "I'm a student.", "I'm from Hue."], 0, "How are you?: hỏi thăm sức khỏe.", "I'm fine, thanks trả lời về sức khỏe.", ["Câu này trả lời How old are you?", "Câu này trả lời What do you do?", "Câu này trả lời Where are you from?"], "“Hôm nay bạn thế nào?” – “Mình khỏe, cảm ơn. Còn bạn?”", ["fine|faɪn|khỏe, ổn"], "How are you today? I'm fine, thanks. And you?"),
 m(B, "After running in the hot sun, we feel very ___ and need some water.", ["full", "cold", "thirsty", "noisy"], 2, "thirsty: khát nước.", "Cần uống nước vì khát → thirsty.", ["full là no.", "cold là lạnh, không hợp với trời nắng nóng.", "noisy là ồn ào."], "Sau khi chạy dưới trời nắng nóng, chúng tôi thấy rất khát và cần uống nước.", ["thirsty|ˈθɜːsti|khát nước"]),
 m(B, "In England, the weather often ___ quickly.", ["change", "changes", "changing", "to change"], 1, "Hiện tại đơn: danh từ không đếm được + V-s.", "the weather số ít, often → changes.", ["Thiếu -s.", "V-ing không đứng một mình làm động từ chính.", "to V không làm động từ chính."], "Ở nước Anh, thời tiết thường thay đổi nhanh.", ["change|tʃeɪndʒ|thay đổi"]),
 m(B, "Most people in Mexico speak ___.", ["Mexico", "Spain", "Spanish", "France"], 2, "speak + tên ngôn ngữ.", "Người Mexico nói tiếng Tây Ban Nha → Spanish.", ["Mexico là tên nước.", "Spain là tên nước Tây Ban Nha.", "France là tên nước Pháp."], "Phần lớn người dân ở Mexico nói tiếng Tây Ban Nha.", ["Spanish|ˈspænɪʃ|tiếng Tây Ban Nha"]),
 m(B, "What ___ this machine ___? – It cuts paper.", ["does / do", "do / do", "do / does", "does / does"], 0, "What + does + S số ít + do?", "this machine số ít → does; sau đó dùng do nguyên mẫu.", ["do không đi với chủ ngữ số ít.", "Đảo ngược vị trí của do và does.", "Sau trợ động từ does phải dùng động từ nguyên mẫu."], "Chiếc máy này dùng để làm gì? – Nó cắt giấy.", ["machine|məˈʃiːn|cái máy"], "What does this machine do? It cuts paper."),
 m(B, "I need a new pair of running shoes because I go ___ every morning.", ["sailing", "swimming", "fishing", "jogging"], 3, "go jogging: chạy bộ.", "running shoes (giày chạy) dùng để chạy bộ → jogging.", ["sailing là đi thuyền buồm.", "swimming là bơi, không cần giày.", "fishing là câu cá."], "Tôi cần một đôi giày chạy mới vì sáng nào tôi cũng chạy bộ.", ["a pair of|ə peə(r) əv|một đôi", "jogging|ˈdʒɒɡɪŋ|chạy bộ"]),
 m(B, "This exercise is ___ than that one.", ["difficulter", "more difficult", "most difficult", "difficult"], 1, "So sánh hơn với tính từ dài: more + adj + than.", "difficult là tính từ dài, có than → more difficult.", ["Tính từ dài không thêm -er.", "most dùng trong so sánh nhất.", "Thiếu more."], "Bài tập này khó hơn bài kia.", ["difficult|ˈdɪfɪkəlt|khó"]),
 m(B, "Please turn ___ the lights when you leave the room.", ["off", "at", "of", "with"], 0, "turn off: tắt; turn on: bật.", "Rời phòng thì tắt đèn → off.", ["Không có cụm turn at the lights.", "Viết sai: turn off có hai chữ f.", "Không có cụm turn with the lights."], "Hãy tắt đèn khi rời khỏi phòng.", ["turn off|tɜːn ɒf|tắt"]),
], """Kiến thức chính:
• Hỏi và trả lời: How often – Twice a week; How long – For two weeks; How – By bus; How are you? – I'm fine.
• Thời gian: on May 5th (ngày), in May (tháng), at six (giờ). • rain (danh từ) khác rainy (tính từ).
• never eats khác doesn't eat: sau never động từ vẫn chia ngôi, sau doesn't dùng nguyên mẫu.
• more difficult than (tính từ dài). • turn off the lights. • Ngôn ngữ: Spanish, French, English.""")

exam(8, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11])
