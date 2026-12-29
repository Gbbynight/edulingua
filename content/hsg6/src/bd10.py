from dsl import m, t, group, exam, rewrite, cues, fix, order, two

GT = "Giới từ"
g1 = group("LANGUAGE", "Bài 1. Giới từ", "Điền một giới từ thích hợp vào mỗi chỗ trống.", [
 t(GT, "My father usually goes to work ___ car, but today he is walking.", "by", "by + phương tiện: đi bằng gì.", "car là phương tiện, không có mạo từ → by.", "Bố tôi thường đi làm bằng ô tô, nhưng hôm nay bố đi bộ."),
 t(GT, "There is a big yard ___ front of our school.", "in", "in front of: ở phía trước.", "Cụm cố định in front of.", "Phía trước trường chúng tôi có một cái sân rộng.", ["yard|jɑːd|cái sân"]),
 t(GT, "Can I have a cup ___ hot chocolate, please?", "of", "a cup of + đồ uống: một tách.", "Từ chỉ vật đựng + of.", "Cho tôi một tách sô-cô-la nóng nhé?", ["chocolate|ˈtʃɒklət|sô-cô-la"]),
 t(GT, "What do you usually have ___ breakfast?", ["for", "at"], "have … for breakfast: ăn gì vào bữa sáng.", "Hỏi món ăn trong bữa → for (at breakfast: trong bữa sáng, cũng đúng).", "Bữa sáng bạn thường ăn gì?"),
 t(GT, "Look! The dog is jumping ___ the wall. Now it is on the other side.", "over", "over: qua phía trên, vượt qua.", "Con chó nhảy qua tường sang bên kia → over.", "Nhìn kìa! Con chó đang nhảy qua tường. Bây giờ nó ở phía bên kia.", ["jump over|ˈdʒʌmp əʊvə(r)|nhảy qua"]),
 t(GT, "My sister is writing an email ___ her pen pal in Japan.", "to", "write … to + người: viết cho ai.", "her pen pal là người nhận → to.", "Chị tôi đang viết thư điện tử cho bạn qua thư ở Nhật Bản.", ["pen pal|ˈpen pæl|bạn qua thư"]),
 t(GT, "My cousins live ___ Australia. They speak English every day.", "in", "in + tên nước.", "Australia là tên nước → in.", "Anh chị em họ của tôi sống ở Úc. Ngày nào họ cũng nói tiếng Anh."),
], """Các cụm giới từ cần nhớ trong bài:
• by + phương tiện (by car); on foot là trường hợp riêng. • in front of; a cup of; have … for breakfast.
• jump over: nhảy qua; write to somebody: viết cho ai; in + tên nước.""")

W = "Cấu tạo từ"
g2 = group("LANGUAGE", "Bài 2. Cấu tạo từ", "Cho dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(W, "My grandmother's house is the ___ in the village. It is one hundred years old. (old)", "oldest", "So sánh nhất: the + adj-est.", "Sau the, trong phạm vi in the village → oldest.", "Nhà bà tôi cổ nhất làng. Ngôi nhà đã một trăm tuổi.", ["village|ˈvɪlɪdʒ|làng"]),
 t(W, "There are two long ___ above the sink in our kitchen. (shelf)", "shelves", "Một số danh từ tận cùng -f đổi thành -ves: shelf → shelves.", "two + danh từ số nhiều → shelves.", "Trong bếp nhà tôi có hai cái kệ dài phía trên bồn rửa.", ["shelf|ʃelf|cái kệ", "sink|sɪŋk|bồn rửa"]),
 t(W, "Turn to page ten and do the ___ exercise. (nine)", "ninth", "Số thứ tự: nine → ninth (bỏ e).", "the + số thứ tự + danh từ → ninth.", "Hãy mở trang mười và làm bài tập thứ chín.", ["ninth|naɪnθ|thứ chín"]),
 t(W, "Nobody in my family gets up ___ than my mother. (early)", "earlier", "So sánh hơn: early → earlier (đổi y thành i).", "Có than → earlier.", "Trong nhà tôi không ai dậy sớm hơn mẹ.", ["earlier|ˈɜːliə(r)|sớm hơn"]),
 t(W, "Mai sings very ___. (beauty)", "beautifully", "beauty → beautiful → beautifully (trạng từ).", "Bổ nghĩa cho động từ sings cần trạng từ.", "Mai hát rất hay.", ["beautifully|ˈbjuːtɪfli|hay, đẹp (trạng từ)"]),
 t(W, "Miss Ha is an ___ teacher. She comes from Sydney. (Australia)", "Australian", "Tên nước → tính từ quốc tịch: Australia → Australian.", "Trước danh từ teacher cần tính từ → Australian.", "Cô Hà là giáo viên người Úc. Cô đến từ Sydney.", ["Australian|ɒˈstreɪliən|người Úc, thuộc nước Úc"]),
 t(W, "What is the ___ of this river? – About 200 kilometers. (long)", "length", "long (dài) → length (chiều dài).", "Sau the và trước of cần danh từ → length.", "Con sông này dài bao nhiêu? – Khoảng 200 ki-lô-mét.", ["length|leŋθ|chiều dài"]),
 t(W, "The film is very ___, so everyone is laughing. (fun)", "funny", "fun → funny: buồn cười.", "very + tính từ; mọi người đang cười → funny.", "Bộ phim rất buồn cười nên ai cũng đang cười.", ["funny|ˈfʌni|buồn cười", "laugh|lɑːf|cười"]),
], """Các cách biến đổi từ trong bài:
• So sánh: old → the oldest; early → earlier than. • Số nhiều: shelf → shelves.
• Số thứ tự: nine → ninth (bỏ e). • Danh từ: long → length. • Tính từ: Australia → Australian; fun → funny.
• Trạng từ: beautiful → beautifully, đứng sau động từ thường (sings beautifully).""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g3 = group("LANGUAGE", "Bài 3. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "Look! The plane ___. (take off)", ["is taking off", "'s taking off"], "Hiện tại tiếp diễn: dấu hiệu Look!", "The plane số ít → is taking off (take bỏ e).", "Nhìn kìa! Máy bay đang cất cánh.", ["take off|ˌteɪk ˈɒf|cất cánh"]),
 t(C, "Nga's mother ___ her to school at the moment. (drive)", ["is driving", "'s driving"], "Hiện tại tiếp diễn: dấu hiệu at the moment.", "Nga's mother số ít → is driving.", "Lúc này mẹ Nga đang lái xe đưa bạn ấy đến trường.", ["at the moment|æt ðə ˈməʊmənt|lúc này"]),
 t(C, "How ___ your brother ___ to the stadium every Sunday? (get)" + TW, two("does", "get"), "Câu hỏi hiện tại đơn: How + does + S số ít + V?", "every Sunday, your brother số ít → does … get.", "Mỗi Chủ nhật, anh trai bạn đến sân vận động bằng gì?", ["stadium|ˈsteɪdiəm|sân vận động"], "How does your brother get to the stadium every Sunday?"),
 t(C, "My uncle ___ at weekends because his office is closed. (not work)", ["doesn't work", "does not work"], "Phủ định hiện tại đơn: S số ít + doesn't + V.", "at weekends chỉ thói quen → doesn't work.", "Chú tôi không làm việc vào cuối tuần vì văn phòng đóng cửa.", ["office|ˈɒfɪs|văn phòng"]),
 t(C, "You mustn't ___ photos in this museum. (take)", "take", "mustn't + V nguyên mẫu.", "Sau mustn't động từ không đổi → take.", "Bạn không được chụp ảnh trong bảo tàng này.", ["museum|mjuˈziːəm|bảo tàng"]),
 t(C, "The Mekong River ___ through six countries. (run)", "runs", "Hiện tại đơn diễn tả sự thật.", "The Mekong River số ít → runs.", "Sông Mê Kông chảy qua sáu nước.", ["run through|ˈrʌn θruː|chảy qua"]),
 t(C, "Please ___ quiet! The baby is sleeping. (be)", "be", "Câu mệnh lệnh: V nguyên mẫu.", "Sau Please dùng nguyên mẫu → be.", "Xin hãy giữ yên lặng! Em bé đang ngủ.", ["quiet|ˈkwaɪət|yên lặng"]),
 t(C, "My brother enjoys ___ stories about space. (read)", "reading", "enjoy + V-ing: thích làm gì.", "Sau enjoys dùng V-ing → reading.", "Em trai tôi thích đọc truyện về vũ trụ.", ["space|speɪs|vũ trụ"]),
], """• Look!, at the moment → hiện tại tiếp diễn. • every Sunday, at weekends → hiện tại đơn.
• Sự thật luôn đúng cũng dùng hiện tại đơn: The Mekong River runs through six countries.
• Sau mustn't và trong câu mệnh lệnh dùng động từ nguyên mẫu; sau enjoy dùng V-ing.""")

G = "Đọc – Điền từ"
P4 = """Many families in the south of Viet Nam (1) ___ coconut trees near their houses. These trees are very tall, and they (2) ___ long green leaves. It is not easy (3) ___ a coconut tree, but some farmers can do it quickly. On hot days, people drink the juice of young coconuts because it is cool (4) ___ sweet. They (5) ___ use coconut milk to make cakes and soup.
The coconut tree is very useful. People use (6) ___ leaves to make roofs and hats. They make bowls and spoons (7) ___ the hard shells. A coconut tree (8) ___ fruit for many years.
(9) ___ you visit the Mekong Delta, you can see thousands of coconut trees. Don't forget to buy some coconut candy (10) ___ your friends!"""
def q(n, sent, opts, ans, rule, why, wrong, vi):
    return m(G, f"Chỗ trống ({n}): {sent}", opts, ans, rule, why, wrong, vi, None, sent.replace("___", opts[ans]), skill="Reading")
g4 = group("READING", "Bài 4. Đọc và chọn từ điền vào chỗ trống", "Đọc đoạn văn và chọn phương án đúng cho mỗi chỗ trống.", [
 q(1, "Many families in the south of Viet Nam ___ coconut trees near their houses.", ["grows", "growing", "grow", "to grow"], 2, "Hiện tại đơn: chủ ngữ số nhiều + V nguyên mẫu.", "Many families số nhiều → grow.", ["grows đi với chủ ngữ số ít.", "growing thiếu to be.", "to grow không làm động từ chính của câu."], "Nhiều gia đình ở miền Nam Việt Nam trồng dừa gần nhà."),
 q(2, "These trees are very tall, and they ___ long green leaves.", ["have", "has", "are", "is"], 0, "have + đặc điểm: có.", "they số nhiều → have.", ["has đi với chủ ngữ số ít.", "Cây không phải “là” lá; cần động từ chỉ “có”.", "is không đi với they."], "Những cây này rất cao và có lá xanh dài."),
 q(3, "It is not easy ___ a coconut tree, but some farmers can do it quickly.", ["climb", "climbs", "climbed", "to climb"], 3, "It is + adj + to V: làm gì thì thế nào.", "Sau It is not easy → to climb.", ["Thiếu to.", "climbs là động từ đã chia, không đứng sau tính từ easy.", "climbed là dạng quá khứ, không đứng sau tính từ easy."], "Trèo cây dừa không dễ, nhưng một số nông dân trèo rất nhanh."),
 q(4, "People drink the juice of young coconuts because it is cool ___ sweet.", ["or", "and", "but", "so"], 1, "and nối hai tính từ cùng chiều nghĩa.", "Mát và ngọt đều là lý do mọi người thích uống → and.", ["or chỉ sự lựa chọn.", "but nối hai ý trái ngược, mát và ngọt không trái ngược.", "so chỉ kết quả."], "Mọi người uống nước dừa non vì nó mát và ngọt."),
 q(5, "They ___ use coconut milk to make cakes and soup.", ["too", "either", "also", "yet"], 2, "also đứng trước động từ thường: cũng.", "Trước use → also.", ["too thường đứng cuối câu.", "either thường đứng cuối câu phủ định.", "yet thường dùng trong câu phủ định và câu hỏi."], "Họ cũng dùng nước cốt dừa để làm bánh và nấu canh."),
 q(6, "The coconut tree is very useful. People use ___ leaves to make roofs and hats.", ["its", "it", "it's", "his"], 0, "its + danh từ: của nó.", "Lá của cây dừa (it) → its.", ["it không đứng trước danh từ để chỉ sở hữu.", "it's = it is.", "his chỉ của một người nam."], "Cây dừa rất có ích. Người ta dùng lá của nó để lợp mái nhà và làm mũ."),
 q(7, "They make bowls and spoons ___ the hard shells.", ["at", "on", "to", "from"], 3, "make something from + nguyên liệu: làm từ.", "Gáo dừa là nguyên liệu → from.", ["at chỉ địa điểm, thời điểm.", "on chỉ vị trí bên trên.", "to chỉ hướng đến."], "Họ làm bát và thìa từ gáo dừa cứng."),
 q(8, "A coconut tree ___ fruit for many years.", ["give", "gives", "giving", "to give"], 1, "Hiện tại đơn: S số ít + V-s.", "A coconut tree số ít → gives.", ["give đi với chủ ngữ số nhiều.", "giving thiếu to be.", "to give không làm động từ chính của câu."], "Một cây dừa cho quả trong nhiều năm."),
 q(9, "___ you visit the Mekong Delta, you can see thousands of coconut trees.", ["Who", "What", "When", "Which"], 2, "When + mệnh đề: khi.", "Nối hai mệnh đề chỉ thời gian → When.", ["Who hỏi người.", "What hỏi vật.", "Which hỏi sự lựa chọn."], "Khi đến Đồng bằng sông Cửu Long, bạn có thể thấy hàng nghìn cây dừa."),
 q(10, "Don't forget to buy some coconut candy ___ your friends!", ["for", "in", "at", "of"], 0, "buy something for somebody: mua cho ai.", "your friends là người nhận → for.", ["in chỉ nơi chốn.", "at chỉ địa điểm, thời điểm.", "buy something of somebody không đúng cách dùng."], "Đừng quên mua kẹo dừa cho bạn bè nhé!"),
], """Bài đọc kể về cây dừa và công dụng của nó. Các điểm ngữ pháp:
• Many families / they (số nhiều) → grow, have; A coconut tree (số ít) → gives.
• It is (not) easy to V. • also đứng trước động từ thường. • its + danh từ, phân biệt với it's = it is.
• make … from: làm từ; buy … for: mua cho; When nối hai mệnh đề.""", P4,
"""Nhiều gia đình ở miền Nam Việt Nam trồng dừa gần nhà. Những cây này rất cao và có lá xanh dài. Trèo cây dừa không dễ, nhưng một số nông dân trèo rất nhanh. Những ngày nóng, mọi người uống nước dừa non vì nó mát và ngọt. Họ cũng dùng nước cốt dừa để làm bánh và nấu canh.
Cây dừa rất có ích. Người ta dùng lá của nó để lợp mái nhà và làm mũ. Họ làm bát và thìa từ gáo dừa cứng. Một cây dừa cho quả trong nhiều năm.
Khi đến Đồng bằng sông Cửu Long, bạn có thể thấy hàng nghìn cây dừa. Đừng quên mua kẹo dừa cho bạn bè nhé!""")

P5 = """(1) Linh has two pet, a cat and a dog. (2) The cat is white and she have blue eyes. (3) The dog, Lucky, is biger than the cat. (4) Linh feeds them two a day. (5) After school, she often plays with they in the garden. (6) Lucky enjoys run after a ball. (7) The cat doesn't likes playing outside. (8) On Sunday mornings, Linh goes to the park by Lucky."""
g5 = group("READING", "Bài 5. Tìm và sửa lỗi sai", "Đoạn văn sau có 8 lỗi sai, mỗi câu một lỗi. Tìm và viết lại từ hoặc cụm từ đã sửa đúng.", [
 fix("Linh has two pet, a cat and a dog.", "pet", "pets", "Số từ từ hai trở lên + danh từ số nhiều.", "two → pets.", "Linh có hai con vật nuôi, một con mèo và một con chó.", "Linh has two pets, a cat and a dog."),
 fix("The cat is white and she have blue eyes.", "have", "has", "she/he/it + has.", "she số ít → has.", "Con mèo màu trắng và có đôi mắt xanh.", "The cat is white and she has blue eyes."),
 fix("The dog, Lucky, is biger than the cat.", "biger", "bigger", "Tính từ ngắn tận cùng phụ âm – nguyên âm – phụ âm thường gấp đôi phụ âm cuối.", "big → bigger (gấp đôi g).", "Con chó Lucky to hơn con mèo.", "The dog, Lucky, is bigger than the cat."),
 fix("Linh feeds them two a day.", "two", ["twice", "two times"], "twice a day: hai lần một ngày.", "Chỉ số lần → twice.", "Linh cho chúng ăn hai lần một ngày.", "Linh feeds them twice a day."),
 fix("After school, she often plays with they in the garden.", "they", "them", "Sau giới từ dùng đại từ tân ngữ.", "with + them.", "Sau giờ học, bạn ấy thường chơi với chúng trong vườn.", "After school, she often plays with them in the garden."),
 fix("Lucky enjoys run after a ball.", "run", "running", "enjoy + V-ing.", "run → running (gấp đôi n).", "Lucky thích chạy đuổi theo bóng.", "Lucky enjoys running after a ball."),
 fix("The cat doesn't likes playing outside.", "likes", "like", "doesn't + V nguyên mẫu.", "Đã có doesn't nên động từ không thêm -s.", "Con mèo không thích chơi ngoài trời.", "The cat doesn't like playing outside."),
 fix("On Sunday mornings, Linh goes to the park by Lucky.", "by", "with", "with + người, con vật: cùng với; by + phương tiện.", "Lucky là con chó đi cùng, không phải phương tiện → with.", "Các sáng Chủ nhật, Linh đi công viên cùng Lucky.", "On Sunday mornings, Linh goes to the park with Lucky."),
], """Tám lỗi trong đoạn văn thuộc các nhóm:
• Số nhiều: two pets. • Hòa hợp chủ ngữ – động từ: she has; doesn't like.
• So sánh hơn: bigger (gấp đôi g). • Số lần: twice a day. • Đại từ sau giới từ: with them.
• enjoy + V-ing: enjoys running. • Giới từ: with + người, con vật; by + phương tiện.""", P5,
"""Linh có hai con vật nuôi, một con mèo và một con chó. Con mèo màu trắng và có đôi mắt xanh. Con chó Lucky to hơn con mèo. Linh cho chúng ăn hai lần một ngày. Sau giờ học, bạn ấy thường chơi với chúng trong vườn. Lucky thích chạy đuổi theo bóng. Con mèo không thích chơi ngoài trời. Các sáng Chủ nhật, Linh đi công viên cùng Lucky.""")

D = "Đọc – Điền từ"
P6 = """My cousin Vy is a student at a university in Da Nang. She shares a room (1) ___ two other girls. The room is (2) ___ the second floor of an old building. It isn't big, (3) ___ it has a large window and a balcony. Vy's university is near the building, so she goes there (4) ___ bike.
From Monday (5) ___ Friday, she has lessons in the morning. In the afternoon, she works in a bookshop (6) ___ three hours, from two to five. She likes the job because she can (7) ___ books when there aren't any customers. (8) ___ the weekend, she usually cooks dinner with her friends. They often listen (9) ___ music and talk about their families. Vy misses her parents, so she phones (10) ___ every evening."""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")
g6 = group("READING", "Bài 6. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "She shares a room ___ two other girls.", "with", "share something with somebody: dùng chung với ai.", "share đi với with.", "Chị ấy ở chung phòng với hai bạn nữ khác."),
 b(2, "The room is ___ the second floor of an old building.", "on", "on the + số thứ tự + floor.", "Nói tầng nhà dùng on.", "Căn phòng ở tầng hai của một tòa nhà cũ."),
 b(3, "It isn't big, ___ it has a large window and a balcony.", ["but", "yet", "though", "although"], "but nối hai ý trái ngược.", "Phòng không rộng nhưng có cửa sổ lớn và ban công → but.", "Phòng không rộng nhưng có một cửa sổ lớn và một ban công."),
 b(4, "Vy's university is near the building, so she goes there ___ bike.", "by", "by + phương tiện.", "bike là phương tiện, không có mạo từ → by.", "Trường đại học của Vy ở gần tòa nhà nên chị ấy đi xe đạp đến đó."),
 b(5, "From Monday ___ Friday, she has lessons in the morning.", ["to", "till", "until", "through"], "from … to …: từ … đến …", "Có From ở đầu → to.", "Từ thứ Hai đến thứ Sáu, chị ấy có tiết học buổi sáng."),
 b(6, "In the afternoon, she works in a bookshop ___ three hours, from two to five.", "for", "for + khoảng thời gian.", "three hours là khoảng thời gian → for.", "Buổi chiều, chị ấy làm ở hiệu sách ba tiếng, từ hai giờ đến năm giờ."),
 b(7, "She likes the job because she can ___ books when there aren't any customers.", "read", "can + V nguyên mẫu; read books: đọc sách.", "Khi không có khách thì có thể đọc sách → read.", "Chị ấy thích công việc này vì có thể đọc sách khi không có khách."),
 b(8, "___ the weekend, she usually cooks dinner with her friends.", ["At", "On", "During", "Over"], "at the weekend (Anh–Anh), on the weekend (Anh–Mỹ): vào cuối tuần.", "Trước the weekend dùng At hoặc On.", "Cuối tuần, chị ấy thường nấu bữa tối với các bạn."),
 b(9, "They often listen ___ music and talk about their families.", "to", "listen to: nghe.", "listen đi với to.", "Họ thường nghe nhạc và nói chuyện về gia đình."),
 b(10, "Vy misses her parents, so she phones ___ every evening.", ["them", "home"], "Sau động từ dùng đại từ tân ngữ.", "Thay cho her parents → them (cũng dùng được home: gọi điện về nhà).", "Vy nhớ bố mẹ nên tối nào chị ấy cũng gọi điện cho họ."),
], """Phần lớn chỗ trống là giới từ đi theo cụm: share … with, on the second floor, by bike, from … to …, for three hours, at the weekend, listen to.
Chỗ (3) cần từ nối: hai ý trái ngược → but. Chỗ (7): sau can dùng động từ nguyên mẫu. Chỗ (10): đại từ tân ngữ them thay cho her parents.""", P6,
"""Chị họ Vy của tôi là sinh viên một trường đại học ở Đà Nẵng. Chị ấy ở chung phòng với hai bạn nữ khác. Căn phòng ở tầng hai của một tòa nhà cũ. Phòng không rộng nhưng có một cửa sổ lớn và một ban công. Trường đại học của Vy ở gần tòa nhà nên chị ấy đi xe đạp đến đó.
Từ thứ Hai đến thứ Sáu, chị ấy có tiết học buổi sáng. Buổi chiều, chị ấy làm ở hiệu sách ba tiếng, từ hai giờ đến năm giờ. Chị ấy thích công việc này vì có thể đọc sách khi không có khách. Cuối tuần, chị ấy thường nấu bữa tối với các bạn. Họ thường nghe nhạc và nói chuyện về gia đình. Vy nhớ bố mẹ nên tối nào chị ấy cũng gọi điện cho họ.""")

g7 = group("WRITING", "Bài 7. Sắp xếp câu", "Sắp xếp các từ thành câu hoàn chỉnh. Câu có ghi (câu kể) thì viết câu kể.", [
 order("with / going / friends / camping / am / this / I / weekend / my (câu kể)", ["I am going camping with my friends this weekend.", "This weekend, I am going camping with my friends.", "This weekend I am going camping with my friends.", "I am going camping this weekend with my friends."], "am going + V-ing: sắp đi làm gì.", "going camping; with my friends; this weekend.", "Cuối tuần này tôi sẽ đi cắm trại với các bạn."),
 order("do / to / where / you / want / go / summer / this", ["Where do you want to go this summer?", "This summer, where do you want to go?", "This summer where do you want to go?"], "Where + do + S + want + to V?", "want to go; this summer đứng cuối.", "Mùa hè này bạn muốn đi đâu?"),
 order("often / television / father / after / my / watches / dinner (câu kể)", ["My father often watches television after dinner.", "After dinner, my father often watches television.", "After dinner my father often watches television.", "Often, my father watches television after dinner.", "Often my father watches television after dinner."], "S + often + V + tân ngữ + thời gian.", "often đứng trước watches; after dinner.", "Bố tôi thường xem ti vi sau bữa tối."),
 order("go / morning / Sunday / we / swimming / every (câu kể)", ["We go swimming every Sunday morning.", "Every Sunday morning, we go swimming.", "Every Sunday morning we go swimming."], "go + V-ing; every + thời gian.", "go swimming; every Sunday morning.", "Sáng Chủ nhật nào chúng tôi cũng đi bơi."),
 order("a / make / let's / and / fly / kite / it", ["Let's make a kite and fly it."], "Let's + V and V.", "it thay cho a kite nên đứng ở phần sau.", "Mình làm một chiếc diều rồi thả nhé."),
 order("than / more / this / that / one / expensive / shirt / is (câu kể)", ["This shirt is more expensive than that one.", "That shirt is more expensive than this one.", "This one is more expensive than that shirt.", "That one is more expensive than this shirt."], "S + is + more + tính từ dài + than + …", "one thay cho shirt để không lặp lại.", "Chiếc áo sơ mi này đắt hơn chiếc kia."),
], """Ghép thành cụm trước khi viết câu: go camping, want to go, watch television, every Sunday morning, more expensive than.
Đại từ thay thế: it (Let's make a kite and fly it), one (this shirt … that one) giúp không lặp lại danh từ.""")

g8 = group("WRITING", "Bài 8. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("Shall we eat out tonight?", "Let's", ["eat out tonight"], "Shall we + V? = Let's + V.", "Sau Let's dùng eat nguyên mẫu.", "Tối nay mình ăn ngoài nhé.", "Let's eat out tonight.", ["eat out|ˌiːt ˈaʊt|ăn ngoài, ăn tiệm"]),
 rewrite("No student in our school runs faster than Hung.", "Hung runs", ["the fastest in our school", "fastest in our school", "the fastest of the students in our school", "the fastest of all students in our school", "faster than all other students in our school", "the fastest of all the students in our school", "faster than any other student in our school", "faster than all the other students in our school", "faster than the other students in our school", "faster than every other student in our school"], "No … faster than X = X … the fastest.", "Đổi sang so sánh nhất của trạng từ: the fastest.", "Hùng chạy nhanh nhất trường tôi.", "Hung runs the fastest in our school."),
 rewrite("What is the length of this bridge?", "How long", ["is this bridge"], "What is the length of…? = How long is…?", "this bridge số ít → is.", "Cây cầu này dài bao nhiêu?", "How long is this bridge?", ["bridge|brɪdʒ|cây cầu"]),
 rewrite("Miss Lan always walks to her office.", "Miss Lan always goes", ["to her office on foot", "on foot to her office", "to the office on foot"], "walk to = go to … on foot.", "Sau goes thêm to her office on foot.", "Cô Lan luôn đi bộ đến văn phòng.", "Miss Lan always goes to her office on foot."),
 rewrite("The pen is 5,000 dong. The ruler is 8,000 dong.", "The pen is", ["cheaper than the ruler", "less expensive than the ruler", "not as expensive as the ruler", "not so expensive as the ruler", "3,000 dong cheaper than the ruler", "3000 dong cheaper than the ruler", "3.000 dong cheaper than the ruler"], "So sánh hơn: adj-er + than.", "5.000 < 8.000 nên bút rẻ hơn → cheaper than.", "Cái bút rẻ hơn cái thước kẻ.", "The pen is cheaper than the ruler."),
 rewrite("Is there a balcony in Mai's flat?", "Does", ["Mai's flat have a balcony", "Mai have a balcony in her flat"], "Is there + N + in X? = Does X have + N?", "Mai's flat số ít → Does … have.", "Căn hộ của Mai có ban công không?", "Does Mai's flat have a balcony?", ["balcony|ˈbælkəni|ban công"]),
], """Các cặp câu tương đương: Shall we + V? ↔ Let's + V; What is the length of ↔ How long is; walk ↔ go on foot; Is there … in X? ↔ Does X have …?; No student runs faster than Hung ↔ Hung runs the fastest.
Khi so sánh hai đồ vật, xem kỹ giá tiền để chọn cheaper hay more expensive.""")

g9 = group("WRITING", "Bài 9. Viết câu theo gợi ý", "Dùng các từ gợi ý viết thành câu hoàn chỉnh. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("My father / like / coffee, / but / my mother / not.", ["My father likes coffee, but my mother doesn't.", "My father likes coffee but my mother doesn't.", "My father likes coffee, but my mother does not.", "My father likes coffee but my mother does not.", "My father likes coffee, but my mother doesn't like it.", "My father likes coffee but my mother doesn't like it.", "My father likes coffee, but my mother doesn't like coffee.", "My father likes coffee but my mother doesn't like coffee."], "S số ít + V-s; doesn't thay cho cả cụm doesn't like coffee.", "like → likes; not → doesn't.", "Bố tôi thích cà phê nhưng mẹ tôi thì không."),
 cues("Nga and Mai / go / the post office / send / a letter / now.", ["Nga and Mai are going to the post office to send a letter now."], "Hiện tại tiếp diễn; to + V chỉ mục đích.", "now → are going; thêm to trước the post office và trước send.", "Bây giờ Nga và Mai đang đến bưu điện để gửi thư."),
 cues("Many animals / be / danger / because / people / cut down / forests.", ["Many animals are in danger because people are cutting down forests.", "Many animals are in danger because people cut down forests.", "Many animals are in danger because people are cutting down the forests.", "Many animals are in danger because people cut down the forests.", "Many animals are in danger because people are cutting forests down.", "Many animals are in danger because people cut forests down."], "in danger: gặp nguy hiểm; because + mệnh đề.", "be → are; thêm in trước danger.", "Nhiều loài động vật gặp nguy hiểm vì con người đang chặt phá rừng."),
 cues("There / be / some / apple, / but / there / not be / any / banana / the table.", ["There are some apples, but there aren't any bananas on the table.", "There are some apples but there aren't any bananas on the table."], "some trong câu khẳng định, any trong câu phủ định + danh từ số nhiều.", "apple → apples, banana → bananas; thêm on.", "Trên bàn có mấy quả táo nhưng không có quả chuối nào."),
 cues("She / would like / bar / chocolate / and / bottle / water.", ["She would like a bar of chocolate and a bottle of water."], "would like + a + từ chỉ lượng + of + danh từ.", "Thêm a … of vào cả hai cụm.", "Cô ấy muốn một thanh sô-cô-la và một chai nước."),
 cues("How long / it / take / you / get / school?", ["How long does it take you to get to school?", "How long will it take you to get to school?"], "How long does it take + người + to V?", "Mượn does; thêm to trước get và trước school.", "Bạn đến trường mất bao lâu?"),
], """Những từ hay bị thiếu khi viết câu từ gợi ý:
• to be: are in danger, are going. • giới từ: in danger, to the post office, on the table. • to + V chỉ mục đích: to send a letter.
• a … of: a bar of chocolate, a bottle of water. • trợ động từ does trong câu hỏi How long does it take …""")

exam(10, [g1, g2, g3, g4, g5, g6, g7, g8, g9])
