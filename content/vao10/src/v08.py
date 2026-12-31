from kit10 import *

phon = ([
 p("song**s**|sɒŋz|z|bài hát", "sock**s**|sɒks|s|tất", "gift**s**|ɡɪfts|s|món quà", "cup**s**|kʌps|s|cốc"),
 p("p**a**rk|pɑːk|ɑː|công viên", "c**a**mp|kæmp|æ|trại", "h**a**nd|hænd|æ|bàn tay", "b**a**d|bæd|æ|xấu, tệ"),
 p("h**ea**d|hed|e|cái đầu", "b**ea**ch|biːtʃ|iː|bãi biển", "cl**ea**n|kliːn|iː|sạch", "l**ea**f|liːf|iː|chiếc lá"),
 p("bro**th**er|ˈbrʌðə|ð|anh, em trai", "ba**th**room|ˈbɑːθruːm|θ|phòng tắm", "**th**ank|θæŋk|θ|cảm ơn", "nor**th**|nɔːθ|θ|phía bắc"),
 p("**ch**ild|tʃaɪld|tʃ|đứa trẻ", "**ch**emist|ˈkemɪst|k|nhà hóa học, dược sĩ", "stoma**ch**|ˈstʌmək|k|dạ dày", "**ch**aracter|ˈkærəktə|k|nhân vật, tính cách"),
], """• -s đọc /z/ sau âm hữu thanh như /ŋ/ (songs); đọc /s/ sau /k, t, p/.
• a trước r thường đọc /ɑː/: park, car. • ea trong head, bread đọc /e/.
• th trong brother, mother đọc /ð/; trong north, thank đọc /θ/. • ch trong chemist, stomach, character đọc /k/.""")

mcq = ([
 mc(G, "Mr Hai ___ in this school for ten years, and he still loves his job.", "has taught|teaches|is teaching|would teach", "for + khoảng thời gian, việc còn tiếp diễn → hiện tại hoàn thành.", "for ten years, still → has taught.", ("Hiện tại đơn không đi với for ten years như vậy.", "Hiện tại tiếp diễn không đi với for ten years.", "would không hợp nghĩa."), "Thầy Hải đã dạy ở trường này mười năm và thầy vẫn yêu nghề."),
 mc(G, "The girl ___ won the race is my cousin.", "who|which|where|when", "who thay cho người làm chủ ngữ.", "The girl làm chủ ngữ của won → who.", ("which thay cho vật.", "where chỉ nơi chốn.", "when chỉ thời gian."), "Cô gái thắng cuộc đua là em họ tôi."),
 mc(G, "If we ___ too many trees, many animals will lose their homes.", "cut down|will cut down|are cut down|cuts down", "Câu điều kiện loại 1: If + hiện tại đơn, will + V.", "Mệnh đề chính có will → mệnh đề if dùng cut down.", ("Mệnh đề if không dùng will.", "Bị động, sai nghĩa.", "we không đi với động từ thêm -s."), "Nếu chúng ta chặt quá nhiều cây, nhiều loài vật sẽ mất chỗ ở."),
 mc(V, "She is bored ___ doing the same things every day.", "with|in|for|at", "bored with: chán.", "Cụm cố định → with.", ("Không nói bored in.", "Không nói bored for.", "Không nói bored at."), "Cô ấy chán việc ngày nào cũng làm những điều giống nhau.", ["bored with|bɔːd wɪð|chán"]),
 mc(G, "Minh didn't go to school yesterday ___ he was ill.", "because|although|but|so", "because + mệnh đề chỉ lí do.", "Bị ốm là lí do nghỉ học → because.", ("although nêu ý trái ngược.", "but nêu ý trái ngược.", "so nêu kết quả."), "Hôm qua Minh không đi học vì bị ốm."),
 mc(G, "You should practise ___ English with your friends every day.", "speaking|speak|to speak|spoken", "practise + V-ing: luyện tập làm gì.", "Sau practise → speaking.", ("Thiếu -ing.", "practise không đi với to V.", "Sai dạng động từ."), "Bạn nên luyện nói tiếng Anh với bạn bè mỗi ngày."),
 mc(V, "I can't hear the news. Can you ___ the TV, please?", "turn up|turn off|turn into|turn down", "turn up: vặn to; turn down: vặn nhỏ; turn off: tắt.", "Không nghe rõ → cần vặn to: turn up.", ("turn off: tắt.", "turn into: biến thành.", "turn down: vặn nhỏ, ngược ý."), "Tôi không nghe được bản tin. Bạn vặn to ti vi giúp nhé?", ["turn up|tɜːn ʌp|vặn to"]),
 mc(V, "A(n) ___ is a person who designs houses and buildings.", "architect|tailor|nurse|pilot", "architect: kiến trúc sư.", "Người thiết kế nhà cửa → architect.", ("tailor: thợ may.", "nurse: y tá.", "pilot: phi công."), "Kiến trúc sư là người thiết kế nhà cửa và các tòa nhà.", ["architect|ˈɑːkɪtekt|kiến trúc sư"]),
 mc(V, "They ___ a decision to move to the countryside last month.", "made|did|got|gave", "make a decision: đưa ra quyết định.", "Kết hợp từ cố định → made.", ("Không nói do a decision.", "Không nói get a decision với nghĩa này.", "Không nói give a decision với nghĩa này."), "Tháng trước họ quyết định chuyển về nông thôn sống.", ["make a decision|meɪk ə dɪˈsɪʒn|quyết định"]),
 mc(C, "Tom: “Would you like to come to our school festival on Sunday?” – Nhi: “___”", "Yes, I'd love to.|Yes, I like.|No, I don't.|Yes, I would come to.", "Would you like to …? là lời mời; nhận lời: Yes, I'd love to.", "Tom mời → Nhi nhận lời.", ("like phải có tân ngữ.", "Trả lời Do you …?", "Thừa to, không tự nhiên."), "Tom: “Chủ nhật bạn đến lễ hội trường mình nhé?” – Nhi: “Vâng, mình rất thích.”"),
], """• hiện tại hoàn thành + for. • who. • điều kiện loại 1. • bored with. • because. • practise + V-ing. • turn up. • architect. • make a decision. • Yes, I'd love to.""")

wfs = ([
 fw("The ___ of tourism has created many jobs. (DEVELOP)", "development", "develop → development (danh từ): sự phát triển.", "The + danh từ + of → development.", "Sự phát triển của du lịch đã tạo ra nhiều việc làm.", ["development|dɪˈveləpmənt|sự phát triển"]),
 fw("Please speak more ___. I can't follow you. (SLOW)", "slowly", "slow (tính từ) → slowly (trạng từ): chậm.", "Bổ nghĩa cho động từ speak → trạng từ.", "Bạn nói chậm hơn nhé. Mình không theo kịp.", ["slowly|ˈsləʊli|chậm"]),
 fw("Sentences with “if” are often called ___ sentences. (CONDITION)", "conditional", "condition (danh từ) → conditional (tính từ): điều kiện.", "Đứng trước danh từ sentences → tính từ.", "Câu có “if” thường được gọi là câu điều kiện.", ["conditional|kənˈdɪʃənl|có điều kiện"]),
 fw("She spent her ___ in a small village near the border. (CHILD)", "childhood", "child → childhood (danh từ): tuổi thơ.", "her + danh từ; spend + khoảng thời gian → childhood.", "Bà ấy trải qua tuổi thơ ở một ngôi làng nhỏ gần biên giới.", ["childhood|ˈtʃaɪldhʊd|tuổi thơ"]),
 fw("My teacher is very kind. She always ___ us to ask questions. (COURAGE)", "encourages", "courage (danh từ) → encourage (động từ): khuyến khích.", "Chủ ngữ She, always → encourages.", "Cô giáo tôi rất tốt bụng. Cô luôn khuyến khích chúng tôi đặt câu hỏi.", ["encourage|ɪnˈkʌrɪdʒ|khuyến khích"]),
], """• The + danh từ + of. • động từ + trạng từ. • tính từ + danh từ. • hậu tố -hood. • tiền tố en-; she + động từ thêm -s.""")

cl = ("""Have you ever been to Hue? I went there for the first time {1} the summer of 2023. I was there for four days and {2} most of that time visiting palaces and old temples.

I also paid a {3} to Thien Mu Pagoda, which stands on a hill near the Perfume River. Our guide told us many stories about the kings, so the tour was very {4}. In the evenings, we tried the local food. There were so {5} kinds of cakes that I could not taste them all. On the last day, we took a boat trip on the river and listened to traditional music.""", [
 ("in|on|at|to", "in + mùa, tháng, năm.", "the summer of 2023 → in.", ("on + ngày, thứ.", "at + giờ.", "to không chỉ thời điểm.")),
 ("spent|took|did|used", "spend + thời gian + V-ing.", "most of that time visiting → spent.", ("It took + thời gian + to V.", "Không nói do time.", "Không nói used time visiting.")),
 ("visit|trip|tour|journey", "pay a visit to: đến thăm.", "Cụm cố định pay a visit to → visit.", ("take a trip, không phải pay a trip.", "go on a tour, không phải pay a tour.", "make a journey, không phải pay a journey.")),
 ("interesting|interested|interest|interestingly", "-ing tả tính chất của vật; -ed tả cảm xúc của người.", "the tour là vật → interesting.", ("interested tả cảm xúc của người.", "Danh từ hoặc động từ.", "Trạng từ, không đứng sau was.")),
 ("many|much|little|lot", "so many + danh từ số nhiều + that: nhiều đến nỗi.", "kinds là danh từ số nhiều → many.", ("much đi với danh từ không đếm được.", "little đi với danh từ không đếm được.", "Phải là a lot of.")),
], """• in + mùa. • spend + thời gian + V-ing. • pay a visit to. • interesting tả vật. • so many … that.""",
"""Bạn đã bao giờ đến Huế chưa? Tôi đến đó lần đầu {1} vào mùa hè năm 2023. Tôi ở đó bốn ngày và {2} dành phần lớn thời gian thăm các cung điện và đền chùa cổ.

Tôi cũng {3} đến thăm chùa Thiên Mụ, ngôi chùa nằm trên ngọn đồi gần sông Hương. Hướng dẫn viên kể cho chúng tôi nhiều câu chuyện về các vị vua, nên chuyến tham quan rất {4} thú vị. Buổi tối, chúng tôi thử đồ ăn địa phương. Có {5} nhiều loại bánh đến nỗi tôi không nếm hết được. Ngày cuối cùng, chúng tôi đi thuyền trên sông và nghe nhạc truyền thống.""")

reading = ("""Have you ever seen a coral reef? It looks like a garden under the sea, but it is not made of plants. Coral reefs are built by millions of tiny animals. They grow very slowly, usually in warm, clear water that is not very deep.

Coral reefs cover less than one per cent of the ocean floor. However, about a quarter of all sea animals need them for food or a safe place to live. The largest coral reef in the world is the Great Barrier Reef. It is off the north-east coast of Australia and is more than two thousand kilometres long. There are also beautiful reefs in Vietnam, for example near Nha Trang and Con Dao.

Coral reefs are valuable to people, too. They protect beaches from big waves, and they give work to fishermen and tour guides. Sadly, many reefs are dying. The sea is getting warmer, and some people throw rubbish into the water or break the coral to sell it. If we want to save the reefs, we must keep the sea clean and never buy things made of coral.""", [
 ask("What is the main idea of the passage?", "Facts about coral reefs.|How to swim in the sea.|Holidays in Australia.|Different kinds of fish.", "Hỏi ý chính: mọi đoạn cùng nói về điều gì?", "Cả ba đoạn cung cấp thông tin về rạn san hô.", ("Bài không dạy bơi.", "Úc chỉ là một chi tiết.", "Bài không kể tên các loài cá."), "Ý chính của bài là gì? – Thông tin về rạn san hô."),
 ask("Where do coral reefs usually grow?", "In warm, clear water.|In cold, deep water.|In rivers and lakes.|On high mountains.", "Tìm từ grow ở đoạn 1.", "Đoạn 1: usually in warm, clear water that is not very deep.", ("Ngược với nội dung bài.", "Bài nói về biển.", "Bài không nhắc đến núi."), "San hô thường phát triển ở đâu? – Trong nước ấm và trong."),
 ask("The word “It” in “It is off the north-east coast of Australia” refers to ___.", "the Great Barrier Reef|the ocean floor|Vietnam|a sea animal", "It thay cho danh từ số ít ở câu ngay trước.", "Câu trước: The largest coral reef in the world is the Great Barrier Reef.", ("Đáy đại dương được nhắc từ đầu đoạn.", "Việt Nam được nhắc ở câu sau.", "Không hợp nghĩa."), "Từ “It” chỉ rạn san hô Great Barrier."),
 ask("The word “valuable” in the third paragraph is closest in meaning to ___.", "very useful|very cheap|dangerous|easy to break", "valuable: có giá trị, có ích.", "Câu sau nêu lợi ích: bảo vệ bãi biển, tạo việc làm → very useful.", ("Trái với nghĩa có giá trị.", "dangerous: nguy hiểm.", "Không phải nghĩa của từ này."), "Từ “valuable” ở đoạn ba gần nghĩa nhất với: rất có ích."),
 ask("What should we do to save coral reefs?", "Keep the sea clean.|Buy more things made of coral.|Take coral home.|Make the water warmer.", "Đọc câu cuối bài.", "Câu cuối: we must keep the sea clean and never buy things made of coral.", ("Bài khuyên không mua đồ làm từ san hô.", "Lấy san hô làm hại rạn san hô.", "Nước ấm lên làm san hô chết."), "Chúng ta nên làm gì để cứu rạn san hô? – Giữ biển sạch."),
], """Bài đọc cung cấp thông tin về rạn san hô: đặc điểm, vai trò, nguy cơ và cách bảo vệ. Câu hỏi từ vựng: xem câu sau giải thích thêm điều gì. Câu hỏi nên làm gì: thường nằm ở cuối bài.""",
"""Bạn đã bao giờ nhìn thấy rạn san hô chưa? Nó trông như một khu vườn dưới biển, nhưng không phải làm từ thực vật. Rạn san hô do hàng triệu con vật nhỏ xíu tạo nên. Chúng phát triển rất chậm, thường ở vùng nước ấm, trong và không quá sâu.

Rạn san hô chiếm chưa đến một phần trăm đáy đại dương. Tuy nhiên, khoảng một phần tư các loài động vật biển cần chúng để kiếm ăn hoặc làm nơi ở an toàn. Rạn san hô lớn nhất thế giới là Great Barrier. Nó nằm ngoài khơi bờ biển đông bắc nước Úc và dài hơn hai nghìn ki-lô-mét. Việt Nam cũng có những rạn san hô đẹp, chẳng hạn gần Nha Trang và Côn Đảo.

Rạn san hô cũng có giá trị đối với con người. Chúng bảo vệ bãi biển khỏi sóng lớn, và mang lại việc làm cho ngư dân và hướng dẫn viên du lịch. Đáng buồn là nhiều rạn san hô đang chết dần. Nước biển đang ấm lên, và một số người vứt rác xuống nước hoặc bẻ san hô đem bán. Nếu muốn cứu các rạn san hô, chúng ta phải giữ biển sạch và không bao giờ mua đồ làm từ san hô.""")

rws = ([
 rw("They opened a new bookshop near our school last month.", "A new bookshop", "was opened {|by them }near our school last month || was opened near our school last month by them", "Bị động quá khứ đơn: was/were + quá khứ phân từ.", "opened → was opened.", "Tháng trước một hiệu sách mới được mở gần trường tôi."),
 rw("“I like growing flowers in my garden,” Mrs Lan said.", "Mrs Lan said", "{that |}she {liked|likes} growing flowers in her garden", "Câu tường thuật: đổi đại từ và lùi một thì.", "I like → she liked; my → her.", "Bà Lan nói bà thích trồng hoa trong vườn của mình."),
 rw("I didn't bring my raincoat. I regret it now.", "I wish", "{that |}I had brought my raincoat {|with me}", "wish + quá khứ hoàn thành: ước điều trái với quá khứ.", "didn't bring → had brought.", "Ước gì tôi đã mang áo mưa."),
 rw("He likes playing football more than watching TV.", "He prefers", "playing football to watching {TV|television} || to play football rather than {watch|watching} {TV|television}", "prefer V-ing to V-ing: thích làm gì hơn làm gì.", "likes … more than … → prefers … to ….", "Cậu ấy thích chơi bóng đá hơn xem ti vi."),
 rw("I suggest planting some trees in front of the school.", "Why don't we", "plant some trees in front of the school", "suggest + V-ing = Why don't we + V?", "planting → plant (động từ nguyên mẫu).", "Sao chúng ta không trồng vài cái cây trước cổng trường nhỉ?"),
], """• bị động was + V3. • tường thuật lùi thì, đổi my → her. • wish + had V3. • prefer V-ing to V-ing. • Why don't we + V.""")

cues = ([
 cu("Our class / going / visit / old people / celebrate / the New Year.", "Our class {is|are} going to visit {|some |the }old people to celebrate the New Year", "be going to + V: dự định; to V chỉ mục đích.", "is going to visit … to celebrate.", "Lớp tôi sẽ đến thăm người già để mừng năm mới."),
 cu("This coffee / not / cool / enough / me / drink.", "This coffee {is not|isn't|was not|wasn't} cool enough for me to drink", "tính từ + enough + for sb + to V.", "is not cool enough for me to drink.", "Cà phê này chưa đủ nguội để tôi uống."),
 cu("The doctor / advise / him / give up / smoke.", "The doctor {advised|advises|has advised} him to give up smoking", "advise somebody to V; give up + V-ing.", "to give up smoking.", "Bác sĩ khuyên ông ấy bỏ thuốc lá."),
 cu("I / not / play / tennis / as well / my brother.", "I {do not|don't|cannot|can't} play tennis as well as my brother{| does| can} || I {did not|didn't} play tennis as well as my brother{| did}", "as + trạng từ + as: bằng; phủ định: không bằng.", "don't play … as well as.", "Tôi chơi quần vợt không giỏi bằng anh trai tôi."),
 cu("The house / which / on the hill / belong / my uncle.", "The house which is on the hill belongs to my uncle", "Mệnh đề quan hệ cần động từ is; belong to: thuộc về.", "which is on the hill; belongs to.", "Ngôi nhà trên đồi là của chú tôi."),
], """• be going to V; to V chỉ mục đích. • enough for sb to V. • advise sb to V; give up V-ing. • not as well as. • belong to.""")

build(8, "năm học 2020–2021", phon, mcq, wfs, cl, reading, rws, cues)
