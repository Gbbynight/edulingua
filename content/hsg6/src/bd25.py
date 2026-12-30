import re
from dsl import ph, m, t, group, exam, rewrite, cues, pick, two

P = "Phát âm"
g1 = group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "**g**iraffe|dʒəˈrɑːf|dʒ|hươu cao cổ", "**g**arden|ˈɡɑːdn|ɡ|khu vườn", "lar**g**e|lɑːdʒ|dʒ|rộng", "pa**g**e|peɪdʒ|dʒ|trang sách", ans=1),
 ph(P, "cl**ea**n|kliːn|iː|sạch", "sp**ea**k|spiːk|iː|nói", "t**ea**|tiː|iː|trà", "h**ea**d|hed|e|cái đầu", ans=3),
 ph(P, "heal**th**|helθ|θ|sức khỏe", "**th**ick|θɪk|θ|dày", "fa**th**er|ˈfɑːðə(r)|ð|bố", "**th**ousand|ˈθaʊznd|θ|nghìn", ans=2),
 ph(P, "d**ee**r|dɪə(r)|ɪə|con hươu", "sh**ee**p|ʃiːp|iː|con cừu", "sw**ee**t|swiːt|iː|ngọt", "f**ee**d|fiːd|iː|cho ăn", ans=0),
 ph(P, "st**o**ve|stəʊv|əʊ|bếp lò", "l**o**ng|lɒŋ|ɒ|dài", "b**o**ne|bəʊn|əʊ|xương", "j**o**ke|dʒəʊk|əʊ|chuyện đùa", ans=1),
 ph(P, "p**ay**s|peɪz|eɪ|trả tiền", "tod**ay**|təˈdeɪ|eɪ|hôm nay", "s**ay**s|sez|e|nói", "M**ay**|meɪ|eɪ|tháng Năm", ans=2),
 ph(P, "kniv**es**|naɪvz|z|con dao", "glass**es**|ˈɡlɑːsɪz|ɪz|cốc, kính mắt", "orang**es**|ˈɒrɪndʒɪz|ɪz|quả cam", "bus**es**|ˈbʌsɪz|ɪz|xe buýt", ans=0),
 ph(P, "J**u**ne|dʒuːn|uː|tháng Sáu", "r**u**le|ruːl|uː|quy tắc", "fl**u**te|fluːt|uː|sáo", "b**u**tter|ˈbʌtə(r)|ʌ|bơ", ans=3),
 ph(P, "informa**ti**on|ˌɪnfəˈmeɪʃn|ʃ|thông tin", "sugges**ti**on|səˈdʒestʃən|tʃ|lời gợi ý", "direc**ti**on|dəˈrekʃn|ʃ|phương hướng", "competi**ti**on|ˌkɒmpəˈtɪʃn|ʃ|cuộc thi", ans=1),
 ph(P, "kit**ch**en|ˈkɪtʃɪn|tʃ|nhà bếp", "**ch**air|tʃeə(r)|tʃ|ghế", "or**ch**id|ˈɔːkɪd|k|hoa lan", "**ch**eese|tʃiːz|tʃ|pho mát", ans=2),
], """Điểm cần nhớ:
• g đọc /dʒ/ trong giraffe, large, page; đọc /ɡ/ trong garden. • ee thường đọc /iː/, đứng trước r đọc /ɪə/ (deer).
• says đọc /sez/, khác pays /peɪz/. • -tion thường đọc /ʃn/; sau s đọc /tʃən/ (suggestion). • ch trong orchid đọc /k/.
• Đuôi -es đọc /ɪz/ sau /s/, /dʒ/ (glasses, buses, oranges); knives đọc /z/ sau /v/.""")

G = "Chọn đáp án đúng"
g2 = group("LANGUAGE", "Bài 2. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "It's late, children. Let's ___ to bed.", ["to go", "go", "going", "goes"], 1, "Let's + V nguyên mẫu.", "Sau Let's dùng go.", ["Sau Let's không có to.", "Sau Let's không dùng V-ing.", "goes là động từ đã chia."], "Muộn rồi, các con. Mình đi ngủ thôi."),
 m(G, "This sign says “No swimming”. We ___ swim here.", ["must", "can", "don't must", "mustn't"], 3, "mustn't + V: không được phép.", "Biển cấm bơi → mustn't.", ["must (phải) trái với ý biển báo.", "can (có thể) trái với ý biển báo.", "Phủ định của must là mustn't."], "Biển này ghi “Cấm bơi”. Chúng ta không được bơi ở đây."),
 m(G, "The Taylors are going to Paris ___ train.", ["by", "on", "in", "with"], 0, "by + phương tiện.", "by train: bằng tàu hỏa.", ["Dùng on phải có mạo từ: on the train.", "Không nói in train.", "Không nói with train."], "Gia đình Taylor đang đi Pa-ri bằng tàu hỏa."),
 m(G, "My friend and I ___ a snowman in the garden now.", ["is making", "am making", "are making", "making"], 2, "Hiện tại tiếp diễn: S số nhiều + are + V-ing.", "My friend and I = we → are making.", ["is đi với chủ ngữ số ít.", "am chỉ đi với I.", "making thiếu to be."], "Bây giờ bạn tôi và tôi đang nặn người tuyết trong vườn.", ["snowman|ˈsnəʊmæn|người tuyết"]),
 m(G, "“___ do you get to the island?” – “We take a boat.”", ["What", "Where", "By what", "How"], 3, "How: hỏi phương tiện.", "take a boat là cách đi → How.", ["What hỏi vật, việc.", "Where hỏi nơi chốn.", "Không hỏi phương tiện bằng By what."], "“Các bạn ra đảo bằng gì?” – “Chúng tôi đi thuyền.”"),
 m(G, "“Does Tim like tennis?” – “No, he ___.”", ["isn't", "doesn't", "don't", "not likes"], 1, "Does …? → No, he doesn't.", "Câu hỏi dùng Does → doesn't.", ["isn't không dùng để trả lời Does.", "don't không đi với he.", "Phủ định phải dùng trợ động từ doesn't."], "“Tim có thích quần vợt không?” – “Không.”"),
 m(G, "The city center is noisy, but my street is very ___.", ["quiet", "quietly", "crowded", "quickly"], 0, "but nối hai ý trái ngược: noisy ↔ quiet.", "Sau is very cần tính từ trái nghĩa với noisy → quiet.", ["quietly là trạng từ.", "crowded: đông đúc, không trái nghĩa với noisy.", "quickly là trạng từ, nghĩa là nhanh."], "Trung tâm thành phố ồn ào nhưng phố nhà tôi rất yên tĩnh."),
 m(G, "This box is heavy, but that one is ___.", ["heavy", "heaviest", "heavier", "more heavy"], 2, "So sánh hơn: đổi y thành i, thêm -er.", "So sánh hai cái hộp → heavier.", ["heavy không tạo sự tương phản với but.", "So sánh nhất cần the và từ ba vật trở lên.", "heavy là tính từ ngắn, dùng heavier."], "Cái hộp này nặng nhưng cái kia còn nặng hơn."),
 m(G, "“Would you ___ some soup?” – “Yes, please.”", ["to like", "like", "likes", "liking"], 1, "Would you like …?: mời.", "Sau would dùng động từ nguyên mẫu → like.", ["Sau would you không có to.", "likes là động từ đã chia.", "would không đi với V-ing."], "“Bạn dùng ít súp nhé?” – “Vâng, cho tôi xin.”"),
 m(G, "Mr. Kim lives in the house next to ours. He is our ___.", ["classmate", "dentist", "driver", "neighbor"], 3, "neighbor: hàng xóm.", "Sống ngay cạnh nhà → neighbor.", ["classmate: bạn cùng lớp.", "dentist: nha sĩ.", "driver: tài xế."], "Ông Kim sống ở ngôi nhà cạnh nhà chúng tôi. Ông là hàng xóm của chúng tôi."),
 m(G, "Can you help me ___ these bags? They are very heavy.", ["with", "of", "from", "at"], 0, "help somebody with something: giúp ai việc gì.", "help me with these bags.", ["help không đi với of.", "help không đi với from.", "help không đi với at."], "Bạn giúp tôi mấy cái túi này được không? Chúng nặng quá."),
 m(G, "Linh is talking ___ her teacher about the school trip.", ["at", "of", "to", "for"], 2, "talk to somebody: nói chuyện với ai.", "her teacher là người nghe → to.", ["Không nói talk at trong trường hợp này.", "talk of: nói về, không chỉ người nghe.", "talk không đi với for ở đây."], "Linh đang nói chuyện với cô giáo về chuyến đi của trường."),
 m(G, "They ___ eat out. They always cook at home.", ["often", "never", "usually", "sometimes"], 1, "never: không bao giờ.", "Luôn nấu ở nhà → không bao giờ ăn ngoài.", ["often: thường, trái với câu sau.", "usually: thường xuyên, trái với câu sau.", "sometimes: đôi khi, trái với always ở câu sau."], "Họ không bao giờ ăn ngoài. Họ luôn nấu ăn ở nhà.", ["eat out|ˌiːt ˈaʊt|ăn ngoài"]),
 m(G, "Is there ___ interesting in that magazine?", ["any", "a", "many", "anything"], 3, "anything + tính từ: điều gì đó …", "Tính từ interesting đứng sau anything.", ["any cần danh từ theo sau.", "a cần danh từ theo sau.", "many cần danh từ số nhiều theo sau."], "Trong cuốn tạp chí kia có gì thú vị không?", ["magazine|ˌmæɡəˈziːn|tạp chí"]),
 m(G, "“___ your parents need a new car?” – “No, they don't.”", ["Do", "Does", "Are", "Is"], 0, "Do + S số nhiều + V nguyên mẫu?", "your parents số nhiều, trả lời don't → Do.", ["Does đi với chủ ngữ số ít.", "Are không đi với động từ nguyên mẫu need.", "Is không đi với động từ nguyên mẫu need."], "“Bố mẹ bạn có cần ô tô mới không?” – “Không.”"),
], """• Let's + V; mustn't (biển cấm); by train. • My friend and I = we → are. • heavy → heavier.
• Would you like …? • help … with; talk to. • never ↔ always. • anything interesting: tính từ đứng sau anything.""")

GT = "Giới từ"
def pre(sent, acc, rule, why, vi, voc=None):
    acc = [acc] if isinstance(acc, str) else acc
    return t(GT, f"Điền một giới từ:\n{sent}", acc, rule, why, vi, voc, sent.replace("___", acc[0]))
g3 = group("LANGUAGE", "Bài 3. Giới từ", "Điền một giới từ thích hợp vào mỗi chỗ trống.", [
 pre("We often go camping ___ the summer.", ["in", "during", "over", "throughout"], "in + mùa.", "the summer là mùa → in.", "Chúng tôi thường đi cắm trại vào mùa hè."),
 pre("There is a good film ___ TV tonight.", "on", "on TV: trên ti vi.", "Cụm cố định on TV.", "Tối nay trên ti vi có một bộ phim hay."),
 pre("I'd like to stay ___ home this evening.", "at", "at home: ở nhà.", "Cụm cố định at home.", "Tối nay tôi muốn ở nhà."),
 pre("Hurry up! Don't be late ___ the meeting.", ["for", "to"], "late for: muộn.", "late đi với for.", "Nhanh lên! Đừng đến họp muộn.", ["meeting|ˈmiːtɪŋ|cuộc họp"]),
 pre("My house isn't far ___ the bus stop. I can walk there.", "from", "far from: xa.", "far đi với from.", "Nhà tôi không xa bến xe buýt. Tôi đi bộ ra đó được."),
 pre("Shh! I'm listening ___ the news.", "to", "listen to: nghe.", "listen đi với to.", "Suỵt! Tôi đang nghe tin tức."),
 pre("The football match starts ___ exactly four o'clock this afternoon.", ["at"], "at + giờ.", "four o'clock là giờ → at.", "Trận bóng đá bắt đầu đúng bốn giờ chiều nay."),
 pre("The boys are waiting ___ the bus to come.", "for", "wait for: chờ.", "wait đi với for.", "Mấy cậu bé đang chờ xe buýt đến."),
 pre("What do you usually do ___ weekends?", ["on", "at", "during", "over"], "on weekends (Mỹ) / at weekends (Anh).", "Cả on và at đều đúng.", "Cuối tuần bạn thường làm gì?"),
 pre("My father keeps his keys ___ his pocket.", ["in", "inside"], "in: ở bên trong.", "Chìa khóa ở trong túi → in.", "Bố tôi để chìa khóa trong túi.", ["pocket|ˈpɒkɪt|túi"]),
], """• Thời gian: in the summer, at four o'clock, on/at weekends. • Nơi chốn: at home, on TV, in his pocket.
• Đi với từ khác: late for, far from, listen to, wait for.""")

D = "Đọc – Điền từ"
P4 = """Our school has a small garden (1) ___ the library. There (2) ___ roses, sunflowers and some fruit trees in it. The students take care (3) ___ the garden. On Mondays, class 6A (4) ___ the flowers. On Wednesdays, class 6B picks (5) ___ the litter.
In spring, the garden is very (6) ___ because there are many colorful flowers. In summer, the sun is hot, (7) ___ we often sit under the trees and read books. Our garden isn't big, but it is the (8) ___ place in our school."""
def q(n, sent, opts, ans, rule, why, wrong, vi):
    return m(D, f"Chỗ trống ({n}): {sent}", opts, ans, rule, why, wrong, vi, None, sent.replace("___", opts[ans]), skill="Reading")
g4 = group("READING", "Bài 4. Đọc và chọn từ điền vào chỗ trống", "Đọc đoạn văn về một khu vườn trường và chọn phương án đúng cho mỗi chỗ trống.", [
 q(1, "Our school has a small garden ___ the library.", ["between", "behind", "to", "from"], 1, "behind: phía sau.", "Khu vườn nằm phía sau thư viện → behind.", ["between cần hai vật.", "to chỉ hướng đi.", "from chỉ nơi xuất phát."], "Trường chúng tôi có một khu vườn nhỏ phía sau thư viện."),
 q(2, "There ___ roses, sunflowers and some fruit trees in it.", ["is", "has", "have", "are"], 3, "There are + danh từ số nhiều.", "roses số nhiều → are.", ["is đi với danh từ số ít.", "Không dùng has sau There để nói “có”.", "Không dùng have sau There để nói “có”."], "Trong vườn có hoa hồng, hoa hướng dương và mấy cây ăn quả."),
 q(3, "The students take care ___ the garden.", ["of", "for", "with", "to"], 0, "take care of: chăm sóc.", "Cụm cố định take care of.", ["Không nói take care for.", "Không nói take care with để chỉ chăm sóc.", "take care không đi với to + danh từ."], "Học sinh chăm sóc khu vườn."),
 q(4, "On Mondays, class 6A ___ the flowers.", ["water", "watering", "waters", "is water"], 2, "Hiện tại đơn: S số ít + V-s.", "class 6A (một lớp) → waters.", ["Đoạn văn coi class là số ít (class 6B picks) nên không dùng water.", "watering thiếu to be.", "is không đi với động từ nguyên mẫu."], "Thứ Hai, lớp 6A tưới hoa."),
 q(5, "On Wednesdays, class 6B picks ___ the litter.", ["off", "up", "at", "to"], 1, "pick up: nhặt.", "picks up the litter: nhặt rác.", ["pick off: ngắt ra, không dùng cho rác.", "pick at: ăn hoặc gảy từng tí, không hợp nghĩa.", "Không nói pick to."], "Thứ Tư, lớp 6B nhặt rác."),
 q(6, "In spring, the garden is very ___ because there are many colorful flowers.", ["beauty", "beautifully", "beautiful", "beauties"], 2, "be + very + tính từ.", "Sau is very cần tính từ → beautiful.", ["beauty là danh từ.", "beautifully là trạng từ.", "beauties là danh từ số nhiều."], "Mùa xuân, khu vườn rất đẹp vì có nhiều hoa rực rỡ."),
 q(7, "In summer, the sun is hot, ___ we often sit under the trees and read books.", ["so", "because", "or", "if"], 0, "so + kết quả.", "Nắng nóng nên ngồi dưới gốc cây → so.", ["because chỉ lý do.", "or chỉ sự lựa chọn.", "if chỉ điều kiện."], "Mùa hè nắng nóng nên chúng tôi thường ngồi dưới gốc cây đọc sách."),
 q(8, "Our garden isn't big, but it is the ___ place in our school.", ["more peaceful", "peacefully", "peaceful", "most peaceful"], 3, "So sánh nhất với tính từ dài: the most + adj.", "Có the và phạm vi in our school → most peaceful.", ["more peaceful là so sánh hơn.", "peacefully là trạng từ.", "Có the và phạm vi so sánh thì dùng so sánh nhất."], "Vườn không lớn nhưng là nơi yên bình nhất trong trường."),
], """• There are + danh từ số nhiều. • take care of, pick up. • class 6A waters, class 6B picks (một lớp → số ít).
• so chỉ kết quả. • the most peaceful: so sánh nhất với tính từ dài.""", P4,
"""Trường chúng tôi có một khu vườn nhỏ phía sau thư viện. Trong vườn có hoa hồng, hoa hướng dương và mấy cây ăn quả. Học sinh chăm sóc khu vườn. Thứ Hai, lớp 6A tưới hoa. Thứ Tư, lớp 6B nhặt rác.
Mùa xuân, khu vườn rất đẹp vì có nhiều hoa rực rỡ. Mùa hè nắng nóng nên chúng tôi thường ngồi dưới gốc cây đọc sách. Vườn không lớn nhưng là nơi yên bình nhất trong trường.""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g5 = group("LANGUAGE", "Bài 5. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "Huong and her sister ___ their homework at the moment. (do)", ["are doing", "'re doing"], "Hiện tại tiếp diễn: dấu hiệu at the moment.", "Chủ ngữ hai người → are doing.", "Lúc này hai chị em Hương đang làm bài tập."),
 t(C, "Hurry up! The bus ___. (leave)", ["is leaving", "'s leaving", "is going to leave"], "Hiện tại tiếp diễn: dấu hiệu Hurry up!", "The bus số ít → is leaving (bỏ e).", "Nhanh lên! Xe buýt sắp chạy rồi."),
 t(C, "How much ___ these tickets ___? (cost)" + TW, two("do", "cost"), "How much + do + S số nhiều + cost?", "these tickets số nhiều → do … cost.", "Những tấm vé này giá bao nhiêu?", None, "How much do these tickets cost?"),
 t(C, "Right now I ___ out of the window. (look)", ["am looking", "'m looking"], "Hiện tại tiếp diễn: dấu hiệu Right now.", "I → am looking.", "Ngay lúc này tôi đang nhìn ra ngoài cửa sổ."),
 t(C, "My friend ___ a new watch, but he doesn't wear it. (have)", ["has", "has got"], "have → has với chủ ngữ số ít.", "My friend số ít → has.", "Bạn tôi có một chiếc đồng hồ mới nhưng không đeo."),
 t(C, "She ___ hot weather, so she stays indoors in summer. (not like)", ["doesn't like", "does not like"], "Phủ định hiện tại đơn: S số ít + doesn't + V.", "She → doesn't like.", "Cô ấy không thích trời nóng nên mùa hè cô ở trong nhà.", ["indoors|ˌɪnˈdɔːz|trong nhà"]),
 t(C, "Minh's parents ___ to work by motorbike every day. (go)", "go", "Hiện tại đơn: S số nhiều + V nguyên mẫu.", "every day, Minh's parents số nhiều → go.", "Hằng ngày bố mẹ Minh đi làm bằng xe máy."),
 t(C, "Tomorrow we ___ our aunt in hospital. (visit)", ["are going to visit", "'re going to visit", "will visit", "'ll visit", "are visiting", "'re visiting", "will be visiting", "'ll be visiting"], "be going to + V: dự định.", "Tomorrow, we → are going to visit.", "Ngày mai chúng tôi sẽ thăm dì ở bệnh viện."),
], """• at the moment, Right now, Hurry up! → hiện tại tiếp diễn. • every day → hiện tại đơn. • Tomorrow → be going to.
• have (có), like, cost thường không chia tiếp diễn. • Minh's parents là số nhiều → go.""")

R = "Đọc hiểu"
def sa(ques, acc, rule, why, vi, full):
    return t(R, f"Trả lời câu hỏi, dùng từ trong bài:\n{ques}", acc, rule, why, vi, None, f"{ques} {full}", skill="Reading")
P6 = """My name is Phuc. I live in an apartment with my grandmother, my uncle and my little sister. My uncle Thanh is an engineer. He is short but very strong, and he plays basketball every weekend. My grandmother is seventy years old. She has white hair and kind brown eyes, and she tells us funny stories in the evening.
My sister's name is Ngan. She is in grade 2. She has short black hair and a round face. She wants to be a singer because she loves music."""
g6 = group("READING", "Bài 6. Đọc và trả lời câu hỏi", "Đọc đoạn văn và trả lời câu hỏi bằng từ ngữ trong bài. Có thể trả lời ngắn gọn hoặc viết cả câu.", [
 sa("What does Phuc's uncle do?", ["an engineer", "engineer", "He is an engineer.", "Phuc's uncle is an engineer.", "Thanh is an engineer.", "Uncle Thanh is an engineer.", "His uncle is an engineer.", "He works as an engineer.", "Phuc's uncle Thanh is an engineer.", "His uncle Thanh is an engineer.", "Phuc's uncle works as an engineer.", "Thanh works as an engineer.", "His uncle works as an engineer.", "Uncle Thanh works as an engineer."], "What does … do?: hỏi nghề nghiệp.", "Bài viết “My uncle Thanh is an engineer”.", "Chú của Phúc làm nghề gì? – Kỹ sư.", "He is an engineer."),
 sa("Is Thanh tall or short?", ["short", "He is short.", "Thanh is short.", "He is short but very strong.", "Thanh is short but very strong.", "He is short but strong.", "short but very strong", "Uncle Thanh is short.", "Phuc's uncle is short."], "Câu hỏi lựa chọn (or): trả lời bằng một phương án.", "Bài viết “He is short but very strong”.", "Chú Thanh cao hay thấp? – Thấp.", "He is short."),
 sa("What color is Phuc's grandmother's hair?", ["white", "It is white.", "Her hair is white.", "His grandmother's hair is white.", "She has white hair.", "white hair", "Phuc's grandmother's hair is white.", "His grandmother has white hair.", "The grandmother's hair is white.", "She has white hair and kind brown eyes.", "Phuc's grandmother has white hair."], "What color: hỏi màu sắc.", "Bài viết “She has white hair”.", "Tóc của bà Phúc màu gì? – Màu trắng.", "It is white."),
 sa("What grade is Ngan in?", ["grade 2", "2", "two", "grade two", "in grade 2", "in grade two", "She is in grade 2.", "Ngan is in grade 2.", "She is in grade two.", "Ngan is in grade two.", "the second grade", "She is in the second grade.", "She is in second grade.", "Ngan is in the second grade.", "Ngan is in second grade.", "in second grade", "in the second grade", "His sister is in grade 2.", "Phuc's sister is in grade 2.", "in the 2nd grade", "2nd grade", "in 2nd grade", "She is in 2nd grade.", "She is in the 2nd grade.", "Ngan is in the 2nd grade.", "second grade"], "What grade: hỏi khối lớp.", "Bài viết “She is in grade 2”.", "Ngân học lớp mấy? – Lớp 2.", "She is in grade 2."),
 sa("Why does Ngan want to be a singer?", ["Because she loves music.", "She loves music.", "Because Ngan loves music.", "Ngan loves music.", "She wants to be a singer because she loves music.", "Ngan wants to be a singer because she loves music.", "Because she likes music.", "Because Ngan likes music.", "She wants to be a singer because she likes music.", "She likes music."], "Why: hỏi lý do, trả lời Because …", "Bài viết “because she loves music”.", "Vì sao Ngân muốn làm ca sĩ? – Vì bạn ấy yêu âm nhạc.", "Because she loves music."),
], """Bài tả các thành viên gia đình: nghề nghiệp, ngoại hình, sở thích.
Khi trả lời, đổi my uncle → he, my grandmother → she/her. Câu hỏi có or chọn một phương án, không trả lời Yes/No.""", P6,
"""Tôi tên là Phúc. Tôi sống trong một căn hộ cùng bà, chú và em gái. Chú Thanh của tôi là kỹ sư. Chú thấp nhưng rất khỏe, và cuối tuần nào chú cũng chơi bóng rổ. Bà tôi bảy mươi tuổi. Bà có mái tóc trắng và đôi mắt nâu hiền từ; buổi tối bà kể cho chúng tôi nghe những câu chuyện vui.
Em gái tôi tên là Ngân, học lớp 2. Em có mái tóc đen ngắn và khuôn mặt tròn. Em muốn làm ca sĩ vì em yêu âm nhạc.""")

g7 = group("WRITING", "Bài 7. Viết câu theo gợi ý", "Dùng các từ gợi ý viết thành câu hoàn chỉnh. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("Lan / not want / go out / tonight.", ["Lan doesn't want to go out tonight."], "want + to V; phủ định: doesn't + V.", "not want → doesn't want to.", "Tối nay Lan không muốn ra ngoài."),
 cues("The weather / be / usually / hot / the summer.", ["The weather is usually hot in the summer.", "The weather is usually hot during the summer.", "The weather is usually hot throughout the summer.", "The weather is usually hot over the summer."], "Trạng từ tần suất đứng sau to be; in + mùa.", "be → is; thêm in.", "Mùa hè thời tiết thường nóng."),
 cues("The Amazon River / be / long / the Mekong River.", ["The Amazon River is longer than the Mekong River."], "So sánh hơn: adj-er + than.", "long → longer; thêm than.", "Sông A-ma-dôn dài hơn sông Mê Công."),
 cues("There / be / a vegetable garden / the right / my school.", ["There is a vegetable garden to the right of my school.", "There is a vegetable garden on the right of my school.", "There is a vegetable garden on the right side of my school.", "There is a vegetable garden to the right side of my school."], "to/on the right of: ở bên phải.", "be → is; thêm to (hoặc on), of.", "Bên phải trường tôi có một vườn rau."),
 cues("There / be / many / lake / your town?", ["Are there many lakes in your town?"], "Are there many + danh từ số nhiều …?", "Đưa Are lên đầu; lake → lakes; thêm in.", "Thị trấn của bạn có nhiều hồ không?"),
 cues("My brother / like / draw / picture, / but / I / not.", [f"My brother likes {v} pictures{c} but I {n}." for v in ("drawing", "to draw") for c in (",", "") for n in ("don't", "do not", "don't like it", "don't like drawing pictures", "don't like to draw pictures")], "like + V-ing/to V; but I don't.", "like → likes drawing; picture → pictures; not → don't.", "Em trai tôi thích vẽ tranh nhưng tôi thì không."),
 cues("Drivers / have to / stop / when / the traffic light / be / red.", ["Drivers have to stop when the traffic light is red."], "have to + V nguyên mẫu: phải.", "be → is.", "Người lái xe phải dừng khi đèn giao thông màu đỏ."),
 cues("your new house / be / big / small?", ["Is your new house big or small?"], "Câu hỏi lựa chọn: Is + S + A or B?", "Đưa Is lên đầu; thêm or.", "Ngôi nhà mới của bạn to hay nhỏ?"),
], """• want + to V; like + V-ing; have to + V. • So sánh: longer than. • to the right of. • Câu hỏi lựa chọn dùng or.
• Danh từ sau many ở số nhiều: many lakes. • Trạng từ tần suất đứng sau to be: is usually hot.""")

g8 = group("LANGUAGE", "Bài 8. Tìm phần gạch chân sai", "Mỗi câu có bốn phần gạch chân, trong đó có một phần sai. Chọn phần sai.", [
 pick("My parents **isn't** live in **a** small **apartment** **in** Hue.", 0, "don't", "S số nhiều + don't + V.", "live là động từ thường, My parents số nhiều → don't.", "Bố mẹ tôi không sống trong một căn hộ nhỏ ở Huế."),
 pick("The students **are** **traveling** **to** Sa Pa **in** bus.", 3, "by", "by + phương tiện.", "by bus: bằng xe buýt.", "Học sinh đang đi Sa Pa bằng xe buýt."),
 pick("We **don't** **have** **a** potatoes **at** home.", 2, "any", "not … any + danh từ số nhiều.", "potatoes số nhiều nên không dùng a.", "Ở nhà chúng tôi không có củ khoai tây nào."),
 pick("My mother is in the kitchen. She **cooks** **dinner** **for** **us** now.", 0, "is cooking", "Hiện tại tiếp diễn: dấu hiệu now.", "Việc đang diễn ra → is cooking.", "Mẹ tôi đang ở trong bếp. Bây giờ mẹ đang nấu bữa tối cho chúng tôi."),
 pick("**How** **much** **books** are **there** on the shelf?", 1, "many", "How many + danh từ đếm được số nhiều.", "books đếm được → many.", "Trên giá có bao nhiêu quyển sách?"),
 pick("They **no** get **up** **early** **on** Sundays.", 0, "don't", "Phủ định hiện tại đơn: They + don't + V.", "Không dùng no trước động từ.", "Chủ nhật họ không dậy sớm."),
 pick("My uncle's garden is wonderful. **It** **is** **a garden big** **with** many trees.", 2, "a big garden", "Tính từ đứng trước danh từ.", "big đứng trước garden.", "Vườn của chú tôi thật tuyệt. Đó là một khu vườn rộng có nhiều cây."),
 pick("Nam **can't** **speak** **to** you now. He is **have** a shower.", 3, "having", "Hiện tại tiếp diễn: is + V-ing.", "is having a shower: đang tắm.", "Bây giờ Nam không nói chuyện với bạn được. Cậu ấy đang tắm."),
], """Các nhóm lỗi: trợ động từ (My parents don't, They don't); giới từ (by bus); lượng từ (any potatoes, How many books); thì (is cooking … now, is having a shower); trật tự từ (a big garden).""")

P9 = """Bangkok is the capital (1) ___ Thailand. It is a very big city (2) ___ lots of temples, parks and markets. Millions of people (3) ___ there, and many visitors come to the city every year. The (4) ___ is hot all year round, (5) ___ people often wear light clothes.
In the center, there (6) ___ many tall buildings and modern shopping malls. There is also a long river. You can go up and down the river (7) ___ boat. Bangkok is famous (8) ___ its street food. You can (9) ___ noodles, rice or fresh fruit at small stalls. The food is delicious, and a bowl of noodles doesn't (10) ___ much money."""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")
g9 = group("READING", "Bài 9. Điền một từ vào đoạn văn", "Đọc đoạn văn về Băng Cốc và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "Bangkok is the capital ___ Thailand.", "of", "the capital of: thủ đô của.", "capital đi với of.", "Băng Cốc là thủ đô của Thái Lan."),
 b(2, "It is a very big city ___ lots of temples, parks and markets.", "with", "with: có.", "Thành phố có nhiều đền chùa → with.", "Đó là một thành phố rất lớn có nhiều đền chùa, công viên và chợ."),
 b(3, "Millions of people ___ there, and many visitors come to the city every year.", ["live", "work", "stay", "reside"], "Hiện tại đơn: S số nhiều + V nguyên mẫu.", "Hàng triệu người sống ở đó → live.", "Hàng triệu người sống ở đó, và mỗi năm có nhiều du khách đến thành phố."),
 b(4, "The ___ is hot all year round.", ["weather", "climate", "city", "temperature", "air", "capital"], "The weather is + tính từ.", "hot tả thời tiết → weather.", "Thời tiết nóng quanh năm."),
 b(5, "It is hot all year round, ___ people often wear light clothes.", ["so", "and"], "so + kết quả.", "Trời nóng nên mặc quần áo mỏng → so.", "Trời nóng quanh năm nên mọi người thường mặc quần áo mỏng nhẹ."),
 b(6, "In the center, there ___ many tall buildings and modern shopping malls.", "are", "There are + danh từ số nhiều.", "many tall buildings số nhiều → are.", "Ở trung tâm có nhiều tòa nhà cao và trung tâm mua sắm hiện đại."),
 b(7, "You can go up and down the river ___ boat.", "by", "by + phương tiện.", "by boat: bằng thuyền.", "Bạn có thể đi thuyền dọc theo dòng sông."),
 b(8, "Bangkok is famous ___ its street food.", "for", "famous for: nổi tiếng về.", "famous đi với for.", "Băng Cốc nổi tiếng về món ăn đường phố."),
 b(9, "You can ___ noodles, rice or fresh fruit at small stalls.", ["eat", "buy", "have", "find", "try", "get", "enjoy", "order", "taste", "purchase", "sample", "choose"], "can + V nguyên mẫu.", "Món ăn ở quầy hàng → eat hoặc buy.", "Bạn có thể ăn mì, cơm hoặc hoa quả tươi ở các quầy hàng nhỏ."),
 b(10, "A bowl of noodles doesn't ___ much money.", "cost", "doesn't + V nguyên mẫu; cost: có giá.", "Nói về giá tiền → cost.", "Một bát mì không tốn nhiều tiền."),
], """Từ cần điền gồm:
• Giới từ: the capital of, with lots of, by boat, famous for. • Động từ: live, are, eat/buy, cost. • Danh từ: weather. • Từ nối: so.
Sau can, doesn't dùng động từ nguyên mẫu: can eat, doesn't cost.""", P9,
"""Băng Cốc là thủ đô của Thái Lan. Đó là một thành phố rất lớn có nhiều đền chùa, công viên và chợ. Hàng triệu người sống ở đó, và mỗi năm có nhiều du khách đến thành phố. Thời tiết nóng quanh năm nên mọi người thường mặc quần áo mỏng nhẹ.
Ở trung tâm có nhiều tòa nhà cao và trung tâm mua sắm hiện đại. Thành phố còn có một con sông dài. Bạn có thể đi thuyền dọc theo dòng sông. Băng Cốc nổi tiếng về món ăn đường phố. Bạn có thể ăn mì, cơm hoặc hoa quả tươi ở các quầy hàng nhỏ. Đồ ăn rất ngon, và một bát mì không tốn nhiều tiền.""")

SS = "So sánh"
P10 = """Dear Nick,
I'm on holiday in Phu Quoc with my family. It is the (1) ___ (large) island in Viet Nam. The air here is (2) ___ (clean) than in the city, and the beaches are (3) ___ (quiet) than the beaches near my home. We are staying in the (4) ___ (modern) hotel on the island. Our room is (5) ___ (big) than my bedroom, and the (6) ___ (near) beach is only five minutes away.
The (7) ___ (good) thing here is the food! Seafood is (8) ___ (cheap) than in Da Nang, and it is (9) ___ (delicious) than the seafood at home. I wish you were here!
Love, Trang"""
def c(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(SS, f"Chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, re.sub(r"___ \([^)]+\)", lambda _: acc[0], sent))
g10 = group("LANGUAGE", "Bài 10. So sánh của tính từ", "Đọc bức thư và cho dạng so sánh đúng của tính từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 c(1, "It is the ___ (large) island in Viet Nam.", "largest", "So sánh nhất: the + adj-est.", "Sau the, phạm vi in Viet Nam → largest.", "Đó là hòn đảo lớn nhất Việt Nam."),
 c(2, "The air here is ___ (clean) than in the city.", "cleaner", "So sánh hơn: adj-er + than.", "Có than → cleaner.", "Không khí ở đây sạch hơn ở thành phố."),
 c(3, "The beaches are ___ (quiet) than the beaches near my home.", ["quieter", "more quiet"], "So sánh hơn: adj-er + than.", "Có than → quieter.", "Các bãi biển yên tĩnh hơn những bãi biển gần nhà mình."),
 c(4, "We are staying in the ___ (modern) hotel on the island.", "most modern", "So sánh nhất với tính từ dài: the most + adj.", "Sau the, phạm vi on the island → most modern.", "Nhà mình đang ở khách sạn hiện đại nhất đảo."),
 c(5, "Our room is ___ (big) than my bedroom.", "bigger", "Tính từ ngắn: gấp đôi phụ âm cuối, thêm -er.", "Có than; big → bigger.", "Phòng của nhà mình to hơn phòng ngủ của mình."),
 c(6, "The ___ (near) beach is only five minutes away.", "nearest", "So sánh nhất: the + adj-est.", "Bãi biển gần nhất trong các bãi biển → nearest.", "Bãi biển gần nhất chỉ cách năm phút."),
 c(7, "The ___ (good) thing here is the food!", "best", "good → better → best.", "Sau The, chọn điều tuyệt nhất → best.", "Điều tuyệt nhất ở đây là đồ ăn!"),
 c(8, "Seafood is ___ (cheap) than in Da Nang.", "cheaper", "So sánh hơn: adj-er + than.", "Có than → cheaper.", "Hải sản rẻ hơn ở Đà Nẵng."),
 c(9, "It is ___ (delicious) than the seafood at home.", "more delicious", "So sánh hơn với tính từ dài: more + adj + than.", "delicious là tính từ dài, có than → more delicious.", "Hải sản ở đây ngon hơn hải sản ở nhà."),
], """• Có than → so sánh hơn: cleaner, quieter, bigger, cheaper, more delicious. • Có the và phạm vi (in Viet Nam, on the island) → so sánh nhất: largest, most modern, nearest.
• big → bigger (gấp đôi g). • good → better → best (bất quy tắc). • Tính từ dài dùng more, most.""", P10,
"""Nick thân mến,
Mình đang đi nghỉ ở Phú Quốc với gia đình. Đó là hòn đảo lớn nhất Việt Nam. Không khí ở đây sạch hơn ở thành phố, và các bãi biển yên tĩnh hơn những bãi biển gần nhà mình. Nhà mình đang ở khách sạn hiện đại nhất đảo. Phòng của nhà mình to hơn phòng ngủ của mình, và bãi biển gần nhất chỉ cách năm phút.
Điều tuyệt nhất ở đây là đồ ăn! Hải sản rẻ hơn ở Đà Nẵng và ngon hơn hải sản ở nhà. Ước gì cậu cũng ở đây!
Thân mến, Trang""")

def kw(orig, word, acc, rule, why, vi):
    return t("Viết lại câu", f"Viết lại cả câu, dùng từ {word}:\n{orig}", acc, rule, why, vi, None, acc[0], skill="Writing")
g11 = group("WRITING", "Bài 11. Viết lại câu", "Viết lại câu sao cho nghĩa không đổi. Câu 1–4: viết cả câu, dùng từ in hoa cho sẵn. Câu 5–10: chỉ viết phần còn thiếu.", [
 kw("The school library is behind the gym.", "FRONT", ["The gym is in front of the school library."], "behind ↔ in front of.", "Đổi vị trí hai nơi.", "Phòng tập ở phía trước thư viện trường."),
 kw("Mr. Phan is going to Laos by plane.", "FLYING", ["Mr. Phan is flying to Laos."], "go to … by plane = fly to.", "is going … by plane → is flying.", "Ông Phan đang bay sang Lào."),
 kw("My brother rides his bike to school every day.", "BY", [f"My brother {v} {x}." for v in ("goes", "travels", "gets") for x in ("to school by bike every day", "to school by bicycle every day", "by bike to school every day", "to school every day by bike")] + ["Every day, my brother goes to school by bike.", "Every day my brother goes to school by bike.", "My brother goes by bicycle to school every day.", "My brother goes to school every day by bicycle.", "Every day, my brother goes to school by bicycle.", "Every day my brother goes to school by bicycle.", "My brother travels to school every day by bicycle.", "My brother gets to school every day by bicycle.", "My brother travels by bicycle to school every day.", "Every day, my brother travels to school by bike.", "Every day, my brother travels to school by bicycle."], "ride a bike to = go to … by bike.", "rides his bike → goes … by bike.", "Hằng ngày anh trai tôi đi học bằng xe đạp."),
 kw("There are two bathrooms in Mai's house.", "HAS", ["Mai's house has two bathrooms.", "Mai's house has 2 bathrooms.", "Mai's house has got two bathrooms.", "Mai has two bathrooms in her house.", "Mai has 2 bathrooms in her house.", "Mai has got two bathrooms in her house.", "Mai has a house with two bathrooms."], "There are + N + in X = X has + N.", "Mai's house số ít → has.", "Nhà Mai có hai phòng tắm."),
 rewrite("Does this street have many shops?", "Are", ["there many shops on this street", "there many shops in this street"], "Does X have + N? = Are there + N + in/on X?", "many shops số nhiều → Are there.", "Phố này có nhiều cửa hàng không?", "Are there many shops on this street?"),
 rewrite("Does Linh walk to the market?", "Does Linh go", ["to the market on foot", "on foot to the market"], "walk to = go to … on foot.", "Sau go thêm to the market on foot.", "Linh có đi bộ đến chợ không?", "Does Linh go to the market on foot?"),
 rewrite("How much does this umbrella cost?", "What is", ["the price of this umbrella", "this umbrella's price", "the cost of this umbrella"], "How much does X cost? = What is the price of X?", "Dùng danh từ price.", "Giá của chiếc ô này là bao nhiêu?", "What is the price of this umbrella?"),
 rewrite("Hung's kite is newer than Bao's kite.", "Bao's kite is", ["older than Hung's kite", "older than Hung's", "not as new as Hung's kite", "not as new as Hung's", "not so new as Hung's kite", "not so new as Hung's", "less new than Hung's kite", "less new than Hung's"], "A is newer than B = B is older than A.", "Đổi vị trí hai chiếc diều nên newer → older.", "Chiếc diều của Bảo cũ hơn chiếc diều của Hùng.", "Bao's kite is older than Hung's kite."),
 rewrite("How heavy is your dog?", "What is", ["your dog's weight", "the weight of your dog"], "How heavy is X? = What is X's weight?", "heavy → weight.", "Con chó của bạn nặng bao nhiêu?", "What is your dog's weight?", ["weight|weɪt|cân nặng"]),
 rewrite("My father likes coffee best of all drinks.", "My father's favorite", ["drink is coffee", "is coffee", "beverage is coffee"], "like … best = favorite.", "coffee là đồ uống → drink is coffee.", "Đồ uống bố tôi thích nhất là cà phê.", "My father's favorite drink is coffee."),
], """Các cặp câu tương đương:
behind ↔ in front of; go by plane ↔ fly; ride a bike ↔ go by bike; There are … in ↔ has; have ↔ Are there; walk ↔ go on foot; cost ↔ price; newer ↔ older; heavy ↔ weight; like best ↔ favorite.
Từ cho sẵn không được đổi dạng.""")

W = "Cấu tạo từ"
g12 = group("LANGUAGE", "Bài 12. Cấu tạo từ", "Cho dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(W, "There are three ___ on the wall for our books. (shelf)", "shelves", "shelf → shelves: số nhiều đổi f thành ves.", "three + danh từ số nhiều → shelves.", "Trên tường có ba cái giá để sách của chúng tôi.", ["shelf|ʃelf|cái giá"]),
 t(W, "Miss Emma Lee is a famous ___. I love all her films. (act)", ["actress", "actor"], "act → actress: nữ diễn viên.", "Miss là nữ → actress (cũng có thể dùng actor).", "Cô Emma Lee là diễn viên nổi tiếng. Tôi thích mọi bộ phim của cô ấy.", ["actress|ˈæktrəs|nữ diễn viên"]),
 t(W, "My father is a bus ___. He knows every street in the city. (drive)", "driver", "drive + -er = driver: tài xế.", "Sau a bus cần danh từ chỉ người → driver.", "Bố tôi là tài xế xe buýt. Bố biết mọi con phố trong thành phố."),
 t(W, "Be ___! The soup is very hot. (care)", "careful", "care + -ful = careful: cẩn thận.", "Sau Be cần tính từ → careful.", "Cẩn thận! Súp nóng lắm."),
 t(W, "The ___ of these trees are red in autumn. (leaf)", "leaves", "leaf → leaves: số nhiều đổi f thành ves.", "are đi với danh từ số nhiều → leaves.", "Lá của những cây này có màu đỏ vào mùa thu."),
 t(W, "My aunt is a ___. She has a small company. (business)", ["businesswoman", "businessperson"], "business + woman = businesswoman: nữ doanh nhân.", "My aunt là nữ → businesswoman.", "Dì tôi là doanh nhân. Dì có một công ty nhỏ.", ["businesswoman|ˈbɪznəswʊmən|nữ doanh nhân"]),
 t(W, "Carlos is from Madrid. He speaks ___. (Spain)", "Spanish", "Spain → Spanish: tiếng Tây Ban Nha.", "speak + tên ngôn ngữ → Spanish.", "Carlos đến từ Ma-đrít. Anh ấy nói tiếng Tây Ban Nha.", ["Spanish|ˈspænɪʃ|tiếng Tây Ban Nha"]),
 t(W, "Water ___ is a big problem for the fish in this river. (pollute)", "pollution", "pollute → pollution: sự ô nhiễm.", "Water ___ là chủ ngữ, cần danh từ → pollution.", "Ô nhiễm nước là vấn đề lớn đối với cá ở con sông này."),
], """• Số nhiều đặc biệt: shelves, leaves. • Chỉ người: actress, driver, businesswoman. • Tính từ: careful.
• Ngôn ngữ: Spanish. • Danh từ -tion: pollution.""")

P13 = """Come and look at my sister's room! (1) ___ room is small but very tidy. There (2) ___ a bed, a desk and a wardrobe in it. The desk is near the (3) ___, so she has a lot of light when she studies. (4) ___ the desk, there are some pens, a lamp and (5) ___ English dictionary.
All her clothes are in the wardrobe. Most of (6) ___ are blue because blue is her favorite (7) ___. There is a photo of our family hanging on the (8) ___ above her bed."""
g13 = group("READING", "Bài 13. Điền một từ vào đoạn văn", "Đọc đoạn văn tả một căn phòng và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "Come and look at my sister's room! ___ room is small but very tidy.", ["Her", "The", "This", "That"], "her + danh từ: của cô ấy.", "Phòng của chị (she) → Her.", "Hãy đến xem phòng của chị tôi! Phòng chị nhỏ nhưng rất gọn gàng."),
 b(2, "There ___ a bed, a desk and a wardrobe in it.", ["is", "are"], "There is + danh từ số ít đứng gần nhất.", "Danh từ đầu tiên a bed số ít → is.", "Trong phòng có một cái giường, một cái bàn học và một tủ quần áo."),
 b(3, "The desk is near the ___, so she has a lot of light when she studies.", ["window", "windows"], "window: cửa sổ.", "Nơi có nhiều ánh sáng → window.", "Bàn học ở gần cửa sổ nên khi học chị có nhiều ánh sáng."),
 b(4, "___ the desk, there are some pens and a lamp.", ["On"], "on: ở trên bề mặt.", "Bút và đèn ở trên bàn → On.", "Trên bàn có mấy cái bút và một cái đèn."),
 b(5, "There are some pens, a lamp and ___ English dictionary.", ["an", "one", "her"], "an + âm nguyên âm.", "English bắt đầu bằng âm nguyên âm → an.", "Có mấy cái bút, một cái đèn và một cuốn từ điển tiếng Anh."),
 b(6, "All her clothes are in the wardrobe. Most of ___ are blue.", ["them", "these", "those"], "Most of + đại từ tân ngữ.", "Thay cho her clothes (số nhiều) → them.", "Tất cả quần áo của chị ở trong tủ. Phần lớn có màu xanh."),
 b(7, "Blue is her favorite ___.", ["color", "colour"], "favorite color: màu yêu thích.", "Blue là màu sắc → color.", "Màu xanh là màu chị thích nhất."),
 b(8, "There is a photo of our family hanging on the ___ above her bed.", ["wall"], "on the wall: trên tường.", "Ảnh treo phía trên giường → wall.", "Trên tường, phía trên giường chị, có treo một bức ảnh gia đình tôi."),
], """Từ cần điền gồm:
• Tính từ sở hữu và đại từ: Her room, Most of them. • Mạo từ: an English dictionary. • Giới từ: On the desk.
• Động từ: There is a bed, … (theo danh từ gần nhất). • Danh từ: window, color, wall.""", P13,
"""Hãy đến xem phòng của chị tôi! Phòng chị nhỏ nhưng rất gọn gàng. Trong phòng có một cái giường, một cái bàn học và một tủ quần áo. Bàn học ở gần cửa sổ nên khi học chị có nhiều ánh sáng. Trên bàn có mấy cái bút, một cái đèn và một cuốn từ điển tiếng Anh.
Tất cả quần áo của chị ở trong tủ. Phần lớn có màu xanh vì đó là màu chị thích nhất. Trên tường, phía trên giường chị, có treo một bức ảnh gia đình tôi.""")

exam(25, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12, g13], 150)
