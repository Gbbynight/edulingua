import re
from dsl import ph, m, t, group, exam, rewrite, fix, order, two

g1 = group("LANGUAGE", "Bài 1. Tìm và sửa lỗi sai", "Mỗi câu (hoặc đoạn hội thoại ngắn) có một lỗi sai. Viết lại từ hoặc cụm từ đã sửa đúng.", [
 fix("Hoa isn't never late for school.", "isn't never", "is never", "never đã mang nghĩa phủ định, không dùng cùng isn't.", "Bỏ not: is never.", "Hoa không bao giờ đi học muộn.", "Hoa is never late for school.", more=[("is", "Hoa is never late for school."), ("isn't ever", "Hoa isn't ever late for school."), ("ever", "Hoa isn't ever late for school."), ("isn't late", "Hoa isn't late for school.")]),
 fix("After breakfast, she puts on her shoes and go to school.", "go", "goes", "Hai động từ nối bằng and cùng chủ ngữ thì cùng dạng.", "she puts on … and goes.", "Ăn sáng xong, bạn ấy đi giày rồi đến trường.", "After breakfast, she puts on her shoes and goes to school."),
 fix("Are you hungry? – Yes, I'm not. I'd like some rice.", "I'm not", "I am", "Trả lời khẳng định: Yes, I am.", "Câu sau muốn ăn cơm nên là Yes, I am.", "Bạn có đói không? – Có. Tôi muốn ăn cơm.", "Are you hungry? – Yes, I am. I'd like some rice.", more=[("am", "Are you hungry? – Yes, I am. I'd like some rice.")]),
 fix("What does you usually do when it's hot?", "does", "do", "Câu hỏi hiện tại đơn: What + do + you + V?", "Chủ ngữ you đi với do, không đi với does.", "Khi trời nóng bạn thường làm gì?", "What do you usually do when it's hot?"),
 fix("My flat is on the fiveth floor.", "fiveth", ["fifth", "5th"], "five → fifth: thứ năm.", "Số thứ tự của five viết là fifth.", "Căn hộ của tôi ở tầng năm.", "My flat is on the fifth floor."),
 fix("What do you spell your family name?", "What", "How", "How do you spell …?: đánh vần thế nào.", "Hỏi cách đánh vần → How.", "Họ của bạn đánh vần thế nào?", "How do you spell your family name?"),
 fix("There are three gooses near the pond.", "gooses", "geese", "Số nhiều đặc biệt: goose → geese.", "three + danh từ số nhiều → geese.", "Gần ao có ba con ngỗng.", "There are three geese near the pond."),
 fix("How many furniture is there in the room?", "many", "much", "furniture (đồ đạc) là danh từ không đếm được.", "Danh từ không đếm được đi với How much.", "Trong phòng có bao nhiêu đồ đạc?", "How much furniture is there in the room?", more=[("How much", "How much furniture is there in the room?")]),
 fix("My uncle never comes here in the winter. He hate the cold.", "hate", "hates", "Hiện tại đơn: he/she/it + V-s.", "He số ít → hates.", "Chú tôi không bao giờ đến đây vào mùa đông. Chú ghét lạnh.", "My uncle never comes here in the winter. He hates the cold."),
 fix("Nam and I am in the same class.", "am", "are", "A and I = we → are.", "Nam and I là hai người → are.", "Nam và tôi học cùng lớp.", "Nam and I are in the same class."),
], """Các lỗi trong bài:
• Phủ định hai lần: is never (không dùng isn't never). • Trả lời ngắn: Yes, I am / No, I'm not.
• Trợ động từ: What do you usually do. • Số thứ tự: fifth. • Từ hỏi: How do you spell.
• Danh từ: geese (số nhiều của goose); furniture không đếm được. • Hòa hợp chủ ngữ – động từ: goes, hates, Nam and I are.""")

D = "Đọc – Điền từ"
P2 = """Every morning, Duc gets up at half past five. He does morning exercise with his father and then (1) ___ a shower. His breakfast is usually a bowl (2) ___ noodles and some fruit. He goes to school (3) ___ his sister, Lan. They walk there because the school is (4) ___ to their house.
Lessons start at seven and finish at a quarter past eleven. Duc's favorite (5) ___ is geography because he likes learning about other countries. In the afternoon, he often (6) ___ (play) volleyball with his friends. He isn't very tall, but he can run very (7) ___ (quick).
Before dinner, Duc (8) ___ (help) his mother in the kitchen. In the evening, he does his homework (9) ___ two hours. He never (10) ___ up late at night because he has to get up early."""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, re.sub(r"___( \(\w+\))?", acc[0], sent), skill="Reading")
g2 = group("READING", "Bài 2. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống. Chỗ có từ trong ngoặc thì cho dạng đúng của từ đó.", [
 b(1, "He does morning exercise with his father and then ___ a shower.", ["takes", "has"], "take/have a shower: tắm vòi sen.", "He does … and takes: cùng chủ ngữ, cùng dạng.", "Bạn ấy tập thể dục buổi sáng với bố rồi đi tắm."),
 b(2, "His breakfast is usually a bowl ___ noodles and some fruit.", "of", "a bowl of: một bát.", "Từ chỉ vật đựng + of.", "Bữa sáng của bạn ấy thường là một bát mì và ít hoa quả."),
 b(3, "He goes to school ___ his sister, Lan.", "with", "with + người: cùng với.", "Đi cùng em gái → with.", "Bạn ấy đi học cùng em gái tên Lan."),
 b(4, "They walk there because the school is ___ to their house.", ["close", "near", "next"], "close to = near: gần.", "Đi bộ được vì trường gần nhà → close (hoặc next, near).", "Hai anh em đi bộ vì trường gần nhà."),
 b(5, "Duc's favorite ___ is geography because he likes learning about other countries.", ["subject", "class", "lesson"], "subject: môn học.", "geography (địa lý) là môn học → subject.", "Môn học yêu thích của Đức là địa lý vì bạn ấy thích tìm hiểu về các nước khác."),
 b(6, "In the afternoon, he often ___ (play) volleyball with his friends.", "plays", "Hiện tại đơn: he/she/it + V-s.", "often, he số ít → plays.", "Buổi chiều, bạn ấy thường chơi bóng chuyền với các bạn."),
 b(7, "He isn't very tall, but he can run very ___ (quick).", "quickly", "Trạng từ: quick → quickly.", "Bổ nghĩa cho động từ run → quickly.", "Bạn ấy không cao lắm nhưng chạy rất nhanh."),
 b(8, "Before dinner, Duc ___ (help) his mother in the kitchen.", "helps", "Hiện tại đơn: he/she/it + V-s.", "Thói quen, Duc số ít → helps.", "Trước bữa tối, Đức giúp mẹ trong bếp."),
 b(9, "In the evening, he does his homework ___ two hours.", "for", "for + khoảng thời gian.", "two hours là khoảng thời gian → for.", "Buổi tối, bạn ấy làm bài tập trong hai tiếng."),
 b(10, "He never ___ up late at night because he has to get up early.", ["stays", "sits"], "stay up late: thức khuya.", "Phải dậy sớm nên không thức khuya → stays.", "Bạn ấy không bao giờ thức khuya vì phải dậy sớm."),
], """Các cụm chỉ hoạt động hằng ngày: take a shower, a bowl of noodles, go to school with, close to, favorite subject, stay up late.
Cả đoạn nói thói quen nên dùng hiện tại đơn, he + V-s: takes, plays, helps, stays. Sau can run cần trạng từ quickly.""", P2,
"""Sáng nào Đức cũng dậy lúc năm rưỡi. Bạn ấy tập thể dục buổi sáng với bố rồi đi tắm. Bữa sáng của bạn ấy thường là một bát mì và ít hoa quả. Bạn ấy đi học cùng em gái tên Lan. Hai anh em đi bộ vì trường gần nhà.
Giờ học bắt đầu lúc bảy giờ và kết thúc lúc mười một giờ mười lăm. Môn học yêu thích của Đức là địa lý vì bạn ấy thích tìm hiểu về các nước khác. Buổi chiều, bạn ấy thường chơi bóng chuyền với các bạn. Bạn ấy không cao lắm nhưng chạy rất nhanh.
Trước bữa tối, Đức giúp mẹ trong bếp. Buổi tối, bạn ấy làm bài tập trong hai tiếng. Bạn ấy không bao giờ thức khuya vì phải dậy sớm.""")

P = "Phát âm"
g3 = group("LANGUAGE", "Bài 3. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "f**or**ty|ˈfɔːti|ɔː|bốn mươi", "c**or**n|kɔːn|ɔː|ngô", "act**or**|ˈæktə(r)|ə|nam diễn viên", "st**or**m|stɔːm|ɔː|cơn bão", ans=2),
 ph(P, "v**i**llage|ˈvɪlɪdʒ|ɪ|ngôi làng", "p**i**cture|ˈpɪktʃə(r)|ɪ|bức tranh", "w**i**ndow|ˈwɪndəʊ|ɪ|cửa sổ", "**i**sland|ˈaɪlənd|aɪ|hòn đảo", ans=3),
 ph(P, "dr**ea**m|driːm|iː|giấc mơ", "inst**ea**d|ɪnˈsted|e|thay vào đó", "m**ea**sure|ˈmeʒə(r)|e|đo", "sw**ea**ter|ˈswetə(r)|e|áo len", ans=0),
 ph(P, "**o**ver|ˈəʊvə(r)|əʊ|qua, trên", "l**o**se|luːz|uː|làm mất", "c**o**mb|kəʊm|əʊ|cái lược", "r**o**se|rəʊz|əʊ|hoa hồng", ans=1),
 ph(P, "plant**s**|plɑːnts|s|cây", "kite**s**|kaɪts|s|cái diều", "pear**s**|peəz|z|quả lê", "duck**s**|dʌks|s|con vịt", ans=2),
 ph(P, "arr**ow**|ˈærəʊ|əʊ|mũi tên", "elb**ow**|ˈelbəʊ|əʊ|khuỷu tay", "rainb**ow**|ˈreɪnbəʊ|əʊ|cầu vồng", "v**ow**el|ˈvaʊəl|aʊ|nguyên âm", ans=3),
 ph(P, "**au**nt|ɑːnt|ɑː|cô, dì", "**au**tumn|ˈɔːtəm|ɔː|mùa thu", "d**au**ghter|ˈdɔːtə(r)|ɔː|con gái", "c**au**se|kɔːz|ɔː|gây ra", ans=0),
 ph(P, "peach**es**|ˈpiːtʃɪz|ɪz|quả đào", "tomato**es**|təˈmɑːtəʊz|z|cà chua", "nos**es**|ˈnəʊzɪz|ɪz|cái mũi", "sandwich**es**|ˈsænwɪdʒɪz|ɪz|bánh kẹp", ans=1),
 ph(P, "**c**entury|ˈsentʃəri|s|thế kỷ", "dan**c**e|dɑːns|s|nhảy múa", "**c**ook|kʊk|k|nấu ăn", "pla**c**e|pleɪs|s|nơi chốn", ans=2),
 ph(P, "b**a**nd|bænd|æ|ban nhạc", "sn**a**ck|snæk|æ|đồ ăn vặt", "**a**ctor|ˈæktə(r)|æ|nam diễn viên", "b**a**by|ˈbeɪbi|eɪ|em bé", ans=3),
], """Điểm cần nhớ:
• or thường đọc /ɔː/ (corn, storm); đuôi -or không nhấn đọc /ə/ (actor). • island: i đọc /aɪ/, chữ s câm.
• ea đọc /iː/ (dream) hoặc /e/ (instead, sweater). • rose /rəʊz/ và lose /luːz/ viết giống nhau phần cuối nhưng đọc khác.
• au thường đọc /ɔː/ (autumn, daughter); aunt đọc /ɑː/. • c trước e thường đọc /s/, trước o thường đọc /k/.
• Đuôi -es đọc /ɪz/ sau /tʃ/, /dʒ/, /z/; tomatoes đọc /z/ vì trước đó là nguyên âm.""")

G = "Chọn đáp án đúng"
g4 = group("LANGUAGE", "Bài 4. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "I have a bad toothache, so I'm going to see a ___.", ["baker", "dentist", "librarian", "farmer"], 1, "toothache: đau răng; dentist: nha sĩ.", "Đau răng → đi khám nha sĩ.", ["baker: thợ làm bánh.", "librarian: thủ thư.", "farmer: nông dân."], "Tôi đau răng nặng nên tôi sẽ đi khám nha sĩ.", ["toothache|ˈtuːθeɪk|đau răng", "dentist|ˈdentɪst|nha sĩ"]),
 m(G, "It is twenty to ___.", ["nine", "half", "a quarter", "nine o'clock"], 0, "phút + to + giờ: … giờ kém …", "Sau to là giờ → nine (chín giờ kém hai mươi).", ["half đứng trước past.", "a quarter chỉ 15 phút, không phải giờ.", "o'clock chỉ dùng với giờ đúng."], "Bây giờ là chín giờ kém hai mươi."),
 m(G, "My grandmother doesn't eat ___ meat, only a little.", ["many", "a few", "some", "much"], 3, "much + danh từ không đếm được, câu phủ định.", "meat không đếm được, chỉ ăn một ít → not much.", ["many đi với danh từ đếm được số nhiều.", "a few đi với danh từ đếm được số nhiều.", "some thường dùng trong câu khẳng định."], "Bà tôi không ăn nhiều thịt, chỉ một ít."),
 m(G, "There is ___ noise in the street in the morning.", ["a lot", "many", "a lot of", "a few"], 2, "a lot of + danh từ.", "noise không đếm được → a lot of.", ["Thiếu of trước danh từ.", "many đi với danh từ đếm được số nhiều.", "a few đi với danh từ đếm được số nhiều."], "Buổi sáng ngoài phố rất ồn.", ["noise|nɔɪz|tiếng ồn"]),
 m(G, "My brother ___ and play the drums.", ["can sing", "can sings", "cans sing", "sings"], 0, "can + V nguyên mẫu, dùng chung cho hai động từ.", "can sing and (can) play.", ["Sau can động từ không thêm -s.", "can không thêm -s.", "Nếu dùng sings thì động từ sau phải là plays."], "Anh trai tôi biết hát và chơi trống.", ["drum|drʌm|cái trống"]),
 m(G, "Da Lat is a city ___ many beautiful flowers.", ["on", "to", "by", "with"], 3, "with + danh từ: có, với.", "Thành phố có nhiều hoa → with.", ["on chỉ vị trí bên trên, thứ, ngày.", "to chỉ hướng đi.", "by chỉ phương tiện, vị trí bên cạnh."], "Đà Lạt là thành phố có nhiều hoa đẹp."),
 m(G, "Her dream is ___ a famous writer.", ["become", "to become", "becomes", "became"], 1, "Her dream is + to V.", "Nói về ước mơ → to become.", ["Thiếu to.", "is không đi trước động từ đã chia.", "became là quá khứ, không đứng sau is."], "Ước mơ của cô ấy là trở thành nhà văn nổi tiếng.", ["dream|driːm|ước mơ"]),
 m(G, "What are we having ___ dessert tonight?", ["in", "of", "for", "on"], 2, "have … for + bữa ăn, món: ăn gì.", "for dessert: món tráng miệng.", ["Không nói in dessert.", "Không nói of dessert.", "Không nói on dessert."], "Tối nay mình ăn gì tráng miệng?", ["dessert|dɪˈzɜːt|món tráng miệng"]),
 m(G, "This room is ___ brighter than that one.", ["much", "more", "many", "most"], 0, "much + so sánh hơn: hơn nhiều.", "brighter đã là so sánh hơn → much brighter.", ["Không dùng more với tính từ đã thêm -er.", "many không đứng trước so sánh hơn của tính từ.", "most dùng cho so sánh nhất."], "Căn phòng này sáng hơn căn kia nhiều."),
 m(G, "Yuki is from ___. She speaks ___.", ["Japanese / Japan", "Japan / Japanese", "Japan / Japan", "Japanese / Japanese"], 1, "from + tên nước; speak + tên ngôn ngữ.", "Japan: nước Nhật; Japanese: tiếng Nhật.", ["Đảo ngược tên nước và ngôn ngữ.", "Japan không phải tên ngôn ngữ.", "Japanese không phải tên nước."], "Yuki đến từ Nhật Bản. Bạn ấy nói tiếng Nhật."),
 m(G, "___ the four seasons, I like spring best.", ["In", "On", "To", "Of"], 3, "Of + nhóm: trong số.", "Chọn một trong bốn mùa → Of the four seasons.", ["Khi nêu một nhóm có số lượng, dùng Of.", "On không chỉ một nhóm để chọn.", "To không chỉ một nhóm để chọn."], "Trong bốn mùa, tôi thích mùa xuân nhất."),
 m(G, "February usually has ___ days.", ["thirty-one", "thirty", "twenty-eight", "twenty-seven"], 2, "Số ngày trong tháng.", "Tháng Hai thường có 28 ngày; năm nhuận có 29 ngày.", ["31 ngày là các tháng như tháng Một, tháng Ba.", "30 ngày là các tháng như tháng Tư, tháng Sáu.", "Không có tháng nào có 27 ngày."], "Tháng Hai thường có hai mươi tám ngày."),
 m(G, "“Do you want tea or coffee?” – “___”", ["Yes, I do.", "Coffee, please.", "No, I don't.", "Yes, please."], 1, "Câu hỏi lựa chọn (or) trả lời bằng một phương án.", "Chọn một trong hai đồ uống → Coffee, please.", ["Câu hỏi lựa chọn không trả lời Yes/No.", "Câu hỏi lựa chọn không trả lời Yes/No.", "Yes, please không cho biết chọn món nào."], "“Bạn muốn uống trà hay cà phê?” – “Cho tôi cà phê.”"),
 m(G, "Please listen ___ me. I'm talking ___ you.", ["to / to", "for / to", "to / for", "at / with"], 0, "listen to; talk to + người.", "Cả hai đều dùng to.", ["Nghe ai nói dùng listen to.", "Không nói talk for you với nghĩa nói với bạn.", "Không nói listen at."], "Hãy nghe tôi nói. Tôi đang nói với bạn."),
 m(G, "Our car isn't working. We need a good ___.", ["architect", "nurse", "singer", "mechanic"], 3, "mechanic: thợ sửa máy, sửa xe.", "Xe hỏng → cần thợ sửa xe.", ["architect: kiến trúc sư.", "nurse: y tá.", "singer: ca sĩ."], "Xe của chúng tôi bị hỏng. Chúng tôi cần một thợ sửa xe giỏi.", ["mechanic|məˈkænɪk|thợ máy"]),
 m(G, "My hands are dirty. I need to ___ them.", ["brush", "comb", "wash", "draw"], 2, "wash one's hands: rửa tay.", "Tay bẩn → rửa.", ["brush đi với teeth, hair.", "comb đi với hair.", "draw: vẽ."], "Tay tôi bẩn. Tôi cần rửa tay."),
 m(G, "An is only twelve, but he is as ___ as his father.", ["taller", "tall", "tallest", "the tallest"], 1, "as + tính từ thường + as: bằng.", "Giữa as … as dùng tall.", ["Giữa as … as không dùng so sánh hơn.", "Giữa as … as không dùng so sánh nhất.", "Giữa as … as không dùng so sánh nhất."], "An mới mười hai tuổi nhưng cao bằng bố."),
 m(G, "“Where is Dad?” – “He ___ the car in the yard.”", ["washes", "wash", "washing", "is washing"], 3, "Hiện tại tiếp diễn: việc đang diễn ra.", "Hỏi bố đang ở đâu lúc này → is washing.", ["washes chỉ thói quen.", "wash không đi với he.", "washing thiếu to be."], "“Bố đâu rồi?” – “Bố đang rửa xe ngoài sân.”"),
 m(G, "The river is dirty because people throw ___ into it.", ["trash", "clouds", "music", "stars"], 0, "trash: rác.", "Ném rác xuống sông làm sông bẩn.", ["clouds: mây, không ném được.", "music: âm nhạc, không ném được.", "stars: ngôi sao, không ném được."], "Dòng sông bẩn vì người ta vứt rác xuống đó.", ["trash|træʃ|rác"]),
 m(G, "I'm bored. There is ___ to do here.", ["anything", "nobody", "nothing", "everything"], 2, "nothing: không có gì.", "Chán vì không có gì để làm → nothing.", ["anything thường dùng trong câu phủ định, câu hỏi.", "nobody chỉ người.", "Nếu có mọi thứ để làm thì không chán."], "Tôi chán. Ở đây không có gì để làm."),
], """Các điểm chính:
• much + danh từ không đếm được (câu phủ định); a lot of; much + so sánh hơn. • as tall as. • Of the four seasons.
• Giới từ: listen to, talk to, for dessert, a city with many flowers. • Nghề nghiệp: dentist, mechanic.
• Câu hỏi có or: chọn một phương án để trả lời. • Tên nước Japan, ngôn ngữ Japanese.""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g5 = group("LANGUAGE", "Bài 5. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "Look at the sky! The sun ___. (shine)", ["is shining", "'s shining"], "Hiện tại tiếp diễn: dấu hiệu Look!", "The sun số ít → is shining (bỏ e).", "Nhìn bầu trời kìa! Mặt trời đang chiếu sáng.", ["shine|ʃaɪn|chiếu sáng"]),
 t(C, "___ your mother ___ dinner every evening? (cook)" + TW, two("Does", "cook"), "Does + S số ít + V nguyên mẫu?", "every evening, your mother số ít → Does … cook.", "Tối nào mẹ bạn cũng nấu bữa tối à?", None, "Does your mother cook dinner every evening?"),
 t(C, "My teacher usually wears a dress, but today she ___ trousers. (wear)", ["is wearing", "'s wearing"], "Hiện tại tiếp diễn: việc hôm nay khác thường lệ.", "today đối lập với usually → is wearing.", "Cô giáo tôi thường mặc váy, nhưng hôm nay cô mặc quần dài.", ["trousers|ˈtraʊzəz|quần dài"]),
 t(C, "Tomorrow is Sunday. We ___ our old teacher. (visit)", ["are going to visit", "'re going to visit", "will visit", "'ll visit", "are visiting", "'re visiting"], "be going to + V: dự định.", "Tomorrow, We → are going to visit.", "Ngày mai là Chủ nhật. Chúng tôi sẽ đến thăm cô giáo cũ."),
 t(C, "You shouldn't ___ your bike in the rain. (leave)", "leave", "shouldn't + V nguyên mẫu: không nên.", "Sau shouldn't dùng leave.", "Bạn không nên để xe đạp ngoài mưa."),
 t(C, "Please ___ him now. He is in a meeting. (not call)", ["don't call", "do not call"], "Câu mệnh lệnh phủ định: Don't + V.", "Đang họp nên đừng gọi → don't call.", "Xin đừng gọi cho anh ấy lúc này. Anh ấy đang họp.", ["meeting|ˈmiːtɪŋ|cuộc họp"]),
 t(C, "___ it often ___ in your country in winter? (snow)" + TW, two("Does", "snow"), "Does + it + V nguyên mẫu?", "often, it số ít → Does … snow.", "Mùa đông ở nước bạn có hay có tuyết không?", None, "Does it often snow in your country in winter?"),
 t(C, "My father, with two of his friends, ___ to Ha Noi at the moment. (drive)", ["is driving", "'s driving"], "Chủ ngữ là danh từ đứng trước with.", "Chủ ngữ chính là My father (số ít) → is driving.", "Lúc này bố tôi cùng hai người bạn đang lái xe đi Hà Nội."),
], """Lưu ý:
• usually wears – today she is wearing. • Chủ ngữ có with: chia theo danh từ đứng trước with (My father, with his friends, is …).
• Tomorrow → be going to + V. • shouldn't, don't + V nguyên mẫu. • Câu hỏi: Does it often snow …?""")

A = "Mạo từ"
g6 = group("LANGUAGE", "Bài 6. A, an, some, any", "Điền a, an, some hoặc any vào mỗi chỗ trống.", [
 t(A, "My mother needs ___ dozen eggs for the party.", "a", "a dozen: một tá.", "Cụm cố định a dozen + danh từ số nhiều.", "Mẹ tôi cần một tá trứng cho bữa tiệc.", ["dozen|ˈdʌzn|tá (12 cái)"]),
 t(A, "There are ___ ducks on the lake. Let's feed them.", "some", "some dùng trong câu khẳng định với danh từ số nhiều.", "Câu khẳng định, ducks số nhiều → some.", "Trên hồ có mấy con vịt. Mình cho chúng ăn đi."),
 t(A, "There aren't ___ trains after ten o'clock at night.", "any", "any dùng trong câu phủ định.", "aren't, trains số nhiều → any.", "Sau mười giờ đêm không có chuyến tàu nào."),
 t(A, "She is wearing a white shirt and ___ orange skirt.", "an", "an + âm nguyên âm.", "Từ đứng ngay sau là orange, bắt đầu bằng âm nguyên âm → an.", "Cô ấy mặc áo sơ mi trắng và chân váy màu cam.", ["skirt|skɜːt|chân váy"]),
 t(A, "Do you have ___ questions about the lesson?", "any", "any thường dùng trong câu hỏi.", "Câu hỏi, questions số nhiều → any.", "Các em có câu hỏi nào về bài học không?"),
 t(A, "We need ___ sugar for the cake. Please go to the shop.", "some", "some dùng trong câu khẳng định với danh từ không đếm được.", "sugar không đếm được → some.", "Chúng ta cần ít đường để làm bánh. Con ra cửa hàng nhé."),
], """• a dozen + danh từ số nhiều: a dozen eggs. • an orange skirt: chọn a/an theo từ đứng ngay sau.
• some thường dùng trong câu khẳng định; any thường dùng trong câu phủ định, câu hỏi.""")

g7 = group("WRITING", "Bài 7. Sắp xếp câu", "Sắp xếp các từ thành câu hoàn chỉnh. Câu có ghi (câu kể) thì viết câu kể, các câu còn lại viết câu hỏi.", [
 order("next / library / to / our / the / is / classroom (câu kể)", ["Our classroom is next to the library.", "The library is next to our classroom.", "Our library is next to the classroom.", "The classroom is next to our library.", "Next to our classroom is the library.", "Next to the library is our classroom.", "Next to our library is the classroom.", "Next to the classroom is our library."], "next to + nơi chốn: bên cạnh.", "Hai nơi ở cạnh nhau nên đổi vị trí đều đúng.", "Lớp học của chúng tôi ở cạnh thư viện."),
 order("does / your / Saturday / what / every / do / sister", ["What does your sister do every Saturday?", "Every Saturday, what does your sister do?", "Every Saturday what does your sister do?"], "What + does + S + do + thời gian?", "every Saturday đứng cuối câu.", "Thứ Bảy nào chị bạn cũng làm gì?"),
 order("like / you / my / to / would / photos / see", ["Would you like to see my photos?"], "Would you like + to V?: mời.", "to see my photos.", "Bạn có muốn xem ảnh của tôi không?"),
 order("the / flows / river / city / through / our (câu kể)", ["The river flows through our city.", "Our river flows through the city."], "flow through: chảy qua.", "through our city.", "Dòng sông chảy qua thành phố của chúng tôi."),
 order("usually / cool / the / is / autumn / weather / in (câu kể)", ["The weather is usually cool in autumn.", "In autumn, the weather is usually cool.", "In autumn the weather is usually cool.", "The weather in autumn is usually cool.", "Usually, the weather is cool in autumn.", "Usually the weather is cool in autumn.", "Usually, the weather in autumn is cool.", "Usually the weather in autumn is cool.", "Weather is usually cool in the autumn.", "In the autumn, weather is usually cool.", "In the autumn weather is usually cool.", "Weather in the autumn is usually cool."], "Trạng từ tần suất đứng sau to be.", "is usually cool; in autumn.", "Mùa thu thời tiết thường mát mẻ."),
 order("you / going / what / are / to / your / for / mother's / buy / birthday", ["What are you going to buy for your mother's birthday?", "For your mother's birthday, what are you going to buy?", "For your mother's birthday what are you going to buy?"], "What + are + you + going to + V?", "for your mother's birthday.", "Bạn định mua gì cho sinh nhật mẹ?"),
 order("wants / early / he / tired / because / to / he / go / is / bed / to (câu kể)", ["He wants to go to bed early because he is tired.", "Because he is tired, he wants to go to bed early.", "Because he is tired he wants to go to bed early.", "He wants to go early to bed because he is tired.", "Because he is tired, he wants to go early to bed.", "Because he is tired he wants to go early to bed."], "S + V + because + lý do.", "wants to go to bed early; he is tired.", "Anh ấy muốn đi ngủ sớm vì mệt."),
 order("by / to / travels / every / work / aunt / my / train / day (câu kể)", ["My aunt travels to work by train every day.", "Every day, my aunt travels to work by train.", "Every day my aunt travels to work by train.", "My aunt travels to work every day by train.", "My aunt travels by train to work every day.", "Every day, my aunt travels by train to work.", "Every day my aunt travels by train to work.", "My aunt travels every day to work by train.", "My aunt travels every day by train to work."], "travel to + nơi chốn + by + phương tiện.", "to work, by train, every day.", "Ngày nào dì tôi cũng đi làm bằng tàu hỏa."),
], """Ghép cụm trước: next to the library, would like to see, flow through, go to bed early, travel to work by train.
Trạng từ usually đứng sau to be (is usually cool). Mệnh đề because có thể đứng đầu câu, khi đó cần dấu phẩy.""")

W = "Cấu tạo từ"
g8 = group("LANGUAGE", "Bài 8. Cấu tạo từ", "Cho dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(W, "I have a ___, so I can't listen to loud music. (head)", "headache", "head + ache = headache: đau đầu.", "Không nghe được nhạc to → đau đầu.", "Tôi bị đau đầu nên không nghe được nhạc to.", ["headache|ˈhedeɪk|đau đầu"]),
 t(W, "The desert is a hot and ___ place. (sand)", "sandy", "sand + -y = sandy: có cát.", "Trước danh từ place cần tính từ → sandy.", "Sa mạc là nơi nóng và đầy cát.", ["desert|ˈdezət|sa mạc", "sandy|ˈsændi|có cát"]),
 t(W, "Today is the ___ day of the year. It is 39 degrees. (hot)", "hottest", "So sánh nhất: hot → hottest (gấp đôi t).", "Sau the, trong phạm vi of the year → hottest.", "Hôm nay là ngày nóng nhất trong năm. Trời 39 độ.", ["degree|dɪˈɡriː|độ"]),
 t(W, "Shh! Three ___ are sleeping in this room. (baby)", "babies", "Phụ âm + y: đổi y thành ies.", "Three + danh từ số nhiều → babies.", "Suỵt! Ba em bé đang ngủ trong phòng này."),
 t(W, "Mr. Minh has three shops. He is a successful ___. (business)", ["businessman", "businessperson"], "business + man = businessman: doanh nhân.", "Sau a successful cần danh từ chỉ người, he → businessman.", "Ông Minh có ba cửa hàng. Ông là một doanh nhân thành đạt.", ["businessman|ˈbɪznəsmən|doanh nhân"]),
 t(W, "Mozart is a famous ___. (music)", "musician", "music + -ian = musician: nhạc sĩ, nhạc công.", "Sau a famous cần danh từ chỉ người → musician.", "Mozart là một nhạc sĩ nổi tiếng.", ["musician|mjuˈzɪʃn|nhạc sĩ"]),
 t(W, "People in this town are very ___. They always show us the way. (help)", "helpful", "help + -ful = helpful: hay giúp đỡ.", "are very + tính từ → helpful.", "Người dân thị trấn này rất hay giúp đỡ. Họ luôn chỉ đường cho chúng tôi.", ["helpful|ˈhelpfl|hay giúp đỡ"]),
 t(W, "The ___ of this tower is 50 meters. (high)", "height", "high (cao) → height (chiều cao).", "Sau The và trước of cần danh từ → height.", "Chiều cao của tòa tháp này là 50 mét.", ["height|haɪt|chiều cao"]),
], """Các cách cấu tạo từ: ghép từ (headache, businessman); hậu tố -y (sandy), -ian (musician), -ful (helpful).
Danh từ đặc biệt: high → height. Quy tắc viết: hot → hottest; baby → babies.""")

g9 = group("WRITING", "Bài 9. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("What is the height of Fansipan?", "How high", ["is Fansipan"], "What is the height of X? = How high is X?", "Hỏi chiều cao của núi → How high is.", "Fansipan cao bao nhiêu?", "How high is Fansipan?"),
 rewrite("The soup is very hot. I can't eat it.", "The soup is too", ["hot for me to eat", "hot to eat"], "too + adj + for somebody + to V: quá … để.", "too hot for me to eat, không có it ở cuối.", "Súp quá nóng, tôi không ăn được.", "The soup is too hot for me to eat."),
 rewrite("Khang is the fastest runner in my school.", "Nobody in my school runs", ["faster than Khang", "as fast as Khang", "so fast as Khang", "faster than Khang does", "as fast as Khang does"], "the fastest = Nobody … faster than.", "runner → runs; the fastest → faster than Khang.", "Không ai trong trường tôi chạy nhanh hơn Khang.", "Nobody in my school runs faster than Khang."),
 rewrite("Lan goes to the market because she wants to buy vegetables.", "Lan goes to the market to", ["buy vegetables", "buy some vegetables"], "to + V chỉ mục đích.", "because she wants to buy = to buy.", "Lan đi chợ để mua rau.", "Lan goes to the market to buy vegetables."),
 rewrite("My sister goes to the office by motorbike.", "My sister rides", ["her motorbike to the office", "a motorbike to the office", "her motorbike to her office", "to the office by motorbike", "to the office on her motorbike", "a motorbike to her office", "to the office on a motorbike"], "go … by motorbike = ride a motorbike.", "Sau rides thêm her motorbike.", "Chị tôi đi xe máy đến văn phòng.", "My sister rides her motorbike to the office."),
 rewrite("Are there any tall buildings in your town?", "Does your town", ["have any tall buildings", "have tall buildings"], "Are there + N + in X? = Does X have + N?", "your town số ít → Does … have.", "Thị trấn của bạn có tòa nhà cao nào không?", "Does your town have any tall buildings?"),
 rewrite("Mr. Hai is Tuan's father.", "Mr. Hai has", ["a son, Tuan", "a son Tuan", "a son called Tuan", "a son named Tuan", "a son whose name is Tuan"], "A is B's father = A has a son, B.", "Tuấn là con trai → a son, Tuan.", "Chú Hải có một con trai tên Tuấn.", "Mr. Hai has a son, Tuan."),
 rewrite("This street is narrow.", "It is", ["a narrow street"], "S + is + adj = It is + a/an + adj + N.", "narrow đứng trước street, thêm a.", "Đó là một con phố hẹp.", "It is a narrow street.", ["narrow|ˈnærəʊ|hẹp"]),
], """Các cặp câu tương đương:
the height of ↔ How high; very hot, can't eat ↔ too hot (for me) to eat; the fastest ↔ Nobody … faster than; because she wants to buy ↔ to buy; by motorbike ↔ ride a motorbike; Are there … in X ↔ Does X have; Tuan's father ↔ has a son, Tuan.""")

R = "Đọc hiểu"
P10 = """Mrs. Thoa has a small farm near Da Lat. She grows strawberries and flowers. The strawberries are ready in the dry season, and many visitors come to pick them. Behind the house, there is a fish pond and a vegetable garden.
Mrs. Thoa has about thirty chickens, and they lay a lot of eggs. She sells the eggs at the market every morning. She also has two dogs. They don't work; they just sleep in the sun all day! Mrs. Thoa's work is hard, but she loves her farm because the air is fresh and life is peaceful."""
def sa(ques, acc, rule, why, vi, full):
    return t(R, f"Trả lời câu hỏi, dùng từ trong bài:\n{ques}", acc, rule, why, vi, None, f"{ques} {full}", skill="Reading")
th = ["about thirty", "about 30", "thirty", "30"]
g10 = group("READING", "Bài 10. Đọc và trả lời câu hỏi", "Đọc đoạn văn và trả lời câu hỏi bằng từ ngữ trong bài. Có thể trả lời ngắn gọn hoặc viết cả câu.", [
 sa("What does Mrs. Thoa grow for visitors to pick?", ["strawberries", "the strawberries", "She grows strawberries.", "Mrs. Thoa grows strawberries.", "She grows strawberries for visitors to pick.", "Mrs. Thoa grows strawberries for visitors to pick.", "They are strawberries."], "What: hỏi vật.", "Bài viết “The strawberries are ready …, and many visitors come to pick them”.", "Cô Thoa trồng gì để khách đến hái? – Dâu tây.", "She grows strawberries."),
 sa("Where is the fish pond?", ["behind the house", "It is behind the house.", "behind her house", "It is behind her house.", "The fish pond is behind the house.", "The fish pond is behind her house.", "behind Mrs. Thoa's house", "Behind the house, there is a fish pond.", "Behind the house there is a fish pond.", "There is a fish pond behind the house.", "The fish pond is behind Mrs. Thoa's house.", "It is behind Mrs. Thoa's house."], "Where: hỏi nơi chốn.", "Bài viết “Behind the house, there is a fish pond”.", "Ao cá ở đâu? – Phía sau nhà.", "It is behind the house."),
 sa("How many chickens does she have?", th + [f"{x} chickens" for x in th] + [f"{s} has {x}{c}." for s in ("She", "Mrs. Thoa") for x in th for c in (" chickens", "")], "How many: hỏi số lượng.", "Bài viết “about thirty chickens”.", "Cô ấy có bao nhiêu con gà? – Khoảng ba mươi con.", "She has about thirty chickens."),
 sa("Where does she sell the eggs?", ["at the market", "in the market", "the market", "at the market every morning", "in the market every morning"] + [f"{s} sells {o} {p} the market{e}." for s in ("She", "Mrs. Thoa") for o in ("the eggs", "them", "eggs") for p in ("at", "in") for e in ("", " every morning")], "Where: hỏi nơi chốn.", "Bài viết “She sells the eggs at the market”.", "Cô ấy bán trứng ở đâu? – Ở chợ.", "She sells the eggs at the market."),
 sa("Do the two dogs work on the farm?", ["No, they don't.", "No, they do not.", "No", "No they don't", "No, they don't work.", "No, they don't work on the farm.", "They don't work.", "No, they just sleep.", "No, they just sleep in the sun all day.", "No, they just sleep all day.", "No, they don't. They just sleep in the sun all day.", "No, they don't work. They just sleep in the sun all day."], "Do …? → Yes, they do / No, they don't.", "Bài viết “They don't work; they just sleep in the sun all day”.", "Hai con chó có làm việc ở trang trại không? – Không.", "No, they don't."),
], """Tìm từ khóa của câu hỏi trong bài: visitors, pick → strawberries; fish pond → behind the house; chickens → about thirty; sell the eggs → at the market; dogs → don't work.
Câu hỏi Do …? trả lời bằng Yes, they do hoặc No, they don't.""", P10,
"""Cô Thoa có một trang trại nhỏ gần Đà Lạt. Cô trồng dâu tây và hoa. Dâu chín vào mùa khô và nhiều khách đến hái. Phía sau nhà có một ao cá và một vườn rau.
Cô Thoa có khoảng ba mươi con gà, chúng đẻ rất nhiều trứng. Sáng nào cô cũng bán trứng ở chợ. Cô còn có hai con chó. Chúng chẳng làm việc gì, chỉ ngủ dưới nắng cả ngày! Công việc của cô Thoa vất vả, nhưng cô yêu trang trại của mình vì không khí trong lành và cuộc sống yên bình.""")

exam(17, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10], 120)
