from kit10 import *
seed(27)

phon = ([
 p("disappear**ed**|ˌdɪsəˈpɪəd|d|đã biến mất", "exist**ed**|ɪɡˈzɪstɪd|ɪd|đã tồn tại", "insist**ed**|ɪnˈsɪstɪd|ɪd|đã khăng khăng", "suggest**ed**|səˈdʒestɪd|ɪd|đã gợi ý"),
 p("appl**y**|əˈplaɪ|aɪ|nộp đơn, áp dụng", "histor**y**|ˈhɪstri|i|lịch sử", "luck**y**|ˈlʌki|i|may mắn", "countr**y**|ˈkʌntri|i|đất nước"),
 p("c**a**ndle|ˈkændl|æ|cây nến", "l**a**te|leɪt|eɪ|muộn", "d**a**nger|ˈdeɪndʒə|eɪ|nguy hiểm", "w**a**ste|weɪst|eɪ|lãng phí"),
 p("**e**nergy|ˈenədʒi|e|năng lượng", "d**e**velop|dɪˈveləp|ɪ|phát triển", "r**e**spect|rɪˈspekt|ɪ|tôn trọng", "r**e**peat|rɪˈpiːt|ɪ|nhắc lại"),
 p("ear**th**|ɜːθ|θ|trái đất", "**th**ough|ðəʊ|ð|mặc dù", "ga**th**er|ˈɡæðə|ð|tụ họp", "sou**th**ern|ˈsʌðən|ð|thuộc phía nam"),
], """• -ed đọc /ɪd/ sau /t/; disappeared → /d/. • y cuối apply có trọng âm đọc /aɪ/; không trọng âm đọc /i/.
• a trong late, danger, waste đọc /eɪ/. • e ở âm tiết đầu không trọng âm đọc /ɪ/: develop, respect, repeat.
• th trong earth đọc /θ/; trong though, gather, southern đọc /ð/.""")

mcq = ([
 mc(G, "Our bus to Sa Pa leaves ___ Saturday evening.", "on|in|at|for", "on + thứ + buổi.", "Saturday evening → on.", ("in the evening, nhưng on Saturday evening.", "at + giờ.", "for + khoảng thời gian."), "Xe buýt đi Sa Pa của chúng tôi khởi hành tối thứ Bảy."),
 mc(V, "My grandparents have never ___ a trip by plane.", "taken|done|got|gone", "take a trip: đi một chuyến.", "Kết hợp từ take a trip → taken.", ("Không nói do a trip.", "Không nói get a trip.", "go on a trip, thiếu on."), "Ông bà tôi chưa bao giờ đi một chuyến bằng máy bay."),
 mc(G, "The teacher suggests that Nam ___ more English books.", "should read|reading|to read|has read", "suggest that + S + (should) + V.", "suggests that Nam should read.", ("Sau that Nam cần động từ chia, không dùng V-ing.", "Sau that Nam không dùng to V.", "Hiện tại hoàn thành không hợp với lời gợi ý."), "Cô giáo gợi ý Nam nên đọc nhiều sách tiếng Anh hơn."),
 mc(G, "Our kitchen is very dark. I wish it ___ a bigger window.", "had|has|will have|have", "wish + quá khứ đơn.", "Hiện tại không có → had.", ("Sau wish không dùng hiện tại đơn.", "Sau wish không dùng will.", "Sau wish không dùng hiện tại, lại sai ngôi."), "Bếp nhà tôi rất tối. Ước gì có cửa sổ rộng hơn."),
 mc(G, "Take a map with you. You ___ get lost in the old town.", "may|must|have to|should", "may: có thể (khả năng).", "Mang bản đồ vì có thể bị lạc → may.", ("must: phải, không hợp nghĩa.", "have to: phải, không hợp nghĩa.", "should: nên, không hợp nghĩa."), "Hãy mang theo bản đồ. Bạn có thể bị lạc trong phố cổ."),
 mc(G, "I'm not tall. If I ___ taller, I could join the basketball team.", "were|am|will be|had been", "Câu điều kiện loại 2: If + were, could + V.", "Trái với hiện tại; could join → were.", ("am dùng trong câu loại 1.", "Không dùng will sau if.", "had been dùng trong câu loại 3."), "Tôi không cao. Nếu cao hơn, tôi có thể vào đội bóng rổ."),
 mc(G, "The old woman ___ house was damaged by the storm is staying with us.", "whose|who|which|her", "whose + danh từ: chỉ sở hữu.", "house của bà cụ → whose house.", ("who không đứng trước danh từ house.", "which không chỉ sở hữu của người ở đây.", "her không nối được mệnh đề."), "Bà cụ có ngôi nhà bị bão làm hỏng đang ở cùng chúng tôi."),
 mc(G, "The end of the story was really ___. Nobody could guess it.", "surprising|surprised|surprise|surprisingly", "-ing tả tính chất của vật.", "The end là vật → surprising.", ("surprised tả cảm xúc của người.", "Sau really cần tính từ.", "Trạng từ không đứng sau was như vậy."), "Kết thúc câu chuyện thật bất ngờ. Không ai đoán được."),
 mc(V, "A football team ___ of eleven players.", "consists|includes|contains|divides", "consist of: bao gồm.", "consists of eleven players.", ("include không đi với of.", "contain không đi với of.", "divide into: chia thành."), "Một đội bóng đá gồm mười một cầu thủ.", ["consist of|kənˈsɪst əv|bao gồm"]),
 mc(G, "My little cousin hates ___ her room.", "tidying|tidy|tidied|tidies", "hate + V-ing: ghét làm gì.", "Sau hates → tidying.", ("Thiếu -ing.", "Sai dạng động từ.", "Sai dạng động từ."), "Em họ tôi ghét dọn phòng."),
], """• on + thứ + buổi. • take a trip. • suggest that … should. • wish + quá khứ đơn. • may. • điều kiện loại 2. • whose + danh từ. • -ing tả vật. • consist of. • hate + V-ing.""")

wfs = ([
 fw("The songwriter found ___ in the mountains and rivers of his home. (INSPIRE)", "inspiration", "inspire → inspiration (danh từ): nguồn cảm hứng.", "found + danh từ → inspiration.", "Nhạc sĩ tìm thấy cảm hứng từ núi sông quê hương.", ["inspiration|ˌɪnspəˈreɪʃn|cảm hứng"]),
 fw("More than fifty runners took part in the ___. (COMPETE)", "competition", "compete → competition (danh từ): cuộc thi.", "took part in the + danh từ → competition.", "Hơn năm mươi vận động viên chạy tham gia cuộc thi.", ["competition|ˌkɒmpəˈtɪʃn|cuộc thi"]),
 fw("Bats have the ___ to find their way in the dark. (ABLE)", "ability", "able → ability (danh từ): khả năng.", "the ability to V: khả năng làm gì.", "Loài dơi có khả năng tìm đường trong bóng tối.", ["ability|əˈbɪləti|khả năng"]),
 fw("The flower is a gift of ___ from our sister school in Japan. (FRIEND)", "friendship", "friend → friendship (danh từ): tình hữu nghị.", "a gift of + danh từ → friendship.", "Bông hoa là món quà hữu nghị từ trường kết nghĩa ở Nhật.", ["friendship|ˈfrendʃɪp|tình bạn, tình hữu nghị"]),
 fw("Football is the ___ sport of many countries. (NATION)", "national", "nation → national (tính từ): thuộc quốc gia.", "the + tính từ + sport → national.", "Bóng đá là môn thể thao quốc gia của nhiều nước.", ["national|ˈnæʃnəl|thuộc quốc gia"]),
], """• -ation, -ition tạo danh từ. • the ability to V. • gift of + danh từ. • national + danh từ.""")

cl = ("""Mr Thanh is a bee-keeper in Ha Giang. The small house at the edge of the forest has {1} to his family for a long time. He {2} more than a hundred boxes of bees, and he moves them from hill to hill to follow the flowers. In November, when the buckwheat and mint flowers are open, his honey tastes best.

His two sons help him at weekends. His wife sells honey to tourists and rents two rooms to them, so the family has some {3} money for the children's school books.

Being stung is not the hardest part of the job. The weather is. If it rains for weeks, the bees cannot find food, and many of them die. Mr Thanh is nearly sixty, and he may {4} up the work in a few years. His older son wants to study at university, so he will soon leave the village {5} Hanoi. “I won't ask him to stay,” says Mr Thanh. “Bees know when it is time to fly.”""", [
 ("belonged|been|owned|depended", "belong to: thuộc về.", "has belonged to his family.", ("been to: đã đến, không hợp nghĩa.", "own không đi với to: his family has owned the house.", "depend on, không phải depend to.")),
 ("keeps|grows|feeds on|makes up", "keep bees: nuôi ong.", "Kết hợp từ keep bees/animals.", ("grow + cây trồng.", "feed on: ăn (thức ăn gì).", "make up: bịa ra, chiếm.")),
 ("extra|any|free of|few", "extra money: tiền thêm.", "Bán mật và cho thuê phòng → có thêm tiền.", ("any không đi sau some.", "Sai cấu trúc.", "few đi với danh từ đếm được.")),
 ("give|turn|get|bring", "give up: từ bỏ.", "Gần sáu mươi tuổi, có thể nghỉ việc → give up.", ("turn up: xuất hiện.", "get up: thức dậy.", "bring up: nuôi nấng.")),
 ("for|in|at|of", "leave + nơi A + for + nơi B: rời A để đến B.", "leave the village for Hanoi.", ("Không nói leave … in.", "Không nói leave … at.", "Không nói leave … of.")),
], """• belong to. • keep bees. • extra money. • give up. • leave A for B.""",
"""Ông Thanh là người nuôi ong ở Hà Giang. Ngôi nhà nhỏ bên bìa rừng {1} thuộc về gia đình ông từ lâu. Ông {2} nuôi hơn một trăm thùng ong, và chuyển chúng từ đồi này sang đồi khác theo mùa hoa. Vào tháng Mười Một, khi hoa tam giác mạch và hoa bạc hà nở, mật của ông ngon nhất.

Hai con trai giúp ông vào cuối tuần. Vợ ông bán mật cho du khách và cho họ thuê hai phòng, nhờ đó gia đình có {3} thêm tiền mua sách vở cho các con.

Bị ong đốt chưa phải là phần vất vả nhất của nghề. Thời tiết mới là khó nhất. Nếu mưa hàng tuần liền, ong không tìm được thức ăn và nhiều con chết. Ông Thanh gần sáu mươi tuổi, và có thể vài năm nữa ông sẽ {4} bỏ nghề. Con trai lớn của ông muốn học đại học, nên cậu sẽ sớm rời làng {5} để ra Hà Nội. “Tôi sẽ không bảo nó ở lại,” ông Thanh nói. “Ong biết khi nào đến lúc phải bay.”""")

reading = ("""Did you finish your dinner last night? Around the world, a large part of the food that we produce is never eaten. Some of it goes bad on the way to market, and a lot is thrown away at home. This is a waste of money, and it is also bad for the environment, because growing food uses water, land and energy.

The best way to waste less food is to buy less. Before you go to the market, look in the fridge and write a list. Never go shopping when you are hungry, or you will buy more than you need.

Storing food well also helps. Put new food at the back of the fridge and older food at the front, so that you use the older food first. Bread can be kept in the freezer for a month, and most vegetables stay fresh longer if they are dry.

Finally, be creative with what is left. Yesterday's rice makes excellent fried rice, and soft bananas are perfect for cakes. Things that you really cannot eat, such as fruit skins, tea leaves and eggshells, can be buried in the garden. In a few months, they will turn into food for your plants.""", [
 ask("What is the best way to reduce food waste, according to the writer?", "Buying less food.|Eating faster.|Cooking more rice.|Buying a bigger fridge.", "Tìm cụm the best way ở đoạn 2.", "Đoạn 2: The best way to waste less food is to buy less.", ("Bài không nói vậy.", "Bài chỉ nói tận dụng cơm thừa.", "Bài không nói vậy."), "Cách tốt nhất để giảm lãng phí thức ăn? – Mua ít đi."),
 ask("Which of the following statements is NOT true?", "You should shop when you are hungry.|Growing food uses water and energy.|Bread can be frozen.|Fried rice can be made from old rice.", "Đối chiếu từng phương án với bài.", "Đoạn 2: Never go shopping when you are hungry.", ("Có trong đoạn 1.", "Có trong đoạn 3.", "Có trong đoạn 4."), "Điều nào KHÔNG đúng? – Nên đi chợ khi đói."),
 ask("Why should you put older food at the front of the fridge?", "So that you use it first.|So that it stays cold.|So that it looks nicer.|So that it can dry.", "Tìm từ front ở đoạn 3.", "Đoạn 3: so that you use the older food first.", ("Bài không nêu lí do này.", "Bài không nêu lí do này.", "Đó là lời khuyên cho rau."), "Vì sao để thức ăn cũ phía trước? – Để dùng trước."),
 ask("According to the last paragraph, which can be used to make cakes?", "Soft bananas|Tea leaves|Eggshells|Fruit skins", "Tìm từ cakes ở đoạn cuối.", "Đoạn 4: soft bananas are perfect for cakes.", ("Bã trà đem chôn trong vườn.", "Vỏ trứng đem chôn trong vườn.", "Vỏ hoa quả đem chôn trong vườn."), "Theo đoạn cuối, thứ gì dùng làm bánh được? – Chuối chín mềm."),
 ask("What does the word “they” in the last sentence refer to?", "Fruit skins, tea leaves and eggshells.|Rice and bananas.|Plants.|Cakes.", "Xem chủ ngữ của câu ngay trước.", "Things that you really cannot eat, such as fruit skins, tea leaves and eggshells.", ("Cơm và chuối vẫn ăn được.", "Cây là thứ nhận dinh dưỡng.", "Bánh không đem chôn."), "Từ “they” chỉ vỏ hoa quả, bã trà và vỏ trứng."),
], """Bài đọc khuyên cách giảm lãng phí thức ăn: mua ít, cất đúng cách, tận dụng đồ thừa. Câu hỏi đại từ: tìm danh từ số nhiều ở câu trước.""",
"""Tối qua bạn có ăn hết bữa tối không? Trên khắp thế giới, một phần lớn thức ăn được làm ra không bao giờ được ăn. Một số bị hỏng trên đường ra chợ, và rất nhiều bị vứt đi ở nhà. Điều này lãng phí tiền bạc, và cũng có hại cho môi trường, vì trồng trọt tốn nước, đất và năng lượng.

Cách tốt nhất để bớt lãng phí là mua ít đi. Trước khi đi chợ, hãy xem trong tủ lạnh và viết danh sách. Đừng bao giờ đi mua sắm khi đang đói, nếu không bạn sẽ mua nhiều hơn mức cần.

Cất giữ thức ăn đúng cách cũng có ích. Hãy để đồ mới ở phía trong tủ lạnh và đồ cũ ở phía ngoài, để bạn dùng đồ cũ trước. Bánh mì có thể giữ trong ngăn đá một tháng, và phần lớn rau tươi lâu hơn nếu được để khô.

Cuối cùng, hãy sáng tạo với đồ còn lại. Cơm hôm qua làm món cơm rang rất ngon, và chuối chín mềm rất hợp để làm bánh. Những thứ thật sự không ăn được, như vỏ hoa quả, bã trà và vỏ trứng, có thể chôn trong vườn. Vài tháng sau, chúng sẽ thành chất dinh dưỡng cho cây.""")

rws = ([
 rw("Minh has a stomachache because he ate too much ice cream.", "If Minh", "{hadn't|had not} eaten {so much|too much} ice cream, he {wouldn't|would not} have a stomachache {|now}", "Câu điều kiện hỗn hợp: If + quá khứ hoàn thành, would + V (kết quả ở hiện tại).", "ate → hadn't eaten; has → wouldn't have.", "Nếu Minh không ăn quá nhiều kem, giờ cậu ấy đã không đau bụng."),
 rw("My parents plan to paint our house next month.", "My parents are going", "to paint our house next month", "plan to V = be going to V: dự định.", "plan to paint → are going to paint.", "Bố mẹ tôi định sơn nhà vào tháng tới."),
 rw("Could you lend me your dictionary, please?", "Would you mind", "lending me your dictionary? || lending me your dictionary, please? || lending your dictionary to me?", "Would you mind + V-ing?", "Could you lend → Would you mind lending.", "Bạn cho mình mượn từ điển được không?"),
 rw("“Do you play the guitar, Mai?” asked Phong.", "Phong asked Mai", "{if|whether} she {played|plays} the guitar", "Câu hỏi có/không gián tiếp: if/whether + S + lùi thì.", "Do you play → if she played.", "Phong hỏi Mai có chơi ghi-ta không."),
 rw("The last time I rode a horse was eight years ago.", "I have not", "ridden a horse {for|in} {eight|8} years", "The last time … ago = have not + V3 + for.", "rode … eight years ago → have not ridden … for eight years.", "Tám năm rồi tôi chưa cưỡi ngựa."),
], """• điều kiện hỗn hợp. • be going to V. • mind + V-ing. • asked if. • have not V3 for.""")

cues = ([
 cu("What kind / music / your sister / interested / in / ?", "What kind of music is your sister interested in?", "What kind of + danh từ; be interested in.", "What kind of music is … interested in?", "Chị bạn thích loại nhạc nào?"),
 cu("Ha Long Bay / one of / most beautiful places / Vietnam.", "Ha Long Bay is one of the most beautiful places in Vietnam", "one of the + so sánh nhất + danh từ số nhiều.", "is one of the most beautiful places in.", "Vịnh Hạ Long là một trong những nơi đẹp nhất Việt Nam."),
 cu("If / we / not stop / cut down / trees, / floods / become / more dangerous.", "If we {do not|don't} stop cutting down trees, floods will become more dangerous", "Câu điều kiện loại 1; stop + V-ing.", "don't stop cutting down; will become.", "Nếu ta không ngừng chặt cây, lũ lụt sẽ trở nên nguy hiểm hơn."),
 cu("The visitors / be / surprised / by / the size / our school.", "The visitors {were|are} {|very }surprised by the size of our school", "be surprised by; the size of.", "were surprised by the size of.", "Khách đến thăm ngạc nhiên về quy mô của trường tôi."),
 cu("My brother / hate / get up / early / winter.", "My brother hates getting up early in {|the }winter || My brother hates to get up early in {|the }winter", "hate + V-ing: ghét làm gì.", "hates getting up … in winter.", "Em trai tôi ghét dậy sớm vào mùa đông."),
], """• What kind of … interested in? • one of the most. • stop + V-ing. • surprised by. • hate + V-ing.""")

build(27, Y21, phon, mcq, wfs, cl, reading, rws, cues)
