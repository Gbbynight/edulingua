from kit9 import *

mcq = ([
 mc(G, "The film ___ me cry, even though it had a happy ending.", "made|did|let to|caused", "make somebody V: khiến ai làm gì.", "me cry (V nguyên mẫu) → made.", ("Không nói did me cry.", "let không có to và sai nghĩa.", "cause somebody to V."), "Bộ phim làm tôi khóc, dù nó kết thúc có hậu."),
 mc(G, "Take a map with you; ___ you may lose your way in the old quarter.", "otherwise|therefore|unless|however", "otherwise: nếu không thì.", "Mang bản đồ, nếu không sẽ lạc → otherwise.", ("therefore: do đó.", "unless: trừ khi, không đứng sau dấu chấm phẩy như vậy.", "however: tuy nhiên."), "Hãy mang theo bản đồ, nếu không bạn có thể lạc đường trong khu phố cổ."),
 mc(G, "___ complaining about the food, why don't you help in the kitchen?", "Instead of|In spite|Because of|As well", "Instead of + V-ing: thay vì.", "→ Instead of complaining.", ("Phải là In spite of.", "Because of: vì, sai nghĩa.", "Phải là As well as."), "Thay vì phàn nàn về đồ ăn, sao bạn không vào bếp giúp một tay?"),
 mc(G, "Could you explain ___ the sign says? I can't read Chinese.", "what|that|which one of|how", "what = điều mà, làm tân ngữ của says.", "says thiếu tân ngữ → what.", ("that không thay cho tân ngữ còn thiếu ở đây.", "Sai cấu trúc.", "how không làm tân ngữ của says."), "Bạn giải thích giúp tôi tấm biển ghi gì được không? Tôi không đọc được chữ Trung Quốc."),
 mc(G, "Cuong talks as if he ___ a famous chef, but he can only boil eggs.", "were|is being|has been|will be", "as if + quá khứ giả định: trái với thực tế.", "Cường không phải đầu bếp → were.", ("Thực tế Cường không phải đầu bếp.", "Cần lùi thì vì trái thực tế.", "Không dùng tương lai."), "Cường nói cứ như thể mình là đầu bếp nổi tiếng, nhưng cậu chỉ biết luộc trứng."),
 mc(G, "By this time next month, the workers ___ the roof of the school.", "will have repaired|repaired|have repaired|are repairing", "By + mốc tương lai: tương lai hoàn thành.", "→ will have repaired.", ("Quá khứ đơn không đi với next month.", "Cần mốc hiện tại.", "Không diễn tả việc xong trước mốc."), "Vào giờ này tháng sau, thợ sẽ sửa xong mái trường."),
 mc(G, "Birds don't have teeth, ___?", "do they|don't they|have they|are they", "Vế trước phủ định → đuôi khẳng định, trợ động từ do.", "don't have → do they.", ("Hai vế không cùng phủ định.", "have ở đây là động từ thường.", "Không có động từ be."), "Chim không có răng, đúng không?"),
 mc(G, "You can stay up late tonight ___ you get up on time tomorrow.", "as long as|as far as|so far|as soon", "as long as: miễn là.", "Điều kiện → as long as.", ("as far as: theo như, tới tận.", "so far: cho đến nay.", "Phải là as soon as, sai nghĩa."), "Tối nay con được thức khuya miễn là mai dậy đúng giờ."),
 mc(V, "Although the door was stuck, the firefighter ___ to open it.", "managed|succeeded|could|achieved", "manage to V: xoay xở làm được.", "+ to open → managed.", ("succeed in V-ing.", "could + V không to.", "achieve + danh từ."), "Dù cửa bị kẹt, người lính cứu hỏa vẫn mở được."),
 mc(V, "The table is sticky. Give it a ___ before we sit down.", "wipe|brush up|sweep up|polishing off", "give something a wipe: lau qua.", "Bàn dính → lau.", ("brush up: ôn lại (kiến thức).", "sweep up: quét gom.", "polish off: ăn hết, làm xong."), "Bàn dính quá. Lau qua đi rồi hãy ngồi."),
 mc(V, "In the ___ of fire, leave the building by the nearest stairs.", "event|chance|danger of|happening", "in the event of: trong trường hợp.", "Cụm cố định → in the event of fire.", ("Không nói in the chance of.", "Thừa of.", "Không nói in the happening of."), "Trong trường hợp hỏa hoạn, hãy rời tòa nhà bằng cầu thang gần nhất."),
 mc(C, "“Thank you for driving me home. I hope it wasn't too much trouble.” – “___”", "Not at all. It was on my way.|Yes, it was.|I don't think I can.|Never do that again.", "Đáp lời cảm ơn: Not at all.", "→ Not at all. It was on my way.", ("Trả lời vậy là bất lịch sự.", "Dùng khi từ chối làm gì.", "Dùng để trách mắng."), "“Cảm ơn bạn đã chở mình về. Mong là không phiền bạn quá.” – “Không có gì. Mình tiện đường mà.”"),
], """• make somebody V. • otherwise; instead of V-ing; as long as. • what làm tân ngữ. • as if + were. • By … will have V3. • don't have … do they? • manage to V. • in the event of.""")

wfs = ([
 fw("The ___ of these biscuits is made from recycled paper. (PACK)", "packaging|package", "pack → packaging: bao bì.", "The … of + is → danh từ số ít.", "Bao bì của loại bánh quy này làm từ giấy tái chế.", ["packaging|ˈpækɪdʒɪŋ|bao bì"]),
 fw("It gives me great ___ to welcome you to our school. (PLEASE)", "pleasure", "please → pleasure: niềm vui, vinh hạnh.", "Sau great cần danh từ → pleasure.", "Tôi rất vui mừng được chào đón các bạn tới trường.", ["pleasure|ˈpleʒə|niềm vui"]),
 fw("Don't judge people by their ___. (APPEAR)", "appearance|appearances", "appear → appearance: vẻ ngoài.", "Sau their cần danh từ → appearance.", "Đừng đánh giá người khác qua vẻ ngoài.", ["appearance|əˈpɪərəns|vẻ ngoài"]),
 fw("The ___ of the village school means children must travel ten kilometres. (CLOSE)", "closure|closing", "close → closure: sự đóng cửa.", "The … of → danh từ.", "Việc trường làng đóng cửa khiến trẻ em phải đi mười ki-lô-mét.", ["closure|ˈkləʊʒə|sự đóng cửa"]),
 fw("To his ___, somebody had parked in front of his gate again. (ANNOY)", "annoyance", "annoy → annoyance: sự bực mình.", "To somebody's + danh từ cảm xúc.", "Bác ấy bực mình vì lại có người đỗ xe trước cổng nhà mình.", ["annoyance|əˈnɔɪəns|sự bực mình"]),
 fw("We need more ___ space for our winter clothes. (STORE)", "storage", "store → storage: việc cất giữ.", "storage space: chỗ để đồ.", "Chúng tôi cần thêm chỗ cất quần áo mùa đông.", ["storage|ˈstɔːrɪdʒ|sự cất giữ"]),
 fw("One of the ___ for this job is a driving licence. (REQUIRE)", "requirements", "require → requirement → requirements.", "One of the + danh từ số nhiều.", "Một trong những yêu cầu của công việc này là có bằng lái xe.", ["requirement|rɪˈkwaɪəmənt|yêu cầu"]),
 fw("The islanders' ___ on tourism is a problem when the weather is bad. (RELY)", "reliance", "rely → reliance on: sự phụ thuộc vào.", "Sau sở hữu cách cần danh từ → reliance.", "Việc người dân đảo phụ thuộc vào du lịch là một vấn đề khi thời tiết xấu.", ["reliance|rɪˈlaɪəns|sự phụ thuộc"]),
], """• -age: storage. • -ure: pleasure, closure. • -ance: appearance, annoyance, reliance. • requirements; packaging.""")

errors = ([
 fix("[Much] of the students in my class walk to school.", "Many|Most", "Many of + danh từ đếm được số nhiều.", "the students → Many.", "Nhiều học sinh lớp tôi đi bộ tới trường."),
 fix("Clean water was [such] scarce that people had to walk miles for it.", "so", "so + tính từ + that.", "scarce là tính từ → so.", "Nước sạch khan hiếm đến nỗi người ta phải đi bộ hàng dặm để lấy."),
 fix("After three days of rain, the mountain road was completely [impassible] by car.", "impassable", "impassable: không thể đi qua (đường sá).", "Từ viết đúng là impassable; impassible nghĩa là vô cảm.", "Sau ba ngày mưa, ô tô hoàn toàn không đi qua được con đường núi."),
 fix("Scientists have noticed a slow [increasing] in the number of tigers in Nepal.", "increase|rise|growth", "a slow increase in: sự tăng chậm về.", "Sau a slow cần danh từ → increase.", "Các nhà khoa học nhận thấy số hổ ở Nepal đang tăng chậm."),
 fix("Most of the electricity in this area is [producing] by the wind.", "produced|generated", "Bị động: is + V3.", "Điện được sản xuất → produced.", "Hầu hết điện ở vùng này được sản xuất từ gió."),
], """• Many of + N số nhiều. • so + adj + that. • impassable (đường) khác impassible. • an increase in. • be produced by.""")

preps = ([
 pp("My mother is away ___ business until Friday.", "on", "on business: đi công tác.", "→ away on business.", "Mẹ tôi đi công tác tới thứ Sáu."),
 pp("Nobody can live long ___ water.", "without", "without: không có.", "→ without water.", "Không ai có thể sống lâu mà không có nước."),
 pp("This medicine will protect you ___ malaria.", "from|against", "protect somebody from/against: bảo vệ khỏi.", "→ protect you from.", "Thuốc này sẽ giúp bạn phòng bệnh sốt rét."),
 pp("The two sisters quarrelled ___ a pair of shoes.", "over|about", "quarrel over/about: cãi nhau vì.", "→ quarrelled over.", "Hai chị em cãi nhau vì một đôi giày."),
 pp("Lan is saving up ___ a new keyboard.", "for", "save up for: để dành tiền mua.", "→ saving up for.", "Lan đang để dành tiền mua một chiếc đàn phím mới."),
], """• on business; without; protect from/against; quarrel over; save up for.""")

cl = ("Đọc bài về nguồn gốc của những từ mượn trong tiếng Anh và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""English is a language that loves to {1} words from other languages, and it hardly ever gives them back. “Ketchup” probably comes {2} a word used in southern China for a kind of fish sauce. “Shampoo” is from India, {3} it first meant “press” or “massage”. “Robot” was first used in a Czech play in 1920, and “piano” and “umbrella” are {4} from Italian.

Food has travelled especially well. A visitor from Hanoi can now order “pho” and “banh mi” in London, and both words can be {5} in large English dictionaries. Nobody tried to translate them, {6} no English word was good enough.

Sometimes a word changes its meaning during the journey. In German, a “handy” is not something useful {7} a mobile phone, although the word looks English. So the next time someone tells you that a language should stay “pure”, ask them to talk for five minutes without {8} any borrowed words. It is almost impossible!""",
[
 ("borrow|lend|rent out|owe", "borrow … from: mượn, vay của.", "from other languages → borrow.", ("lend: cho mượn.", "rent out: cho thuê.", "owe: nợ.")),
 ("from|of|out|by", "come from: bắt nguồn từ.", "comes from a word.", ("Không nói come of theo nghĩa này.", "come out: xuất hiện.", "come by: kiếm được.")),
 ("where|which|that|there", "where thay cho nơi chốn.", "India, where it first meant.", ("which cần làm chủ ngữ/tân ngữ.", "that không đứng sau dấu phẩy.", "there không nối hai mệnh đề.")),
 ("both|either|each of|neither", "both … and: cả hai.", "piano and umbrella are both from Italian.", ("either … or.", "Sai cấu trúc.", "neither mang nghĩa phủ định.")),
 ("found|founded|finding|find out", "can be found: có thể tìm thấy.", "find → found.", ("found (founded): thành lập.", "Cần V3.", "Cần V3, và thừa out.")),
 ("because|although|so|unless", "because: vì.", "Lí do không ai dịch: không có từ nào đủ hay → because.", ("although: mặc dù.", "so chỉ kết quả.", "unless: trừ khi.")),
 ("but|and|or|so", "not A but B: không phải A mà là B.", "not something useful but a mobile phone.", ("Không đi với not … theo nghĩa này.", "Sai nghĩa.", "Sai nghĩa.")),
 ("using|use|used|to use", "without + V-ing.", "→ without using.", ("Sau giới từ cần V-ing.", "Sau giới từ cần V-ing.", "Sau without không dùng to V.")),
],
"""• borrow … from; come from; where; both; can be found; not … but; without V-ing.""",
"""{1}Tiếng Anh là ngôn ngữ rất thích mượn từ của các ngôn ngữ khác, và hầu như chẳng bao giờ trả lại. {2}“Ketchup” có lẽ bắt nguồn từ một từ ở miền nam Trung Quốc chỉ một loại nước mắm. {3}“Shampoo” đến từ Ấn Độ, nơi ban đầu nó có nghĩa là “ấn” hoặc “xoa bóp”. {4}“Robot” được dùng lần đầu trong một vở kịch Séc năm 1920, còn “piano” và “umbrella” đều từ tiếng Ý.

Đồ ăn đi xa đặc biệt giỏi. {5}Một du khách từ Hà Nội giờ có thể gọi “pho” và “banh mi” ở London, và cả hai từ đều có trong những từ điển tiếng Anh lớn. {6}Không ai tìm cách dịch chúng, vì chẳng có từ tiếng Anh nào đủ hay.

Đôi khi một từ đổi nghĩa trên đường đi. {7}Trong tiếng Đức, “handy” không phải là thứ gì tiện dụng mà là điện thoại di động, dù từ này trông giống tiếng Anh. {8}Vậy nên lần tới khi có ai bảo bạn rằng ngôn ngữ phải giữ “thuần khiết”, hãy mời họ nói năm phút mà không dùng từ mượn nào. Gần như là không thể!""")

reading = ("Đọc bài về nhà làm bánh mì trở thành người viết nhạc và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Every morning at half past three, while the rest of the street is asleep, Mr Khang lights the oven in his bakery. By seven, four hundred loaves are ready. By eight, the shop is full of schoolchildren. And by ten, when it is quiet again, the baker washes his hands, sits down on a sack of flour and writes music.

He never studied it. As a boy he had wanted to go to the music school in the city, but his father fell ill and somebody had to run the shop. He was fifteen. "I wasn't angry," he says. "Bread is also a kind of music. You have to listen to it. When a loaf is done, it sounds different if you knock on it."

For thirty years he played his tunes only to his wife, on an old guitar with five strings. Then one morning a customer heard him through the kitchen door. She was a teacher at the very school that he had not been able to attend. She asked for a copy of the tune. He had none, for he did not know how to write notes; he had been using his own system of dots and circles, on the backs of flour bills.

It took the teacher and two of her students a whole winter to turn the dots into notes. In May the school orchestra played "Half Past Three" in the city theatre. Mr Khang sat in the front row in a borrowed jacket. When people stood up to clap, he looked at his watch. "It was lovely," he told a reporter afterwards, "but I had to get to bed. Bread doesn't wait.\"""",
[
 ask("When does Mr Khang usually write music?", "After the busy hours in the shop|Before he lights the oven|While the bread is baking|Late at night", "Tìm ý: “And by ten, when it is quiet again…”", "Khoảng mười giờ, khi cửa hàng vắng.", ("Ba rưỡi sáng ông nhóm lò.", "Lúc bánh chín ông vẫn bận.", "Buổi tối ông phải ngủ sớm."), "Ông Khang thường viết nhạc khi nào? – Sau những giờ đông khách."),
 ask("Why didn't he go to music school?", "He had to take care of the bakery.|He failed the exam.|He didn't like the city.|His father hated music.", "Tìm ý: “his father fell ill and somebody had to run the shop”.", "Bố ốm nên ông phải trông tiệm bánh.", ("Bài không nhắc tới kì thi.", "Bài không nói ông ghét thành phố.", "Bài chỉ nói bố ông bị ốm."), "Vì sao ông không học trường nhạc? – Ông phải trông tiệm bánh."),
 ask("What was special about the way he wrote his tunes?", "He used signs of his own.|He wrote them on the wall.|He wrote them in the dark.|His wife wrote them for him.", "Tìm ý: “his own system of dots and circles”.", "Ông dùng hệ thống dấu chấm và vòng tròn tự nghĩ ra.", ("Ông viết ở mặt sau hóa đơn bột mì.", "Bài không nói vậy.", "Vợ ông là người nghe."), "Cách ông ghi giai điệu có gì đặc biệt? – Ông dùng kí hiệu riêng."),
 ask("“Half Past Three” is the name of ___.", "a piece of music|a bakery|an orchestra|a theatre", "Tìm ý: “the school orchestra played ‘Half Past Three’”.", "Dàn nhạc chơi bản nhạc này.", ("Tên lấy từ giờ ông dậy làm bánh, nhưng không phải tên tiệm.", "Dàn nhạc là của trường.", "Nhà hát là nơi biểu diễn."), "“Half Past Three” là tên một bản nhạc."),
 ask("Which word best describes Mr Khang at the end of the story?", "modest|proud|disappointed|greedy", "Suy luận: ông khen “It was lovely” nhưng chỉ lo về đi ngủ để làm bánh.", "Thành công không làm ông thay đổi → khiêm tốn.", ("Ông không khoe khoang.", "Ông nói buổi diễn rất tuyệt.", "Bài không nhắc tới tiền."), "Từ nào tả đúng nhất ông Khang ở cuối truyện? – Khiêm tốn."),
], """• oven: lò nướng. • loaf (loaves): ổ bánh mì. • flour: bột mì. • the very school: chính ngôi trường đó. • for he did not know = because he did not know. • modest: khiêm tốn.
Mẹo làm bài: khi chọn tính từ tả nhân vật, tìm lời nói hoặc hành động làm chứng cho từ đó.""",
"""Mỗi sáng lúc ba giờ rưỡi, khi cả con phố còn đang ngủ, ông Khang nhóm lò trong tiệm bánh. Đến bảy giờ, bốn trăm ổ bánh đã sẵn sàng. Đến tám giờ, cửa hàng đầy học sinh. Và đến mười giờ, khi yên tĩnh trở lại, người thợ bánh rửa tay, ngồi xuống bao bột mì và viết nhạc.

Ông chưa bao giờ học nhạc. Hồi nhỏ ông muốn vào trường nhạc ở thành phố, nhưng bố ông bị ốm và phải có người trông cửa hàng. Khi đó ông mười lăm tuổi. "Tôi không giận," ông nói. "Bánh mì cũng là một thứ âm nhạc. Ta phải lắng nghe nó. Khi ổ bánh chín, gõ vào nghe sẽ khác."

Suốt ba mươi năm, ông chỉ chơi các giai điệu của mình cho vợ nghe, bằng cây ghi-ta cũ còn năm dây. Rồi một buổi sáng, một khách hàng nghe thấy ông qua cửa bếp. Cô là giáo viên ở chính ngôi trường mà ông đã không thể theo học. Cô xin một bản chép giai điệu đó. Ông không có, vì ông không biết viết nốt nhạc; ông dùng một hệ thống dấu chấm và vòng tròn của riêng mình, ghi ở mặt sau các hóa đơn bột mì.

Cô giáo và hai học sinh mất cả mùa đông để chuyển các dấu chấm thành nốt nhạc. Tháng Năm, dàn nhạc của trường chơi bản "Half Past Three" (Ba giờ rưỡi) ở nhà hát thành phố. Ông Khang ngồi hàng ghế đầu trong chiếc áo khoác đi mượn. Khi mọi người đứng dậy vỗ tay, ông nhìn đồng hồ. "Tuyệt lắm," sau đó ông nói với một phóng viên, "nhưng tôi phải về đi ngủ. Bánh mì không biết đợi.\"""")

op = ("Đọc bài về một món quà sinh nhật bất ngờ và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""My grandfather was going to {1} eighty, and nobody knew what to give him. “I don't need {2},” he said every time we asked. Then my sister remembered that he had once worked as a bus driver, and {3} he still talked about his old number twelve bus.

She wrote to the bus company. They told her that the bus had {4} sold many years before, but they knew the new owner. It was a farmer {5} kept his chickens in it!

On the morning of his birthday, we asked Grandpa to close his eyes. When he opened them, the old bus was standing in front of the house, as clean {6} new. The farmer had moved the chickens out. Grandpa climbed into the driver's seat and did not speak for a long time. Then he rang the bell. “Hurry {7}, everybody,” he said. “We're two minutes {8}!\"""",
[
 ("be|turn|become|reach", "be/turn eighty: tròn tám mươi tuổi.", "was going to + V nguyên mẫu."),
 ("anything", "anything trong câu phủ định.", "I don't need anything."),
 ("that|how", "remembered that … and that …: hai mệnh đề song song.", "→ and that he still talked."),
 ("been", "Bị động quá khứ hoàn thành: had been V3.", "the bus had been sold."),
 ("who|that", "Đại từ quan hệ chỉ người, làm chủ ngữ.", "a farmer who kept."),
 ("as", "as + tính từ + as: so sánh ngang bằng.", "as clean as new."),
 ("up", "hurry up: nhanh lên.", "→ Hurry up."),
 ("late", "two minutes late: trễ hai phút.", "Bác tài giục khách → trễ giờ."),
],
"""• turn eighty; not … anything; had been sold; a farmer who; as clean as new; hurry up; two minutes late.""",
"""{1}Ông tôi sắp tròn tám mươi tuổi, và không ai biết nên tặng ông cái gì. {2}“Ông chẳng cần gì cả,” lần nào chúng tôi hỏi ông cũng nói vậy. {3}Rồi chị tôi nhớ ra rằng ông từng làm tài xế xe buýt, và rằng ông vẫn hay nhắc tới chiếc xe số mười hai ngày xưa.

Chị viết thư cho công ti xe buýt. {4}Họ bảo chiếc xe đã được bán từ nhiều năm trước, nhưng họ biết chủ mới. {5}Đó là một bác nông dân nhốt gà trong xe!

Sáng hôm sinh nhật, chúng tôi bảo ông nhắm mắt lại. {6}Khi ông mở mắt ra, chiếc xe buýt cũ đang đứng trước nhà, sạch như mới. Bác nông dân đã chuyển gà đi chỗ khác. Ông leo lên ghế lái và im lặng hồi lâu. Rồi ông bấm chuông. {7}“Nhanh lên nào, mọi người,” ông nói. {8}“Chúng ta trễ hai phút rồi!\"""")

rws = ([
 re_("People think that the painting was stolen by a guard. → The painting is ___ by a guard.", ["thought to have been stolen"], "be thought to have been V3.", "was stolen → to have been stolen.", "Người ta cho rằng bức tranh bị một người bảo vệ lấy trộm."),
 re_("“Let's visit the museum on Sunday,” said Ngan. → Ngan suggested ___ the museum on Sunday.", ["visiting", "that we should visit", "that we visit", "that they should visit", "that they visit", "we should visit", "we visit", "going to", "that we should go to", "they should visit", "they visit"], "suggest + V-ing: gợi ý cùng làm.", "→ suggested visiting.", "Ngân gợi ý đi thăm bảo tàng vào Chủ nhật."),
 re_("I missed the start of the film because my watch was slow. → If my watch hadn't ___ the start of the film.", ["been slow, I wouldn't have missed", "been slow I wouldn't have missed", "been slow, I would not have missed"], "Điều kiện loại 3.", "was slow, missed → hadn't been slow, wouldn't have missed.", "Nếu đồng hồ tôi không chạy chậm thì tôi đã không lỡ đoạn đầu phim."),
 re_("Because he had no homework, Vinh went fishing. → Having ___, Vinh went fishing.", ["no homework", "no homework to do", "had no homework"], "Mệnh đề phân từ: Having = Because he had.", "→ Having no homework.", "Vì không có bài tập về nhà, Vinh đi câu cá."),
 re_("I had no trouble reading the map. → It wasn't ___ the map.", ["difficult for me to read", "hard for me to read", "difficult to read", "hard to read"], "It is + tính từ + for somebody + to V.", "no trouble → not difficult.", "Tôi đọc bản đồ không khó khăn gì."),
 re_("You can't blame anybody for the power cut. → Nobody ___ for the power cut.", ["is to blame", "is to be blamed", "can be blamed", "should be blamed", "could be blamed"], "be to blame for: chịu trách nhiệm về.", "→ Nobody is to blame.", "Không ai có lỗi trong vụ mất điện."),
], """• be thought to have been V3. • suggest V-ing. • Điều kiện loại 3. • Having no …, S + V. • not difficult for me to V. • be to blame for.""")

kws = ([
 key("It was a mistake not to tell your parents about the letter. (HAVE) → You ___ your parents about the letter.", ["should have told", "ought to have told"], "should have V3: đáng lẽ nên.", "→ should have told.", "Đáng lẽ bạn nên kể cho bố mẹ về lá thư."),
 key("You should eat less salt, Dad. (DOWN) → You should ___ salt, Dad.", ["cut down on", "cut down on the amount of", "cut down on your"], "cut down on: giảm bớt.", "eat less → cut down on.", "Bố nên ăn bớt muối đi ạ."),
 key("I thought that the shop was open on Sundays. (IMPRESSION) → I was ___ the shop was open on Sundays.", ["under the impression that", "under the impression"], "be under the impression that: tưởng rằng.", "→ under the impression that.", "Tôi cứ tưởng cửa hàng mở cửa vào Chủ nhật."),
 key("What a pity our classroom doesn't have a fan! (ONLY) → If ___ a fan!", ["only our classroom had"], "If only + quá khứ: giá mà.", "doesn't have → only our classroom had.", "Giá mà lớp học của chúng em có quạt!"),
 key("Trinh said that she had not been rude to the waiter. (DENIED) → Trinh ___ rude to the waiter.", ["denied being", "denied having been", "denied that she had been", "denied she had been"], "deny + V-ing.", "→ denied being.", "Trinh phủ nhận việc mình đã thô lỗ với người phục vụ."),
], """• should have V3. • cut down on. • be under the impression that. • If only + quá khứ. • deny being.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Kevin và Martha đi ô tô tìm một khách sạn ở vùng quê. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Martha: Kevin, we've passed that church before.
Kevin: No, we haven't. All churches look the same.
Martha: This one has a green door. And that's the same black dog. He's beginning to know us.
Kevin: The phone says we should turn left in two hundred metres.
Martha: Left is a lake, Kevin. I'm not driving into a lake.
Kevin: All right. Maybe the phone is a bit confused.
Martha: Why don't we ask someone?
Kevin: There's nobody here. Only the dog. Wait, there's a man on a tractor!
Martha: Excuse me! We're looking for the Mill Hotel.
Farmer: The Mill Hotel? You're nearly there. Do you see that white gate?
Martha: The one with the flowers on it?
Farmer: That's it. Go through the gate and over the bridge. It's behind the trees.
Kevin: But the sign on the gate says private!
Farmer: I know. My brother put it up to keep visitors away from the cows. Nobody ever takes it down.
Martha: Thank you so much. We've been driving round for an hour.
Farmer: I know. I've been watching you. I thought you just liked the church.""",
[
 lq("How does Martha know they have been there before?", "She recognises a door and a dog.|She has a map.|Kevin tells her.|She used to live there.", "“This one has a green door. And that's the same black dog.”", ("Họ dùng điện thoại, không có bản đồ.", "Kevin cãi là chưa đi qua.", "Bài không nói Martha từng sống ở đó."), "Sao Martha biết họ đã đi qua đó? – Cô nhận ra cánh cửa và con chó."),
 lq("What is wrong with the phone's advice?", "It would take them into water.|It is in a foreign language.|It sends them to a church.|It comes too late.", "“Left is a lake, Kevin.”", ("Bài không nhắc tới ngôn ngữ của điện thoại.", "Nhà thờ là chỗ họ đi qua nhiều lần.", "Điện thoại báo trước hai trăm mét."), "Lời chỉ đường của điện thoại sai ở đâu? – Nó sẽ đưa họ xuống nước."),
 lq("Where is the hotel?", "Behind some trees|Next to the church|Beside the lake|In front of the gate", "“Go through the gate and over the bridge. It's behind the trees.”", ("Nhà thờ là nơi họ cứ đi qua.", "Hồ nằm phía bên trái đường.", "Phải đi qua cổng rồi qua cầu."), "Khách sạn ở đâu? – Sau hàng cây."),
 lq("Why is Kevin worried about the gate?", "There is a sign on it.|It is locked.|There are cows behind it.|It is too narrow.", "“But the sign on the gate says private!”", ("Bài không nói cổng bị khóa.", "Con bò chỉ được nhắc khi bác nông dân đùa.", "Bài không nói cổng hẹp."), "Vì sao Kevin lo về cái cổng? – Trên đó có tấm biển."),
 lq("What does the farmer say at the end?", "He had seen them driving round.|He likes the church, too.|He will show them the way.|He owns the hotel.", "“I know. I've been watching you.”", ("Bác đùa rằng tưởng họ thích nhà thờ.", "Bác chỉ nói đường, không dẫn đi.", "Bài không nói bác là chủ khách sạn."), "Cuối bài bác nông dân nói gì? – Bác đã thấy họ lái xe vòng vòng."),
], """• confused: nhầm lẫn, rối. • tractor: máy cày. • private: riêng tư, không phận sự miễn vào. • put up / take down: dựng lên / gỡ xuống (biển).
Mẹo làm bài: nghe chỉ đường thì vẽ nhanh ra nháp: cổng → cầu → cây.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một nhân viên tư vấn cho khách mua lều cắm trại. Hoàn thành bảng so sánh hai chiếc lều, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Assistant: Hello. Are you looking for a tent?
Philip: Yes, for a camping holiday with my two sons. We've never been camping before.
Assistant: Then you need something easy. This one is called the Fox. It's very light, only three kilos.
Philip: And how big is it?
Assistant: It's for three people, but you'll have to leave your bags outside.
Philip: Hmm. How much does it cost?
Assistant: Ninety-five pounds.
Philip: And the big yellow one over there?
Assistant: That's the Bear. It has two rooms, and you can stand up in it. It costs a hundred and forty pounds.
Philip: Is it difficult to put up?
Assistant: Not really. It takes about fifteen minutes. The Fox takes only five.
Philip: What if it rains?
Assistant: Both are fine in the rain, but in a strong wind the Bear is better.
Philip: We're going to Scotland, so there'll be a lot of wind.
Assistant: Then I'd choose the Bear. And if you buy it today, you get a free lamp.
Philip: You've sold it to me. I'll take the yellow one.""",
[
 ln("The Fox weighs ___ kilos.", "3|three", "“It's very light, only three kilos.”", "Lều Fox nặng 3 ki-lô."),
 ln("The Fox costs £___.", "95|ninety-five|ninety five", "“Ninety-five pounds.”", "Lều Fox giá 95 bảng."),
 ln("Colour of the Bear: ___", "yellow", "“the big yellow one over there”", "Màu của lều Bear: vàng."),
 ln("Time to put up the Bear: ___ minutes", "15|fifteen", "“It takes about fifteen minutes.”", "Thời gian dựng lều Bear: 15 phút."),
 ln("The Bear is better in a strong ___.", "wind", "“in a strong wind the Bear is better.”", "Lều Bear tốt hơn khi gió mạnh."),
 ln("Free with the Bear today: a ___", "lamp", "“if you buy it today, you get a free lamp.”", "Hôm nay mua lều Bear được tặng: một chiếc đèn."),
], """• tent: lều. • light: nhẹ. • put up: dựng (lều). • You've sold it to me: anh thuyết phục được tôi rồi.
Mẹo làm bài: khi so sánh hai món đồ, viết tên từng món lên đầu nháp rồi ghi số vào đúng cột.""")

build(31, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
