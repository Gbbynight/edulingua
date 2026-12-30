import re
from dsl import ph, odd, m, t, group, exam, ask, rewrite, cues, two

P = "Phát âm"
g1 = group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "br**a**ve|breɪv|eɪ|dũng cảm", "**a**pple|ˈæpl|æ|quả táo", "gr**a**pe|ɡreɪp|eɪ|quả nho", "s**a**le|seɪl|eɪ|sự bán hàng", ans=1),
 ph(P, "s**ea**t|siːt|iː|chỗ ngồi", "cr**ea**m|kriːm|iː|kem", "pl**ea**se|pliːz|iː|xin mời, làm ơn", "m**ea**sure|ˈmeʒə(r)|e|đo", ans=3),
 ph(P, "h**o**tel|həʊˈtel|əʊ|khách sạn", "m**o**nkey|ˈmʌŋki|ʌ|con khỉ", "m**o**ney|ˈmʌni|ʌ|tiền", "h**o**ney|ˈhʌni|ʌ|mật ong", ans=0),
 ph(P, "vi**s**it|ˈvɪzɪt|z|thăm", "mu**s**ic|ˈmjuːzɪk|z|âm nhạc", "re**s**t|rest|s|nghỉ ngơi", "noi**s**y|ˈnɔɪzi|z|ồn ào", ans=2),
 ph(P, "l**i**ght|laɪt|aɪ|ánh sáng, nhẹ", "f**i**ve|faɪv|aɪ|số năm", "t**i**me|taɪm|aɪ|thời gian", "s**i**ng|sɪŋ|ɪ|hát", ans=3),
], """Điểm cần nhớ:
• a trước phụ âm + e câm thường đọc /eɪ/ (brave, grape, sale); apple đọc /æ/. • ea thường đọc /iː/; measure đọc /e/.
• o đọc /ʌ/ trong monkey, money, honey; hotel đọc /əʊ/. • s giữa hai nguyên âm thường đọc /z/ (visit, music, noisy); rest đọc /s/.
• i trước gh đọc /aɪ/ (light).""")

g2 = group("LANGUAGE", "Bài 2. Tìm từ khác nhóm", "Chọn từ không cùng nhóm với các từ còn lại.", [
 odd("sofa|ˈsəʊfə|ghế sô-pha", "armchair|ˈɑːmtʃeə(r)|ghế bành", "radio|ˈreɪdiəʊ|đài", "stool|stuːl|ghế đẩu", ans=2, topic="đồ dùng để ngồi", why="dùng để nghe"),
 odd("tennis|ˈtenɪs|quần vợt", "farmer|ˈfɑːmə(r)|nông dân", "nurse|nɜːs|y tá", "pilot|ˈpaɪlət|phi công", ans=0, topic="nghề nghiệp", why="là môn thể thao"),
 odd("always|ˈɔːlweɪz|luôn luôn", "sometimes|ˈsʌmtaɪmz|đôi khi", "never|ˈnevə(r)|không bao giờ", "second|ˈsekənd|thứ hai", ans=3, topic="trạng từ tần suất", why="là số thứ tự"),
 odd("beef|biːf|thịt bò", "bottle|ˈbɒtl|cái chai", "pork|pɔːk|thịt lợn", "chicken|ˈtʃɪkɪn|thịt gà", ans=1, topic="các loại thịt", why="là đồ đựng"),
 odd("carry|ˈkæri|mang, xách", "heavy|ˈhevi|nặng", "easy|ˈiːzi|dễ", "strong|strɒŋ|khỏe", ans=0, topic="tính từ", why="là động từ"),
], """Xác định điểm chung của ba từ trước, rồi tìm từ không có điểm chung đó:
đồ để ngồi; nghề nghiệp; trạng từ tần suất; các loại thịt; tính từ (heavy, easy, strong) khác động từ (carry).""")

G = "Chọn đáp án đúng"
g3 = group("LANGUAGE", "Bài 3. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "My sister ___ the washing-up after dinner.", ["makes", "plays", "does", "do"], 2, "do the washing-up: rửa bát.", "My sister số ít → does.", ["washing-up không đi với make.", "washing-up không đi với play.", "do không đi với chủ ngữ số ít."], "Chị tôi rửa bát sau bữa tối.", ["washing-up|ˌwɒʃɪŋ ˈʌp|việc rửa bát"]),
 m(G, "There is a school ahead. Drivers ___.", ["must slow down", "must go faster", "mustn't slow down", "must slowly"], 0, "must + V nguyên mẫu; slow down: đi chậm lại.", "Gần trường học phải đi chậm.", ["Gần trường học không được đi nhanh hơn.", "mustn't nghĩa là không được, trái với ý câu.", "Sau must cần động từ, slowly là trạng từ."], "Phía trước có trường học. Người lái xe phải đi chậm lại.", ["slow down|ˌsləʊ ˈdaʊn|đi chậm lại"]),
 m(G, "How ___ bars of chocolate would you like?", ["much", "often", "about", "many"], 3, "How many + danh từ đếm được số nhiều.", "bars đếm được → many.", ["much đi với danh từ không đếm được.", "How often hỏi tần suất.", "How about dùng để gợi ý."], "Bạn muốn mấy thanh sô-cô-la?"),
 m(G, "At the zoo, a man is giving food to the elephants. He is ___ them.", ["eating", "feeding", "cooking", "growing"], 1, "feed: cho ăn.", "giving food to = feeding.", ["eating: ăn.", "cooking: nấu.", "growing: trồng."], "Ở sở thú, một người đàn ông đang đưa thức ăn cho voi. Ông đang cho chúng ăn.", ["feed|fiːd|cho ăn"]),
 m(G, "The supermarket is open ___ Monday ___ Saturday.", ["on / on", "in / to", "from / to", "at / at"], 2, "from … to …: từ … đến …", "from Monday to Saturday.", ["Cần cặp from … to để chỉ khoảng thời gian.", "in không đi với thứ.", "at không đi với thứ."], "Siêu thị mở cửa từ thứ Hai đến thứ Bảy."),
 m(G, "There is a ___ behind my classroom.", ["small flower garden", "flower small garden", "garden small flower", "flower garden small"], 0, "Tính từ + danh từ ghép: flower garden (vườn hoa).", "small đứng trước flower garden.", ["small phải đứng trước flower garden.", "Danh từ chính garden phải đứng cuối.", "Tính từ small phải đứng trước flower garden."], "Phía sau lớp tôi có một vườn hoa nhỏ."),
 m(G, "We are going to stay ___ Da Nang ___ our aunt this summer.", ["at / in", "on / with", "to / for", "in / with"], 3, "stay in + thành phố; stay with + người.", "in Da Nang; with our aunt.", ["in không đi với người ở đây.", "on không đi với tên thành phố.", "stay không đi với to."], "Mùa hè này chúng tôi sẽ ở Đà Nẵng với dì."),
 m(G, "“Would you like something to eat?” – “___”", ["Yes, I do.", "No, thank you.", "No, I'm not.", "You're welcome."], 1, "Từ chối lời mời: No, thank you.", "Đáp lại lời mời lịch sự.", ["Lời mời Would you like không trả lời bằng do.", "Lời mời Would you like không trả lời bằng to be.", "Câu này đáp lại lời cảm ơn."], "“Bạn ăn chút gì nhé?” – “Không, cảm ơn bạn.”"),
 m(G, "How ___ cheese do you want? And do you need ___ eggs?", ["many / much", "much / a", "much / any", "many / any"], 2, "How much + không đếm được; any trong câu hỏi.", "cheese không đếm được → much; eggs trong câu hỏi → any.", ["cheese không đếm được; eggs đếm được.", "a không đi với danh từ số nhiều eggs.", "cheese không đếm được nên không dùng many."], "Bạn muốn bao nhiêu pho mát? Và bạn có cần trứng không?"),
 m(G, "Listen! Who ___ in the bathroom?", ["is singing", "sings", "singing", "does sing"], 0, "Hiện tại tiếp diễn: dấu hiệu Listen!", "Who làm chủ ngữ → is singing.", ["Listen! không dùng hiện tại đơn.", "singing thiếu to be.", "Who làm chủ ngữ không cần does."], "Nghe kìa! Ai đang hát trong phòng tắm thế?"),
 m(G, "“___ go to the beach?” – “That's a good idea!”", ["What about", "Let's", "Would you like", "Why don't we"], 3, "Why don't we + V?: gợi ý.", "go nguyên mẫu, câu hỏi → Why don't we.", ["What about cần V-ing.", "Let's không dùng để hỏi.", "Would you like cần to V."], "“Mình đi biển nhé?” – “Ý hay đấy!”"),
 m(G, "Fifteen plus twenty-six is ___.", ["fourteen", "forty-one", "thirty-one", "forty"], 1, "Phép cộng: plus.", "15 + 26 = 41 → forty-one.", ["fourteen là 14.", "thirty-one là 31.", "forty là 40."], "Mười lăm cộng hai mươi sáu bằng bốn mươi mốt."),
 m(G, "August is the ___ month of the year.", ["eight", "seventh", "eighth", "ninth"], 2, "Số thứ tự: the + eighth.", "Tháng Tám là tháng thứ 8 → eighth.", ["eight là số đếm.", "Tháng thứ bảy là July.", "Tháng thứ chín là September."], "Tháng Tám là tháng thứ tám trong năm."),
 m(G, "Lake Baikal in Russia is ___ lake in the world.", ["the deepest", "deepest", "deeper", "the deeper"], 0, "So sánh nhất: the + adj-est.", "Phạm vi in the world → the deepest.", ["Thiếu the.", "deeper là so sánh hơn, và thiếu mạo từ.", "Có phạm vi in the world phải dùng so sánh nhất."], "Hồ Bai-can ở Nga là hồ sâu nhất thế giới.", ["deep|diːp|sâu"]),
 m(G, "My school isn't far, so I usually ___ there.", ["foot", "on foot", "by walk", "walk"], 3, "walk: đi bộ (động từ).", "Sau usually cần động từ → walk.", ["foot là danh từ.", "on foot thiếu động từ (go there on foot).", "Không nói by walk."], "Trường tôi không xa nên tôi thường đi bộ đến đó."),
], """• do the washing-up; must slow down; feed (cho ăn). • How many bars, How much cheese. • from … to …; stay in + nơi, with + người.
• a small flower garden: danh từ chính đứng cuối. • Số thứ tự eighth. • the deepest … in the world. • Why don't we + V?""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g4 = group("LANGUAGE", "Bài 4. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "My grandfather often ___ the weather forecast on TV. (watch)", "watches", "Hiện tại đơn: S số ít + V-es.", "often, My grandfather → watches.", "Ông tôi thường xem dự báo thời tiết trên ti vi.", ["weather forecast|ˈweðə fɔːkɑːst|dự báo thời tiết"]),
 t(C, "How many classes ___ Hoa ___ on Mondays? (have)" + TW, two("does", "have"), "How many + N + does + S số ít + V?", "on Mondays, Hoa số ít → does … have.", "Thứ Hai Hoa có mấy tiết học?", None, "How many classes does Hoa have on Mondays?"),
 t(C, "Look! The children ___ a sandcastle now. (build)", ["are building", "'re building"], "Hiện tại tiếp diễn: dấu hiệu Look!, now", "The children số nhiều → are building.", "Nhìn kìa! Bây giờ bọn trẻ đang xây lâu đài cát.", ["sandcastle|ˈsændkɑːsl|lâu đài cát"]),
 t(C, "Nga ___ Hue next week because she's too busy. (not visit)", ["isn't going to visit", "is not going to visit", "won't visit", "will not visit", "isn't visiting", "is not visiting", "won't be visiting", "will not be visiting", "'s not going to visit", "'s not visiting"], "Phủ định của be going to: isn't going to + V.", "next week, Nga → isn't going to visit.", "Tuần sau Nga sẽ không đi thăm Huế vì bạn ấy quá bận."),
 t(C, "___ there any cheese in the fridge? – Yes, there is. (be)", "Is", "Is there any + danh từ không đếm được?", "Trả lời there is → Is.", "Trong tủ lạnh có pho mát không? – Có."),
 t(C, "I can't find my keys. I ___ for them now. (look)", ["am looking", "'m looking"], "Hiện tại tiếp diễn: dấu hiệu now.", "I → am looking; look for: tìm.", "Tôi không tìm thấy chìa khóa. Bây giờ tôi đang tìm."),
], """• often, on Mondays → hiện tại đơn. • Look!, now → hiện tại tiếp diễn. • next week → be going to (phủ định: isn't going to).
• Câu trả lời Yes, there is cho biết dùng Is.""")

g5 = group("WRITING", "Bài 5. Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối.", [
 ask("Nam goes to the library five days a week.", "five days a week", ["How often does Nam go to the library?", "How many days a week does Nam go to the library?", "How often does he go to the library?", "How many days a week does he go to the library?", "How many days does Nam go to the library a week?", "How many times a week does Nam go to the library?", "How many days per week does Nam go to the library?", "How many days does Nam go to the library per week?", "How many times a week does he go to the library?", "How many times per week does Nam go to the library?", "How many times does Nam go to the library a week?", "How many days in a week does Nam go to the library?"], "How often: hỏi tần suất.", "five days a week là tần suất → How often.", "Nam đến thư viện bao lâu một lần?", "Nam đến thư viện năm ngày một tuần."),
 ask("My grandfather is feeding the chickens in the yard.", "feeding the chickens", ["What is your grandfather doing in the yard?", "What is he doing in the yard?", "What is your grandfather doing?", "What is he doing?"], "What is … doing?: hỏi đang làm gì.", "feeding the chickens là hành động → What … doing; My → your.", "Ông bạn đang làm gì ngoài sân?", "Ông tôi đang cho gà ăn ngoài sân."),
 ask("I'm going to stay in Da Lat for a week.", "for a week", ["How long are you going to stay in Da Lat?", "For how long are you going to stay in Da Lat?", "How long will you stay in Da Lat?", "How long are you staying in Da Lat?", "How long are you going to stay in Da Lat for?", "How many days are you going to stay in Da Lat?", "How long are you going to stay there?", "How many weeks are you going to stay in Da Lat?", "How many days will you stay in Da Lat?", "How long will you stay there?", "How long are you staying there?", "How long are you going to be in Da Lat?", "How long are you going to stay?", "How long will you be staying in Da Lat?", "How long will you be in Da Lat?"], "How long: hỏi khoảng thời gian.", "for a week là khoảng thời gian → How long.", "Bạn sẽ ở Đà Lạt bao lâu?", "Tôi sẽ ở Đà Lạt một tuần."),
 ask("That dress costs 200,000 dong.", "200,000 dong", ["How much does that dress cost?", "How much is that dress?", "What does that dress cost?", "What is the price of that dress?", "What is the cost of that dress?", "How much does it cost?", "How much is it?", "How much does this dress cost?", "How much is this dress?", "How much money does that dress cost?", "What does it cost?", "What does this dress cost?", "How much does the dress cost?", "How much is the dress?"], "How much: hỏi giá.", "200,000 dong là giá → How much; costs → does … cost.", "Chiếc váy kia giá bao nhiêu?", "Chiếc váy kia giá 200.000 đồng."),
 ask("Miss Lien's car is dark blue.", "dark blue", ["What color is Miss Lien's car?", "What is the color of Miss Lien's car?", "What color is her car?", "What is the color of her car?", "Which color is Miss Lien's car?", "What color is it?", "What color car does Miss Lien have?"], "What color: hỏi màu sắc.", "dark blue là màu → What color.", "Ô tô của cô Liên màu gì?", "Ô tô của cô Liên màu xanh đậm."),
 ask("There is a snake in the box.", "a snake", ["What is in the box?", "What is there in the box?", "What animal is in the box?", "What is inside the box?", "What animal is inside the box?", "What animal is there in the box?", "What kind of animal is in the box?", "Which animal is in the box?", "What is there inside the box?"], "What: hỏi vật.", "a snake là con vật → What.", "Trong hộp có cái gì?", "Trong hộp có một con rắn."),
], """Từ hỏi theo phần gạch chân: tần suất → How often; hành động → What … doing; khoảng thời gian → How long; giá → How much; màu → What color; vật → What.
Khi hỏi, đổi I → you, my → your.""")

R = "Đọc hiểu"
def sa(ques, acc, rule, why, vi, full):
    return t(R, f"Trả lời câu hỏi, dùng từ trong bài:\n{ques}", acc, rule, why, vi, None, f"{ques} {full}", skill="Reading")
P6 = """My neighbor Tam is a nurse at a children's hospital. This week, she is working at night. She starts work at ten in the evening and finishes at six in the morning. After work, she has a bowl of hot soup and goes to bed at seven.
It is two o'clock in the afternoon now, and Tam is watering the flowers on her balcony. This evening, she is going to cook dinner for her parents."""
g6 = group("READING", "Bài 6. Đọc và trả lời câu hỏi", "Đọc đoạn văn và trả lời câu hỏi bằng từ ngữ trong bài. Có thể trả lời ngắn gọn hoặc viết cả câu.", [
 sa("What does Tam do?", ["a nurse", "nurse", "She is a nurse.", "Tam is a nurse.", "She is a nurse at a children's hospital.", "Tam is a nurse at a children's hospital.", "a nurse at a children's hospital", "She works as a nurse.", "My neighbor Tam is a nurse at a children's hospital.", "She works as a nurse at a children's hospital.", "Tam works as a nurse.", "She is a nurse in a children's hospital."], "What does … do?: hỏi nghề nghiệp.", "Bài viết “Tam is a nurse at a children's hospital”.", "Chị Tâm làm nghề gì? – Y tá.", "She is a nurse."),
 sa("What time does she finish work this week?", ["at six in the morning", "six in the morning", "at six", "six", "at six o'clock", "six o'clock", "at 6 a.m.", "6 a.m.", "at 6", "6", "at six o'clock in the morning", "six o'clock in the morning", "at 6 o'clock", "at 6 in the morning", "at 6:00", "at 6.00", "at 6 am", "6 am", "at 6am", "6am", "at 6:00 a.m.", "six a.m.", "She finishes at 6:00.", "at six a.m.", "at six am", "She finishes at 6 am.", "She finishes work at 6 am.", "She finishes work at six a.m.", "She finishes work at 6:00.", "She finishes work at 6:00 a.m."] + [f"{s} finishes {w}at six{e}." for s in ("She", "Tam") for w in ("", "work ") for e in ("", " in the morning", " o'clock", " o'clock in the morning")] + [f"{s} finishes {w}at 6{e}." for s in ("She", "Tam") for w in ("", "work ") for e in ("", " a.m", " o'clock", " in the morning")] + ["This week, she finishes work at six in the morning.", "This week she finishes work at six in the morning.", "She finishes work at six in the morning this week."], "What time: hỏi giờ.", "Bài viết “finishes at six in the morning”.", "Tuần này chị tan làm lúc mấy giờ? – Sáu giờ sáng.", "She finishes at six in the morning."),
 sa("Does she go to bed at seven in the evening?", ["No, she doesn't.", "No, she does not.", "No", "No she doesn't", "No she does not", "No, she goes to bed at seven in the morning.", "No, she doesn't. She goes to bed at seven in the morning.", "No, she does not. She goes to bed at seven in the morning.", "No, at seven in the morning.", "No, she doesn't go to bed at seven in the evening.", "She goes to bed at seven in the morning.", "No. She goes to bed at seven in the morning.", "No, she goes to bed at 7 a.m.", "No, she goes to bed at 7 in the morning.", "No, she goes to bed at 7 am.", "No, she doesn't. She goes to bed at 7 a.m.", "No, she doesn't. She goes to bed at 7 in the morning.", "No, she goes to bed at seven o'clock in the morning."], "Does …? → Yes, she does / No, she doesn't.", "Chị tan làm lúc sáu giờ sáng rồi đi ngủ lúc bảy giờ, tức là bảy giờ sáng.", "Chị có đi ngủ lúc bảy giờ tối không? – Không, bảy giờ sáng.", "No, she doesn't."),
 sa("What is Tam doing at two o'clock in the afternoon?", ["watering the flowers", "watering the flowers on her balcony", "watering flowers", "She is watering the flowers.", "She is watering the flowers on her balcony.", "Tam is watering the flowers.", "Tam is watering the flowers on her balcony.", "She is watering flowers.", "She is watering her flowers.", "She is watering flowers on her balcony.", "She is watering the flowers on the balcony.", "She is watering her flowers on her balcony.", "Tam is watering flowers.", "At two o'clock in the afternoon, she is watering the flowers.", "At two o'clock in the afternoon, she is watering the flowers on her balcony.", "She is watering the flowers on her balcony at two o'clock in the afternoon.", "It is two o'clock in the afternoon now, and Tam is watering the flowers on her balcony."], "What is … doing?: hỏi đang làm gì.", "Bài viết “Tam is watering the flowers on her balcony”.", "Hai giờ chiều chị Tâm đang làm gì? – Đang tưới hoa.", "She is watering the flowers."),
 sa("What is she going to do this evening?", ["cook dinner for her parents", "cook dinner", "to cook dinner for her parents", "She is going to cook dinner for her parents.", "She is going to cook dinner.", "Tam is going to cook dinner for her parents.", "Tam is going to cook dinner.", "This evening, she is going to cook dinner for her parents.", "She is going to cook dinner for her parents this evening.", "She is going to cook for her parents.", "She will cook dinner for her parents.", "This evening she is going to cook dinner for her parents.", "She is going to cook dinner this evening.", "cook dinner for her parents this evening", "This evening, she is going to cook dinner.", "This evening, Tam is going to cook dinner for her parents.", "Tam is going to cook for her parents.", "cook for her parents", "to cook dinner", "She will cook dinner."], "be going to + V: dự định.", "Bài viết “she is going to cook dinner for her parents”.", "Tối nay chị sẽ làm gì? – Nấu bữa tối cho bố mẹ.", "She is going to cook dinner for her parents."),
], """Bài kể một ngày của y tá trực đêm. Chú ý các thì: hiện tại đơn (starts, finishes), tiếp diễn (is watering), be going to (is going to cook).
Câu 3 phải suy luận: tan làm lúc sáu giờ sáng nên bảy giờ đi ngủ là buổi sáng.""", P6,
"""Chị Tâm, hàng xóm của tôi, là y tá ở một bệnh viện nhi. Tuần này chị làm ca đêm. Chị bắt đầu làm lúc mười giờ tối và tan làm lúc sáu giờ sáng. Sau giờ làm, chị ăn một bát súp nóng và đi ngủ lúc bảy giờ.
Bây giờ là hai giờ chiều và chị Tâm đang tưới hoa ở ban công. Tối nay, chị sẽ nấu bữa tối cho bố mẹ.""")

D = "Đọc – Điền từ"
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")
P7 = """My brother Kien is a teacher. He (1) ___ English at a school in Hai Phong. He works from Monday to Friday, so he has two days (2) ___ a week: Saturday and Sunday. His apartment is far (3) ___ the school, so he can't walk there. He goes to work (4) ___ motorbike.
His first class is at eight in the (5) ___, and he gets home at about six in the evening. After dinner, he usually listens (6) ___ music or (7) ___ a book. He never watches TV!"""
g7 = group("READING", "Bài 7. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "My brother Kien is a teacher. He ___ English at a school in Hai Phong.", "teaches", "Hiện tại đơn: teach → teaches.", "Kien là giáo viên, He số ít → teaches.", "Kiên, anh trai tôi, là giáo viên. Anh dạy tiếng Anh ở một trường tại Hải Phòng."),
 b(2, "He has two days ___ a week: Saturday and Sunday.", ["off", "free"], "a day off: một ngày nghỉ.", "Chỉ làm từ thứ Hai đến thứ Sáu → hai ngày nghỉ → off.", "Mỗi tuần anh có hai ngày nghỉ: thứ Bảy và Chủ nhật."),
 b(3, "His apartment is far ___ the school, so he can't walk there.", "from", "far from: xa.", "far đi với from.", "Căn hộ của anh xa trường nên anh không đi bộ đến đó được."),
 b(4, "He goes to work ___ motorbike.", "by", "by + phương tiện.", "by motorbike: bằng xe máy.", "Anh đi làm bằng xe máy."),
 b(5, "His first class is at eight in the ___, and he gets home at about six in the evening.", "morning", "in the morning: vào buổi sáng.", "Tối mới về nhà nên tiết đầu lúc tám giờ sáng → morning.", "Tiết đầu tiên của anh lúc tám giờ sáng, và khoảng sáu giờ tối anh về đến nhà."),
 b(6, "After dinner, he usually listens ___ music.", "to", "listen to: nghe.", "listen đi với to.", "Sau bữa tối, anh thường nghe nhạc."),
 b(7, "After dinner, he usually ___ a book.", "reads", "Hiện tại đơn: S số ít + V-s.", "a book → reads (cùng dạng với listens).", "Sau bữa tối, anh thường đọc sách."),
], """Từ cần điền gồm:
• Động từ: teaches, reads (He số ít nên thêm -s/-es). • Giới từ: far from, by motorbike, listens to. • off trong two days off; in the morning.""", P7,
"""Kiên, anh trai tôi, là giáo viên. Anh dạy tiếng Anh ở một trường tại Hải Phòng. Anh làm việc từ thứ Hai đến thứ Sáu nên mỗi tuần anh có hai ngày nghỉ: thứ Bảy và Chủ nhật. Căn hộ của anh xa trường nên anh không đi bộ đến đó được. Anh đi làm bằng xe máy.
Tiết đầu tiên của anh lúc tám giờ sáng, và khoảng sáu giờ tối anh về đến nhà. Sau bữa tối, anh thường nghe nhạc hoặc đọc sách. Anh không bao giờ xem ti vi!""")

HT = "Tình huống giao tiếp"
P8 = """Nam: Hi, Lan. This is my cousin, Tim.
Lan: Nice to meet you, Tim!
Tim: (1) ___
Lan: Where are you from, Tim?
Tim: (2) ___
Lan: (3) ___
Tim: It's small and beautiful, but it often rains.
Lan: (4) ___
Tim: Yes, I love it! The food is great.
Lan: (5) ___
Tim: For two weeks. I'm going home on Sunday.
Nam: Oh, it's seven o'clock. We have to go now. Bye, Lan!"""
A1, A2, A3, A4, A5, A6 = "Nice to meet you, too.", "I'm from Bath. It's a city in England.", "What's your city like?", "Do you like Viet Nam?", "How long are you staying here?", "What do you do?"
def dl(n, before, opts, ans, rule, why, wrong, vi):
    return m(HT, f"Chọn câu thích hợp cho chỗ trống ({n}):\n{before}", opts, ans, rule, why, wrong, vi, None, opts[ans], skill="Reading")
g8 = group("READING", "Bài 8. Hoàn thành hội thoại", "Đọc đoạn hội thoại và chọn câu thích hợp cho mỗi chỗ trống.", [
 dl(1, "Lan: Nice to meet you, Tim!\nTim: ___", [A6, A1, A4, A3], 1, "Đáp lại Nice to meet you: Nice to meet you, too.", "Tim chào lại Lan.", ["Câu này hỏi nghề nghiệp, không phải lời chào lại.", "Câu này hỏi cảm nghĩ về Việt Nam.", "Câu này hỏi về thành phố."], "Mình cũng rất vui được gặp bạn."),
 dl(2, "Lan: Where are you from, Tim?\nTim: ___", [A2, A3, A1, A5], 0, "Where are you from? → I'm from + nơi chốn.", "Câu hỏi về quê quán → I'm from Bath.", ["Đây là câu hỏi, không trả lời câu Where.", "Đây là lời chào.", "Đây là câu hỏi về thời gian ở lại."], "Mình đến từ Bath. Đó là một thành phố ở nước Anh."),
 dl(3, "Lan: ___\nTim: It's small and beautiful, but it often rains.", [A5, A4, A6, A3], 3, "What is … like?: thế nào.", "Tim tả thành phố (small, beautiful, rains) → hỏi What's your city like?", ["Câu này hỏi khoảng thời gian.", "Câu này cần trả lời Yes hoặc No.", "Câu này hỏi nghề nghiệp."], "Thành phố của bạn thế nào?"),
 dl(4, "Lan: ___\nTim: Yes, I love it! The food is great.", [A3, A6, A4, A2], 2, "Câu hỏi Do you …? trả lời Yes/No.", "Tim trả lời Yes, I love it → hỏi Do you like Viet Nam?", ["Câu hỏi What không trả lời bằng Yes.", "Câu hỏi What không trả lời bằng Yes.", "Đây là câu giới thiệu, không phải câu hỏi."], "Bạn có thích Việt Nam không?"),
 dl(5, "Lan: ___\nTim: For two weeks. I'm going home on Sunday.", [A4, A5, A2, A6], 1, "How long: hỏi khoảng thời gian.", "For two weeks là khoảng thời gian → How long.", ["Câu này cần trả lời Yes hoặc No.", "Đây là câu giới thiệu, không phải câu hỏi.", "Câu này hỏi nghề nghiệp."], "Bạn ở đây bao lâu?"),
], """Đọc câu đứng ngay trước và ngay sau chỗ trống:
Nice to meet you → Nice to meet you, too; Where … from → I'm from …; trả lời tả đặc điểm → What … like?; trả lời Yes → Do you …?; For two weeks → How long …?""", P8,
"""Nam: Chào Lan. Đây là Tim, anh họ mình.
Lan: Rất vui được gặp bạn, Tim!
Tim: Mình cũng rất vui được gặp bạn.
Lan: Bạn đến từ đâu, Tim?
Tim: Mình đến từ Bath. Đó là một thành phố ở nước Anh.
Lan: Thành phố của bạn thế nào?
Tim: Nhỏ và đẹp, nhưng hay mưa.
Lan: Bạn có thích Việt Nam không?
Tim: Có, mình rất thích! Đồ ăn rất ngon.
Lan: Bạn ở đây bao lâu?
Tim: Hai tuần. Chủ nhật này mình về nước.
Nam: Ồ, bảy giờ rồi. Bọn mình phải đi đây. Tạm biệt Lan!""")

g9 = group("WRITING", "Bài 9. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("Let's walk to the park!", "Why don't", ["we walk to the park", "we go to the park on foot", "we go for a walk to the park"], "Let's + V = Why don't we + V?", "Thêm we, giữ nguyên walk.", "Mình đi bộ ra công viên nhé?", "Why don't we walk to the park?"),
 rewrite("His face is round and friendly.", "He has", ["a round friendly face", "a round, friendly face", "a round and friendly face", "a friendly round face", "a friendly, round face", "a friendly and round face", "got a round friendly face", "got a round, friendly face", "got a round and friendly face"], "S's + N + is + adj = S has a + adj + N.", "face số ít nên thêm a.", "Anh ấy có khuôn mặt tròn và thân thiện.", "He has a round friendly face."),
 rewrite("Miss Nga is flying to Hue today.", "Miss Nga is going", ["to Hue by plane today", "by plane to Hue today", "to Hue today by plane", "to Hue by air today", "by air to Hue today", "to Hue by airplane today", "to go to Hue by plane today", "to travel to Hue by plane today", "to Hue on a plane today", "to fly to Hue today"], "fly to = go to … by plane.", "Sau going thêm to Hue by plane.", "Hôm nay cô Nga đi Huế bằng máy bay.", "Miss Nga is going to Hue by plane today."),
 rewrite("No lake in the country is deeper than this lake.", "This lake is", ["the deepest in the country", "the deepest lake in the country", "the deepest one in the country", "the deepest of all the lakes in the country", "deeper than any other lake in the country", "deeper than all the other lakes in the country", "deeper than all other lakes in the country", "deeper than every other lake in the country", "the country's deepest lake"], "No … deeper than X = X is the deepest.", "So sánh nhất: the deepest + in the country.", "Hồ này sâu nhất cả nước.", "This lake is the deepest in the country."),
 rewrite("Does your school have a swimming pool?", "Is", ["there a swimming pool in your school", "there a swimming pool at your school"], "Does X have + N? = Is there + N + in/at X?", "a swimming pool số ít → Is there.", "Trường bạn có bể bơi không?", "Is there a swimming pool in your school?"),
 rewrite("My uncle's garden is larger than our garden.", "Our garden is", ["smaller than my uncle's garden", "smaller than my uncle's", "not as large as my uncle's garden", "not as large as my uncle's", "not so large as my uncle's garden", "not so large as my uncle's", "not as big as my uncle's garden", "not as big as my uncle's", "not so big as my uncle's garden", "not so big as my uncle's", "less large than my uncle's garden", "less large than my uncle's"], "A is larger than B = B is smaller than A.", "Đổi vị trí hai khu vườn nên larger → smaller.", "Vườn nhà tôi nhỏ hơn vườn của chú tôi.", "Our garden is smaller than my uncle's garden."),
], """Các cặp câu tương đương:
Let's ↔ Why don't we; His face is round ↔ He has a round face; fly ↔ go by plane; No … deeper than ↔ the deepest; Does … have ↔ Is there … in; larger than ↔ smaller than.""")

def cm(s): return [s] + ([s.replace(",", "")] if "," in s else [])
g10 = group("WRITING", "Bài 10. Viết thư theo gợi ý", "Dùng từ gợi ý viết sáu câu trong lá thư Khang kể về nhà ông bà. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("I / stay / Phu Yen / my grandparents / now.", ["I am staying in Phu Yen with my grandparents now."], "now → hiện tại tiếp diễn; stay in + nơi, with + người.", "stay → am staying; thêm in, with.", "Bây giờ mình đang ở Phú Yên với ông bà."),
 cues("Their house / be / old / but / very / comfortable.", ["Their house is old but very comfortable.", "Their house is old, but very comfortable.", "Their house is old, but it is very comfortable.", "Their house is old but it is very comfortable."], "S số ít + is + tính từ; but nối hai ý trái ngược.", "be → is.", "Nhà ông bà cũ nhưng rất thoải mái."),
 cues("My bedroom / have / a big window, / and / I / can / see / the sea.", cm("My bedroom has a big window, and I can see the sea."), "S số ít + has; can + V nguyên mẫu.", "have → has; see giữ nguyên.", "Phòng ngủ của mình có cửa sổ to và mình nhìn thấy biển."),
 cues("Every morning, / Grandpa / and / I / go swimming / six o'clock.", cm("Every morning, Grandpa and I go swimming at six o'clock."), "S số nhiều + V nguyên mẫu; at + giờ.", "go giữ nguyên; thêm at.", "Sáng nào ông và mình cũng đi bơi lúc sáu giờ."),
 cues("My grandmother / always / cook / delicious / food / us.", ["My grandmother always cooks delicious food for us."], "S số ít + V-s; cook something for somebody.", "cook → cooks; thêm for.", "Bà luôn nấu đồ ăn ngon cho hai ông cháu."),
 cues("We / visit / an old lighthouse / tomorrow afternoon.", [f"We {v} an old lighthouse tomorrow afternoon." for v in ("are going to visit", "will visit", "are visiting", "will be visiting")], "tomorrow afternoon → be going to + V.", "visit → are going to visit.", "Chiều mai cả nhà sẽ đi thăm một ngọn hải đăng cổ."),
], """Sáu câu ghép lại thành bức thư kể kỳ nghỉ ở nhà ông bà. Chú ý thì: now → am staying; Every morning, always → hiện tại đơn; tomorrow → are going to visit.
Từ hay thiếu: stay in, with my grandparents, at six o'clock, cook food for us.""")

P11 = """Dear Anna,
Here is my new timetable. On Mondays, our first lesson (1) ___ math. It (2) ___ at half past seven and finishes (3) ___ a quarter past eight. Then we (4) ___ music for forty-five minutes.
The break is (5) ___ nine o'clock to twenty past nine. After the (6) ___, we have two English lessons. On Mondays, school is over at eleven. At home, my mom often cooks fish (7) ___ lunch.
My favorite subject is art. We have it only (8) ___ a week, on Thursday afternoons. What about you?
Love, Mai"""
g11 = group("READING", "Bài 11. Điền một từ vào lá thư", "Đọc lá thư về thời khóa biểu và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "On Mondays, our first lesson ___ math.", "is", "S số ít + is.", "our first lesson số ít → is.", "Thứ Hai, tiết đầu tiên của bọn mình là toán."),
 b(2, "It ___ at half past seven.", ["starts", "begins", "is"], "Hiện tại đơn: S số ít + V-s.", "Trái nghĩa với finishes → starts.", "Tiết học bắt đầu lúc bảy rưỡi."),
 b(3, "The first lesson finishes ___ a quarter past eight.", ["at", "around", "by", "about"], "at + giờ.", "a quarter past eight là giờ → at.", "Tiết đầu tiên kết thúc lúc tám giờ mười lăm."),
 b(4, "Then we ___ music for forty-five minutes.", ["have", "study", "learn", "do", "play", "practice", "practise"], "have + môn học: có tiết.", "music là môn học → have.", "Sau đó bọn mình học âm nhạc bốn mươi lăm phút."),
 b(5, "The break is ___ nine o'clock to twenty past nine.", "from", "from … to …: từ … đến …", "Có to nối hai mốc giờ → from.", "Giờ ra chơi từ chín giờ đến chín giờ hai mươi."),
 b(6, "The break is over at twenty past nine. After the ___, we have two English lessons.", ["break", "recess", "breaktime", "interval", "playtime"], "break: giờ ra chơi.", "Câu trước nói về giờ ra chơi → break.", "Sau giờ ra chơi, bọn mình có hai tiết tiếng Anh."),
 b(7, "At home, my mom often cooks fish ___ lunch.", "for", "for lunch: cho bữa trưa.", "cook something for lunch → for.", "Ở nhà, mẹ mình thường nấu cá cho bữa trưa."),
 b(8, "We have art only ___ a week, on Thursday afternoons.", "once", "once a week: một lần một tuần.", "Chỉ có chiều thứ Năm → once.", "Mỗi tuần bọn mình chỉ học mĩ thuật một lần, vào chiều thứ Năm."),
], """Từ cần điền trong thư kể thời khóa biểu:
• Động từ: is, starts, have. • Giới từ: at + giờ, from … to …, for lunch. • once a week: một lần một tuần. • break: giờ ra chơi.""", P11,
"""Anna thân mến,
Đây là thời khóa biểu mới của mình. Thứ Hai, tiết đầu tiên của bọn mình là toán. Tiết học bắt đầu lúc bảy rưỡi và kết thúc lúc tám giờ mười lăm. Sau đó bọn mình học âm nhạc bốn mươi lăm phút.
Giờ ra chơi từ chín giờ đến chín giờ hai mươi. Sau giờ ra chơi, bọn mình có hai tiết tiếng Anh. Thứ Hai, mười một giờ là tan học. Ở nhà, mẹ mình thường nấu cá cho bữa trưa.
Môn mình thích nhất là mĩ thuật. Mỗi tuần bọn mình chỉ học môn này một lần, vào chiều thứ Năm. Còn cậu thì sao?
Thân mến, Mai""")

SS = "So sánh"
P12 = """Dear Dave,
My parents and I are on Cat Ba Island. It is one of the (1) ___ (lovely) islands in the north of Viet Nam. It is much (2) ___ (small) than Phu Quoc, but it is (3) ___ (easy) to get here from Ha Noi than to Phu Quoc. We are staying in the (4) ___ (old) hotel in town. The beds are (5) ___ (comfortable) than my bed at home!
Today is (6) ___ (sunny) than yesterday, so we are going to the beach. The seafood here is the (7) ___ (fresh) in the area. I think this is the (8) ___ (interesting) trip of my life!
See you soon, Huy"""
def c(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(SS, f"Chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, re.sub(r"___ \([^)]+\)", lambda _: acc[0], sent))
g12 = group("LANGUAGE", "Bài 12. So sánh của tính từ", "Đọc bức thư và cho dạng so sánh đúng của tính từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 c(1, "It is one of the ___ (lovely) islands in the north of Viet Nam.", ["loveliest", "most lovely"], "one of the + so sánh nhất + danh từ số nhiều.", "lovely → loveliest (đổi y thành i).", "Đó là một trong những hòn đảo đẹp nhất miền bắc Việt Nam."),
 c(2, "It is much ___ (small) than Phu Quoc.", "smaller", "So sánh hơn: adj-er + than; much nhấn mạnh.", "Có than → smaller.", "Đảo nhỏ hơn Phú Quốc nhiều."),
 c(3, "It is ___ (easy) to get here from Ha Noi than to Phu Quoc.", "easier", "Tính từ đuôi -y: đổi y thành i, thêm -er.", "Có than → easier.", "Từ Hà Nội đến đây dễ hơn đến Phú Quốc."),
 c(4, "We are staying in the ___ (old) hotel in town.", "oldest", "So sánh nhất: the + adj-est.", "Sau the, phạm vi in town → oldest.", "Nhà mình đang ở khách sạn cổ nhất thị trấn."),
 c(5, "The beds are ___ (comfortable) than my bed at home!", "more comfortable", "So sánh hơn với tính từ dài: more + adj + than.", "comfortable là tính từ dài, có than → more comfortable.", "Giường thoải mái hơn giường của mình ở nhà!"),
 c(6, "Today is ___ (sunny) than yesterday.", ["sunnier", "more sunny"], "Tính từ đuôi -y: đổi y thành i, thêm -er.", "Có than → sunnier.", "Hôm nay nắng hơn hôm qua."),
 c(7, "The seafood here is the ___ (fresh) in the area.", "freshest", "So sánh nhất: the + adj-est.", "Sau the, phạm vi in the area → freshest.", "Hải sản ở đây tươi nhất vùng."),
 c(8, "I think this is the ___ (interesting) trip of my life!", "most interesting", "So sánh nhất với tính từ dài: the most + adj.", "Sau the, phạm vi of my life → most interesting.", "Mình nghĩ đây là chuyến đi thú vị nhất đời mình!"),
], """• Có than → so sánh hơn: smaller, easier, more comfortable, sunnier. • Có the và phạm vi → so sánh nhất: loveliest, oldest, freshest, most interesting.
• Đuôi -y đổi thành i: lovely → loveliest, easy → easier, sunny → sunnier. • Tính từ dài dùng more, most.""", P12,
"""Dave thân mến,
Bố mẹ mình và mình đang ở đảo Cát Bà. Đó là một trong những hòn đảo đẹp nhất miền bắc Việt Nam. Đảo nhỏ hơn Phú Quốc nhiều, nhưng từ Hà Nội đến đây dễ hơn đến Phú Quốc. Nhà mình đang ở khách sạn cổ nhất thị trấn. Giường thoải mái hơn giường của mình ở nhà!
Hôm nay nắng hơn hôm qua nên nhà mình sẽ ra biển. Hải sản ở đây tươi nhất vùng. Mình nghĩ đây là chuyến đi thú vị nhất đời mình!
Hẹn sớm gặp lại, Huy""")

exam(29, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12], 120)
