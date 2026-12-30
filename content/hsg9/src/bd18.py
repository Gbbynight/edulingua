from kit9 import *

mcq = ([
 mc(G, "By the end of this term, Miss Lan ___ at our school for ten years.", "will have been teaching|will be teaching|has been teaching|is going to teach", "By + mốc tương lai + for …: tương lai hoàn thành (tiếp diễn).", "By the end of this term … for ten years → will have been teaching.", ("Tương lai tiếp diễn không nói được khoảng thời gian tính tới một mốc.", "Hiện tại hoàn thành tiếp diễn tính tới hiện tại, không tới cuối học kì.", "be going to không đi với for ten years theo nghĩa này."), "Đến cuối học kì này, cô Lan sẽ dạy ở trường chúng tôi được mười năm."),
 mc(G, "I wrote the address on my hand; otherwise I ___ it.", "would have forgotten|would forget|had forgotten|will forget", "otherwise = nếu không thì; việc trong quá khứ → would have + V3.", "wrote (quá khứ) → would have forgotten.", ("would forget nói về hiện tại, tương lai.", "Sau otherwise ở đây cần mệnh đề giả định would have.", "will forget nói về tương lai."), "Tôi viết địa chỉ lên tay; nếu không thì tôi đã quên mất."),
 mc(G, "These trees need ___ before the rainy season starts.", "to be cut back|to cut back|being cut back|cut back", "need + V-ing = need to be + V3: cần được làm gì.", "Cây cần được tỉa → need to be cut back.", ("Cây không tự tỉa.", "Sau need dùng cutting back hoặc to be cut back.", "Sau need (động từ thường) cần to hoặc V-ing."), "Những cái cây này cần được tỉa bớt trước khi mùa mưa bắt đầu."),
 mc(G, "___ by a group of farmers in 1920, the market is still the busiest in the province.", "Started|Starting|It was started|Having started", "Rút gọn mệnh đề bị động: V3 đứng đầu câu.", "Chợ được lập ra → Started.", ("Starting mang nghĩa chủ động.", "Hai mệnh đề độc lập không nối bằng dấu phẩy.", "Having started mang nghĩa chủ động."), "Được một nhóm nông dân lập ra năm 1920, khu chợ đến nay vẫn đông nhất tỉnh."),
 mc(G, "My aunt sold me ___ cabinet.", "a lovely old wooden|a wooden old lovely|an old lovely wooden|a lovely wooden old", "Trật tự tính từ: ý kiến – tuổi – chất liệu.", "lovely (ý kiến) – old (tuổi) – wooden (chất liệu).", ("Chất liệu phải đứng sát danh từ.", "Ý kiến đứng trước tuổi.", "Tuổi đứng trước chất liệu."), "Cô tôi bán cho tôi một chiếc tủ gỗ cổ rất đẹp."),
 mc(G, "Mr Vu is ___ I have ever met. He never raises his voice.", "as patient a coach as|as patient coach as|so patient a coach as|as a patient coach", "as + tính từ + a/an + danh từ + as.", "→ as patient a coach as.", ("Thiếu mạo từ a.", "so … as chỉ dùng trong câu phủ định.", "Sai trật tự và thiếu as."), "Tôi chưa từng gặp huấn luyện viên nào kiên nhẫn bằng thầy Vũ. Thầy không bao giờ to tiếng."),
 mc(V, "Every member of the club must promise to ___ its rules.", "uphold|upset|update|upgrade", "uphold: giữ gìn, tôn trọng (luật lệ, nguyên tắc).", "uphold the rules.", ("upset: làm buồn, đánh đổ.", "update: cập nhật.", "upgrade: nâng cấp."), "Mọi thành viên câu lạc bộ phải hứa tôn trọng nội quy.", ["uphold|ʌpˈhəʊld|giữ gìn, tôn trọng"]),
 mc(V, "Stop ___ excuses and tell me what really happened to the vase.", "making|doing|having|giving out", "make excuses: viện cớ.", "Kết hợp từ → making.", ("Không nói do excuses.", "Không nói have excuses theo nghĩa viện cớ.", "give out: phân phát."), "Đừng viện cớ nữa, hãy kể cho mẹ nghe thật ra chuyện gì đã xảy ra với lọ hoa."),
 mc(V, "The old man was ___ by a caller who said that he worked for the bank.", "taken in|taken off|taken up|taken after", "take somebody in: lừa ai.", "Kẻ gọi điện giả danh → taken in.", ("take off: cởi, cất cánh.", "take up: bắt đầu (sở thích).", "take after: giống (người thân)."), "Ông cụ bị lừa bởi một người gọi điện nói là nhân viên ngân hàng.", ["take in|teɪk ɪn|lừa"]),
 mc(V, "In the dark forest, my ears began to play ___ on me. Every leaf sounded like a footstep.", "tricks|games|jokes|fun", "play tricks on somebody: đánh lừa ai.", "Tai đánh lừa → tricks.", ("play games không đi với on somebody theo nghĩa này.", "Tai, mắt, trí nhớ đánh lừa ta: chỉ dùng tricks.", "make fun of, không nói play fun on."), "Trong khu rừng tối, tai tôi bắt đầu nghe nhầm. Chiếc lá nào cũng nghe như tiếng bước chân."),
 mc(V, "If you ___ aside a little money each week, you'll soon have enough for a bike.", "put|take|get|stand", "put aside: để dành.", "Để dành tiền → put aside.", ("take somebody aside: kéo ai ra nói riêng.", "Không nói get aside money.", "stand aside: đứng sang một bên."), "Nếu mỗi tuần để dành một ít tiền, chẳng bao lâu bạn sẽ đủ tiền mua xe đạp."),
 mc(C, "“Would you mind if I opened the window?” – “___ It's rather warm in here.”", "No, go ahead.|Yes, of course I would.|I'm sorry to hear that.|You're welcome.", "Would you mind if …? – đồng ý thì trả lời No, …", "Phòng đang nóng nên đồng ý → No, go ahead.", ("Yes … I would nghĩa là có phiền, trái với câu sau.", "Lời chia buồn.", "Lời đáp khi được cảm ơn."), "“Bạn có phiền nếu mình mở cửa sổ không?” – “Không, cứ mở đi. Trong này khá nóng.”"),
], """• By the end of … for …: will have been V-ing. • otherwise + would have V3. • need to be V3. • V3 đầu câu: nghĩa bị động. • Ý kiến – tuổi – chất liệu. • as patient a coach as. • uphold rules; make excuses; take in: lừa; play tricks on; put aside.""")

wfs = ([
 fw("The waiter gave us an ___ smile when he brought the wrong soup. (APOLOGY)", "apologetic", "apology → apologetic: tỏ ý xin lỗi.", "Trước danh từ smile → tính từ.", "Người phục vụ mỉm cười tỏ ý xin lỗi khi mang nhầm món súp.", ["apologetic|əˌpɒləˈdʒetɪk|tỏ ý xin lỗi"]),
 fw("The heat inside the bus was almost ___, and two passengers fainted. (ENDURE)", "unendurable", "endure → endurable → unendurable: không chịu nổi.", "Hai người ngất → không chịu nổi.", "Cái nóng trong xe gần như không chịu nổi, và hai hành khách đã ngất.", ["unendurable|ˌʌnɪnˈdjʊərəbl|không chịu nổi"]),
 fw("It was very ___ of you to turn the music down while the baby was asleep. (CONSIDER)", "considerate", "consider → considerate: chu đáo, biết nghĩ cho người khác.", "Vặn nhỏ nhạc vì em bé → considerate (khác considerable: đáng kể).", "Bạn thật chu đáo khi vặn nhỏ nhạc lúc em bé đang ngủ.", ["considerate|kənˈsɪdərət|chu đáo"]),
 fw("The court decided that the driver had been ___: he had not checked his brakes for years. (NEGLECT)", "negligent|neglectful", "neglect → negligent: cẩu thả, tắc trách.", "Nhiều năm không kiểm tra phanh → negligent.", "Tòa kết luận người lái xe đã tắc trách: nhiều năm liền anh ta không kiểm tra phanh.", ["negligent|ˈneɡlɪdʒənt|cẩu thả, tắc trách"]),
 fw("Uncle Binh was ___ when his old friend walked in after thirty years. (SPEECH)", "speechless", "speech → speechless: không nói nên lời.", "Sau was cần tính từ → speechless.", "Chú Bình không nói nên lời khi người bạn cũ bước vào sau ba mươi năm.", ["speechless|ˈspiːtʃləs|không nói nên lời"]),
 fw("What I remember best about that village is the ___ of its people. (WARM)", "warmth", "warm → warmth: sự ấm áp, nồng hậu.", "Giữa the và of cần danh từ → warmth.", "Điều tôi nhớ nhất về ngôi làng đó là sự nồng hậu của người dân.", ["warmth|wɔːmθ|sự ấm áp, nồng hậu"]),
 fw("The ___ of the seeds takes place in March, when the soil is soft. (PLANT)", "planting", "plant → planting: việc gieo trồng.", "Giữa the và of, chủ ngữ của takes place → danh từ chỉ hoạt động planting.", "Việc gieo hạt diễn ra vào tháng Ba, khi đất mềm.", ["planting|ˈplɑːntɪŋ|việc gieo trồng"]),
 fw("The two brothers have very ___ tastes: one loves rock music and the other hates it. (SIMILAR)", "dissimilar", "similar → dissimilar: không giống nhau.", "Một người thích, một người ghét → dissimilar.", "Hai anh em có sở thích rất khác nhau: một người mê nhạc rock, người kia thì ghét.", ["dissimilar|dɪˈsɪmɪlə|không giống nhau"]),
], """• Tính từ: apologetic, considerate, negligent, speechless. • Danh từ: warmth, planting. • Phủ định: unendurable, dissimilar.
Phân biệt considerate (chu đáo) với considerable (đáng kể).""")

errors = ([
 fix("The first underground trains [ran] in London in 1863 were pulled by steam engines.", "to run|running|that ran|which ran", "Rút gọn mệnh đề quan hệ: the first … to V.", "Câu đã có động từ chính were pulled → to run (that ran).", "Những đoàn tàu đầu tiên chạy dưới lòng đất ở London năm 1863 do đầu máy hơi nước kéo."),
 fix("Trang [told to] me that she had lost her library card.", "told|said to", "tell somebody; say to somebody.", "told me.", "Trang nói với tôi rằng bạn ấy bị mất thẻ thư viện."),
 fix("We watched the injured bird [to be carried] to a safe place by the keeper.", "being carried|carried|be carried", "watch + O + V-ing/V3 (bị động).", "watched … being carried.", "Chúng tôi nhìn con chim bị thương được người trông coi đưa tới chỗ an toàn."),
 fix("Passengers [suppose] to show their tickets before they get on the train.", "are supposed", "be supposed to V: phải, được cho là phải làm gì.", "→ are supposed to show.", "Hành khách phải xuất trình vé trước khi lên tàu."),
 fix("A good nurse must be patient, gentle and [honesty].", "honest", "Cấu trúc song song: ba tính từ.", "patient, gentle and honest.", "Một y tá giỏi phải kiên nhẫn, dịu dàng và trung thực."),
], """• the first … to V. • tell somebody / say to somebody. • watch something being carried. • be supposed to. • Cấu trúc song song: tính từ and tính từ.""")

preps = ([
 pp("I am deeply indebted ___ my neighbours for their help during the flood.", "to", "indebted to somebody: mang ơn ai.", "indebted đi với to.", "Tôi vô cùng biết ơn hàng xóm vì đã giúp đỡ trong trận lụt."),
 pp("The boy ran across the street with complete disregard ___ his own safety.", "for|of", "disregard for/of: sự coi thường.", "disregard đi với for (of).", "Cậu bé chạy qua đường, hoàn toàn coi thường sự an toàn của bản thân."),
 pp("My teacher was very sympathetic ___ my problems and gave me more time.", "to|towards|toward|about", "sympathetic to/towards/about: thông cảm với.", "sympathetic đi với to, towards hoặc about.", "Cô giáo rất thông cảm với khó khăn của tôi và cho tôi thêm thời gian."),
 pp("We prepared food for fifty guests, but only thirty turned ___.", "up|out", "turn up: đến, xuất hiện (turn out: đến dự, cũng đúng).", "Khách đến → turned up.", "Chúng tôi chuẩn bị đồ ăn cho năm mươi khách, nhưng chỉ ba mươi người đến."),
 pp("Don't drink that milk! It has gone ___.", "off|bad|sour", "go off: (thức ăn) bị ôi, hỏng.", "Sữa hỏng → gone off.", "Đừng uống chỗ sữa đó! Nó hỏng rồi."),
], """• indebted to; disregard for; sympathetic to/about; turn up: đến; go off: ôi, hỏng.""")

cl = ("Đọc bài về loài nhạn Bắc Cực và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Some people complain about a two-hour bus ride. They should spare a thought {1} the Arctic tern, a white seabird that weighs little more than a bar of soap. Every year it flies from the far north of the world to the far south and back again, {2} two summers in a single year.

How did scientists find this out? For a long time they could only put a metal ring on a bird's leg and hope that somebody, somewhere, would come {3} it. Today they use devices so tiny that the bird hardly {4} them. The results were astonishing. The birds do not travel in a straight line {5} follow the winds, and some of them cover more than seventy thousand kilometres a year.

Because a tern can live for thirty years, it may fly the same {6} as three journeys to the moon and back. It feeds as it goes, diving into the sea for small fish. {7} makes the journey possible is not strength but patience. The bird never fights the wind; it waits, turns, and lets the air do most of the {8}.""",
[
 ("for|to|with|on", "spare a thought for: nghĩ tới, cảm thông với.", "Cụm cố định → for.", ("Cụm này không đi với to.", "Cụm này không đi với with.", "Cụm này không đi với on.")),
 ("enjoying|enjoys|enjoyed|to enjoying", "Mệnh đề phân từ chỉ kết quả: …, enjoying …", "Chủ ngữ it, nghĩa chủ động → enjoying.", ("Hai động từ chia không nối bằng dấu phẩy.", "Sai thì và không nối được.", "Không có cấu trúc to enjoying ở đây.")),
 ("across|over to|into being|through with", "come across: tình cờ thấy.", "Tình cờ thấy con chim đeo vòng → come across.", ("come over to: ghé qua.", "come into being: ra đời.", "Không có cụm come through with it theo nghĩa này.")),
 ("notices|watches|looks|regards", "notice: để ý thấy, nhận ra.", "Thiết bị nhỏ tới mức con chim gần như không nhận ra → notices.", ("watch: theo dõi.", "look cần at.", "regard: coi như.")),
 ("but|so|or|because", "not … but …: không … mà ….", "do not travel in a straight line but follow the winds.", ("so chỉ kết quả, sai nghĩa.", "or không tạo nghĩa đối lập.", "because cần chủ ngữ và không hợp nghĩa.")),
 ("distance|length|way|height", "distance: quãng đường.", "fly the same distance as.", ("length: chiều dài của vật.", "fly the same way: bay cùng hướng.", "height: độ cao.")),
 ("What|That|It|Which", "What + V: điều mà (mệnh đề danh từ).", "What makes the journey possible is ….", ("That makes … is …: câu có hai động từ chính.", "It makes … is …: câu có hai động từ chính.", "Which không mở đầu mệnh đề danh từ với nghĩa điều mà.")),
 ("work|works|task|effort", "do most of the work: làm phần lớn công việc.", "work không đếm được, hợp với most of the.", ("work nghĩa là công việc không đếm được, không thêm -s.", "Không nói do most of the task trong cụm này.", "Nói make an effort, không nói do effort.")),
],
"""• spare a thought for; come across: tình cờ thấy; hardly notice; not … but …; the same distance as; What … is …; do most of the work.""",
"""Có người than phiền về một chuyến xe buýt hai tiếng. {1}Họ nên nghĩ tới nhạn Bắc Cực, loài chim biển màu trắng chỉ nặng hơn bánh xà phòng một chút. {2}Mỗi năm nó bay từ cực bắc xuống cực nam thế giới rồi quay lại, được hưởng hai mùa hè chỉ trong một năm.

Các nhà khoa học phát hiện điều này bằng cách nào? {3}Suốt một thời gian dài, họ chỉ có thể đeo một chiếc vòng kim loại vào chân chim và hi vọng ở đâu đó có người tình cờ thấy nó. {4}Ngày nay họ dùng những thiết bị nhỏ đến mức con chim gần như không nhận ra. Kết quả thật đáng kinh ngạc. {5}Những con chim không bay theo đường thẳng mà bay theo gió, và một số con vượt hơn bảy mươi nghìn ki-lô-mét mỗi năm.

{6}Vì nhạn có thể sống ba mươi năm, nó có thể bay quãng đường bằng ba chuyến lên mặt trăng rồi quay về. Nó vừa đi vừa kiếm ăn, lao xuống biển bắt cá nhỏ. {7}Điều làm cho cuộc hành trình trở nên khả thi không phải là sức mạnh mà là sự kiên nhẫn. {8}Con chim không bao giờ chống lại gió; nó chờ đợi, đổi hướng, và để không khí làm phần lớn công việc.""")

reading = ("Đọc bài về cách giữ thức ăn trước khi có tủ lạnh và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""My grandmother was twenty-six when she first opened a refrigerator. Until then, every kitchen in her village was a small laboratory. Food that could not be eaten today had to be saved for tomorrow, and there were many clever ways to do it.

Fish was cleaned, covered with salt and packed tightly into clay jars. After a year or so, it had become fish sauce, which would keep for a very long time. Meat was hung above the fire, where smoke dried it slowly and kept insects away. Vegetables went into salty water and turned sour within a few days. Nobody talked about bacteria, but everybody knew the rules: clean hands, clean jars, and enough salt.

These methods did more than prevent waste. They changed the taste of food, and people grew to love the new flavours. That is why pickled cabbage and smoked meat did not disappear when electricity arrived. We no longer need them to survive, yet a New Year meal feels incomplete without them.

The refrigerator has certainly made life easier, and it is safer for milk and fresh fish. It may also have made us careless. Studies in many countries show that families throw away a surprising amount of food, much of it forgotten at the back of the fridge. My grandmother finds this hard to understand. When I asked her how much food she used to waste, she looked at me as if I had asked how often she had been to the moon.""",
[
 ask("What is the best title for the passage?", "Keeping food before the fridge|My grandmother's favourite dishes|How to make fish sauce at home|The history of electricity in villages", "Bài kể các cách giữ thức ăn thời chưa có tủ lạnh và so sánh với nay.", "→ Keeping food before the fridge.", ("Bài không nói về món bà thích nhất.", "Nước mắm chỉ là một ví dụ.", "Điện chỉ được nhắc thoáng qua."), "Nhan đề phù hợp nhất là gì? – Giữ thức ăn trước khi có tủ lạnh."),
 ask("Why does the writer call every kitchen “a small laboratory”?", "People there used careful methods to keep food.|Scientists came there to study bacteria.|The kitchens were very clean and modern.|Children did their science homework there.", "Đoạn 1–2: nhiều cách khéo léo để giữ thức ăn, có quy tắc rõ ràng.", "Bếp giống phòng thí nghiệm vì có nhiều cách làm cẩn thận.", ("Không ai nói tới vi khuẩn hồi đó.", "Bếp chưa hề hiện đại.", "Bài không nhắc tới bài tập."), "Vì sao người viết gọi mỗi gian bếp là “phòng thí nghiệm nhỏ”? – Người ta dùng những cách làm cẩn thận để giữ thức ăn."),
 ask("The word “them” in the third paragraph refers to ___.", "pickled cabbage and smoked meat|new flavours of the year|people in the village|electricity and refrigerators", "them thay cho danh từ đã nêu ở câu trước: pickled cabbage and smoked meat.", "“We no longer need them to survive” – không còn cần các món ấy để sống sót.", ("Không ai cần hương vị mới để sống sót.", "Người viết đang nói về món ăn.", "Điện và tủ lạnh thì ngày nay ta vẫn dùng."), "Từ “them” ở đoạn 3 chỉ – dưa cải muối và thịt hun khói."),
 ask("What does the writer suggest about refrigerators?", "They may make people waste more food.|They are more dangerous than salt.|They have made meat taste worse.|They are too expensive for villagers.", "Đoạn 4: “It may also have made us careless … throw away a surprising amount of food.”", "→ có thể khiến người ta lãng phí hơn.", ("Bài nói tủ lạnh an toàn hơn cho sữa và cá tươi.", "Bài không nói điều này.", "Bài không nhắc tới giá tiền."), "Người viết gợi ý điều gì về tủ lạnh? – Tủ lạnh có thể khiến người ta lãng phí thức ăn hơn."),
 ask("What does the last sentence tell us about the grandmother?", "She almost never wasted food.|She has always wanted to travel.|She did not hear the question.|She is angry with the writer.", "Bà nhìn như thể câu hỏi thật vô lí: chưa bao giờ lãng phí cũng như chưa bao giờ lên mặt trăng.", "→ Bà hầu như không bao giờ bỏ phí thức ăn.", ("Mặt trăng chỉ là phép so sánh.", "Bà nghe rõ nên mới ngạc nhiên.", "Bà ngạc nhiên chứ không giận."), "Câu cuối cho biết điều gì về người bà? – Bà hầu như không bao giờ lãng phí thức ăn."),
],
"""• keep: để được lâu (không hỏng). • grow to love: dần dần yêu thích. • as if + quá khứ hoàn thành. • Câu hỏi đại từ: thay thử danh từ vào câu xem có hợp nghĩa không.""",
"""Bà tôi hai mươi sáu tuổi khi lần đầu tiên mở một chiếc tủ lạnh. Trước đó, mỗi gian bếp trong làng bà là một phòng thí nghiệm nhỏ. Thức ăn không ăn hết hôm nay phải để dành cho ngày mai, và có nhiều cách khéo léo để làm việc đó.

Cá được làm sạch, phủ muối và xếp chặt vào chum sành. Sau khoảng một năm, cá trở thành nước mắm, để được rất lâu. Thịt được treo trên bếp lửa, nơi khói làm khô thịt từ từ và xua côn trùng. Rau được ngâm vào nước muối và chua sau vài ngày. Chẳng ai nói về vi khuẩn, nhưng ai cũng biết quy tắc: tay sạch, chum sạch và đủ muối.

Những cách làm này không chỉ tránh lãng phí. Chúng làm thay đổi mùi vị thức ăn, và người ta dần yêu thích những hương vị mới. Đó là lí do dưa cải muối và thịt hun khói không biến mất khi có điện. Ta không còn cần chúng để sống sót, thế nhưng bữa cơm Tết thiếu chúng thì vẫn thấy chưa trọn vẹn.

Tủ lạnh chắc chắn đã làm cuộc sống dễ dàng hơn, và an toàn hơn cho sữa và cá tươi. Có thể nó cũng làm ta trở nên bất cẩn. Các nghiên cứu ở nhiều nước cho thấy các gia đình vứt đi lượng thức ăn nhiều đến ngạc nhiên, phần lớn bị bỏ quên ở góc trong của tủ lạnh. Bà tôi thấy điều này thật khó hiểu. Khi tôi hỏi ngày trước bà bỏ phí bao nhiêu thức ăn, bà nhìn tôi như thể tôi vừa hỏi bà đã lên mặt trăng mấy lần.""")

op = ("Đọc đoạn văn về cách nói chuyện với bạn tuổi mới lớn. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Many parents say that talking to a teenager is like talking to a closed door. They ask {1} school was, and the answer is “Fine”. They ask another question, and the door shuts. Most teenagers do not mean {2} be rude. They are simply tired of {3} asked the same things every day.

Experts give some simple advice. First, choose the right moment. Teenagers often talk more easily {4} they are doing something else, such as cooking or washing the car. Secondly, listen more {5} you speak. If your daughter tells you about a problem, do not offer an answer straight {6}. She may only want somebody to hear her.

Finally, talk about your own day as {7}. Tell them about a mistake you made or a joke you heard. A conversation is not an interview, {8} all. When parents open their own doors, teenagers are more likely to open theirs.""",
[
 ("how", "ask how + S + was: hỏi … thế nào.", "Trả lời Fine → hỏi how."),
 ("to", "mean to V: cố ý.", "do not mean to be rude."),
 ("being|getting", "tired of + being + V3: chán vì bị (bị động).", "tired of being asked."),
 ("when|while|if|whenever|as", "Mệnh đề thời gian: khi đang làm việc khác.", "… they are doing something else → when."),
 ("than", "more … than.", "listen more than you speak."),
 ("away|off", "straight away = immediately: ngay lập tức.", "straight away."),
 ("well", "as well: cũng, nữa.", "talk about your own day as well."),
 ("after", "after all: xét cho cùng.", "Một cuộc trò chuyện xét cho cùng không phải phỏng vấn → after all."),
],
"""• ask how school was; mean to V; tired of being asked; when; more than; straight away; as well; after all.""",
"""Nhiều bậc cha mẹ nói rằng nói chuyện với con tuổi mới lớn giống như nói chuyện với một cánh cửa đóng. {1}Họ hỏi hôm nay ở trường thế nào, và câu trả lời là “Bình thường”. Họ hỏi thêm câu nữa, và cánh cửa đóng sập. {2}Phần lớn các bạn trẻ không cố ý tỏ ra thô lỗ. {3}Đơn giản là các bạn chán vì ngày nào cũng bị hỏi những điều giống nhau.

Các chuyên gia đưa ra vài lời khuyên đơn giản. Trước hết, hãy chọn đúng lúc. {4}Tuổi mới lớn thường dễ trò chuyện hơn khi đang làm một việc khác, chẳng hạn nấu ăn hay rửa xe. {5}Thứ hai, hãy nghe nhiều hơn nói. {6}Nếu con gái kể với bạn về một rắc rối, đừng đưa ra câu trả lời ngay lập tức. Có thể em chỉ muốn có người lắng nghe.

{7}Cuối cùng, hãy kể cả về một ngày của chính bạn nữa. Hãy kể cho các bạn ấy nghe về một lỗi bạn mắc hay một câu chuyện cười bạn nghe được. {8}Xét cho cùng, một cuộc trò chuyện đâu phải là buổi phỏng vấn. Khi cha mẹ mở cánh cửa của mình, con cái cũng dễ mở cửa hơn.""")

rws = ([
 re_("“If you are late again, I'll call your parents,” the teacher said to Nam. → The teacher threatened ___ if he was late again.", ["to call Nam's parents", "to call his parents", "to phone Nam's parents", "to ring Nam's parents", "that she would call his parents", "that he would call his parents", "to phone his parents", "to ring his parents", "that she would call Nam's parents", "that he would call Nam's parents", "that she'd call Nam's parents", "that she'd call his parents", "she would call his parents", "she would call Nam's parents"], "threaten to V: dọa sẽ làm gì.", "I'll call → threatened to call.", "Cô giáo dọa sẽ gọi cho bố mẹ Nam nếu bạn ấy còn đi muộn."),
 re_("As soon as we lit the campfire, it started to pour with rain. → Hardly had ___ it started to pour with rain.", ["we lit the campfire when", "we lit the campfire before", "we lighted the campfire when"], "Hardly had + S + V3 + when …: vừa mới … thì.", "→ Hardly had we lit the campfire when.", "Chúng tôi vừa nhóm lửa trại thì trời đổ mưa như trút."),
 re_("My sister hates it when people call her a child. → My sister objects ___ a child.", ["to being called", "to people calling her", "to people's calling her", "to anyone calling her"], "object to + V-ing (bị động: being + V3).", "hates → objects to being called.", "Chị tôi phản đối việc bị gọi là trẻ con."),
 re_("The concert was a success only because the famous singer came. → But for the famous singer, the concert ___ a success.", ["wouldn't have been", "would not have been", "couldn't have been", "could not have been", "would never have been", "might not have been"], "But for + danh từ, S + would (not) have + V3: nếu không có.", "was a success (quá khứ) → wouldn't have been.", "Nếu không có ca sĩ nổi tiếng ấy, buổi hòa nhạc đã không thành công."),
 re_("The queue was so long that we gave up waiting. → So ___ that we gave up waiting.", ["long was the queue"], "So + adj + be + S + that: đảo ngữ.", "→ So long was the queue.", "Hàng người dài đến nỗi chúng tôi bỏ cuộc không chờ nữa."),
 re_("My parents have no plan to sell the farm. → My parents have no intention ___ the farm.", ["of selling", "to sell"], "have no intention of + V-ing: không có ý định.", "→ of selling.", "Bố mẹ tôi không có ý định bán trang trại."),
], """• threaten to V. • Hardly had … when …. • object to being V3. • But for + N, would have V3. • So + adj + be + S + that. • have no intention of V-ing.""")

kws = ([
 key("I can no longer tolerate the noise from that workshop. (PUT) → I can no longer ___ the noise from that workshop.", ["put up with"], "put up with: chịu đựng.", "tolerate → put up with.", "Tôi không thể chịu nổi tiếng ồn từ cái xưởng đó nữa."),
 key("My mother doesn't like me to stay up late. (APPROVE) → My mother doesn't ___ up late.", ["approve of me staying", "approve of my staying", "approve of me sitting", "approve of my sitting"], "approve of somebody('s) + V-ing: tán thành.", "→ approve of me staying.", "Mẹ tôi không tán thành việc tôi thức khuya."),
 key("They cancelled the boat race because of the high waves. (CALLED) → The boat race was ___ the high waves.", ["called off because of", "called off due to", "called off owing to", "called off on account of", "called off as a result of", "called off by them because of"], "call off: hủy bỏ.", "cancelled → was called off.", "Cuộc đua thuyền bị hủy vì sóng lớn."),
 key("It wasn't necessary for you to buy so much bread. (HAVE) → You ___ so much bread.", ["needn't have bought", "need not have bought", "didn't have to buy", "did not have to buy"], "needn't have + V3: đáng lẽ không cần (nhưng đã làm).", "It wasn't necessary → needn't have bought.", "Đáng lẽ bạn không cần mua nhiều bánh mì đến thế."),
 key("Phong regrets not listening to his grandfather. (ONLY) → If ___ to his grandfather!", ["only Phong had listened", "only he had listened"], "If only + quá khứ hoàn thành: giá mà.", "regrets not listening → If only Phong had listened.", "Giá mà Phong đã nghe lời ông."),
], """• put up with: chịu đựng. • approve of me V-ing. • call off: hủy. • needn't have V3. • If only + quá khứ hoàn thành.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Tom gọi điện cho Bob để nói về chuyến đi sắp tới. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Tom: Hi, Bob. Are you all ready for your trip?
Bob: Nearly. I still can't believe it. My first time in Canada!
Tom: Really? I thought you came here with your parents once.
Bob: No, that was my sister. I stayed at home with a broken leg.
Tom: Well, you'll love it. Now, about your clothes. The days are lovely and warm at the moment.
Bob: Great. I'll just bring shorts and T-shirts, then.
Tom: Wait a minute! It gets really cold after dark, so put in a thick jumper too.
Bob: OK. Shall I bring anything for your family?
Tom: You don't have to. But my mum loves green tea, and it's hard to find a good one here.
Bob: No problem. My grandmother grows it. I'll bring a big packet.
Tom: She'll be so pleased. Are you worried about the flight?
Bob: Not worried, no. But fourteen hours in a chair! I'll be bored to death.
Tom: Take a good book. Oh, and there's one more thing. I can't come to the airport on Friday.
Bob: Oh no! Why not? Have you got a basketball match?
Tom: The season is over. No, I've got a piano exam that afternoon, and I can't change it.
Bob: So who's going to pick me up? Your mum?
Tom: She'll be at work. My brother Jack will be there. He's very tall, and he'll be holding a red umbrella.
Bob: A red umbrella. Got it. See you on Friday evening!""",
[
 lq("How many times has Bob been to Canada?", "Never|Once|Twice|Three times", "Bob nói: “My first time in Canada!” → chưa từng tới. Người đã đi cùng bố mẹ là em (chị) gái Bob.", ("Người từng đi là chị em gái của Bob.", "Bài không nhắc tới hai lần.", "Bài không nhắc tới ba lần."), "Bob đã tới Canada mấy lần? – Chưa lần nào."),
 lq("What does Tom say about the weather?", "The nights are much colder than the days.|It is cold all day long.|It is hot day and night.|It rains every evening.", "“The days are lovely and warm … It gets really cold after dark” → ngày ấm, đêm lạnh.", ("Ban ngày trời ấm.", "Ban đêm trời lạnh.", "Chiếc ô đỏ chỉ để nhận ra Jack, không phải vì trời mưa."), "Tom nói gì về thời tiết? – Đêm lạnh hơn ngày nhiều."),
 lq("What will Bob bring for Tom's mother?", "Some tea|A jumper|A book|An umbrella", "“my mum loves green tea …” – “I'll bring a big packet.”", ("Áo len là để Bob mặc.", "Sách là để Bob đọc trên máy bay.", "Chiếc ô là của Jack."), "Bob sẽ mang gì cho mẹ Tom? – Một ít trà."),
 lq("What does Bob think about the flight?", "It will be boring.|It will be frightening.|It will be comfortable.|It will be too expensive.", "“fourteen hours in a chair! I'll be bored to death” → chán.", ("Bob nói: “Not worried, no.”", "Bob phàn nàn phải ngồi một chỗ mười bốn tiếng.", "Bài không nói tới giá vé."), "Bob nghĩ gì về chuyến bay? – Sẽ rất chán."),
 lq("Why can't Tom meet Bob at the airport?", "He has a music exam.|He has a basketball match.|He has to work.|He is going out with his brother.", "“I've got a piano exam that afternoon” → thi đàn.", ("Mùa bóng rổ đã kết thúc.", "Người phải đi làm là mẹ Tom.", "Jack ra sân bay đón Bob một mình."), "Vì sao Tom không ra sân bay đón Bob được? – Bạn ấy có bài thi âm nhạc."),
], """• bored to death: chán chết đi được. • pick somebody up: đón ai. • after dark: khi trời tối.
Mẹo làm bài: chú ý ai làm gì (my sister, my mum, my brother) – phương án sai hay tráo người.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người gọi điện tìm thuê văn phòng. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Woman: Good morning. Green Door Offices. How can I help you?
Man: Good morning. My name is Rick, and I'm looking for a new office for my company.
Woman: Certainly. What kind of company is it?
Man: We make computer games. At the moment we are near the airport, but it's too noisy.
Woman: So where would you like to be?
Man: In the city centre, if possible. And it must be close to a railway station, because most of our staff come by train.
Woman: I see. How many people work for you?
Man: There were thirty last year, but now there are forty-five.
Woman: Do you have any special needs?
Man: Yes. One of our designers uses a wheelchair, so we need a lift.
Woman: That's no problem. All our buildings have one. When would you like to move in?
Man: We have to leave our old office at the end of August, so I'd like to move in July.
Woman: And would you like us to change anything before you come?
Man: Well, the kitchen in the last place was tiny. We need a big one, because we all have lunch together.
Woman: Lovely. Anything else?
Man: Yes, please paint the walls white. We don't like dark rooms.""",
[
 ln("Reason for leaving the old office: it is too ___.", "noisy", "Man: “we are near the airport, but it's too noisy.”", "Lí do rời văn phòng cũ: quá ồn."),
 ln("The new office must be near a railway ___.", "station", "Man: “it must be close to a railway station.”", "Văn phòng mới phải ở gần nhà ga."),
 ln("Number of staff now: ___", "45|forty-five|forty five", "Man: “There were thirty last year, but now there are forty-five.” Chú ý: ba mươi là số của năm ngoái.", "Số nhân viên hiện nay: 45."),
 ln("Special need: a ___ for a designer who uses a wheelchair", "lift|elevator", "Man: “One of our designers uses a wheelchair, so we need a lift.”", "Nhu cầu đặc biệt: thang máy cho một nhà thiết kế dùng xe lăn."),
 ln("Month of moving in: ___", "July", "Man: “I'd like to move in July.” Tháng Tám là hạn phải rời chỗ cũ.", "Tháng chuyển đến: tháng Bảy."),
 ln("The new office needs a big ___.", "kitchen", "Man: “the kitchen in the last place was tiny. We need a big one.” → one = kitchen.", "Văn phòng mới cần một gian bếp lớn."),
], """• close to = near. • staff: toàn thể nhân viên. • move in: dọn đến.
Mẹo làm bài: khi nghe thấy hai con số hoặc hai tháng, chờ đến khi người nói xác nhận (but now …, so I'd like …) rồi mới viết.""")

build(18, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
