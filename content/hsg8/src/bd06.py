from kit8 import *

mcq = (
 mc(G, "Young people today are more concerned ___ the environment than their parents were.", "about|of|to|in", "concerned about: quan tâm, lo lắng về.", "concerned + about.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Giới trẻ ngày nay quan tâm đến môi trường hơn bố mẹ họ."),
 mc(V, "In December the main streets are ___ with coloured lights.", "decorated|painted|put|made", "decorate with: trang trí bằng.", "decorated with lights.", ("paint: sơn, vẽ.", "Sai nghĩa.", "Sai nghĩa."), "Tháng Mười hai các phố chính được trang trí đèn màu."),
 mc(G, "___ at people is considered rude in many countries.", "Pointing|Point|Pointed|To pointing", "V-ing làm chủ ngữ.", "Pointing … is.", ("Nguyên mẫu không làm chủ ngữ.", "Cần danh động từ.", "Sai cấu trúc."), "Ở nhiều nước, chỉ tay vào người khác bị coi là thô lỗ."),
 mc(G, "Our neighbour played loud music all night, ___ made my father angry.", "which|that|who|what", "which thay cho cả mệnh đề trước, sau dấu phẩy.", ", which made.", ("Không dùng sau dấu phẩy.", "Chỉ người.", "Không dùng sau dấu phẩy."), "Hàng xóm mở nhạc to cả đêm, khiến bố tôi bực mình."),
 mc(V, "Before you fly to Bangkok, change some money into Thai ___.", "currency|current|population|territory", "currency: tiền tệ.", "change money into → currency.", ("current: hiện tại, dòng chảy.", "population: dân số.", "territory: lãnh thổ."), "Trước khi bay đi Bangkok hãy đổi ít tiền sang tiền Thái."),
 mc(G, "“Do the Browns still live here?” – “No, they ___ to Wales.”", "have moved|had moved|are moved|will move", "Kết quả ở hiện tại → hiện tại hoàn thành.", "have moved.", ("Không có mốc quá khứ khác.", "Bị động, sai nghĩa.", "Tương lai, sai nghĩa."), "“Nhà Brown còn ở đây không?” – “Không, họ chuyển đến Wales rồi.”"),
 mc(G, "We'd better hurry; ___, we'll miss the beginning of the match.", "otherwise|unless|if|therefore", "otherwise: nếu không thì.", "Nhanh lên, nếu không sẽ lỡ.", ("unless: trừ khi.", "if: nếu.", "therefore: vì vậy."), "Ta nên nhanh lên, nếu không sẽ lỡ đầu trận."),
 mc(V, "I want to ___ more about sea turtles before I write my report.", "find out|look after|give up|put on", "find out: tìm hiểu.", "find out more about.", ("look after: chăm sóc.", "give up: từ bỏ.", "put on: mặc vào."), "Tôi muốn tìm hiểu thêm về rùa biển trước khi viết báo cáo."),
 mc(G, "What will happen if the temperature goes on ___?", "rising|to rise|rise|rose", "go on + V-ing: tiếp tục.", "goes on rising.", ("go on to V: chuyển sang làm.", "Cần V-ing.", "Cần V-ing."), "Chuyện gì sẽ xảy ra nếu nhiệt độ tiếp tục tăng?"),
 mc(C, "“Need a hand with that suitcase?” – “___”", "That's very kind of you.|Yes, I have two.|Not at all.|It's in the car.", "Nhận lời giúp: That's very kind of you.", "Need a hand? = Cần giúp không?", ("Hiểu sai nghĩa hand.", "Đáp lời cảm ơn.", "Không trả lời đề nghị."), "“Cần giúp xách va li không?” – “Bạn tử tế quá.”"),
 """• concerned about. • V-ing làm chủ ngữ. • , which + cả mệnh đề. • currency. • otherwise. • go on V-ing.""")

verbs = (
 vb("The heavy snow stopped the match from ___ (start) on time.", "starting", "stop sth from + V-ing.", "from → starting.", "Tuyết dày khiến trận đấu không thể bắt đầu đúng giờ."),
 vb("If he ___ (practise) speaking every day, his English will improve.", "practises || practices", "Điều kiện loại 1: If + hiện tại đơn.", "will → practises.", "Nếu cậu ấy luyện nói mỗi ngày, tiếng Anh sẽ tiến bộ."),
 vb("Mr. Phat insisted on ___ (pay) for our meal.", "paying", "insist on + V-ing.", "on → paying.", "Ông Phát khăng khăng trả tiền bữa ăn cho chúng tôi."),
 vb("Millions of trees ___ (cut) down every year.", "are cut", "Bị động hiện tại đơn.", "every year → are cut.", "Mỗi năm hàng triệu cây bị chặt."),
 vb("When we were small, we would ___ (go) fishing with Grandpa.", "go", "would + V: thói quen quá khứ.", "would go.", "Hồi nhỏ chúng tôi thường đi câu cá với ông."),
 """• stop … from V-ing. • Điều kiện loại 1. • insist on V-ing. • are cut. • would V.""")

wfs = (
 fw("I watched a ___ about the life of ants last night. (DOCUMENT)", "documentary", "document → documentary: phim tài liệu.", "a + danh từ.", "Tối qua tôi xem phim tài liệu về đời sống loài kiến.", ["documentary|ˌdɒkjuˈmentri|phim tài liệu"]),
 fw("___ warming is making the ice at the North Pole melt. (GLOBE)", "Global", "globe → global: toàn cầu.", "Tính từ trước warming.", "Hiện tượng nóng lên toàn cầu làm băng Bắc Cực tan.", ["global|ˈɡləʊbl|toàn cầu"]),
 fw("Plastic bags are a serious ___ to sea animals. (THREATEN)", "threat", "threaten → threat: mối đe dọa.", "a serious + danh từ.", "Túi ni lông là mối đe dọa nghiêm trọng với động vật biển.", ["threat|θret|mối đe dọa"]),
 fw("A good dancer needs strength and ___. (FLEXIBLE)", "flexibility", "flexible → flexibility: sự dẻo dai.", "strength and + danh từ.", "Vũ công giỏi cần sức mạnh và sự dẻo dai.", ["flexibility|ˌfleksəˈbɪləti|sự linh hoạt"]),
 fw("Too much sugar is ___ for you. (HEALTH)", "unhealthy", "health → unhealthy: không tốt cho sức khỏe.", "Too much → nghĩa xấu.", "Quá nhiều đường không tốt cho sức khỏe.", ["unhealthy|ʌnˈhelθi|không lành mạnh"]),
 """• documentary. • global. • threat. • flexibility. • unhealthy.""")

errors = (
 fix("It was [such] cold that we stayed indoors all day.", "so", "so + tính từ + that.", "such → so.", "Trời lạnh đến mức chúng tôi ở trong nhà cả ngày."),
 fix("This hat is different [with] the one I bought last year.", "from|to", "different from.", "with → from.", "Cái mũ này khác cái tôi mua năm ngoái."),
 fix("What should we [doing] to save water?", "do", "should + V.", "doing → do.", "Chúng ta nên làm gì để tiết kiệm nước?"),
 fix("Looking at a screen all day can cause serious eye [problem].", "problems", "problem đếm được → số nhiều.", "problem → problems.", "Nhìn màn hình cả ngày có thể gây các vấn đề nghiêm trọng về mắt."),
 fix("The flight was cancelled [because] the thick fog.", "because of|due to|owing to|as a result of", "because of + danh từ.", "because → because of.", "Chuyến bay bị hủy vì sương mù dày."),
 """• so … that. • different from. • should V. • eye problems. • because of + N.""")

preps = (
 pp("We can watch the match ___ Channel 3.", "on", "on Channel 3.", "on + kênh.", "Chúng ta có thể xem trận đấu trên Kênh 3."),
 pp("This map is ___ of date. The new road isn't on it.", "out", "out of date: lỗi thời.", "Không có đường mới → out of date.", "Bản đồ này lỗi thời rồi. Không có con đường mới."),
 pp("Emma won the prize as a result ___ her hard work.", "of", "as a result of: nhờ, do.", "as a result + of.", "Emma đoạt giải nhờ chăm chỉ."),
 pp("The workers went ___ strike for better pay.", "on", "go on strike: đình công.", "Cụm on strike.", "Công nhân đình công đòi tăng lương."),
 pp("What were you talking ___ when I came in?", "about", "talk about.", "talking about.", "Các bạn đang nói chuyện gì khi mình vào thế?"),
 """• on Channel 3. • out of date. • as a result of. • on strike. • talk about.""")

cl = ("""A man called Boyan Slat was only sixteen when he went diving in Greece and saw more plastic bags {1} fish. He could not stop thinking about it. Two years later he left university and started a company with one aim: to clean the sea.

His first machine broke in a storm, and many experts told him to give {2}. He did not listen to them. His team built a long floating wall {3} moves slowly with the wind and collects rubbish near the surface. Ships come every few weeks to take the plastic away, and it is turned {4} new products such as sunglasses.

Slat also discovered that most of the rubbish comes from about a thousand rivers. So now his boats work in rivers, too, and catch the plastic {5} it reaches the sea. “It is like a bath,” he says. “You should turn off the tap before you clean the floor.”""", [
 ("than|as|with|from", "more … than.", "more plastic bags than fish.", ("as … as.", "Sai cấu trúc.", "Sai cấu trúc.")),
 ("up|in|out|away", "give up: bỏ cuộc.", "told him to give up.", ("give in: nhượng bộ.", "give out: phát ra.", "give away: cho đi.")),
 ("that|who|where|whose", "that chỉ vật làm chủ ngữ.", "a wall that moves.", ("Chỉ người.", "Chỉ nơi, không làm chủ ngữ.", "whose + danh từ.")),
 ("into|on|off|over", "turn into: biến thành.", "is turned into new products.", ("turn on: bật.", "turn off: tắt.", "turn over: lật.")),
 ("before|after|while|since", "before: trước khi.", "Chặn trước khi rác ra biển.", ("Trái ý.", "Sai nghĩa.", "Sai nghĩa.")),
], """• more … than. • give up. • a wall that. • turn into. • before.""",
"""Boyan Slat mới mười sáu tuổi khi đi lặn ở Hy Lạp và thấy túi ni lông còn nhiều hơn {1} cả cá. Anh không ngừng nghĩ về điều đó. Hai năm sau anh bỏ đại học và lập công ty với một mục tiêu: làm sạch biển.

Chiếc máy đầu tiên hỏng trong bão, và nhiều chuyên gia khuyên anh {2} bỏ cuộc. Anh không nghe. Nhóm của anh làm một bức tường nổi dài {3} di chuyển chậm theo gió và gom rác gần mặt nước. Vài tuần một lần tàu đến chở nhựa đi, và nhựa được biến {4} thành sản phẩm mới như kính râm.

Slat còn phát hiện phần lớn rác đến từ khoảng một nghìn con sông. Vì thế giờ thuyền của anh làm việc cả trên sông và chặn nhựa {5} trước khi nó ra biển. “Giống như bồn tắm vậy,” anh nói. “Phải khóa vòi trước rồi mới lau sàn.”""")

reading = ("""New York, Paris, Tokyo – we know the biggest cities, but have you ever heard of Monowi? It is a town in the middle of the United States, and for many years its population has been one.

The one person is Elsie Eiler. She is the mayor, the librarian and the owner of the only restaurant. Every year she writes a letter to herself to ask for permission to sell drinks, signs it as mayor, and gives it back to herself as a shop owner. She also pays tax to herself so that the four street lamps can stay on.

In the 1930s about 150 people lived in Monowi. There was a school, a church and a railway station. Then farming became harder and the trains stopped. One after another, families packed their things and left for bigger towns. In the end only Elsie and her husband Rudy stayed. Rudy died in 2004. He had loved reading, so Elsie opened a small library with his 5,000 books in it. The door is never locked.

People often ask her if she is lonely. She shakes her head. Drivers travel up to a hundred kilometres to eat her hamburgers, and most of them are old friends. “When I'm lonely,” she says, “I'll move. But I've been saying that for years.”""", [
 ask("What is unusual about Monowi?", "Only one person lives there.|It has no lights.|It is larger than Paris.|Nobody may visit it.", "Đọc đoạn 1.", "its population has been one.", ("Có bốn cây đèn đường.", "Bài không nói vậy.", "Khách vẫn đến ăn."), "Monowi có gì lạ? – Chỉ một người sống ở đó."),
 ask("Why does Elsie write letters to herself?", "She has several jobs in the town.|She is lonely.|She forgets things easily.|She wants to be famous.", "Đọc đoạn 2.", "Bà vừa là thị trưởng vừa là chủ tiệm.", ("Bà nói không cô đơn.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao bà viết thư cho chính mình? – Bà giữ nhiều chức vụ."),
 ask("Why did most families leave?", "It became difficult to earn a living.|The school was too small.|There was a big fire.|They did not like the mayor.", "Đọc đoạn 3.", "farming became harder and the trains stopped.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao các gia đình bỏ đi? – Khó kiếm sống."),
 ask("What do we know about the library?", "Its books belonged to Elsie's husband.|It is part of the old school.|You need a key to enter.|It was opened in the 1930s.", "Đọc cuối đoạn 3.", "a small library with his 5,000 books in it.", ("Bài không nói vậy.", "The door is never locked.", "Mở sau khi Rudy mất năm 2004."), "Thư viện có gì? – Sách của chồng bà."),
 ask("How does Elsie seem to feel about her life?", "Content|Angry|Bored|Frightened", "Đọc đoạn cuối.", "She shakes her head; khách là bạn cũ.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Bà Elsie cảm thấy thế nào? – Hài lòng."),
], """Thị trấn một người: đọc kĩ các vai trò của bà Elsie.""",
"""New York, Paris, Tokyo – ta biết những thành phố lớn nhất, nhưng bạn đã bao giờ nghe đến Monowi chưa? Đó là một thị trấn ở giữa nước Mỹ, và nhiều năm nay dân số của nó là một người.

Người duy nhất ấy là Elsie Eiler. Bà là thị trưởng, thủ thư và chủ nhà hàng duy nhất. Hằng năm bà viết thư cho chính mình xin phép bán đồ uống, ký với tư cách thị trưởng rồi trao lại cho mình với tư cách chủ tiệm. Bà cũng tự nộp thuế cho mình để bốn cây đèn đường được sáng.

Những năm 1930 khoảng 150 người sống ở Monowi. Có trường học, nhà thờ và ga tàu. Rồi việc làm nông khó khăn hơn và tàu ngừng chạy. Từng gia đình một thu dọn đồ đạc và đi đến các thị trấn lớn hơn. Cuối cùng chỉ còn Elsie và chồng là Rudy. Rudy mất năm 2004. Ông rất mê đọc sách, nên Elsie mở một thư viện nhỏ với 5.000 cuốn sách của ông. Cửa không bao giờ khóa.

Người ta hay hỏi bà có cô đơn không. Bà lắc đầu. Có tài xế đi cả trăm cây số để ăn bánh kẹp của bà, và phần lớn họ là bạn cũ. “Khi nào cô đơn,” bà nói, “tôi sẽ chuyển đi. Nhưng tôi nói câu đó nhiều năm rồi.”""")

rws = (
 rw("My mother worked in a factory when she was young, but she doesn't now.", "My mother used", "to work in a factory {when she was young|}", "used to V: đã từng.", "worked … doesn't now → used to work.", "Hồi trẻ mẹ tôi từng làm ở nhà máy."),
 rw("“You should recycle these cans,” she said to me.", "She advised", "me to recycle {those|these} cans", "advise sb to V.", "should → advised me to.", "Cô ấy khuyên tôi tái chế những cái lon đó."),
 rw("It took her half an hour to get to work.", "She spent", "half an hour getting to work", "spend + thời gian + V-ing.", "It took … to → spent … getting.", "Cô ấy mất nửa tiếng để đến chỗ làm."),
 rw("The pilots went on strike, so all the flights were cancelled.", "Because", "the pilots went on strike, all the flights were cancelled || of the pilots' strike, all the flights were cancelled || of the strike, all the flights were cancelled", "Because + mệnh đề chỉ nguyên nhân.", "bỏ so, thêm Because.", "Vì phi công đình công nên mọi chuyến bay bị hủy."),
 rw("We haven't got enough money, so we can't buy that car.", "If we had", "enough money, we {could|would be able to|would|'d} buy that car", "Điều kiện loại 2 trái với hiện tại.", "haven't got → had; can't → could.", "Nếu có đủ tiền, chúng tôi có thể mua chiếc xe đó."),
 """• used to V. • advise sb to V. • spend V-ing. • Because. • Điều kiện loại 2.""")

cues = (
 cu("English / speak / as / first language / many / countries / the world.", "English is spoken as {a|the} first language in many countries {in|around|of|all over} the world", "Bị động hiện tại đơn.", "is spoken as a first language.", "Tiếng Anh được nói như tiếng mẹ đẻ ở nhiều nước trên thế giới."),
 cu("We / should / use / both sides / paper / before / throw / it / away.", "We should use both sides of {the paper|paper|a piece of paper} before {throwing it away|we throw it away}", "before V-ing.", "before throwing it away.", "Ta nên dùng cả hai mặt giấy trước khi vứt đi."),
 cu("She / not / be / used / live / such / a noisy street.", "She {is not|isn't} used to living {in|on} such a noisy street || She {was not|wasn't} used to living {in|on} such a noisy street", "be used to V-ing; such a + adj + N.", "isn't used to living.", "Cô ấy không quen sống ở con phố ồn như vậy."),
 cu("How long / it / take / you / learn / play / the flute?", "How long did it take you to learn {to play|how to play} the flute || How long does it take you to learn {to play|how to play} the flute", "How long did it take sb to V?", "did it take you to learn to play.", "Bạn mất bao lâu để học thổi sáo?"),
 cu("If / the wind / not / be / too strong, / we / fly / our kites / this afternoon.", "If the wind {is not|isn't} too strong, we {will|'ll|are going to} fly our kites this afternoon", "Điều kiện loại 1.", "isn't … will fly.", "Nếu gió không quá mạnh, chiều nay chúng tôi sẽ thả diều."),
 """• is spoken. • before V-ing. • be used to V-ing. • How long did it take. • Điều kiện loại 1.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
