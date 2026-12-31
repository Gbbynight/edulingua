from kit8 import *

mcq = (
 mc(G, "They won't come home until they ___ everything in the museum.", "have seen|will see|saw|seeing", "until + hiện tại (hoàn thành).", "Không dùng will sau until.", ("Không dùng will.", "Sai thì.", "Thiếu động từ chính."), "Họ sẽ không về cho đến khi xem hết bảo tàng."),
 mc(G, "The letter won't arrive in time unless it ___ by air.", "is sent|sends|will be sent|sent", "unless + hiện tại; bị động.", "unless it is sent.", ("Chủ động.", "Không dùng will.", "Thiếu is."), "Thư sẽ không đến kịp trừ khi gửi máy bay."),
 mc(V, "The ___ glass was still lying on the kitchen floor.", "broken|breaking|broke|breakable", "broken: bị vỡ.", "kính đã vỡ → broken.", ("Đang vỡ.", "V2.", "breakable: dễ vỡ."), "Mảnh kính vỡ vẫn nằm trên sàn bếp."),
 mc(G, "My little sister loves to watch the leaves ___ from the trees.", "fall|to fall|fell|fallen", "watch sb/sth V.", "watch the leaves fall.", ("Không có to.", "Cần nguyên thể.", "Cần nguyên thể."), "Em gái tôi thích ngắm lá rụng."),
 mc(V, "I couldn't put the book down. It was so ___!", "readable|reader|read|unread", "readable: dễ đọc, cuốn hút.", "so + tính từ.", ("reader: người đọc.", "Động từ.", "unread: chưa đọc."), "Tôi không đặt sách xuống được. Cuốn hút quá!"),
 mc(G, "Most of the people ___ to the dinner were old friends.", "invited|inviting|were invited|invite", "Rút gọn bị động: V3.", "people (who were) invited.", ("Chủ động.", "Thiếu who.", "Thiếu who, sai nghĩa."), "Phần lớn khách mời bữa tối là bạn cũ."),
 mc(G, "It doesn't matter ___ you go: people are friendly everywhere here.", "where|which|that|who", "It doesn't matter where.", "everywhere → where.", ("which + N.", "Thiếu nghĩa nơi chốn.", "Chỉ người."), "Bạn đi đâu cũng vậy: ở đây nơi nào người ta cũng thân thiện."),
 mc(G, "What ___ the children doing when you got home last night?", "were|are|did|have", "Quá khứ tiếp diễn.", "were the children doing.", ("Sai thì.", "did + V.", "Sai cấu trúc."), "Tối qua lúc bạn về bọn trẻ đang làm gì?"),
 mc(G, "Winter in the north is much ___ than in the south.", "colder|cold|coldest|more colder", "much + so sánh hơn.", "much colder than.", ("Cần so sánh hơn.", "So sánh nhất.", "Thừa more."), "Mùa đông miền Bắc lạnh hơn miền Nam nhiều."),
 mc(C, "“What's the weather like in your village in spring?” – “___”", "It's warm and rather wet.|I like it very much.|It's in the north.|Yes, it is.", "What's … like? → mô tả.", "Mô tả thời tiết.", ("Trả lời Do you like.", "Trả lời Where.", "Trả lời Yes/No."), "“Mùa xuân ở làng bạn thời tiết thế nào?” – “Ấm và hơi ẩm.”"),
 """• until + hiện tại. • unless + bị động. • broken. • watch sth V. • readable. • V3 rút gọn. • It doesn't matter where. • were doing. • much colder. • What's … like?""")

verbs = (
 vb("Don't worry about the taxi. We ___ (wait) for you at the gate when you get back tomorrow.", "will be waiting || 'll be waiting || will wait || 'll wait", "Hành động đang diễn ra ở tương lai.", "will be waiting.", "Đừng lo taxi. Mai bạn về, chúng mình sẽ đợi ở cổng."),
 vb("When we passed the hall last night, the pupils ___ (sing) a Christmas song.", "were singing", "Đang diễn ra khi hành động khác xen vào.", "were singing.", "Tối qua khi đi ngang hội trường, học sinh đang hát bài Giáng sinh."),
 vb("I really enjoyed ___ (listen) to her stories about the war.", "listening", "enjoy + V-ing.", "enjoyed listening.", "Tôi rất thích nghe bà kể chuyện chiến tranh."),
 vb("He walked away without ___ (look) back.", "looking", "without + V-ing.", "without looking.", "Anh ấy bỏ đi không ngoảnh lại."),
 vb("Linh ___ (just / buy) a new bicycle, so she doesn't take the bus any more.", "has just bought || 's just bought", "just → hiện tại hoàn thành.", "has just bought.", "Linh vừa mua xe đạp mới nên không đi xe buýt nữa."),
 """• will be waiting. • were singing. • enjoy V-ing. • without V-ing. • has just bought.""")

wfs = (
 fw("Dan felt ___ after he had failed the test for the third time. (HOPE)", "hopeless", "hope → hopeless: tuyệt vọng.", "felt + tính từ, nghĩa xấu.", "Đan thấy tuyệt vọng sau khi trượt lần thứ ba.", ["hopeless|ˈhəʊpləs|tuyệt vọng"]),
 fw("The forecast says it will be ___ in the north, with no clouds at all. (SUN)", "sunny", "sun → sunny: có nắng.", "it will be + tính từ.", "Dự báo miền Bắc trời nắng, không một gợn mây.", ["sunny|ˈsʌni|có nắng"]),
 fw("She was very ___ of the work that she had done. (PRIDE)", "proud", "pride → proud: tự hào.", "be proud of.", "Cô ấy rất tự hào về việc mình đã làm.", ["proud|praʊd|tự hào"]),
 fw("He cycled ___ and ran into a wall. (CARE)", "carelessly", "care → carelessly: bất cẩn.", "cycled + trạng từ, hậu quả xấu.", "Cậu ấy đạp xe ẩu và đâm vào tường.", ["run into|rʌn ˈɪntə|đâm vào"]),
 fw("What time do you ___ start work in the morning? (USUAL)", "usually", "usual → usually: thường.", "Trạng từ tần suất trước động từ.", "Buổi sáng bạn thường bắt đầu làm lúc mấy giờ?", ["usually|ˈjuːʒuəli|thường"]),
 """• hopeless. • sunny. • proud of. • carelessly. • usually.""")

errors = (
 fix("Autumn is the [more] beautiful season of the year.", "most", "the most + adj.", "more → most.", "Mùa thu là mùa đẹp nhất trong năm."),
 fix("People are happier in summer, and they [talks] to each other in the street.", "talk", "they + V nguyên.", "talks → talk.", "Mùa hè mọi người vui hơn và trò chuyện với nhau ngoài phố."),
 fix("We can [do] a snowman when there is enough snow.", "make|build", "make a snowman.", "do → make.", "Khi đủ tuyết ta có thể đắp người tuyết."),
 fix("My little brother doesn't like winter [because of] it is too cold to play outside.", "because|as|since", "because + mệnh đề.", "because of → because.", "Em trai tôi không thích mùa đông vì quá lạnh để chơi ngoài trời."),
 fix("This little machine has the [able] to clean itself.", "ability", "the + danh từ.", "able → ability.", "Chiếc máy nhỏ này có khả năng tự làm sạch."),
 """• the most. • they talk. • make a snowman. • because + mệnh đề. • ability.""")

preps = (
 pp("School finishes ___ the end of May.", "at", "at the end of.", "at the end of May.", "Trường nghỉ vào cuối tháng Năm."),
 pp("The leaves change ___ green to red in October.", "from", "change from … to.", "from green to red.", "Lá đổi từ xanh sang đỏ vào tháng Mười."),
 pp("We always go to my grandparents' house ___ Christmas Eve.", "on", "on + ngày cụ thể.", "on Christmas Eve.", "Đêm Giáng sinh nhà tôi luôn đến nhà ông bà."),
 pp("My brother was born ___ midnight in the middle of a storm.", "at", "at midnight.", "at midnight.", "Em trai tôi sinh lúc nửa đêm giữa cơn bão."),
 pp("Do you have a pen ___ you? I need to write down her number.", "on|with", "on/with sb: mang theo người.", "a pen on you.", "Bạn có mang bút không? Mình cần ghi số của bạn ấy."),
 """• at the end of. • from … to. • on Christmas Eve. • at midnight. • a pen on you.""")

cl = ("""Have you ever wondered why the sea is salty but rivers are not? In fact, rivers {1} a little salt, too, but so little that we cannot taste it.

When it rains, the water runs over rocks and takes tiny amounts of salt out of {2}. Streams carry this salt to rivers, and rivers carry it to the sea. There the sun warms the water, and some of it goes up into the air and becomes clouds. The salt can't fly, {3} it stays behind. This has been going on for a very long time. If you took all the salt out of the oceans and spread it {4} the land, it would be about as high as a building with forty floors.

Some lakes work in the same way. The Dead Sea has no way out, and in the heat its water disappears quickly. It is almost ten times saltier than the ocean. Nothing bigger than a very small living thing can live there, but you can lie on the water and read a newspaper {5} swimming.""", [
 ("contain|have|carry|hold", "contain: chứa.", "rivers contain a little salt."),
 ("them", "them = rocks.", "out of them."),
 ("so", "so: nên.", "Kết quả → so."),
 ("over|on|across", "spread over the land.", "spread it over."),
 ("without", "without V-ing: mà không.", "without swimming."),
], """• contain. • them. • so. • over. • without V-ing.""",
"""Bạn có bao giờ tự hỏi vì sao biển mặn mà sông thì không? Thật ra sông cũng {1} chứa chút muối, nhưng ít đến mức ta không nếm thấy.

Khi mưa, nước chảy qua đá và lấy đi một lượng muối rất nhỏ {2} từ chúng. Suối mang muối ra sông, sông mang ra biển. Ở đó mặt trời làm ấm nước, một phần bay lên không khí thành mây. Muối không biết bay {3} nên ở lại. Chuyện này diễn ra từ rất lâu rồi. Nếu lấy hết muối trong đại dương rải {4} lên đất liền, lớp muối sẽ cao bằng tòa nhà bốn mươi tầng.

Vài hồ cũng vậy. Biển Chết không có lối thoát, và trời nóng làm nước bốc hơi nhanh. Nó mặn gần gấp mười đại dương. Không gì to hơn những sinh vật cực nhỏ sống được ở đó, nhưng bạn có thể nằm trên mặt nước đọc báo {5} mà không cần bơi.""")

reading = ("""Edinburgh of the Seven Seas is probably the loneliest village in the world. It lies on Tristan da Cunha, a round island with a volcano in the middle of the South Atlantic. The nearest neighbours are more than two thousand kilometres away. There is no airport. A ship comes from Cape Town about nine times a year, and the journey takes a week if the sea is calm.

Fewer than two hundred and fifty people live there, and they share only a handful of family names. Everyone has some potato fields and a few sheep, and nobody may own more sheep than the rules allow, so that no one becomes much richer than the others. When a new house is built, the whole village helps. There is one school, one shop, one café and one policeman. He has a cell, but in most years he doesn't need it.

In 1961 the volcano woke up, and all the islanders were taken to England. They were given houses, jobs and televisions. The newspapers thought that they would never want to go back. But the people found the city noisy and unfriendly. They locked their doors for the first time in their lives. About a year later there was a vote: 148 wanted to go home, and 5 wanted to stay.

If you wish to visit, you must write to the Island Council and explain why. You should bring books and a warm coat. And you should tell them exactly when you plan to leave, although only the weather really decides that.""", [
 ask("How can you get to Tristan da Cunha?", "By ship|By plane|By train|On foot", "Đọc đoạn 1.", "There is no airport. A ship comes from Cape Town.", ("Không có sân bay.", "Bài không nói vậy.", "Bài không nói vậy."), "Đến Tristan da Cunha bằng gì? – Tàu biển."),
 ask("Why is there a limit on the number of sheep?", "To keep people equal|To protect the potatoes|Because sheep are dangerous|Because the ship is small", "Đọc đoạn 2.", "so that no one becomes much richer than the others.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao giới hạn số cừu? – Để mọi người ngang nhau."),
 ask("What does the text suggest about crime on the island?", "There is hardly any.|It is a serious problem.|The policeman is never there.|The cell is always full.", "Suy luận.", "He has a cell, but in most years he doesn't need it.", ("Trái ý.", "Bài không nói vậy.", "Trái ý."), "Tội phạm trên đảo thế nào? – Hầu như không có."),
 ask("What did the islanders choose in the vote?", "Most of them wanted to go back.|Most of them wanted to stay.|They moved to Cape Town.|They built a new city.", "Đọc đoạn 3.", "148 wanted to go home, and 5 wanted to stay.", ("Chỉ 5 người.", "Bài không nói vậy.", "Bài không nói vậy."), "Họ chọn gì trong cuộc bỏ phiếu? – Phần lớn muốn về."),
 ask("What does the last sentence tell visitors?", "They may have to wait for good weather.|They can leave at any time.|They must never leave.|They should bring an umbrella.", "Hiểu câu cuối.", "only the weather really decides that.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu cuối cho biết gì? – Có thể phải đợi thời tiết tốt."),
], """Hòn đảo xa nhất thế giới: đời sống, lịch sử, suy luận.""",
"""Edinburgh of the Seven Seas có lẽ là ngôi làng cô đơn nhất thế giới. Nó nằm trên Tristan da Cunha, hòn đảo tròn có núi lửa giữa Nam Đại Tây Dương. Hàng xóm gần nhất cách hơn hai nghìn ki-lô-mét. Không có sân bay. Mỗi năm khoảng chín chuyến tàu từ Cape Town, đi mất một tuần nếu biển lặng.

Chưa đến hai trăm năm mươi người sống ở đó, chung vài họ. Ai cũng có ruộng khoai và vài con cừu, và không ai được nuôi nhiều hơn quy định, để không người nào giàu hơn hẳn. Khi xây nhà mới, cả làng cùng giúp. Có một trường, một cửa hàng, một quán cà phê và một cảnh sát. Ông có buồng giam, nhưng phần lớn các năm chẳng cần đến.

Năm 1961 núi lửa thức giấc, mọi người dân được đưa sang Anh. Họ được cấp nhà, việc làm và ti vi. Báo chí nghĩ họ sẽ không bao giờ muốn về. Nhưng họ thấy thành phố ồn ào, lạnh nhạt. Lần đầu trong đời họ phải khóa cửa. Khoảng một năm sau có cuộc bỏ phiếu: 148 người muốn về, 5 người muốn ở lại.

Muốn đến thăm, bạn phải viết cho Hội đồng đảo giải thích lí do. Nên mang sách và áo ấm. Và nên báo chính xác ngày bạn định rời đi, dù thật ra chỉ thời tiết mới quyết định.""")

rws = (
 rw("Summer is hotter than spring.", "Spring is not", "{as|so} hot as summer", "not as … as.", "hotter than → not as hot as.", "Mùa xuân không nóng bằng mùa hè."),
 rw("Mai looks after the baby carefully.", "Mai takes", "good care of the baby || care of the baby carefully || careful care of the baby", "take care of.", "look after → take care of.", "Mai chăm em bé cẩn thận."),
 rw("“Did you see my brother yesterday?” she asked me.", "She asked me", "{if|whether} I had seen her brother the {day before|previous day} || {if|whether} I saw her brother the {day before|previous day}", "Câu hỏi gián tiếp Yes/No.", "yesterday → the day before.", "Cô ấy hỏi hôm trước tôi có gặp anh trai cô ấy không."),
 rw("They cancelled all the flights because of the fog.", "All the flights", "were {cancelled|canceled} because of the fog", "Bị động quá khứ.", "cancelled → were cancelled.", "Mọi chuyến bay bị hủy vì sương mù."),
 rw("It's three months since he had his hair cut.", "He hasn't", "had his hair cut for three months", "hasn't had sth V3 for.", "It's … since → hasn't … for.", "Ba tháng nay anh ấy chưa cắt tóc."),
 """• not as … as. • take care of. • asked if. • were cancelled. • hasn't had … for.""")

cues = (
 cu("In spring / the days / get / longer / and / the nights / shorter.", "In spring, the days get longer, and the nights get shorter || In spring, the days get longer, and the nights shorter || In spring, the days are getting longer, and the nights are getting shorter || In spring, the days are getting longer, and the nights shorter", "get + so sánh hơn.", "get longer … shorter.", "Mùa xuân ngày dài ra, đêm ngắn lại."),
 cu("Which season / you / like / best / and / why?", "Which season do you like best and why || Which season do you like {the |}best, and why", "Which + N + do you like best.", "do you like best.", "Bạn thích mùa nào nhất và vì sao?"),
 cu("The sea / be / too rough / the ship / leave / yesterday.", "The sea was too rough for the ship to leave yesterday", "too + adj + for + to V.", "too rough for the ship to leave.", "Hôm qua biển động quá tàu không rời bến được."),
 cu("People / this island / never / lock / their doors / at night.", "People on this island never lock their doors at night", "on an island; hiện tại đơn.", "on this island never lock.", "Người trên đảo này không bao giờ khóa cửa ban đêm."),
 cu("Wherever / she / go, / her dog / follow / her.", "Wherever she goes, her dog follows her || Wherever she went, her dog followed her", "Wherever: bất cứ nơi đâu.", "Wherever she goes … follows.", "Cô ấy đi đâu con chó cũng theo."),
 """• get + so sánh hơn. • Which … best. • too … for … to. • on an island. • Wherever.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
