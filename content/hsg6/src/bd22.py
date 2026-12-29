from dsl import ph, m, t, group, exam, ask, rewrite, fix, order, two

P = "Phát âm"
g1 = group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "pl**a**ne|pleɪn|eɪ|máy bay", "sn**a**ke|sneɪk|eɪ|con rắn", "vill**a**ge|ˈvɪlɪdʒ|ɪ|ngôi làng", "gr**a**de|ɡreɪd|eɪ|khối lớp", ans=2),
 ph(P, "dr**i**nk|drɪŋk|ɪ|uống", "pr**i**ce|praɪs|aɪ|giá tiền", "r**i**ce|raɪs|aɪ|gạo, cơm", "wh**i**te|waɪt|aɪ|trắng", ans=0),
 ph(P, "b**a**ll|bɔːl|ɔː|quả bóng", "sm**a**ll|smɔːl|ɔː|nhỏ", "w**a**ll|wɔːl|ɔː|bức tường", "c**a**p|kæp|æ|mũ lưỡi trai", ans=3),
 ph(P, "wh**o**|huː|uː|ai", "m**o**ther|ˈmʌðə(r)|ʌ|mẹ", "l**o**se|luːz|uː|mất, thua", "pr**o**ve|pruːv|uː|chứng minh", ans=1),
 ph(P, "wea**th**er|ˈweðə(r)|ð|thời tiết", "**th**ose|ðəʊz|ð|những … kia", "tee**th**|tiːθ|θ|răng", "clo**th**ing|ˈkləʊðɪŋ|ð|quần áo", ans=2),
 ph(P, "ma**ch**ine|məˈʃiːn|ʃ|máy móc", "**ch**ef|ʃef|ʃ|đầu bếp", "para**ch**ute|ˈpærəʃuːt|ʃ|cái dù", "**ch**icken|ˈtʃɪkɪn|tʃ|con gà", ans=3),
 ph(P, "**s**ugar|ˈʃʊɡə(r)|ʃ|đường", "**s**and|sænd|s|cát", "**s**oup|suːp|s|súp", "**s**ix|sɪks|s|sáu", ans=0),
 ph(P, "danc**es**|ˈdɑːnsɪz|ɪz|nhảy múa", "lik**es**|laɪks|s|thích", "box**es**|ˈbɒksɪz|ɪz|cái hộp", "watch**es**|ˈwɒtʃɪz|ɪz|xem, đồng hồ", ans=1),
 ph(P, "h**ear**|hɪə(r)|ɪə|nghe", "f**ear**|fɪə(r)|ɪə|nỗi sợ", "w**ear**|weə(r)|eə|mặc", "n**ear**|nɪə(r)|ɪə|gần", ans=2),
 ph(P, "br**ow**n|braʊn|aʊ|màu nâu", "t**ow**n|taʊn|aʊ|thị trấn", "fl**ow**er|ˈflaʊə(r)|aʊ|bông hoa", "sl**ow**|sləʊ|əʊ|chậm", ans=3),
], """Điểm cần nhớ:
• a trước e câm thường đọc /eɪ/; đuôi -age trong village đọc /ɪdʒ/. • a trước ll thường đọc /ɔː/.
• ch đọc /ʃ/ trong machine, chef, parachute. • s trong sugar đọc /ʃ/. • th cuối từ teeth đọc /θ/.
• Đuôi -es đọc /ɪz/ sau /s/, /tʃ/; likes đọc /s/ vì đứng sau /k/. • ear thường đọc /ɪə/; wear đọc /eə/. • ow đọc /aʊ/ hoặc /əʊ/.""")

G = "Chọn đáp án đúng"
g2 = group("LANGUAGE", "Bài 2. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "Please ___ your litter on the beach.", ["not drop", "don't drop", "doesn't drop", "no drop"], 1, "Câu mệnh lệnh phủ định: Don't + V.", "Yêu cầu không vứt rác → don't drop.", ["Thiếu do trước not.", "Câu mệnh lệnh không dùng doesn't.", "no không đứng trước động từ."], "Xin đừng vứt rác trên bãi biển.", ["litter|ˈlɪtə(r)|rác"]),
 m(G, "There is ___ milk in the fridge. We need to buy some more.", ["few", "a few", "many", "little"], 3, "little + danh từ không đếm được: rất ít, gần như không có.", "milk không đếm được, cần mua thêm → little.", ["few đi với danh từ đếm được số nhiều.", "a few đi với danh từ đếm được số nhiều.", "many đi với danh từ đếm được số nhiều."], "Trong tủ lạnh còn rất ít sữa. Chúng ta cần mua thêm."),
 m(G, "___ eggs do you need for this cake?", ["How many", "How much", "How long", "How far"], 0, "How many + danh từ đếm được số nhiều.", "eggs đếm được → How many.", ["How much đi với danh từ không đếm được.", "How long hỏi khoảng thời gian, chiều dài.", "How far hỏi khoảng cách."], "Bạn cần mấy quả trứng để làm chiếc bánh này?"),
 m(G, "“What would you like to do this evening?” – “___”", ["I watch a film every evening.", "I'm watching a film now.", "I'd like to watch a film.", "I like films about animals."], 2, "What would you like to do? → I'd like to + V.", "Hỏi mong muốn cho tối nay → I'd like to watch a film.", ["Câu này nói về thói quen.", "Câu này nói về việc đang làm.", "Câu này nói về sở thích chung."], "“Tối nay bạn muốn làm gì?” – “Tôi muốn xem một bộ phim.”"),
 m(G, "What about ___ a cake for Grandma's birthday?", ["make", "to make", "makes", "making"], 3, "What about + V-ing?: gợi ý.", "Sau about dùng making.", ["Sau about không dùng động từ nguyên mẫu ở đây.", "Sau about không dùng to V.", "makes là động từ đã chia."], "Mình làm một chiếc bánh mừng sinh nhật bà nhé?"),
 m(G, "Are there ___ buses to the beach in the evening?", ["much", "any", "a", "an"], 1, "Are there any + danh từ số nhiều?", "buses số nhiều, câu hỏi → any.", ["much đi với danh từ không đếm được.", "a đi với danh từ số ít.", "an đi với danh từ số ít."], "Buổi tối có chuyến xe buýt nào ra biển không?"),
 m(G, "How many rooms ___ in this hotel?", ["are there", "there are", "have there", "is there"], 0, "How many + danh từ số nhiều + are there?", "Câu hỏi đảo are lên trước there.", ["Câu hỏi phải đảo động từ lên trước there.", "Không dùng have với there ở đây.", "rooms số nhiều nên không dùng is."], "Khách sạn này có bao nhiêu phòng?"),
 m(G, "Turn ___ at the traffic lights. The bank is on your right.", ["to right", "the right", "right", "on right"], 2, "turn right / turn left: rẽ phải / rẽ trái.", "Sau turn dùng right, không có giới từ.", ["Thiếu the (to the right).", "Không nói turn the right.", "Không nói turn on right."], "Rẽ phải ở chỗ đèn giao thông. Ngân hàng ở bên phải bạn."),
 m(G, "My grandfather is good at ___ funny stories.", ["tell", "tells", "to tell", "telling"], 3, "good at + V-ing: giỏi làm gì.", "Sau at dùng telling.", ["Sau giới từ at không dùng động từ nguyên mẫu.", "tells là động từ đã chia.", "Sau at không dùng to V."], "Ông tôi kể chuyện cười rất giỏi."),
 m(G, "The ___ room is upstairs.", ["childrens'", "children's", "childs'", "children"], 1, "Danh từ số nhiều không tận cùng -s: thêm 's.", "children → children's.", ["children đã là số nhiều, không thêm -s.", "Số nhiều của child là children.", "Thiếu 's để chỉ sở hữu."], "Phòng của bọn trẻ ở trên gác.", ["upstairs|ˌʌpˈsteəz|trên gác"]),
], """• Please don't + V. • little + danh từ không đếm được (rất ít). • How many … are there? • What would you like to do? → I'd like to …
• What about, good at + V-ing. • turn right. • children's room.""")

g3 = group("LANGUAGE", "Bài 3. Tìm và sửa lỗi sai", "Mỗi câu có một lỗi sai. Viết lại từ hoặc cụm từ đã sửa đúng.", [
 fix("Ours village is small and very quiet.", "Ours", "Our", "Our + danh từ; Ours đứng một mình.", "Trước village cần tính từ sở hữu → Our.", "Làng chúng tôi nhỏ và rất yên tĩnh.", "Our village is small and very quiet."),
 fix("We have four English lesson a week.", "lesson", "lessons", "four + danh từ số nhiều.", "lesson → lessons.", "Chúng tôi có bốn tiết tiếng Anh một tuần.", "We have four English lessons a week."),
 fix("It is usually windy on winter.", "on", ["in", "in the", "during", "during the"], "in + mùa.", "winter là mùa → in.", "Mùa đông trời thường có gió.", "It is usually windy in winter."),
 fix("A sun is very bright this morning.", "A", "The", "the + vật duy nhất.", "Mặt trời chỉ có một → The sun.", "Sáng nay mặt trời rất sáng.", "The sun is very bright this morning."),
 fix("My cousins often playing chess after dinner.", "playing", "play", "Hiện tại đơn: often + V.", "often chỉ thói quen, My cousins số nhiều → play.", "Các anh họ tôi thường chơi cờ sau bữa tối.", "My cousins often play chess after dinner.", more=[("are often playing", "My cousins are often playing chess after dinner."), ("enjoy", "My cousins often enjoy playing chess after dinner."), ("enjoy playing", "My cousins enjoy playing chess after dinner.")]),
 fix("My brother plays tennis on Mondays and footballs on Fridays.", "footballs", "football", "Tên môn thể thao không thêm -s.", "football ở đây là môn bóng đá.", "Anh trai tôi chơi quần vợt vào thứ Hai và đá bóng vào thứ Sáu.", "My brother plays tennis on Mondays and football on Fridays.", more=[("plays football", "My brother plays tennis on Mondays and plays football on Fridays.")]),
 fix("When it cold, my grandmother makes hot soup.", "it cold", ["it is cold", "it gets cold", "it becomes cold"], "It + is + tính từ chỉ thời tiết.", "Thiếu động từ is.", "Khi trời lạnh, bà tôi nấu súp nóng.", "When it is cold, my grandmother makes hot soup.", more=[("is", "When it is cold, my grandmother makes hot soup."), ("it is", "When it is cold, my grandmother makes hot soup."), ("gets", "When it gets cold, my grandmother makes hot soup."), ("it's", "When it's cold, my grandmother makes hot soup."), ("becomes", "When it becomes cold, my grandmother makes hot soup.")]),
 fix("Me favorite subject is history.", "Me", "My", "My + danh từ: của tôi.", "Trước favorite subject cần tính từ sở hữu → My.", "Môn học tôi yêu thích là lịch sử.", "My favorite subject is history."),
 fix("Fresh vegetables are good with your health.", "with", "for", "good for: tốt cho.", "good for your health.", "Rau tươi tốt cho sức khỏe của bạn.", "Fresh vegetables are good for your health."),
 fix("There is some old bridges in our town.", "is", "are", "There are + danh từ số nhiều.", "some old bridges số nhiều → are.", "Thị trấn chúng tôi có mấy cây cầu cổ.", "There are some old bridges in our town.", more=[("an old bridge", "There is an old bridge in our town.")]),
], """Các lỗi trong bài:
• Our village, My favorite (tính từ sở hữu trước danh từ). • four lessons; There are some bridges.
• in winter; good for your health. • The sun. • often play. • football là môn thể thao, không thêm -s. • When it is cold: không được thiếu is.""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g4 = group("LANGUAGE", "Bài 4. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "The twins ___ TV now. They're in bed. (not watch)", ["aren't watching", "are not watching"], "Phủ định hiện tại tiếp diễn: S số nhiều + aren't + V-ing.", "now, The twins số nhiều → aren't watching.", "Bây giờ cặp song sinh không xem ti vi. Chúng đang ở trên giường.", ["twins|twɪnz|cặp song sinh"]),
 t(C, "My father always ___ home before dinner. (come)", "comes", "Hiện tại đơn: S số ít + V-s.", "always, My father → comes.", "Bố tôi luôn về nhà trước bữa tối."),
 t(C, "This question is very hard. I ___ it. (not understand)", ["don't understand", "do not understand"], "understand không chia tiếp diễn.", "Sự thật ở hiện tại, I → don't understand.", "Câu hỏi này rất khó. Tôi không hiểu."),
 t(C, "What ___ this sign ___? – It means “No parking”. (mean)" + TW, two("does", "mean"), "What + does + S số ít + mean?", "this sign số ít → does … mean.", "Biển báo này có nghĩa là gì? – Nghĩa là “Cấm đỗ xe”.", ["sign|saɪn|biển báo"], "What does this sign mean? It means no parking."),
 t(C, "Listen! The birds ___ in the garden. (sing)", ["are singing", "'re singing"], "Hiện tại tiếp diễn: dấu hiệu Listen!", "The birds số nhiều → are singing.", "Nghe kìa! Chim đang hót trong vườn."),
 t(C, "Lien ___ an old bike, but she never rides it. (have)", ["has", "has got"], "have → has với chủ ngữ số ít.", "Lien số ít → has.", "Liên có một chiếc xe đạp cũ nhưng không bao giờ đi."),
 t(C, "Where ___ the scissors? – They're on the desk. (be)", "are", "scissors (cái kéo) luôn ở số nhiều.", "the scissors → are.", "Cái kéo ở đâu? – Ở trên bàn.", ["scissors|ˈsɪzəz|cái kéo"]),
 t(C, "___ your uncle ___ his car at the moment? – Yes, he is. (wash)" + TW, two("Is", "washing"), "Is + S số ít + V-ing?", "at the moment, trả lời he is → Is … washing.", "Lúc này chú bạn có đang rửa xe không? – Có.", None, "Is your uncle washing his car at the moment? Yes, he is."),
 t(C, "Can you open the door? I ___ two heavy bags. (carry)", ["am carrying", "'m carrying"], "Hiện tại tiếp diễn: việc đang diễn ra.", "I → am carrying (giữ nguyên y).", "Bạn mở cửa giúp được không? Tôi đang xách hai cái túi nặng."),
 t(C, "This shop always ___ at five o'clock on Sundays. (close)", "closes", "Hiện tại đơn: S số ít + V-s.", "always, This shop → closes.", "Cửa hàng này luôn đóng cửa lúc năm giờ vào các Chủ nhật."),
], """• now, at the moment, Listen! → hiện tại tiếp diễn. • always, on Sundays → hiện tại đơn.
• understand, mean, have (có) thường không chia tiếp diễn. • scissors đi với are. • carry → carrying nhưng carries.""")

D = "Đọc – Điền từ"
P5 = """DUNG'S PLAN FOR NEXT WEEK
Monday: swimming club – Tuesday: free – Wednesday: visit grandparents – Thursday: art class (4 p.m.) – Friday: Nga's birthday party – Saturday: museum with my class – Sunday: help Mum cook
Mai: Hi, Dung! Would you like to play badminton with me next Monday?
Dung: I'd love to, but I (1) ___. I have my swimming (2) ___ then.
Mai: How (3) ___ Tuesday?
Dung: Good idea! I'm (4) ___ all day.
Mai: Great! And can you come to my house on Wednesday?
Dung: Sorry, I'm going to (5) ___ my grandparents. They live in the countryside.
Mai: What time does your art (6) ___ start on Thursday?
Dung: At four o'clock. On Friday, you and I are going to Nga's birthday (7) ___, right?
Mai: That's right. She's going to be twelve!
Dung: Then on Saturday, my class is going to the (8) ___ to see some old paintings.
Mai: Do you ever have a rest? What about Sunday?
Dung: I'm (9) ___ my mum cook lunch. You can come and eat with us!"""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")
g5 = group("READING", "Bài 5. Điền một từ vào hội thoại", "Dựa vào lịch tuần tới của Dũng, điền MỘT từ thích hợp vào mỗi chỗ trống trong đoạn hội thoại.", [
 b(1, "I'd love to, but I ___.", ["can't", "cannot", "can not"], "I'd love to, but I can't: từ chối lịch sự.", "Dũng bận nên từ chối → can't.", "Mình thích lắm nhưng không được."),
 b(2, "I have my swimming ___ then.", ["club"], "a swimming club: câu lạc bộ bơi.", "Lịch ghi Monday: swimming club.", "Lúc đó mình có câu lạc bộ bơi."),
 b(3, "How ___ Tuesday?", ["about", "is"], "How about + danh từ?: còn … thì sao.", "Mai gợi ý ngày khác → How about.", "Còn thứ Ba thì sao?"),
 b(4, "I'm ___ all day.", ["free", "available"], "free: rảnh.", "Lịch ghi Tuesday: free.", "Mình rảnh cả ngày."),
 b(5, "I'm going to ___ my grandparents.", ["visit", "see"], "be going to + V nguyên mẫu.", "Lịch ghi Wednesday: visit grandparents.", "Mình sẽ đến thăm ông bà."),
 b(6, "What time does your art ___ start on Thursday?", ["class", "lesson"], "an art class: lớp học vẽ.", "Lịch ghi Thursday: art class.", "Thứ Năm lớp học vẽ của cậu bắt đầu lúc mấy giờ?"),
 b(7, "On Friday, you and I are going to Nga's birthday ___, right?", ["party"], "a birthday party: tiệc sinh nhật.", "Lịch ghi Friday: Nga's birthday party.", "Thứ Sáu cậu và mình đi dự tiệc sinh nhật Nga, đúng không?"),
 b(8, "On Saturday, my class is going to the ___ to see some old paintings.", ["museum"], "museum: bảo tàng.", "Lịch ghi Saturday: museum with my class.", "Thứ Bảy lớp mình đi bảo tàng xem mấy bức tranh cổ."),
 b(9, "I'm ___ my mum cook lunch.", ["helping"], "Hiện tại tiếp diễn chỉ kế hoạch; help + người + V.", "Lịch ghi Sunday: help Mum cook; sau I'm dùng helping.", "Mình giúp mẹ nấu bữa trưa."),
], """Đối chiếu từng ngày trong lịch với lời thoại. Hiện tại tiếp diễn dùng để nói kế hoạch đã định: On Saturday, my class is going to the museum.
Lời mời và từ chối: Would you like to …? – I'd love to, but I can't. Gợi ý ngày khác: How about Tuesday? Rảnh: I'm free.""", P5,
"""LỊCH TUẦN TỚI CỦA DŨNG
Thứ Hai: câu lạc bộ bơi – Thứ Ba: rảnh – Thứ Tư: thăm ông bà – Thứ Năm: lớp học vẽ (4 giờ chiều) – Thứ Sáu: tiệc sinh nhật Nga – Thứ Bảy: đi bảo tàng với lớp – Chủ nhật: giúp mẹ nấu ăn
Mai: Chào Dũng! Thứ Hai tới cậu chơi cầu lông với mình không?
Dũng: Mình thích lắm nhưng không được. Lúc đó mình có câu lạc bộ bơi.
Mai: Còn thứ Ba thì sao?
Dũng: Hay đấy! Mình rảnh cả ngày.
Mai: Tuyệt! Thế thứ Tư cậu đến nhà mình được không?
Dũng: Xin lỗi, mình sẽ đến thăm ông bà. Ông bà sống ở quê.
Mai: Thứ Năm lớp học vẽ của cậu bắt đầu lúc mấy giờ?
Dũng: Lúc bốn giờ. Thứ Sáu cậu và mình đi dự tiệc sinh nhật Nga, đúng không?
Mai: Đúng rồi. Bạn ấy sắp tròn mười hai tuổi!
Dũng: Rồi thứ Bảy lớp mình đi bảo tàng xem mấy bức tranh cổ.
Mai: Có bao giờ cậu nghỉ ngơi không? Còn Chủ nhật?
Dũng: Mình giúp mẹ nấu bữa trưa. Cậu có thể đến ăn cùng nhà mình!""")

g6 = group("WRITING", "Bài 6. Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối.", [
 ask("My uncle goes to work by car.", "by car", ["How does your uncle go to work?", "How does your uncle get to work?", "How does your uncle travel to work?", "How does he go to work?", "How does he get to work?", "How does he travel to work?"], "How: hỏi phương tiện.", "by car là phương tiện → How; My → your.", "Chú bạn đi làm bằng gì?", "Chú tôi đi làm bằng ô tô."),
 ask("Her pen friend lives in London.", "in London", ["Where does her pen friend live?", "Where does she live?", "Where does he live?", "Which city does her pen friend live in?", "What city does her pen friend live in?", "Which city does she live in?", "What city does she live in?", "Which city does he live in?", "What city does he live in?", "In which city does her pen friend live?", "In what city does her pen friend live?", "In which city does she live?", "In which city does he live?", "Where does her penfriend live?"], "Where: hỏi nơi chốn.", "in London là nơi chốn → Where; lives → does … live.", "Bạn qua thư của cô ấy sống ở đâu?", "Bạn qua thư của cô ấy sống ở Luân Đôn."),
 ask("We are having noodles for breakfast.", "noodles", ["What are you having for breakfast?", "What are we having for breakfast?", "What are you eating for breakfast?", "What are we eating for breakfast?"], "What: hỏi vật.", "noodles là đồ ăn → What; We → you.", "Các bạn đang ăn gì vào bữa sáng?", "Chúng tôi đang ăn mì vào bữa sáng."),
 ask("There are thirty-two students in our class.", "thirty-two", ["How many students are there in your class?", "How many students are there in our class?", "How many students are in your class?", "How many students are in our class?", "How many students does your class have?", "How many students does our class have?", "How many students do you have in your class?", "How many students have you got in your class?", "How many students do we have in our class?"], "How many + danh từ số nhiều + are there?", "thirty-two là số lượng → How many.", "Lớp bạn có bao nhiêu học sinh?", "Lớp chúng tôi có ba mươi hai học sinh."),
 ask("Thu is reading a comic book.", "Thu", ["Who is reading a comic book?"], "Who làm chủ ngữ: không mượn trợ động từ.", "Thu là người, làm chủ ngữ → Who is reading.", "Ai đang đọc truyện tranh?", "Thu đang đọc truyện tranh."),
 ask("I'd like some orange juice.", "some orange juice", ["What would you like?", "What would you like to drink?", "What would you like to have?", "What drink would you like?", "What kind of drink would you like?", "What do you want?", "What do you want to drink?"], "What would you like?: bạn muốn gì.", "some orange juice là vật → What; I'd → would you.", "Bạn muốn gì?", "Tôi muốn ít nước cam."),
 ask("Miss Nga teaches geography.", "geography", ["What does Miss Nga teach?", "What subject does Miss Nga teach?", "Which subject does Miss Nga teach?", "What does she teach?", "What subject does she teach?", "Which subject does she teach?"], "What (subject): hỏi môn học.", "geography là môn học → What; teaches → does … teach.", "Cô Nga dạy môn gì?", "Cô Nga dạy môn Địa lý."),
 ask("He goes to the gym twice a week.", "twice a week", ["How often does he go to the gym?", "How many times a week does he go to the gym?", "How many times per week does he go to the gym?", "How many times does he go to the gym a week?", "How many times does he go to the gym per week?"], "How often: hỏi tần suất.", "twice a week là tần suất → How often.", "Anh ấy đến phòng tập bao lâu một lần?", "Anh ấy đến phòng tập hai lần một tuần."),
 ask("My sister is in grade 7.", "grade 7", ["Which grade is your sister in?", "What grade is your sister in?", "Which grade is she in?", "What grade is she in?", "In which grade is your sister?", "In what grade is your sister?"], "Which grade: hỏi khối lớp.", "Giữ giới từ in ở cuối câu; My → your.", "Chị bạn học lớp mấy?", "Chị tôi học lớp 7."),
 ask("Mai has lunch at half past eleven.", "at half past eleven", ["What time does Mai have lunch?", "When does Mai have lunch?", "At what time does Mai have lunch?", "What time does she have lunch?", "When does she have lunch?", "At what time does she have lunch?"], "What time: hỏi giờ.", "Phần gạch chân là giờ; has → does … have.", "Mai ăn trưa lúc mấy giờ?", "Mai ăn trưa lúc mười một rưỡi."),
], """Từ hỏi theo phần gạch chân: phương tiện → How; nơi chốn → Where; vật → What; số lượng → How many; người làm chủ ngữ → Who; tần suất → How often; khối lớp → Which grade; giờ → What time.
Who is reading …? hỏi chủ ngữ nên giữ nguyên thứ tự câu.""")

g7 = group("WRITING", "Bài 7. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("Hoa's hair is long and black.", "Hoa has", ["long black hair", "long, black hair", "long and black hair", "got long black hair", "got long, black hair"], "S's + N + is + adj = S + has + adj + N.", "hair không đếm được nên không dùng a.", "Hoa có mái tóc đen dài.", "Hoa has long black hair."),
 rewrite("Nam rides his bike to the market every morning.", "Nam goes", [f"{x} every morning" for x in ("to the market by bike", "to the market by bicycle", "by bike to the market", "by bicycle to the market", "to the market on his bike", "to the market on his bicycle")] + ["to the market every morning by bike", "to the market every morning by bicycle", "to the market every morning on his bike", "to the market every morning on his bicycle", "on his bike to the market every morning", "on his bicycle to the market every morning", "cycling to the market every morning"], "ride a bike to = go to … by bike.", "Sau goes thêm to the market by bike.", "Sáng nào Nam cũng đi chợ bằng xe đạp.", "Nam goes to the market by bike every morning."),
 rewrite("Let's take the children to the zoo.", "What about", ["taking the children to the zoo", "us taking the children to the zoo"], "Let's + V = What about + V-ing?", "take → taking (bỏ e).", "Mình đưa bọn trẻ đi sở thú nhé?", "What about taking the children to the zoo?"),
 rewrite("What is the height of this tower?", "How", ["high is this tower", "tall is this tower"], "What is the height of X? = How high/tall is X?", "height → high hoặc tall.", "Tòa tháp này cao bao nhiêu?", "How high is this tower?"),
 rewrite("My bag is lighter than your bag.", "Your bag is", ["heavier than my bag", "heavier than mine", "not as light as my bag", "not as light as mine", "not so light as my bag", "not so light as mine", "less light than my bag", "less light than mine"], "A is lighter than B = B is heavier than A.", "Đổi vị trí hai cái túi nên lighter → heavier.", "Túi của bạn nặng hơn túi của tôi.", "Your bag is heavier than my bag.", ["heavy|ˈhevi|nặng"]),
 rewrite("My father drives very carefully.", "My father is", ["a very careful driver", "a really careful driver", "very careful when he drives", "very careful when driving", "very careful when he is driving", "very careful while driving"], "S + drive + trạng từ = S + is a + tính từ + driver.", "carefully → careful; drives → driver.", "Bố tôi là một người lái xe rất cẩn thận.", "My father is a very careful driver."),
 rewrite("Is the bookshop behind the post office?", "Is the post office", ["in front of the bookshop", "in front of the bookstore"], "behind ↔ in front of.", "Đổi vị trí hai nơi.", "Bưu điện có ở phía trước hiệu sách không?", "Is the post office in front of the bookshop?"),
 rewrite("My mother is driving to Hai Phong.", "My mother is traveling", ["to Hai Phong by car", "by car to Hai Phong", "to Hai Phong in her car", "to Hai Phong in a car", "in her car to Hai Phong"], "drive to = travel to … by car.", "Sau traveling thêm to Hai Phong by car.", "Mẹ tôi đang đi Hải Phòng bằng ô tô.", "My mother is traveling to Hai Phong by car."),
 rewrite("Lan's schoolbag is pink.", "Lan has", ["a pink schoolbag", "got a pink schoolbag"], "S's + N + is + adj = S + has a + adj + N.", "Thêm a, đưa pink lên trước schoolbag.", "Lan có một chiếc cặp màu hồng.", "Lan has a pink schoolbag."),
 rewrite("What is your brother's job?", "What does", ["your brother do", "your brother do for a living", "your brother do for work", "your brother work as"], "What is one's job? = What does … do?", "Dùng động từ do.", "Anh trai bạn làm nghề gì?", "What does your brother do?"),
], """Các cặp câu tương đương:
Hoa's hair is long ↔ Hoa has long hair (không dùng a); ride a bike ↔ go by bike; drive ↔ travel by car; Let's ↔ What about + V-ing; height ↔ How high; lighter ↔ heavier; drives carefully ↔ a careful driver; job ↔ What does … do?""")

g8 = group("WRITING", "Bài 8. Sắp xếp câu", "Sắp xếp các từ thành câu hoàn chỉnh, dùng hết các từ. Cuối mỗi dòng có ghi câu kể hoặc câu hỏi.", [
 order("village / my / in / river / live / a / near / a / grandparents (câu kể)", ["My grandparents live in a village near a river.", "My grandparents live near a river in a village.", "In a village near a river live my grandparents.", "Near a river in a village live my grandparents.", "In a village, my grandparents live near a river."], "S + live + in + nơi ở.", "in a village; near a river.", "Ông bà tôi sống ở một ngôi làng gần sông."),
 order("yard / behind / is / our / there / big / a / school (câu kể)", ["There is a big yard behind our school.", "Behind our school, there is a big yard.", "Behind our school there is a big yard.", "There is a yard behind our big school.", "Behind our big school, there is a yard.", "Behind our big school there is a yard.", "There is a big school behind our yard.", "There is a school behind our big yard.", "Behind our yard, there is a big school.", "Behind our yard there is a big school.", "Behind our big yard, there is a school.", "Behind our big yard there is a school."], "There is + danh từ số ít + nơi chốn.", "a big yard; behind our school.", "Phía sau trường chúng tôi có một cái sân rộng."),
 order("any / museum / are / near / there / restaurants / the (câu hỏi)", ["Are there any restaurants near the museum?", "Near the museum, are there any restaurants?", "Near the museum are there any restaurants?"], "Are there any + danh từ số nhiều + nơi chốn?", "any restaurants; near the museum.", "Gần bảo tàng có nhà hàng nào không?"),
 order("next / what / bakery / is / the / to (câu hỏi)", ["What is next to the bakery?", "What is the bakery next to?"], "What + is + next to + nơi chốn?", "next to the bakery.", "Cạnh tiệm bánh là gì?"),
 order("hospital / aunt / in / works / my / big / a (câu kể)", ["My aunt works in a big hospital.", "In a big hospital works my aunt."], "S + work + in + nơi làm việc.", "a big hospital.", "Dì tôi làm việc ở một bệnh viện lớn."),
 order("your / how / uncle's / there / many / are / animals / farm / on (câu hỏi)", ["How many animals are there on your uncle's farm?", "On your uncle's farm, how many animals are there?", "On your uncle's farm how many animals are there?"], "How many + danh từ số nhiều + are there + nơi chốn?", "on a farm.", "Trang trại của chú bạn có bao nhiêu con vật?"),
 order("live / with / doesn't / friend / his / my / parents (câu kể)", ["My friend doesn't live with his parents.", "His friend doesn't live with my parents."], "S số ít + doesn't + V.", "live with + người.", "Bạn tôi không sống cùng bố mẹ."),
 order("and / gets / five-thirty / jogging / up / at / Hoa / goes (câu kể)", ["Hoa gets up at five-thirty and goes jogging.", "Hoa gets up and goes jogging at five-thirty.", "At five-thirty, Hoa gets up and goes jogging.", "At five-thirty Hoa gets up and goes jogging.", "Hoa gets up at five thirty and goes jogging.", "Hoa gets up and goes jogging at five thirty.", "At five thirty, Hoa gets up and goes jogging.", "At five thirty Hoa gets up and goes jogging."], "Hai động từ nối bằng and cùng dạng: gets … and goes.", "gets up at five-thirty; goes jogging.", "Hoa dậy lúc năm rưỡi và đi chạy bộ."),
 order("floor / office / the / is / on / her / tenth (câu kể)", ["Her office is on the tenth floor.", "On the tenth floor is her office.", "The tenth office is on her floor."], "on + the + số thứ tự + floor.", "on the tenth floor.", "Văn phòng của cô ấy ở tầng mười."),
 order("bridge / longest / is / the / in / this / city / the (câu kể)", ["This is the longest bridge in the city.", "This bridge is the longest in the city.", "The longest bridge in the city is this.", "The bridge is the longest in this city.", "In the city, this is the longest bridge.", "In the city, this bridge is the longest.", "In this city, the bridge is the longest.", "In the city this is the longest bridge.", "In the city this bridge is the longest.", "In this city the bridge is the longest."], "the + so sánh nhất + in + phạm vi.", "the longest bridge; in the city.", "Đây là cây cầu dài nhất thành phố."),
], """• There is + danh từ + nơi chốn; đưa nơi chốn lên đầu câu vẫn đúng. • How many + danh từ số nhiều + are there …?
• Hai động từ nối bằng and cùng dạng: gets up and goes jogging. • on the tenth floor; next to the bakery; on a farm.""")

def right(words, opts, ans, rule, why, wrong, vi):
    return m("Sắp xếp từ", f"Chọn câu đúng ghép từ các từ sau:\n{words}", opts, ans, rule, why, wrong, vi, None, opts[ans], skill="Writing")
g9 = group("WRITING", "Bài 9. Chọn câu đúng", "Chọn câu được ghép đúng từ các từ cho sẵn.", [
 right("finish / play / let's / we / homework / our / when / chess", ["Let's play when we finish chess our homework.", "Let's finish chess when we play our homework.", "Let's play chess when we finish our homework.", "Let's play our homework chess when we finish."], 2, "Let's + V + when + mệnh đề.", "play chess; finish our homework.", ["chess phải đứng sau play.", "Không nói finish chess, play our homework.", "play không đi với our homework."], "Khi nào làm xong bài tập, mình chơi cờ nhé."),
 right("often / do / Mary / swimming / Ann / go / how / and", ["How often do Mary and Ann go swimming?", "How do often Mary and Ann go swimming?", "How often Mary and Ann do go swimming?", "How often go Mary and Ann do swimming?"], 0, "How often + do + S số nhiều + V?", "How often đứng đầu, sau đó là do.", ["often phải đi liền sau How.", "do phải đứng trước chủ ngữ.", "go phải đứng sau chủ ngữ."], "Mary và Ann đi bơi bao lâu một lần?"),
 right("week / waters / twice / flowers / a / the / Linda", ["Linda waters twice a week the flowers.", "Linda the flowers waters twice a week.", "Linda waters the twice flowers a week.", "Linda waters the flowers twice a week."], 3, "S + V + tân ngữ + tần suất.", "the flowers đứng ngay sau waters.", ["Tân ngữ phải đứng ngay sau động từ.", "Tân ngữ không đứng trước động từ.", "twice phải đi với a week."], "Linda tưới hoa hai lần một tuần."),
 right("watching / about / brother / my / animals / films / likes / wild", ["My brother likes watching about films wild animals.", "My brother likes watching films about wild animals.", "My brother likes films watching about wild animals.", "My brother likes watching films about animals wild."], 1, "like + V-ing; films about + chủ đề.", "wild đứng trước animals.", ["films phải đứng ngay sau watching.", "watching phải đứng trước films.", "Tính từ wild phải đứng trước animals."], "Anh trai tôi thích xem phim về động vật hoang dã."),
 right("boy / with / tall / is / curly / he / hair / a / brown", ["He is a boy tall with curly brown hair.", "He is a curly tall boy with hair brown.", "He is a tall boy with curly brown hair.", "He is a tall boy with hair curly brown."], 2, "Tính từ kiểu tóc (curly) thường đứng trước tính từ màu sắc (brown).", "a tall boy; curly brown hair.", ["tall phải đứng trước boy.", "curly tả mái tóc, và brown phải đứng trước hair.", "Tính từ phải đứng trước hair."], "Cậu ấy là một cậu bé cao, tóc nâu xoăn."),
], """Khi ghép câu, xác định trước: chủ ngữ, động từ, tân ngữ, rồi mới đến thời gian và nơi chốn.
• Tân ngữ đứng ngay sau động từ: waters the flowers. • Tính từ đứng trước danh từ: a tall boy, wild animals.
• Kiểu tóc trước, màu sắc sau: curly brown hair. • How often + do + chủ ngữ + V.""")

exam(22, [g1, g2, g3, g4, g5, g6, g7, g8, g9], 120)
