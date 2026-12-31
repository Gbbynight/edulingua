from kit7 import *

mcq = (
 mc(G, "Grandpa's old letters are not easy ___ because the ink is very pale.", "to read|reading|read|to reading", "easy + to V.", "not easy → to read.", ("easy không đi với V-ing ở đây.", "Thiếu to.", "Thừa -ing."), "Những bức thư cũ của ông không dễ đọc vì mực rất nhạt."),
 mc(V, "The new library is ___ in the centre of the town, next to the post office.", "located|lied|lain|laying", "be located in: nằm ở.", "is located in the centre.", ("lie: nằm, không dùng dạng is lied.", "Không dùng is lain.", "lay: đặt, cần tân ngữ."), "Thư viện mới nằm ở trung tâm thị trấn, cạnh bưu điện.", ["located|ləʊˈkeɪtɪd|nằm ở"]),
 mc(G, "The Browns never eat meat, ___?", "do they|don't they|did they|are they", "never mang nghĩa phủ định → câu hỏi đuôi khẳng định.", "never eat → do they?", ("never đã phủ định nên không dùng don't.", "Câu ở hiện tại.", "eat là động từ thường."), "Gia đình Brown không bao giờ ăn thịt, phải không?"),
 mc(V, "I tried my ___ to stay awake, but the film was too long.", "best|good|better|most", "try one's best: cố hết sức.", "Cụm cố định try my best.", ("Phải là best.", "Phải là best.", "most không dùng trong cụm này."), "Tôi cố hết sức để thức nhưng bộ phim dài quá.", ["try one's best|traɪ wʌnz ˈbest|cố hết sức"]),
 mc(G, "Heavy snow ___ the train for nearly three hours.", "delayed|prevented|arrived|happened", "delay: làm trễ.", "delayed the train for three hours.", ("prevent … from: ngăn, không đi với for + thời gian.", "arrive không có tân ngữ.", "happen không có tân ngữ."), "Tuyết lớn làm tàu trễ gần ba tiếng.", ["delay|dɪˈleɪ|làm trễ"]),
 mc(G, "Children in this country go to primary school ___ the ages of six and eleven.", "between|from|during|among", "between A and B.", "six and eleven → between.", ("from … to.", "during + danh từ thời gian.", "among: giữa nhiều."), "Trẻ em nước này học tiểu học từ sáu đến mười một tuổi."),
 mc(G, "I'm sorry to have kept you ___ so long.", "waiting|wait|waited|to wait", "keep sb + V-ing: bắt ai làm gì liên tục.", "kept you waiting.", ("keep sb không đi với V nguyên mẫu.", "keep sb không đi với V-ed ở đây.", "keep sb không đi với to V."), "Xin lỗi đã để bạn đợi lâu như vậy."),
 mc(G, "Ba is strong enough ___ that box by himself.", "to lift|lifting|lift|lifts", "adj + enough + to V.", "strong enough → to lift.", ("enough không đi với V-ing.", "Thiếu to.", "Câu đã có is."), "Ba đủ khỏe để tự nhấc cái hộp đó."),
 mc(C, "“I've passed the English test!” – “___”", "Congratulations!|Good luck!|Never mind.|You're welcome.", "Congratulations: chúc mừng.", "Nghe tin vui → chúc mừng.", ("Good luck: chúc may mắn trước khi thi.", "Never mind: không sao.", "You're welcome: đáp lời cảm ơn."), "“Mình đỗ bài kiểm tra tiếng Anh rồi!” – “Chúc mừng bạn!”"),
 mc(G, "We went to the zoo last Sunday and ___ a lot of photos there.", "took|have taken|take|were taken", "Quá khứ đơn cho chuỗi việc đã xong.", "last Sunday, went and took.", ("last Sunday không đi với hiện tại hoàn thành.", "Sai thì.", "Chúng tôi chụp ảnh, không phải bị chụp."), "Chủ nhật trước chúng tôi đi sở thú và chụp nhiều ảnh ở đó."),
 """• easy to V; strong enough to V. • be located in. • never → đuôi khẳng định. • try one's best. • between … and. • keep sb waiting.""")

verbs = (
 vb("I've decided ___ (stop) eating sweets before bed.", "to stop", "decide + to V.", "decided → to stop.", "Tôi đã quyết định thôi ăn kẹo trước khi ngủ."),
 vb("This is the third time you ___ (lose) your key this month.", "{have|'ve} lost", "This is the first/second/third time + hiện tại hoàn thành.", "This is the third time → have lost.", "Đây là lần thứ ba trong tháng bạn làm mất chìa khóa."),
 vb("The school gate ___ (lock) at 6 p.m. every day.", "is locked", "Bị động hiện tại đơn.", "Cổng được khóa hằng ngày → is locked.", "Cổng trường được khóa lúc sáu giờ chiều mỗi ngày."),
 vb("Be quiet! Grandpa ___ (take) a nap.", "is taking", "Be quiet! → việc đang xảy ra.", "is + V-ing.", "Giữ yên lặng! Ông đang chợp mắt."),
 vb("I'm tired of ___ (listen) to the same song all day.", "listening", "be tired of + V-ing.", "of → listening.", "Tôi chán nghe đi nghe lại một bài hát cả ngày."),
 """• decide to V. • This is the third time + have V3. • is locked. • Be quiet! + is V-ing. • tired of V-ing.""")

wfs = (
 fw("There are many kinds of ___ in a big city. (ENTERTAIN)", "entertainment", "entertain → entertainment (danh từ).", "kinds of + danh từ.", "Ở thành phố lớn có nhiều hình thức giải trí.", ["entertainment|ˌentəˈteɪnmənt|sự giải trí"]),
 fw("The teacher helped me with the ___ of difficult words. (PRONOUNCE)", "pronunciation", "pronounce → pronunciation (bỏ chữ o thứ hai).", "the + danh từ + of.", "Cô giáo giúp tôi phát âm những từ khó.", ["pronunciation|prəˌnʌnsiˈeɪʃn|cách phát âm"]),
 fw("Miss Hoa runs her small business very ___. (SUCCESS)", "successfully", "success → successful → successfully (trạng từ).", "runs + trạng từ.", "Cô Hoa điều hành việc kinh doanh nhỏ rất thành công.", ["successfully|səkˈsesfəli|một cách thành công"]),
 fw("My aunt works as a ___ at the local orphanage on Sundays. (VOLUNTARY)", "volunteer", "voluntary (tính từ) → volunteer (danh từ): tình nguyện viên.", "as a + danh từ chỉ người.", "Chủ nhật cô tôi làm tình nguyện viên ở trại trẻ mồ côi địa phương.", ["volunteer|ˌvɒlənˈtɪə|tình nguyện viên"]),
 fw("Sit in this chair. It's more ___ than that one. (COMFORT)", "comfortable", "comfort → comfortable (tính từ): thoải mái.", "more + tính từ + than.", "Ngồi ghế này đi. Nó thoải mái hơn ghế kia.", ["comfortable|ˈkʌmftəbl|thoải mái"]),
 """• -ment, -ation tạo danh từ. • successful + -ly. • volunteer. • -able tạo tính từ.""")

errors = (
 fix("He has been waiting there [for] half past six.", "since", "since + mốc thời gian.", "half past six là mốc → since.", "Anh ấy đợi ở đó từ sáu rưỡi."),
 fix("Going by bus is [many] cheaper than going by taxi.", "much|far|a lot|a bit|a little", "much/far + so sánh hơn để nhấn mạnh.", "many không đứng trước tính từ so sánh.", "Đi xe buýt rẻ hơn nhiều so với đi taxi."),
 fix("The sofa is [among] the bookcase and the window.", "between", "between A and B.", "Hai vật → between.", "Ghế sô-pha ở giữa tủ sách và cửa sổ."),
 fix("They do their best [keeping] their village clean.", "to keep", "do one's best + to V.", "best → to keep.", "Họ cố hết sức giữ làng mình sạch."),
 fix("Neither my father nor my mother [like] horror films.", "likes", "Neither … nor: chia theo chủ ngữ sau.", "my mother (số ít) → likes.", "Cả bố lẫn mẹ tôi đều không thích phim kinh dị."),
 """• since + mốc. • much cheaper. • between … and. • do one's best to V. • Neither … nor + chia theo chủ ngữ sau.""")

preps = (
 pp("Mr. Dung works ___ a dairy farm in Moc Chau.", "on|at", "work on a farm: làm ở trang trại.", "on + a farm.", "Chú Dũng làm việc ở một trang trại bò sữa tại Mộc Châu."),
 pp("The shop is open ___ early morning until ten at night.", "from", "from … until: từ … đến.", "from early morning until.", "Cửa hàng mở từ sáng sớm đến mười giờ đêm."),
 pp("This film is not suitable ___ young children.", "for", "suitable for: phù hợp với.", "suitable + for.", "Bộ phim này không phù hợp với trẻ nhỏ."),
 pp("Can I ask you ___ some help with my project?", "for", "ask sb for sth: xin ai cái gì.", "ask … for some help.", "Mình nhờ bạn giúp một chút về dự án được không?"),
 pp("She lives ___ her grandparents in a small house by the sea.", "with", "live with sb: sống cùng ai.", "lives + with + người.", "Cô ấy sống cùng ông bà trong ngôi nhà nhỏ bên biển."),
 """• on a farm • from … until • suitable for • ask sb for • live with""")

cl = ("""Charlie Chaplin was one of the greatest film stars of all time. He was born in London in 1889. His parents both worked in the theatre, {1} the family was very poor, and Charlie and his brother often had nothing to eat. When his mother became ill, the two boys had to look {2} themselves.

Charlie first danced in front of an audience when he was only five. As a teenager, he joined a group of actors {3} travelled to America. A film company saw him there and offered him a job. Soon the whole world knew the little man with a black hat, a small moustache {4} a walking stick. His early films had no sound, but people everywhere could understand them. He died in Switzerland in 1977 at the {5} of eighty-eight.""", [
 ("but|yet", "but nối hai ý trái ngược.", "làm ở nhà hát nhưng rất nghèo → but."),
 ("after", "look after: chăm sóc.", "look after themselves: tự chăm sóc."),
 ("that|which|who", "Đại từ quan hệ thay cho a group of actors.", "a group of actors that/who/which travelled."),
 ("and", "and nối các vật trong danh sách.", "a hat, a moustache and a walking stick."),
 ("age", "at the age of + số: ở tuổi.", "at the age of eighty-eight."),
], """• but nối ý trái ngược. • look after. • that/who/which. • A, B and C. • at the age of.""",
"""Charlie Chaplin là một trong những ngôi sao điện ảnh vĩ đại nhất mọi thời đại. Ông sinh ở Luân Đôn năm 1889. Bố mẹ ông đều làm việc ở nhà hát, {1} nhưng gia đình rất nghèo, và Charlie cùng anh trai thường không có gì ăn. Khi mẹ ốm, hai cậu bé phải tự {2} chăm sóc mình.

Charlie lần đầu nhảy trước khán giả khi mới năm tuổi. Khi là thiếu niên, ông gia nhập một nhóm diễn viên {3} sang Mỹ biểu diễn. Một hãng phim thấy ông ở đó và mời ông làm việc. Chẳng bao lâu cả thế giới biết đến người đàn ông nhỏ bé với chiếc mũ đen, bộ ria nhỏ {4} và cây gậy. Những phim đầu của ông không có tiếng, nhưng mọi người ở khắp nơi đều hiểu. Ông mất ở Thụy Sĩ năm 1977 {5} ở tuổi tám mươi tám.""")

reading = ("""It was the first cold morning of November, and Mr. Green was teaching his pupils about animals in winter. “Some animals sleep for months,” he said. “Bears and frogs do this. Others, like many birds, fly to warm places. A few animals stay and grow thicker coats.”

Everyone was writing in their notebooks except Peter. He was looking out of the window at a squirrel in the playground. The squirrel was carrying a nut to a hole under the old oak tree.

“Peter!” said Mr. Green. “What have I just been talking about?”

“Animals in winter, sir,” said Peter. “But you forgot one kind.”

“Did I? Which one?”

“The ones that go shopping early, sir,” said Peter, and he pointed at the squirrel. The whole class ran to the window. Mr. Green came too. He watched the little animal for a minute, and then he smiled. “Well,” he said, “that is the best answer I have heard all week. For homework, please draw a squirrel and write five sentences about how it gets ready for winter.”""", [
 ask("What was the lesson about?", "How animals live in winter|How to draw animals|Birds in warm countries|Shopping for winter clothes", "Tìm câu đầu bài.", "Mr. Green was teaching his pupils about animals in winter.", ("Vẽ là bài tập về nhà.", "Chim chỉ là một ví dụ.", "Peter chỉ nói đùa."), "Bài học nói về điều gì? – Động vật sống qua mùa đông thế nào."),
 ask("Which animals sleep for months?", "Bears and frogs|Birds and bears|Squirrels and birds|Frogs and squirrels", "Tìm sleep for months.", "“Some animals sleep for months … Bears and frogs do this.”", ("Chim bay đến nơi ấm.", "Sóc cất hạt, chim bay đi.", "Bài không nói sóc ngủ nhiều tháng."), "Những con vật nào ngủ nhiều tháng? – Gấu và ếch."),
 ask("Why wasn't Peter writing?", "He was watching a squirrel.|He had no notebook.|He was asleep.|He was talking to a friend.", "Tìm except Peter.", "He was looking out of the window at a squirrel.", ("Bài không nói vậy.", "Bạn ấy đang nhìn ra ngoài.", "Bài không nói vậy."), "Vì sao Peter không viết bài? – Vì đang nhìn một con sóc."),
 ask("What did Peter mean by “the ones that go shopping early”?", "Animals that store food before winter|People who buy nuts|Birds that leave early|Children who like shops", "Liên hệ với con sóc mang hạt vào hang.", "Con sóc cất hạt dự trữ, giống như đi mua đồ sớm.", ("Peter nói về động vật.", "Chim bay đi chứ không cất đồ ăn.", "Peter nói về động vật."), "“Những con đi mua sắm sớm” nghĩa là gì? – Con vật dự trữ thức ăn trước mùa đông."),
 ask("How did Mr. Green feel about Peter's answer?", "Pleased|Angry|Worried|Sad", "Xem phản ứng của thầy ở cuối bài.", "he smiled … “that is the best answer I have heard all week.”", ("Thầy mỉm cười.", "Bài không nói vậy.", "Bài không nói vậy."), "Thầy Green cảm thấy thế nào về câu trả lời? – Hài lòng."),
], """Truyện vui về giờ học động vật mùa đông. Chú ý lời thoại và cách nói ví von của Peter.""",
"""Đó là buổi sáng lạnh đầu tiên của tháng Mười Một, và thầy Green đang dạy học sinh về động vật vào mùa đông. “Một số con vật ngủ nhiều tháng liền,” thầy nói. “Gấu và ếch làm vậy. Những con khác, như nhiều loài chim, bay đến nơi ấm áp. Một vài con ở lại và mọc lông dày hơn.”

Mọi người đều đang ghi vào vở, trừ Peter. Cậu đang nhìn qua cửa sổ, ngắm một con sóc ở sân chơi. Con sóc đang mang một hạt dẻ đến cái lỗ dưới gốc sồi già.

“Peter!” thầy Green nói. “Thầy vừa nói về điều gì?”

“Động vật vào mùa đông ạ,” Peter đáp. “Nhưng thầy quên mất một loại.”

“Vậy sao? Loại nào?”

“Loại đi mua sắm sớm ạ,” Peter nói và chỉ vào con sóc. Cả lớp chạy ra cửa sổ. Thầy Green cũng ra. Thầy ngắm con vật nhỏ một lúc rồi mỉm cười. “Chà,” thầy nói, “đó là câu trả lời hay nhất thầy nghe trong cả tuần. Bài tập về nhà: các em hãy vẽ một con sóc và viết năm câu về cách nó chuẩn bị cho mùa đông.”""")

rws = (
 rw("My brother drinks more milk than I do.", "I", "{do not|don't} drink as much milk as my brother {|does} || drink less milk than my brother {|does}", "more … than = not as much … as = less … than.", "milk không đếm được → as much / less.", "Tôi uống ít sữa hơn anh tôi."),
 rw("Vinh often forgets his homework, and it is annoying.", "Vinh is always", "forgetting his homework", "be always + V-ing: phàn nàn về thói quen.", "often forgets, annoying → is always forgetting.", "Vinh lúc nào cũng quên bài tập về nhà."),
 rw("No one helped Lan with the housework.", "Lan did", "the housework {by herself|on her own|alone|herself|without any help|without anyone's help}", "by herself: tự mình.", "No one helped → by herself.", "Lan tự làm việc nhà."),
 rw("We started living in this street ten years ago.", "We have", "lived in this street for ten years || been living in this street for ten years", "started … ago = have V3 … for.", "started living → have lived for.", "Chúng tôi sống ở phố này được mười năm."),
 rw("Let's meet in front of the cinema.", "How about", "meeting in front of the cinema{|?}", "Let's + V = How about + V-ing?", "meet → meeting.", "Gặp nhau trước rạp chiếu phim nhé?"),
 """• not as much … as; less … than. • be always V-ing. • by herself. • have lived for. • How about V-ing?""")

cues = (
 cu("Nam / so / strong / he / can / carry / two heavy bags.", "Nam is so strong that he can carry two heavy bags || Nam is so strong he can carry two heavy bags", "so + adj + that.", "is so strong that.", "Nam khỏe đến mức mang được hai túi nặng."),
 cu("Tam / used / swim / faster / he / do / now.", "Tam used to swim faster than he does now", "used to + V; so sánh hơn của trạng từ.", "used to swim faster than he does.", "Trước đây Tâm bơi nhanh hơn bây giờ."),
 cu("When / you / last / ride / a bicycle?", "When did you last ride a bicycle?", "Hỏi lần cuối trong quá khứ: When did … last V?", "did you last ride.", "Lần cuối bạn đi xe đạp là khi nào?"),
 cu("My grandmother / be / a nurse / before / she / retire.", "My grandmother was a nurse before she retired || My grandmother had been a nurse before she retired", "Hai việc trong quá khứ với before.", "was … before she retired.", "Bà tôi là y tá trước khi về hưu."),
 cu("Would / you / like / come / my house / tea / this afternoon?", "Would you like to come to my house for tea this afternoon?", "Would you like + to V; for tea.", "to come to … for tea.", "Chiều nay bạn đến nhà mình uống trà nhé?"),
 """• so strong that. • used to V. • When did you last V? • before + quá khứ đơn. • Would you like to V?""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
