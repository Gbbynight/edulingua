import re
from dsl import ph, m, t, group, exam, rewrite

R = "Đọc hiểu"
P1 = """Omar and his wife, Sofia, have a small café near the beach in Da Nang. Omar is from Egypt, and Sofia comes from Spain. Omar makes the coffee, and Sofia makes the cakes. Omar says:
“People from many countries come to our café. I speak Arabic, English and a little Vietnamese. Sofia speaks Spanish and English. She doesn't speak Vietnamese, but she wants to learn it.
We open at seven in the morning. Many visitors have breakfast with us and then go swimming. In the afternoon, they come back for a cold drink and our famous orange cake. We close at six in the evening. We are often tired then, but we love our job because we like meeting new people.”"""
def tf(sent, true, why, wrong, vi):
    return m(R, f"Đọc bài và cho biết câu sau đúng (True) hay sai (False):\n{sent}", ["True", "False"], 0 if true else 1, "Đối chiếu từng chi tiết của câu với bài đọc: người, nơi chốn, giờ, hành động.", why, [wrong], vi, None, sent, skill="Reading")
g1 = group("READING", "Bài 1. Đọc và chọn đúng hoặc sai", "Đọc đoạn văn, sau đó chọn True (đúng) hoặc False (sai) cho mỗi câu.", [
 tf("Omar and Sofia are from the same country.", False, "Bài viết “Omar is from Egypt, and Sofia comes from Spain” → False.", "Hai người đến từ hai nước khác nhau.", "Omar và Sofia đến từ cùng một nước. (Sai: Ai Cập và Tây Ban Nha)"),
 tf("Sofia makes the cakes.", True, "Bài viết “Sofia makes the cakes” → True.", "Chi tiết này có trong bài nên không sai.", "Sofia làm bánh. (Đúng)"),
 tf("Both Omar and Sofia speak English.", True, "Omar nói “Arabic, English and a little Vietnamese”, Sofia nói “Spanish and English” → True.", "Cả hai danh sách ngôn ngữ đều có English.", "Cả Omar và Sofia đều nói tiếng Anh. (Đúng)"),
 tf("Sofia speaks Vietnamese very well.", False, "Bài viết “She doesn't speak Vietnamese” → False.", "Sofia chỉ muốn học tiếng Việt.", "Sofia nói tiếng Việt rất giỏi. (Sai: cô ấy chưa nói được)"),
 tf("The café opens at seven in the evening.", False, "Bài viết “We open at seven in the morning” → False.", "Quán mở cửa buổi sáng.", "Quán mở cửa lúc bảy giờ tối. (Sai: bảy giờ sáng)"),
 tf("The café is open for eleven hours a day.", True, "Từ 7 giờ sáng đến 6 giờ tối là 11 tiếng → True.", "Tính từ 7.00 đến 18.00 đúng là 11 tiếng.", "Mỗi ngày quán mở cửa mười một tiếng. (Đúng)"),
 tf("Visitors only come to the café in the morning.", False, "Bài viết “In the afternoon, they come back for a cold drink” → False.", "Khách còn quay lại vào buổi chiều.", "Khách chỉ đến quán vào buổi sáng. (Sai: chiều họ quay lại)"),
 tf("Omar and Sofia like their job.", True, "Bài viết “we love our job” → True.", "Hai người hay mệt nhưng vẫn yêu công việc.", "Omar và Sofia thích công việc của mình. (Đúng)"),
], """Có câu trả lời trực tiếp trong bài, có câu phải suy luận hoặc tính: mở cửa từ 7 giờ sáng đến 6 giờ tối = 11 tiếng.
Chú ý các từ dễ bẫy: same, both, only, very well, in the evening.""", P1,
"""Omar và vợ là Sofia có một quán cà phê nhỏ gần biển ở Đà Nẵng. Omar đến từ Ai Cập, còn Sofia đến từ Tây Ban Nha. Omar pha cà phê, Sofia làm bánh. Omar nói:
“Người từ nhiều nước đến quán chúng tôi. Tôi nói tiếng Ả Rập, tiếng Anh và một ít tiếng Việt. Sofia nói tiếng Tây Ban Nha và tiếng Anh. Cô ấy chưa nói được tiếng Việt nhưng muốn học.
Chúng tôi mở cửa lúc bảy giờ sáng. Nhiều khách ăn sáng ở quán rồi đi bơi. Buổi chiều, họ quay lại uống đồ lạnh và ăn bánh cam nổi tiếng của quán. Chúng tôi đóng cửa lúc sáu giờ tối. Lúc đó chúng tôi thường mệt, nhưng chúng tôi yêu công việc vì thích gặp gỡ người mới.”""")

D = "Đọc – Điền từ"
P2 = """Sport is an important part of life at my school. I (1) ___ in the school volleyball team. We (2) ___ three times a week after class. (3) ___ Saturdays, we often travel to other schools to play matches. Our parents and friends sometimes come with (4) ___ and shout very loudly!
After the match, the two teams often (5) ___ lunch together. We don't win (6) ___ match, but we always have fun. Some students from our school now play (7) ___ famous teams in big cities. I want to (8) ___ a good player like them."""
def q(n, sent, opts, ans, rule, why, wrong, vi):
    return m(D, f"Chỗ trống ({n}): {sent}", opts, ans, rule, why, wrong, vi, None, sent.replace("___", opts[ans]), skill="Reading")
g2 = group("READING", "Bài 2. Đọc và chọn từ điền vào chỗ trống", "Đọc đoạn văn về đội bóng chuyền của trường và chọn phương án đúng cho mỗi chỗ trống.", [
 q(1, "I ___ in the school volleyball team.", ["are", "is", "am", "be"], 2, "I + am.", "Chủ ngữ I → am.", ["are không đi với I.", "is không đi với I.", "be chưa chia theo chủ ngữ."], "Mình ở trong đội bóng chuyền của trường."),
 q(2, "We ___ three times a week after class.", ["practice", "practices", "practicing", "to practice"], 0, "Hiện tại đơn: S số nhiều + V nguyên mẫu.", "We, three times a week → practice.", ["practices đi với chủ ngữ số ít.", "practicing thiếu to be.", "to practice không làm động từ chính của câu."], "Bọn mình tập ba buổi một tuần sau giờ học."),
 q(3, "___ Saturdays, we often travel to other schools to play matches.", ["At", "In", "To", "On"], 3, "on + thứ trong tuần.", "Saturdays là thứ → On.", ["at đi với giờ.", "in đi với tháng, năm, mùa, buổi.", "to chỉ hướng đi."], "Các thứ Bảy, bọn mình thường đến trường khác thi đấu."),
 q(4, "Our parents and friends sometimes come with ___ and shout very loudly!", ["we", "us", "our", "ours"], 1, "Sau giới từ dùng đại từ tân ngữ.", "with + us.", ["we là đại từ chủ ngữ.", "our cần danh từ theo sau.", "ours chỉ vật của chúng tôi, không hợp nghĩa ở đây."], "Bố mẹ và bạn bè đôi khi đi cùng bọn mình và hò hét rất to!"),
 q(5, "After the match, the two teams often ___ lunch together.", ["have", "has", "having", "to have"], 0, "Hiện tại đơn: S số nhiều + V nguyên mẫu.", "the two teams số nhiều → have.", ["has đi với chủ ngữ số ít.", "having thiếu to be.", "to have không làm động từ chính của câu."], "Sau trận đấu, hai đội thường ăn trưa cùng nhau."),
 q(6, "We don't win ___ match, but we always have fun.", ["all", "many", "every", "some of"], 2, "every + danh từ số ít.", "match số ít → every.", ["all đi với danh từ số nhiều ở đây.", "many đi với danh từ số nhiều.", "some of cần the hoặc our phía sau."], "Bọn mình không thắng mọi trận nhưng lúc nào cũng vui."),
 q(7, "Some students from our school now play ___ famous teams in big cities.", ["to", "of", "from", "for"], 3, "play for a team: chơi cho một đội.", "play … for famous teams.", ["Không nói play to a team.", "Không nói play of a team.", "Không nói play from a team."], "Một số học sinh trường mình nay chơi cho các đội nổi tiếng ở thành phố lớn."),
 q(8, "I want to ___ a good player like them.", ["becomes", "become", "becoming", "became"], 1, "want to + V nguyên mẫu.", "Sau want to → become.", ["Sau to động từ không thêm -s.", "want to không đi với V-ing.", "became là dạng quá khứ."], "Mình muốn trở thành một cầu thủ giỏi như các anh chị ấy."),
], """• I am; We practice; the two teams have: động từ theo chủ ngữ. • on Saturdays; with us; play for a team. • every + danh từ số ít. • want to + V nguyên mẫu.""", P2,
"""Thể thao là một phần quan trọng ở trường mình. Mình ở trong đội bóng chuyền của trường. Bọn mình tập ba buổi một tuần sau giờ học. Các thứ Bảy, bọn mình thường đến trường khác thi đấu. Bố mẹ và bạn bè đôi khi đi cùng bọn mình và hò hét rất to!
Sau trận đấu, hai đội thường ăn trưa cùng nhau. Bọn mình không thắng mọi trận nhưng lúc nào cũng vui. Một số học sinh trường mình nay chơi cho các đội nổi tiếng ở thành phố lớn. Mình muốn trở thành một cầu thủ giỏi như các anh chị ấy.""")

P3 = """There are many long (1) ___ in the world. The Nile in Africa is about 6,650 kilometers (2) ___. The Mekong is shorter (3) ___ the Nile. It starts in China and flows through six (4) ___: China, Myanmar, Laos, Thailand, Cambodia and Viet Nam.
Mount Everest is the (5) ___ mountain in the world. It is about 8,849 (6) ___ high. Viet Nam also has a famous mountain, Fansipan. It is in (7) ___ northwest of the country. Every year, many people climb Fansipan on foot, (8) ___ some people go up by cable car."""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")
g3 = group("READING", "Bài 3. Điền một từ vào đoạn văn", "Đọc đoạn văn về sông và núi, điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "There are many long ___ in the world: the Nile, the Mekong and the Amazon, for example.", "rivers", "many + danh từ số nhiều.", "The Nile, the Mekong là sông → rivers.", "Trên thế giới có nhiều con sông dài, ví dụ sông Nin, sông Mê Công và sông A-ma-dôn."),
 b(2, "The Nile in Africa is about 6,650 kilometers ___.", "long", "S + be + số đo + tính từ.", "Chiều dài con sông → long.", "Sông Nin ở châu Phi dài khoảng 6.650 ki-lô-mét."),
 b(3, "The Mekong is shorter ___ the Nile.", "than", "So sánh hơn: adj-er + than.", "Có shorter → than.", "Sông Mê Công ngắn hơn sông Nin."),
 b(4, "It flows through six ___: China, Myanmar, Laos, Thailand, Cambodia and Viet Nam.", ["countries", "nations"], "six + danh từ số nhiều.", "Sau dấu hai chấm là tên các nước → countries.", "Sông chảy qua sáu nước: Trung Quốc, Mi-an-ma, Lào, Thái Lan, Cam-pu-chia và Việt Nam."),
 b(5, "Mount Everest is the ___ mountain in the world.", ["highest", "tallest"], "So sánh nhất: the + adj-est.", "Sau the, phạm vi in the world → highest.", "Everest là ngọn núi cao nhất thế giới."),
 b(6, "It is about 8,849 ___ high.", ["meters", "metres", "m"], "Số đo + đơn vị số nhiều + high.", "Đơn vị đo độ cao của núi → meters.", "Núi cao khoảng 8.849 mét."),
 b(7, "Fansipan is in ___ northwest of the country.", "the", "in the north/south/northwest of: ở phía … của.", "Trước từ chỉ phương hướng dùng the.", "Phan-xi-păng ở phía tây bắc đất nước."),
 b(8, "Many people climb Fansipan on foot, ___ some people go up by cable car.", ["but", "and", "while", "yet", "though", "although", "whereas"], "but nối hai ý trái ngược.", "Đi bộ và đi cáp treo trái ngược nhau → but.", "Nhiều người leo Phan-xi-păng bằng cách đi bộ, nhưng một số người đi cáp treo lên."),
], """Từ cần điền gồm:
• Danh từ số nhiều: rivers, countries, meters. • So sánh: shorter than, the highest. • Số đo + tính từ: 6,650 kilometers long, 8,849 meters high.
• in the northwest of; but nối hai ý trái ngược.""", P3,
"""Trên thế giới có nhiều con sông dài. Sông Nin ở châu Phi dài khoảng 6.650 ki-lô-mét. Sông Mê Công ngắn hơn sông Nin. Sông bắt nguồn ở Trung Quốc và chảy qua sáu nước: Trung Quốc, Mi-an-ma, Lào, Thái Lan, Cam-pu-chia và Việt Nam.
Everest là ngọn núi cao nhất thế giới. Núi cao khoảng 8.849 mét. Việt Nam cũng có một ngọn núi nổi tiếng là Phan-xi-păng, ở phía tây bắc đất nước. Mỗi năm, nhiều người leo Phan-xi-păng bằng cách đi bộ, nhưng một số người đi cáp treo lên.""")

G = "Chọn đáp án đúng"
g4 = group("LANGUAGE", "Bài 4. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "Ms. Lam is ___ honest woman. We all trust her.", ["an", "a", "some", "any"], 0, "an + âm nguyên âm; honest có h câm.", "honest đọc /ˈɒnɪst/ → an.", ["a đứng trước âm phụ âm.", "some không đi với danh từ số ít woman ở đây.", "any không dùng trong câu này."], "Cô Lâm là một người phụ nữ trung thực. Tất cả chúng tôi đều tin cô.", ["honest|ˈɒnɪst|trung thực"]),
 m(G, "I'm tired. I'd like ___ down for a few minutes.", ["sit", "sitting", "to sitting", "to sit"], 3, "would like + to V.", "Sau I'd like → to sit.", ["Thiếu to.", "would like không đi với V-ing.", "Sau to dùng động từ nguyên mẫu."], "Tôi mệt. Tôi muốn ngồi xuống vài phút."),
 m(G, "Could you buy a ___ of toilet paper, please?", ["bar", "loaf", "roll", "can"], 2, "a roll of paper: một cuộn giấy.", "toilet paper đi với roll.", ["bar đi với soap, chocolate.", "loaf đi với bread.", "can đi với đồ uống, đồ hộp."], "Bạn mua giúp một cuộn giấy vệ sinh được không?", ["roll|rəʊl|cuộn"]),
 m(G, "“What is the ___ of this bridge?” – “About 500 meters.”", ["long", "length", "longer", "widely"], 1, "Sau the cần danh từ: length (chiều dài).", "the length of: chiều dài của.", ["long là tính từ.", "longer là tính từ so sánh hơn.", "widely là trạng từ."], "“Chiều dài của cây cầu này là bao nhiêu?” – “Khoảng 500 mét.”", ["length|leŋθ|chiều dài"]),
 m(G, "Tokyo is ___ capital of Japan.", ["the", "a", "an", "some"], 0, "the + capital of + tên nước.", "Mỗi nước chỉ có một thủ đô → the.", ["a không dùng cho vật duy nhất.", "an không dùng cho vật duy nhất.", "some không đi với danh từ số ít capital."], "Tô-ky-ô là thủ đô của Nhật Bản."),
 m(G, "There are ___ buses after eleven o'clock at night, so we have to take a taxi.", ["not", "none", "any", "no"], 3, "no + danh từ = not any + danh từ.", "Phải đi taxi vì không có xe buýt → no.", ["not không đứng ngay trước danh từ buses.", "none không đứng trước danh từ.", "any cần not phía trước."], "Sau mười một giờ đêm không có xe buýt nên chúng tôi phải đi taxi."),
 m(G, "___ she sings! I love her voice.", ["How beautiful", "What beautiful", "How beautifully", "What beautifully"], 2, "Câu cảm thán: How + trạng từ + S + V!", "Bổ nghĩa cho động từ sings → beautifully.", ["beautiful là tính từ, không bổ nghĩa cho sings.", "What đi với danh từ.", "What không đi với trạng từ."], "Cô ấy hát hay quá! Tôi mê giọng của cô ấy."),
 m(G, "I don't want much salt in my soup. Just ___, please.", ["a few", "a little", "few", "many"], 1, "a little + không đếm được: một ít.", "salt không đếm được → a little.", ["a few thay cho danh từ đếm được.", "few thay cho danh từ đếm được.", "many thay cho danh từ đếm được."], "Tôi không muốn cho nhiều muối vào súp. Chỉ một ít thôi."),
 m(G, "My English is ___ than last year.", ["much better", "very better", "too better", "more better"], 0, "much + so sánh hơn: … hơn nhiều.", "much nhấn mạnh so sánh hơn better.", ["very không đứng trước so sánh hơn.", "too không đứng trước so sánh hơn.", "better đã là so sánh hơn, không thêm more."], "Tiếng Anh của tôi khá hơn năm ngoái nhiều."),
 m(G, "“___ fruit does your uncle's farm sell every day?” – “About fifty kilos.”", ["How many", "How long", "How often", "How much"], 3, "How much + danh từ không đếm được.", "fruit không đếm được, trả lời fifty kilos → How much.", ["How many đi với danh từ đếm được số nhiều.", "How long hỏi khoảng thời gian, chiều dài.", "How often hỏi tần suất."], "“Mỗi ngày trang trại của chú bạn bán bao nhiêu hoa quả?” – “Khoảng năm mươi cân.”"),
 m(G, "The weather here often ___ quickly in spring.", ["change", "is changing", "changes", "changing"], 2, "Hiện tại đơn: dấu hiệu often.", "The weather số ít → changes.", ["change không đi với chủ ngữ số ít.", "often chỉ thói quen, dùng hiện tại đơn.", "changing thiếu to be."], "Mùa xuân thời tiết ở đây thường thay đổi nhanh."),
 m(G, "After a long run in the sun, people usually feel ___ and need some water.", ["windy", "thirsty", "noisy", "cloudy"], 1, "thirsty: khát.", "Cần uống nước → thirsty.", ["windy: có gió, tả thời tiết.", "noisy: ồn ào.", "cloudy: nhiều mây, tả thời tiết."], "Sau khi chạy lâu dưới nắng, người ta thường thấy khát và cần uống nước."),
 m(G, "“Do you like pop music?” – “___”", ["Yes, a lot.", "Yes, I am.", "No, I like it.", "Yes, I would."], 0, "Do you like …? → Yes, a lot.", "Yes, a lot = Yes, I like it a lot.", ["Câu hỏi Do không trả lời bằng to be.", "No trái với I like it.", "Câu hỏi Do không trả lời bằng would."], "“Bạn có thích nhạc pop không?” – “Có, rất thích.”"),
 m(G, "“Let's go to the concert tonight.” – “___”", ["You're welcome.", "Goodbye.", "Never.", "All right."], 3, "Đồng ý với lời rủ: All right.", "Let's go … là lời rủ → All right.", ["Câu này đáp lại lời cảm ơn.", "Câu này là lời tạm biệt.", "Never là trạng từ tần suất, không dùng để đáp lại lời rủ lịch sự."], "“Tối nay mình đi xem hòa nhạc đi.” – “Được thôi.”", ["concert|ˈkɒnsət|buổi hòa nhạc"]),
 m(G, "Our final exam is ___ Friday, May 20th.", ["at", "in", "on", "to"], 2, "on + ngày cụ thể.", "Friday, May 20th là ngày → on.", ["at đi với giờ.", "in đi với tháng, năm, mùa.", "to không chỉ thời điểm ở đây."], "Bài thi cuối kỳ của chúng tôi vào thứ Sáu, ngày 20 tháng Năm."),
 m(G, "“___ do the boats leave for the island?” – “Every thirty minutes.”", ["How far", "How often", "How much", "How old"], 1, "How often: hỏi tần suất.", "Every thirty minutes là tần suất → How often.", ["How far hỏi khoảng cách.", "How much hỏi giá, lượng.", "How old hỏi tuổi."], "“Bao lâu có một chuyến thuyền ra đảo?” – “Ba mươi phút một chuyến.”"),
 m(G, "What time ___ back tonight?", ["is she coming", "she is coming", "does she comes", "she comes"], 0, "Hiện tại tiếp diễn chỉ kế hoạch; câu hỏi đảo is lên trước chủ ngữ.", "What time is she coming …?", ["Câu hỏi phải đảo is lên trước she.", "Đã có does thì động từ không thêm -s.", "Câu hỏi thiếu trợ động từ does."], "Tối nay mấy giờ cô ấy về?"),
 m(G, "I have ___ good news for you!", ["a", "many", "a few", "some"], 3, "news (tin tức) là danh từ không đếm được.", "some + danh từ không đếm được trong câu khẳng định.", ["news không đếm được nên không dùng a.", "many đi với danh từ đếm được số nhiều.", "a few đi với danh từ đếm được số nhiều."], "Tôi có tin vui cho bạn đây!", ["news|njuːz|tin tức"]),
 m(G, "The box looks small, ___ it is very heavy.", ["or", "because", "but", "so"], 2, "but nối hai ý trái ngược.", "Nhỏ nhưng nặng → but.", ["or chỉ sự lựa chọn.", "because chỉ lý do, không hợp nghĩa.", "so chỉ kết quả, không hợp nghĩa."], "Cái hộp trông nhỏ nhưng rất nặng."),
 m(G, "Long and ___ are in the school chess club.", ["me", "I", "my", "mine"], 1, "Đại từ chủ ngữ đứng trước động từ.", "Long and I làm chủ ngữ → I.", ["me là đại từ tân ngữ.", "my cần danh từ theo sau.", "mine chỉ vật của tôi."], "Long và tôi ở trong câu lạc bộ cờ của trường."),
], """• an honest woman (h câm); the capital of. • would like + to V. • a roll of paper. • no buses = not any buses. • How beautifully she sings!
• a little (không đếm được); some news (không đếm được). • much better: much đứng trước so sánh hơn. • on Friday, May 20th. • Long and I làm chủ ngữ.""")

def dcue(sec, n, speaker, words, acc, rule, why, vi):
    return t(sec, f"Dùng từ gợi ý viết câu ({n}) của {speaker}:\n{words}", acc, rule, why, vi, None, acc[0], skill="Writing")
H = "Hoàn thành hội thoại"
P5 = """Mr. Tam is on the phone with his wife, Mrs. Lan.
Mr. Tam: Where / be / the children? (1)
Mrs. Lan: They're in the living room.
Mr. Tam: they / do / their homework? (2)
Mrs. Lan: No, they aren't. They're playing a game.
Mr. Tam: What game / they / play? (3)
Mrs. Lan: Chess.
Mr. Tam: Who / win? (4)
Mrs. Lan: Bi is winning, of course! He always wins.
Mr. Tam: What / we / have / for dinner tonight? (5)
Mrs. Lan: Fish and vegetable soup. Come home early!"""
g5 = group("WRITING", "Bài 5. Hoàn thành hội thoại", "Dùng từ gợi ý viết câu hỏi hoàn chỉnh của ông Tâm. Dựa vào câu trả lời của bà Lan để chọn thì đúng.", [
 dcue(H, 1, "ông Tâm", "Where / be / the children?", ["Where are the children?", "Where're the children?"], "Where + are + S số nhiều?", "be → are.", "Bọn trẻ ở đâu?"),
 dcue(H, 2, "ông Tâm", "they / do / their homework?", ["Are they doing their homework?"], "Are + they + V-ing?", "Trả lời No, they aren't → Are they doing.", "Chúng đang làm bài tập à?"),
 dcue(H, 3, "ông Tâm", "What game / they / play?", ["What game are they playing?"], "What + danh từ + are + they + V-ing?", "Câu trước They're playing a game → are … playing.", "Chúng đang chơi trò gì?"),
 dcue(H, 4, "ông Tâm", "Who / win?", ["Who is winning?"], "Who làm chủ ngữ: Who + is + V-ing?", "Trả lời Bi is winning → câu hỏi dùng is winning (gấp đôi n).", "Ai đang thắng?"),
 dcue(H, 5, "ông Tâm", "What / we / have / for dinner tonight?", ["What are we having for dinner tonight?", "What are we going to have for dinner tonight?", "What will we have for dinner tonight?", "What do we have for dinner tonight?", "What shall we have for dinner tonight?"], "Kế hoạch đã định: are + V-ing hoặc be going to + V.", "tonight → are … having.", "Tối nay nhà mình ăn gì?"),
], """Câu trả lời cho biết thì của câu hỏi: No, they aren't → Are they doing …?; They're playing → What game are they playing?
Who làm chủ ngữ thì không đảo: Who is winning? Kế hoạch tối nay: What are we having / going to have?""", P5,
"""Ông Tâm đang nói chuyện điện thoại với vợ là bà Lan.
Ông Tâm: Bọn trẻ ở đâu?
Bà Lan: Chúng ở trong phòng khách.
Ông Tâm: Chúng đang làm bài tập à?
Bà Lan: Không. Chúng đang chơi trò chơi.
Ông Tâm: Chúng đang chơi trò gì?
Bà Lan: Chơi cờ.
Ông Tâm: Ai đang thắng?
Bà Lan: Tất nhiên là Bi đang thắng! Nó luôn thắng.
Ông Tâm: Tối nay nhà mình ăn gì?
Bà Lan: Cá và canh rau. Anh về sớm nhé!""")

P6 = """Shop assistant: Good morning. Can I help you?
Nam: Yes. I / would like / some / rice / and / some / fish. (1)
Shop assistant: How much / rice / you / want? (2)
Nam: Two kilos / rice / and / half / kilo / fish, / please. (3)
Shop assistant: you / need / anything else? (4)
Nam: Yes. I / need / six / egg / and / a bottle / cooking oil. (5)
Shop assistant: Here you are.
Nam: How much / be / everything? (6)
Shop assistant: It's 180,000 dong.
Nam: Here / be / the money. (7) Thank you."""
g6 = group("WRITING", "Bài 6. Viết câu theo gợi ý", "Dùng từ gợi ý viết các câu trong đoạn hội thoại ở cửa hàng. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 dcue("Viết câu theo gợi ý", 1, "Nam", "I / would like / some / rice / and / some / fish.", ["I would like some rice and some fish.", "I would like some rice and some fish, please.", "I would like some rice and some fish please."], "would like + danh từ: muốn mua.", "Giữ nguyên các từ gợi ý.", "Cháu muốn mua ít gạo và ít cá."),
 dcue("Viết câu theo gợi ý", 2, "người bán", "How much / rice / you / want?", ["How much rice do you want?"], "How much + N + do + you + V?", "Thêm do.", "Cháu muốn bao nhiêu gạo?"),
 dcue("Viết câu theo gợi ý", 3, "Nam", "Two kilos / rice / and / half / kilo / fish, / please.", ["Two kilos of rice and half a kilo of fish, please.", "Two kilos of rice and half a kilo of fish please.", "Two kilos of rice and a half kilo of fish, please.", "Two kilos of rice and a half kilo of fish please."], "two kilos of; half a kilo of.", "Thêm of, a, of.", "Cho cháu hai cân gạo và nửa cân cá."),
 dcue("Viết câu theo gợi ý", 4, "người bán", "you / need / anything else?", ["Do you need anything else?"], "Do + you + V + anything else?", "Thêm Do.", "Cháu cần gì nữa không?"),
 dcue("Viết câu theo gợi ý", 5, "Nam", "I / need / six / egg / and / a bottle / cooking oil.", ["I need six eggs and a bottle of cooking oil.", "I need six eggs and a bottle of cooking oil, please.", "I need six eggs and a bottle of cooking oil please."], "six + danh từ số nhiều; a bottle of.", "egg → eggs; thêm of.", "Cháu cần sáu quả trứng và một chai dầu ăn."),
 dcue("Viết câu theo gợi ý", 6, "Nam", "How much / be / everything?", ["How much is everything?"], "How much + is + S số ít?", "everything đi với động từ số ít → is.", "Tất cả bao nhiêu tiền ạ?"),
 dcue("Viết câu theo gợi ý", 7, "Nam", "Here / be / the money.", ["Here is the money.", "Here's the money."], "Here is + danh từ không đếm được.", "money không đếm được → is.", "Tiền của cô đây ạ."),
], """Mẫu câu mua bán:
• Can I help you? – I would like some rice. • How much rice do you want? – Two kilos of rice, please. • Do you need anything else?
• half a kilo of, a bottle of, six eggs. • everything, money đi với is.""", P6,
"""Người bán: Chào cháu. Cô giúp gì được cho cháu?
Nam: Vâng. Cháu muốn mua ít gạo và ít cá.
Người bán: Cháu muốn bao nhiêu gạo?
Nam: Cho cháu hai cân gạo và nửa cân cá.
Người bán: Cháu cần gì nữa không?
Nam: Có ạ. Cháu cần sáu quả trứng và một chai dầu ăn.
Người bán: Của cháu đây.
Nam: Tất cả bao nhiêu tiền ạ?
Người bán: 180.000 đồng.
Nam: Tiền của cô đây ạ. Cháu cảm ơn cô.""")

QW = "Từ để hỏi"
def w(sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(QW, f"Điền từ hoặc cụm từ để hỏi:\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]))
g7 = group("LANGUAGE", "Bài 7. Từ để hỏi", "Điền từ hoặc cụm từ để hỏi thích hợp (một hoặc hai từ). Dựa vào câu trả lời.", [
 w("___ sugar do you take in your coffee? – Just one spoon.", "How much", "How much + danh từ không đếm được.", "sugar không đếm được → How much.", "Bạn cho bao nhiêu đường vào cà phê? – Chỉ một thìa."),
 w("___ desks are there in your classroom? – Eighteen.", "How many", "How many + danh từ đếm được số nhiều.", "Eighteen là số lượng → How many.", "Lớp bạn có bao nhiêu cái bàn? – Mười tám."),
 w("___ does Nga go every Sunday morning? – To the swimming pool.", "Where", "Where: hỏi nơi đến.", "To the swimming pool là nơi đến → Where.", "Sáng Chủ nhật nào Nga cũng đi đâu? – Đến bể bơi."),
 w("___ do your parents travel to work? – By bus.", "How", "How: hỏi phương tiện.", "By bus là phương tiện → How.", "Bố mẹ bạn đi làm bằng gì? – Bằng xe buýt."),
 w("___ is her new raincoat? – It's yellow.", ["What color", "What colour", "Which color", "Which colour"], "What color: hỏi màu sắc.", "yellow là màu → What color.", "Áo mưa mới của cô ấy màu gì? – Màu vàng."),
 w("___ don't we plant some flowers here? – Good idea!", "Why", "Why don't we …?: gợi ý.", "Trả lời Good idea! → Why don't we.", "Mình trồng ít hoa ở đây nhé? – Ý hay đấy!"),
 w("___ do you play badminton? – Twice a week.", ["How often", "How frequently"], "How often: hỏi tần suất.", "Twice a week là tần suất → How often.", "Bạn chơi cầu lông bao lâu một lần? – Hai lần một tuần."),
 w("___ is that man over there? – He's my uncle.", "Who", "Who: hỏi người.", "my uncle là người → Who.", "Người đàn ông đằng kia là ai? – Chú tôi."),
], """Câu trả lời quyết định từ hỏi: lượng (không đếm được) → How much; số lượng → How many; nơi đến → Where; phương tiện → How; màu → What color; gợi ý → Why don't we; tần suất → How often; người → Who.""")

BOX = "bring – do – have – help – see – stay – take – visit"
V = "Chọn động từ"
def vb(sent, acc, rule, why, vi):
    return t(V, f"Chọn động từ trong khung ({BOX}) điền vào chỗ trống:\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc))
g8 = group("LANGUAGE", "Bài 8. Chọn từ trong khung điền vào chỗ trống", f"Chọn động từ trong khung điền vào mỗi câu. Mỗi từ dùng một lần. Khung từ: {BOX}.", [
 vb("What are you going to ___ this weekend? – I don't know yet.", "do", "What … do?: làm gì.", "Hỏi hoạt động → do.", "Cuối tuần này bạn định làm gì? – Tôi chưa biết."),
 vb("Our class is going to ___ the war museum next Tuesday.", "visit", "visit + nơi chốn: tham quan.", "the war museum là nơi chốn → visit.", "Thứ Ba tới lớp tôi sẽ tham quan bảo tàng chiến tranh."),
 vb("Trang is going to ___ at her aunt's house for three nights.", "stay", "stay at + nơi chốn: ở lại đâu.", "at her aunt's house, for three nights → stay.", "Trang sẽ ở nhà dì ba đêm."),
 vb("We are going to ___ a picnic by the lake.", "have", "have a picnic: đi dã ngoại.", "Cụm cố định have a picnic.", "Chúng tôi sẽ đi dã ngoại bên hồ."),
 vb("Are you going to ___ your mum with the housework?", "help", "help somebody with something: giúp ai việc gì.", "your mum with the housework → help.", "Bạn có định giúp mẹ việc nhà không?"),
 vb("Minh is going to ___ some photos of the old bridge with his new camera.", "take", "take a photo: chụp ảnh.", "Cụm cố định take photos.", "Minh sẽ chụp mấy bức ảnh cây cầu cổ bằng máy ảnh mới."),
 vb("Can you come to my party? And please ___ some drinks with you.", "bring", "bring: mang đến.", "Mang đồ uống theo khi đến → bring.", "Bạn đến dự tiệc của tôi được không? Và nhớ mang theo ít đồ uống nhé."),
 vb("I'm going to ___ a new film with my friends tonight.", "see", "see a film: xem phim.", "a new film → see.", "Tối nay tôi sẽ đi xem một bộ phim mới với bạn."),
], """Cụm động từ cần nhớ: visit a museum, stay at her aunt's house, have a picnic, help somebody with something, take photos, bring some drinks, see a film.
Sau be going to, can, please dùng động từ nguyên mẫu.""")

P = "Phát âm"
g9 = group("LANGUAGE", "Bài 9. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "gr**ow**|ɡrəʊ|əʊ|trồng, lớn lên", "kn**ow**|nəʊ|əʊ|biết", "cr**ow**d|kraʊd|aʊ|đám đông", "borr**ow**|ˈbɒrəʊ|əʊ|mượn", ans=2),
 ph(P, "Jul**y**|dʒuˈlaɪ|aɪ|tháng Bảy", "hungr**y**|ˈhʌŋɡri|i|đói", "thirst**y**|ˈθɜːsti|i|khát", "finall**y**|ˈfaɪnəli|i|cuối cùng", ans=0),
 ph(P, "heal**th**y|ˈhelθi|θ|khỏe mạnh", "**th**an|ðæn|ð|hơn (so sánh)", "**th**in|θɪn|θ|gầy, mỏng", "too**th**|tuːθ|θ|cái răng", ans=1),
 ph(P, "**g**entle|ˈdʒentl|dʒ|dịu dàng", "stran**g**e|streɪndʒ|dʒ|lạ", "a**g**e|eɪdʒ|dʒ|tuổi", "**g**ift|ɡɪft|ɡ|món quà", ans=3),
 ph(P, "gr**ou**p|ɡruːp|uː|nhóm", "cl**ou**d|klaʊd|aʊ|đám mây", "s**ou**p|suːp|uː|súp", "y**ou**|juː|uː|bạn", ans=1),
], """Điểm cần nhớ:
• ow đọc /əʊ/ (grow, know, borrow) hoặc /aʊ/ (crowd). • y cuối từ không nhấn thường đọc /i/; July nhấn âm cuối nên đọc /aɪ/.
• th đọc /ð/ trong than, đọc /θ/ trong thin, tooth, healthy. • g trước e, i có khi đọc /dʒ/ (gentle), có khi đọc /ɡ/ (gift). • ou đọc /uː/ trong group, soup, you.""")

WF = "Cấu tạo từ"
g10 = group("LANGUAGE", "Bài 10. Cấu tạo từ", "Cho dạng đúng của từ trong ngoặc để hoàn thành câu. Có thể cần nhiều hơn một từ.", [
 t(WF, "What is the ___ of this lake? – About ten meters. (deep)", "depth", "deep → depth: độ sâu.", "Sau the … of cần danh từ → depth.", "Độ sâu của hồ này là bao nhiêu? – Khoảng mười mét.", ["depth|depθ|độ sâu"]),
 t(WF, "How many ___ do Mr. and Mrs. Nam have? – Two sons. (child)", "children", "child → children: số nhiều đặc biệt.", "How many + danh từ số nhiều → children.", "Ông bà Nam có mấy người con? – Hai con trai."),
 t(WF, "Lan is the ___ of the three sisters. She is only five. (young)", "youngest", "So sánh nhất: the + adj-est.", "Sau the, trong ba chị em → youngest.", "Lan nhỏ tuổi nhất trong ba chị em. Em mới năm tuổi."),
 t(WF, "Life in the village is ___ than life in the city. (peace)", ["more peaceful", "much more peaceful"], "peace → peaceful; so sánh hơn: more + adj + than.", "Có than, cần tính từ dài → more peaceful.", "Cuộc sống ở làng quê yên bình hơn ở thành phố."),
 t(WF, "We need four ___ of bread for the party. (loaf)", "loaves", "loaf → loaves: số nhiều đổi f thành ves.", "four + danh từ số nhiều → loaves.", "Chúng ta cần bốn ổ bánh mì cho bữa tiệc.", ["loaf|ləʊf|ổ bánh mì"]),
 t(WF, "Nga loves ___ food. She can eat sushi every day! (Japan)", "Japanese", "Japan → Japanese: thuộc nước Nhật.", "Trước food cần tính từ → Japanese.", "Nga rất thích đồ ăn Nhật. Bạn ấy có thể ăn sushi mỗi ngày!"),
 t(WF, "Please listen ___ to the teacher. (care)", "carefully", "care → careful → carefully (trạng từ).", "Bổ nghĩa cho động từ listen → carefully.", "Hãy nghe cô giáo thật chăm chú."),
 t(WF, "The ___ of this book is from Canada. (write)", "writer", "write + -er = writer: tác giả.", "Người viết sách → writer.", "Tác giả cuốn sách này đến từ Ca-na-đa."),
 t(WF, "Take a coat with you. It is ___ today than yesterday. (cold)", ["colder", "much colder"], "So sánh hơn: adj-er + than.", "Có than → colder.", "Mang áo khoác theo nhé. Hôm nay lạnh hơn hôm qua."),
 t(WF, "All the ___ in this factory have lunch at twelve. (work)", "workers", "work + -er = worker: công nhân.", "All the … have → danh từ số nhiều workers.", "Tất cả công nhân trong nhà máy này ăn trưa lúc mười hai giờ."),
], """• Danh từ: depth. • Số nhiều đặc biệt: children, loaves. • So sánh: youngest, more peaceful, colder. • Tính từ: Japanese. • Trạng từ: carefully.
• Chỉ người: writer, workers.""")

g11 = group("WRITING", "Bài 11. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("Whose umbrella is this?", "Who does", ["this umbrella belong to"], "Whose + N + is this? = Who does this + N + belong to?", "belong to: thuộc về.", "Chiếc ô này của ai?", "Who does this umbrella belong to?"),
 rewrite("How much is that lamp?", "How much does", ["that lamp cost"], "How much is X? = How much does X cost?", "Có does nên dùng cost nguyên mẫu.", "Chiếc đèn kia giá bao nhiêu?", "How much does that lamp cost?"),
 rewrite("How heavy are you?", "How much", ["do you weigh"], "How heavy + be + S? = How much do/does + S + weigh?", "weigh: cân nặng.", "Bạn nặng bao nhiêu?", "How much do you weigh?", ["weigh|weɪ|cân nặng"]),
 rewrite("Quynh is Mr. Tai's daughter.", "Mr. Tai is", ["Quynh's father", "the father of Quynh", "Quynh's dad"], "A is B's daughter = B is A's father.", "Mr. Tai là nam → father.", "Ông Tài là bố của Quỳnh.", "Mr. Tai is Quynh's father."),
 rewrite("Mrs. Cuc owns this shop.", "Mrs. Cuc is the", ["owner of this shop", "shop owner", "shop's owner", "owner of the shop"], "S + own + N = S + is the owner of + N.", "own (sở hữu) → owner (chủ sở hữu).", "Bà Cúc là chủ cửa hàng này.", "Mrs. Cuc is the owner of this shop.", ["owner|ˈəʊnə(r)|chủ sở hữu"]),
 rewrite("There are forty monkeys on this island.", "This island", ["has forty monkeys", "has 40 monkeys", "has got forty monkeys", "has forty monkeys on it", "has got 40 monkeys", "has got forty monkeys on it", "has got 40 monkeys on it", "has 40 monkeys on it", "is home to forty monkeys", "is home to 40 monkeys"], "There are + N + on X = X has + N.", "This island số ít → has.", "Hòn đảo này có bốn mươi con khỉ.", "This island has forty monkeys."),
 rewrite("It's seven forty.", "It's twenty", ["to eight", "minutes to eight", "till 8", "of 8", "until eight", "minutes until eight", "minutes till eight", "minutes until 8", "minutes till 8", "until 8", "minutes to 8", "minutes before eight", "before 8", "to 8", "before eight", "of eight", "till eight"], "Phút lớn hơn 30: số phút còn lại + to + giờ kế tiếp.", "7 giờ 40 = 8 giờ kém 20.", "Bây giờ là tám giờ kém hai mươi.", "It's twenty to eight."),
 rewrite("My cousins go to school on foot.", "My cousins", ["walk to school", "travel to school on foot", "get to school on foot"], "go to … on foot = walk to.", "My cousins số nhiều → walk.", "Các em họ tôi đi bộ đến trường.", "My cousins walk to school."),
 rewrite("This film is more interesting than that film.", "That film is", ["less interesting than this film", "not as interesting as this film", "not so interesting as this film", "less interesting than this one", "less interesting than this", "not as interesting as this", "not so interesting as this", "not as interesting as this one", "not so interesting as this one", "more boring than this film", "more boring than this one", "more boring than this"], "A is more interesting than B = B is not as interesting as A.", "Đổi vị trí hai bộ phim → less interesting hoặc not as interesting as.", "Phim kia không hay bằng phim này.", "That film is less interesting than this film."),
 rewrite("How many rooms does your house have?", "How many rooms are", ["there in your house", "in your house"], "does X have = are there in X.", "Dùng are there in your house.", "Nhà bạn có bao nhiêu phòng?", "How many rooms are there in your house?"),
], """Các cặp câu tương đương:
Whose ↔ belong to; How much is ↔ cost; How heavy ↔ weigh; daughter ↔ father; owns ↔ the owner of; There are … on ↔ has; seven forty ↔ twenty to eight; on foot ↔ walk; more interesting ↔ less interesting / not as interesting as; does … have ↔ are there in.""")

exam(30, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11], 120)
