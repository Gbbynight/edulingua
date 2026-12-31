from kit10 import *
seed(35)

phon = ([
 p("p**u**ll|pʊl|ʊ|kéo", "f**u**n|fʌn|ʌ|vui", "**u**gly|ˈʌɡli|ʌ|xấu", "b**u**s|bʌs|ʌ|xe buýt"),
 p("r**i**ce|raɪs|aɪ|gạo, cơm", "s**i**t|sɪt|ɪ|ngồi", "m**i**lk|mɪlk|ɪ|sữa", "r**i**ver|ˈrɪvə|ɪ|dòng sông"),
 p("m**a**ny|ˈmeni|e|nhiều", "h**a**bit|ˈhæbɪt|æ|thói quen", "b**a**nk|bæŋk|æ|ngân hàng", "m**a**nager|ˈmænɪdʒə|æ|người quản lí"),
 p("mou**th**|maʊθ|θ|miệng", "**th**em|ðem|ð|họ", "fa**th**er|ˈfɑːðə|ð|bố", "wea**th**er|ˈweðə|ð|thời tiết"),
 p("sugges**tion**|səˈdʒestʃən|tʃən|lời gợi ý", "inven**tion**|ɪnˈvenʃn|ʃn|phát minh", "solu**tion**|səˈluːʃn|ʃn|giải pháp", "tradi**tion**|trəˈdɪʃn|ʃn|truyền thống"),
], """• u trong fun, ugly, bus đọc /ʌ/; pull đọc /ʊ/. • i trong sit, milk, river đọc /ɪ/; rice đọc /aɪ/. • a trong habit, bank, manager đọc /æ/; many đọc /e/.
• th trong mouth đọc /θ/; trong them, father, weather đọc /ð/. • tion đọc /ʃn/, sau s đọc /tʃən/: suggestion.""")

mcq = ([
 mc(G, "If Peter spoke Vietnamese, he ___ his neighbours better.", "would understand|will understand|understands|understood", "Điều kiện loại 2: If + quá khứ đơn, would + V.", "spoke → would understand.", ("will dùng trong câu loại 1.", "Mệnh đề chính cần would.", "Mệnh đề chính cần would."), "Nếu Peter nói được tiếng Việt, anh ấy sẽ hiểu hàng xóm hơn."),
 mc(G, "Mrs Hanh is very proud ___ her two daughters.", "of|on|with|for", "be proud of: tự hào về.", "Cụm cố định proud of.", ("Không nói proud on.", "Không nói proud with.", "Không nói proud for ở nghĩa này."), "Bà Hạnh rất tự hào về hai con gái."),
 mc(G, "The Khmer people have a New Year festival ___ is called Chol Chnam Thmay.", "which|who|whose|where", "which thay cho vật, làm chủ ngữ.", "a festival … is called → which.", ("who thay cho người.", "whose + danh từ.", "where thay cho nơi chốn."), "Người Khmer có lễ mừng năm mới gọi là Chôl Chnăm Thmây."),
 mc(G, "Travelling by train is ___ comfortable than travelling by bus.", "more|most|as|very", "So sánh hơn với tính từ dài: more … than.", "comfortable than → more.", ("most dùng trong so sánh nhất.", "as … as.", "very không đi với than."), "Đi tàu hỏa thoải mái hơn đi xe buýt."),
 mc(G, "You should avoid ___ fast food every day.", "eating|to eat|eat|eaten", "avoid + V-ing: tránh làm gì.", "avoid eating.", ("avoid không đi với to V.", "Thiếu -ing.", "Sai dạng."), "Bạn nên tránh ăn đồ ăn nhanh hằng ngày."),
 mc(G, "Our team lost the match ___ two of our best players were ill.", "because|so|although|but", "because + lí do.", "Hai cầu thủ ốm là lí do → because.", ("so nêu kết quả.", "although: mặc dù.", "but nêu ý trái ngược."), "Đội tôi thua trận vì hai cầu thủ giỏi nhất bị ốm."),
 mc(G, "Your grandfather gets up very early, ___?", "doesn't he|didn't he|does he|isn't he", "gets (hiện tại đơn) → doesn't he.", "gets up → doesn't he?", ("Câu ở hiện tại.", "Đuôi phải phủ định.", "Động từ thường không lấy isn't."), "Ông bạn dậy rất sớm, đúng không?"),
 mc(C, "Lan: “How about having lunch by the river?” – Hoang: “___”", "That sounds great.|You're welcome.|Not at all.|Yes, I do.", "Đồng ý với lời gợi ý: That sounds great.", "How about …? là lời gợi ý → That sounds great.", ("Đáp lại lời cảm ơn.", "Đáp lại lời cảm ơn, xin lỗi.", "Không trả lời lời gợi ý."), "Lan: “Mình ăn trưa bên sông nhé?” – Hoàng: “Nghe hay đấy.”"),
 mc(G, "The villagers are ___ about the river because the water is rising quickly.", "worried|worry|worrying|interested", "worried about: lo lắng về (tả người).", "nước dâng nhanh → worried.", ("worry là động từ, are cần tính từ.", "worrying tả sự việc gây lo.", "interested in, và sai nghĩa."), "Dân làng lo về con sông vì nước đang dâng nhanh."),
 mc(V, "Nobody wants to play with Tim because he is ___. He never shares anything.", "selfish|friendly|generous|helpful", "selfish: ích kỉ.", "never shares anything → selfish.", ("friendly: thân thiện, trái ý.", "generous: hào phóng, trái ý.", "helpful: hay giúp đỡ, trái ý."), "Không ai muốn chơi với Tim vì cậu ấy ích kỉ. Cậu ấy chẳng bao giờ chia sẻ gì.", ["selfish|ˈselfɪʃ|ích kỉ"]),
], """• điều kiện loại 2. • proud of. • which. • more … than. • avoid + V-ing. • because. • câu đuôi. • That sounds great. • worried about. • selfish.""")

wfs = ([
 fw("Please drive ___; the road is wet. (CARE)", "carefully", "care → careful → carefully (trạng từ).", "Bổ nghĩa cho drive → trạng từ.", "Hãy lái xe cẩn thận; đường ướt đấy.", ["carefully|ˈkeəfəli|cẩn thận"]),
 fw("I had a map with me, but ___ I couldn't read it in the dark. (LUCK)", "unluckily", "luck → lucky → luckily → unluckily: không may.", "couldn't read → nghĩa xấu: unluckily.", "Tôi có mang bản đồ, nhưng không may là tôi không đọc được trong bóng tối.", ["unluckily|ʌnˈlʌkɪli|không may"]),
 fw("Who ___ the telephone? (INVENTION)", "invented", "invention → invent (động từ): phát minh.", "Sự việc trong quá khứ → invented.", "Ai đã phát minh ra điện thoại?", ["invent|ɪnˈvent|phát minh"]),
 fw("The ___ of the volcano destroyed two villages. (ERUPT)", "eruption", "erupt → eruption (danh từ): sự phun trào.", "The … of → danh từ.", "Vụ phun trào núi lửa phá hủy hai ngôi làng.", ["eruption|ɪˈrʌpʃn|sự phun trào"]),
 fw("They have made an important ___ discovery. (SCIENCE)", "scientific", "science → scientific (tính từ): thuộc khoa học.", "an important + tính từ + discovery → scientific.", "Họ đã có một phát hiện khoa học quan trọng.", ["scientific|ˌsaɪənˈtɪfɪk|thuộc khoa học"]),
], """• -ly trạng từ. • un- + luckily. • động từ quá khứ. • -ion danh từ. • -ific tính từ.""")

cl = ("""There are {1} many small family shops in Vietnamese towns, but life is getting harder for them. More and more people buy things online or in big supermarkets, and some shops cannot make enough money to {2}.

Mrs Tuyet has sold rice and cooking oil on the same corner for thirty years. She knows the names of all her customers. When old people cannot come to the shop, her son takes the rice {3} them by motorbike. “A supermarket is cheaper,” she says, “but it doesn't ask about your health.”

Some shop owners are trying new ideas. A bookshop in my street has put tables outside and made a tiny garden full of {4} flowers from the hills. Free Wi-Fi {5} students to do their homework there, and many of them buy a drink or a pen. Small changes like these may keep the old streets alive.""", [
 ("still|already been|hardly|yet", "still: vẫn còn.", "Vẫn còn nhiều cửa hàng nhỏ, nhưng … → still.", ("Sai cấu trúc.", "hardly many: hầu như không, trái ý.", "yet dùng trong câu phủ định, nghi vấn.")),
 ("survive|revive|arrive|survival", "survive: tồn tại, sống sót.", "không đủ tiền để tồn tại → to survive.", ("revive: làm sống lại, cần tân ngữ hoặc sai nghĩa.", "arrive: đến nơi.", "survival là danh từ.")),
 ("to|at|with|of", "take something to somebody: mang cái gì đến cho ai.", "takes the rice to them.", ("Không nói take … at.", "with: cùng với, sai nghĩa.", "Không nói take … of.")),
 ("wild|wildly|wilderness|wildlife", "wild flowers: hoa dại.", "Đứng trước flowers cần tính từ → wild.", ("wildly là trạng từ.", "wilderness: vùng hoang dã.", "wildlife: động vật hoang dã.")),
 ("allows|lets|makes|bans", "allow sb to V: cho phép ai làm gì.", "allows students to do.", ("let sb + V (không to).", "make sb + V (không to).", "ban: cấm, sai nghĩa.")),
], """• still. • survive. • take sth to sb. • wild flowers. • allow sb to V, khác let/make sb V.""",
"""{1} Vẫn còn nhiều cửa hàng gia đình nhỏ ở các thị trấn Việt Nam, nhưng cuộc sống ngày càng khó hơn với họ. Ngày càng nhiều người mua hàng trên mạng hoặc ở siêu thị lớn, và một số cửa hàng không kiếm đủ tiền để {2} tồn tại.

Bà Tuyết đã bán gạo và dầu ăn ở cùng một góc phố suốt ba mươi năm. Bà biết tên tất cả khách hàng. Khi người già không đến cửa hàng được, con trai bà chở gạo {3} đến cho họ bằng xe máy. “Siêu thị rẻ hơn,” bà nói, “nhưng nó không hỏi thăm sức khỏe của bạn.”

Một số chủ cửa hàng đang thử ý tưởng mới. Một hiệu sách ở phố tôi đã kê bàn bên ngoài và làm một khu vườn tí hon đầy hoa {4} dại từ trên đồi. Wi-Fi miễn phí {5} cho phép học sinh làm bài tập ở đó, và nhiều bạn mua đồ uống hoặc một chiếc bút. Những thay đổi nhỏ như vậy có thể giữ cho phố cũ sống động.""")

reading = ("""Look at the pencil on your desk. It seems simple, but it took people more than three hundred years to make it what it is today.

The story began in the north of England in the 1500s. Local people found a soft, black material in the hills. We now call it graphite, but at that time they thought it was a kind of lead. Farmers used it to mark their sheep. Soon people discovered that it was also excellent for writing. Because it was soft and made their hands dirty, they wrapped it in string or put it between two pieces of wood.

England was almost the only place that had pure graphite, so when France went to war with England in the 1790s, pencils became scarce there. In 1795, a French scientist called Nicolas-Jacques Conté found the answer. He mixed graphite powder with clay and baked it in an oven. By changing the amount of clay, he could make harder or softer pencils. Factories still use his method.

The eraser on the end came later. In 1858, an American, Hymen Lipman, received a patent for a pencil with a small piece of rubber in it. Some teachers did not like the new invention. They were afraid that students would become careless if mistakes were so easy to correct!""", [
 ask("What is the purpose of the text?", "To give information about the history of the pencil|To sell a new kind of pencil|To teach students how to draw|To complain about careless students", "Hỏi mục đích: bài kể theo mốc thời gian.", "Các đoạn kể lịch sử cây bút chì → cung cấp thông tin.", ("Bài không quảng cáo.", "Bài không dạy vẽ.", "Chi tiết cuối bài chỉ là lời kể."), "Mục đích của bài? – Cung cấp thông tin về lịch sử bút chì."),
 ask("What did farmers use graphite for?", "Marking their sheep|Building walls|Making string|Baking bread", "Tìm từ Farmers ở đoạn 2.", "Đoạn 2: Farmers used it to mark their sheep.", ("Bài không nói vậy.", "Dây dùng để quấn than chì.", "Lò nung của Conté không phải để nướng bánh."), "Nông dân dùng than chì làm gì? – Đánh dấu cừu."),
 ask("The word “scarce” in the third paragraph is closest in meaning to ___.", "hard to find|very cheap|easy to break|badly made", "Đoán nghĩa: chiến tranh với nước duy nhất có than chì.", "scarce: khan hiếm = hard to find.", ("very cheap: rất rẻ.", "easy to break: dễ gãy.", "badly made: làm kém."), "scarce: khan hiếm, khó tìm."),
 ask("How did Conté make harder or softer pencils?", "He changed the amount of clay.|He used different kinds of wood.|He added rubber.|He wrapped them in string.", "Tìm harder or softer ở đoạn 3.", "Đoạn 3: By changing the amount of clay.", ("Bài không nói vậy.", "Cao su là của Lipman.", "Quấn dây là cách làm trước đó."), "Conté làm bút cứng hơn hay mềm hơn bằng cách nào? – Thay đổi lượng đất sét."),
 ask("Why did some teachers dislike pencils with erasers?", "They thought students would take less care.|They thought the pencils were too expensive.|They thought the rubber was dirty.|They thought pencils should be French.", "Tìm Some teachers ở đoạn cuối.", "Đoạn 4: afraid that students would become careless.", ("Bài không nhắc giá.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao vài giáo viên không thích bút chì gắn tẩy? – Sợ học sinh kém cẩn thận."),
], """Bài đọc kể lịch sử bút chì. Câu mục đích: xem bài kể, dạy hay quảng cáo. Câu từ vựng: đoán nghĩa theo nguyên nhân, kết quả trong câu.""",
"""Hãy nhìn cây bút chì trên bàn bạn. Trông nó đơn giản, nhưng con người mất hơn ba trăm năm mới làm được như ngày nay.

Câu chuyện bắt đầu ở miền bắc nước Anh vào thế kỉ 16. Người dân tìm thấy một chất mềm, màu đen trên đồi. Nay ta gọi nó là than chì, nhưng khi đó họ tưởng là một loại chì. Nông dân dùng nó đánh dấu cừu. Chẳng bao lâu người ta phát hiện nó cũng rất tốt để viết. Vì nó mềm và làm bẩn tay, họ quấn dây quanh hoặc kẹp nó giữa hai mảnh gỗ.

Anh gần như là nơi duy nhất có than chì nguyên chất, nên khi Pháp có chiến tranh với Anh vào những năm 1790, bút chì trở nên khan hiếm ở Pháp. Năm 1795, nhà khoa học Pháp Nicolas-Jacques Conté tìm ra lời giải. Ông trộn bột than chì với đất sét rồi nung trong lò. Bằng cách thay đổi lượng đất sét, ông làm được bút cứng hơn hoặc mềm hơn. Các nhà máy ngày nay vẫn dùng cách của ông.

Cục tẩy ở đầu bút xuất hiện sau. Năm 1858, một người Mỹ, Hymen Lipman, nhận bằng sáng chế cho bút chì có gắn một mẩu cao su nhỏ. Một số giáo viên không thích phát minh mới. Họ sợ học sinh sẽ trở nên cẩu thả nếu lỗi sai quá dễ sửa!""")

rws = ([
 rw("Someone has just repaired the bridge near our house.", "The bridge", "near our house has just been repaired {|by someone}", "Bị động hiện tại hoàn thành: has been + V3.", "has just repaired → has just been repaired.", "Cây cầu gần nhà tôi vừa được sửa."),
 rw("The sea is rough today, so we can't go swimming.", "If the sea", "{weren't|were not|wasn't|was not} {so |}rough today, we {could|would} go swimming || {weren't|were not|wasn't|was not} {so |}rough today, we would be able to go swimming || {were|was} calm {|today}, we {could|would} go swimming", "Điều kiện loại 2: trái với hiện tại.", "is rough → weren't rough; can't → could.", "Nếu hôm nay biển không động, chúng tôi đã có thể đi bơi."),
 rw("“Why don't you keep a diary, Nam?” said his teacher.", "Nam's teacher suggested", "{that |}{he|Nam} {should |}keep a diary || {that |}he kept a diary || keeping a diary || to {him|Nam} {that |}he {should |}keep a diary || his keeping a diary || him keeping a diary", "suggest that + S + (should) + V.", "Why don't you keep → suggested that he should keep.", "Thầy giáo gợi ý Nam nên viết nhật kí."),
 rw("It takes my sister forty minutes to get ready for school every morning.", "My sister spends", "{forty|40} minutes getting ready for school every morning", "It takes sb + thời gian + to V = spend + thời gian + V-ing.", "to get → getting.", "Mỗi sáng chị tôi mất bốn mươi phút chuẩn bị đi học."),
 rw("Although she was afraid, she went into the dark cave.", "In spite of", "being afraid, she went into the dark cave || her fear, she went into the dark cave || the fact that she was afraid, she went into the dark cave", "Although + mệnh đề = In spite of + V-ing/danh từ.", "she was afraid → being afraid.", "Mặc dù sợ, cô ấy vẫn đi vào hang tối."),
], """• has been V3. • điều kiện loại 2. • suggest that … should. • spend + V-ing. • In spite of + V-ing/danh từ.""")

cues = ([
 cu("I / receive / a letter / my pen pal / yesterday.", "I received a letter from my pen pal yesterday", "receive sth from sb; yesterday → quá khứ đơn.", "received a letter from.", "Hôm qua tôi nhận được thư của bạn qua thư."),
 cu("Teenagers / Lang Son / often / go / the park / the evening.", "Teenagers in Lang Son often go to the park in the evening", "in + địa danh; go to; in the evening.", "Teenagers in Lang Son often go to.", "Thiếu niên ở Lạng Sơn thường ra công viên vào buổi tối."),
 cu("My parents / enjoy / watch / old films.", "My parents enjoy watching old films", "enjoy + V-ing.", "enjoy watching.", "Bố mẹ tôi thích xem phim cũ."),
 cu("We / may / have / no clean water / if / we / go on / pollute / rivers.", "We may have no clean water if we go on polluting {|the |our }rivers", "go on + V-ing: tiếp tục làm gì.", "if we go on polluting.", "Chúng ta có thể không còn nước sạch nếu cứ làm ô nhiễm sông."),
 cu("This phone / be / old / but / it / still / work / well.", "This phone is old but it still works well || This phone is old, but it still works well", "still + động từ chia ngôi thứ ba số ít.", "is old but it still works.", "Chiếc điện thoại này cũ nhưng vẫn dùng tốt."),
], """• receive … from. • in + địa danh. • enjoy + V-ing. • go on + V-ing. • still works.""")

build(35, Y20, phon, mcq, wfs, cl, reading, rws, cues)
