from kit9 import *

mcq = ([
 mc(G, "___ careful Hung is with money, he never has any left at the end of the month.", "However|Whatever|Although|Despite", "However + tính từ + S + V: dù … đến đâu.", "careful là tính từ đứng ngay sau → However.", ("Whatever + danh từ.", "Although + S + V, không đưa tính từ lên ngay sau.", "Despite + danh từ/V-ing."), "Dù Hùng cẩn thận chuyện tiền nong đến đâu, cuối tháng cậu ấy cũng chẳng còn đồng nào."),
 mc(G, "It ___ Mr Phuc that you saw at the station. He's still in Hue.", "can't have been|mustn't have been|shouldn't have been|needn't have been", "can't have + V3: chắc chắn đã không.", "Ông vẫn ở Huế → can't have been.", ("Suy luận phủ định dùng can't, không dùng mustn't.", "shouldn't have: đáng lẽ không nên.", "needn't have: đáng lẽ không cần."), "Người bạn thấy ở ga không thể là ông Phúc được. Ông ấy vẫn ở Huế."),
 mc(G, "I'll get the garage ___ the brakes before our long drive.", "to check|check|checking|checked", "get + người + to V: nhờ ai làm gì (have + người + V).", "get the garage to check.", ("have somebody check, nhưng get somebody to check.", "Không dùng get somebody checking theo nghĩa nhờ làm.", "V3 dùng khi tân ngữ là vật được sửa."), "Tôi sẽ nhờ gara kiểm tra phanh trước chuyến đi dài."),
 mc(G, "Scientists found a kind of frog ___ on a single mountain.", "living only|lives only|only lived|which only living", "Rút gọn mệnh đề quan hệ chủ động: V-ing.", "a frog which lives only → living only.", ("Câu đã có động từ chính found.", "V3 mang nghĩa bị động, sai.", "Thiếu động từ be sau which."), "Các nhà khoa học tìm thấy một loài ếch chỉ sống trên một ngọn núi duy nhất."),
 mc(G, "The more you talk to people from other countries, the ___ shy you will feel.", "less|least|fewer|little", "The more …, the less + tính từ: càng … càng ít ….", "Tính từ shy → less shy.", ("So sánh nhất không dùng trong cấu trúc này.", "fewer + danh từ đếm được số nhiều.", "little không phải dạng so sánh hơn."), "Càng trò chuyện với người nước ngoài, bạn càng bớt ngại."),
 mc(G, "He talked as if he ___ the owner of the hotel, but he was only a guest.", "were|is|has been|would be", "as if + quá khứ (were): giả định trái thực tế.", "Thật ra chỉ là khách → were.", ("Hiện tại đơn dùng khi điều đó có thể đúng.", "Sai thì, không diễn tả giả định.", "Sau as if không dùng would be cho trạng thái giả định này."), "Ông ta nói như thể mình là chủ khách sạn, nhưng ông chỉ là khách."),
 mc(V, "My parents give me a small monthly ___, and I have to buy my own pens and books with it.", "allowance|salary|wage|fee", "allowance: tiền tiêu vặt, tiền trợ cấp.", "Bố mẹ cho hằng tháng → allowance.", ("salary: lương tháng.", "wage: tiền công.", "fee: lệ phí."), "Bố mẹ cho tôi một khoản tiêu vặt nhỏ hằng tháng, và tôi phải tự mua bút, sách bằng khoản đó.", ["allowance|əˈlaʊəns|tiền tiêu vặt"]),
 mc(V, "It wasn't an accident. He broke the window ___.", "on purpose|by accident|in fact|by chance", "on purpose: cố ý.", "Không phải tai nạn → cố ý.", ("by accident: vô tình.", "in fact: thực ra.", "by chance: tình cờ."), "Đó không phải là tai nạn. Cậu ta cố ý làm vỡ cửa sổ."),
 mc(V, "The hotel ___ us an extra ten dollars for breakfast.", "charged|cost|paid|spent", "charge somebody + tiền + for: tính tiền ai.", "Khách sạn tính thêm tiền → charged.", ("cost: chủ ngữ là món đồ, dịch vụ.", "pay: người mua trả.", "spend: người tiêu tiền."), "Khách sạn tính thêm của chúng tôi mười đô-la tiền ăn sáng."),
 mc(V, "Medicine has made great ___ in the last fifty years.", "advances|advantages|increases|movements", "make advances: có những bước tiến.", "Kết hợp từ → advances.", ("advantage: lợi thế.", "Không nói make increases theo nghĩa tiến bộ.", "movement: sự chuyển động, phong trào."), "Y học đã có những bước tiến lớn trong năm mươi năm qua."),
 mc(V, "I'm not here to make a ___ about the food; I just want to thank the cook.", "complaint|dislike|trouble|sorrow", "make a complaint about: phàn nàn về.", "Kết hợp từ → complaint.", ("Không nói make a dislike.", "trouble không đếm được, không nói make a trouble.", "sorrow: nỗi buồn."), "Tôi không tới đây để phàn nàn về món ăn; tôi chỉ muốn cảm ơn đầu bếp."),
 mc(C, "“Shall I carry that bag for you?” – “___ It's very light.”", "No, I can manage, thanks.|Yes, you shall.|I'd love to.|Never mind, I'm sorry.", "Từ chối lịch sự lời đề nghị giúp: I can manage, thanks.", "Túi rất nhẹ → không cần giúp.", ("Không đáp lời đề nghị bằng Yes, you shall.", "Đáp lời rủ, mời.", "Không ai xin lỗi trong tình huống này."), "“Để mình xách túi giúp bạn nhé?” – “Thôi, mình xách được, cảm ơn bạn. Nó nhẹ lắm.”"),
], """• However + adj + S + V. • can't have been. • get somebody to V. • V-ing rút gọn mệnh đề quan hệ. • The more …, the less + adj. • as if + were. • allowance; on purpose; charge; make advances; make a complaint.""")

wfs = ([
 fw("The ship disappeared ___ one calm night, and nobody has ever found it. (MYSTERY)", "mysteriously", "mystery → mysterious → mysteriously: một cách bí ẩn.", "Bổ nghĩa cho disappeared → trạng từ.", "Con tàu biến mất một cách bí ẩn vào một đêm lặng gió, và chưa ai tìm thấy nó.", ["mysteriously|mɪˈstɪəriəsli|một cách bí ẩn"]),
 fw("Few people understood the ___ of her discovery at the time. (SIGNIFY)", "significance", "signify → significant → significance: tầm quan trọng.", "Giữa the và of cần danh từ → significance.", "Vào thời đó ít người hiểu được tầm quan trọng của phát hiện ấy.", ["significance|sɪɡˈnɪfɪkəns|tầm quan trọng"]),
 fw("I ___ asked the boys to be quiet, but they went on shouting. (REPEAT)", "repeatedly", "repeat → repeated → repeatedly: nhiều lần.", "Bổ nghĩa cho asked → trạng từ.", "Tôi nhắc đi nhắc lại bọn con trai giữ trật tự, nhưng chúng vẫn la hét.", ["repeatedly|rɪˈpiːtɪdli|nhiều lần"]),
 fw("The ___ of the last train left two hundred people at the station all night. (CANCEL)", "cancellation|cancelation", "cancel → cancellation: sự hủy bỏ.", "Giữa the và of cần danh từ → cancellation.", "Việc hủy chuyến tàu cuối khiến hai trăm người phải ở ga suốt đêm.", ["cancellation|ˌkænsəˈleɪʃn|sự hủy bỏ"]),
 fw("The head teacher called the work ___ and asked the builders to do it again. (SATISFY)", "unsatisfactory", "satisfy → satisfactory → unsatisfactory: không đạt yêu cầu.", "Phải làm lại → unsatisfactory.", "Thầy hiệu trưởng đánh giá công trình không đạt yêu cầu và bắt thợ làm lại.", ["unsatisfactory|ˌʌnˌsætɪsˈfæktəri|không đạt yêu cầu"]),
 fw("We had a small ___ about the colour of the walls, but we are friends again now. (AGREE)", "disagreement", "agree → disagree → disagreement: sự bất đồng.", "Sau a small cần danh từ; giờ làm lành → bất đồng.", "Chúng tôi có chút bất đồng về màu tường, nhưng giờ đã làm lành.", ["disagreement|ˌdɪsəˈɡriːmənt|sự bất đồng"]),
 fw("My uncle is very ___; he can make friends with anybody in five minutes. (SOCIAL)", "sociable", "social → sociable: hòa đồng, dễ gần.", "Dễ kết bạn → sociable (khác social: thuộc xã hội).", "Chú tôi rất hòa đồng; chú có thể kết bạn với bất cứ ai trong năm phút.", ["sociable|ˈsəʊʃəbl|hòa đồng"]),
 fw("Walking home alone in the storm was a ___ experience for the little girl. (FRIGHT)", "frightening|frightful", "fright → frighten → frightening: đáng sợ.", "Bổ nghĩa cho experience (gây sợ) → đuôi -ing.", "Một mình đi bộ về nhà trong cơn bão là một trải nghiệm đáng sợ với cô bé.", ["frightening|ˈfraɪtnɪŋ|đáng sợ"]),
], """• Trạng từ: mysteriously, repeatedly. • Danh từ: significance, cancellation, disagreement. • Tính từ: unsatisfactory, sociable, frightening (gây sợ) khác frightened (cảm thấy sợ).""")

errors = ([
 fix("My little brother [resembles to] our grandfather.", "resembles", "resemble + O: giống (không có to).", "resemble là ngoại động từ → bỏ to.", "Em trai tôi giống ông."),
 fix("Cooking is based on the same ideas as physics and [chemist].", "chemistry", "Cấu trúc song song: tên môn học.", "physics and chemistry (chemist: nhà hóa học).", "Nấu ăn dựa trên những nguyên lí giống như vật lí và hóa học."),
 fix("I hurt my knee while [played] volleyball on the beach.", "playing|I was playing|I played", "while + V-ing khi cùng chủ ngữ.", "while (I was) playing.", "Tôi bị đau đầu gối khi chơi bóng chuyền trên bãi biển."),
 fix("We gave up our search because we had [a wrong information].", "wrong information|the wrong information|some wrong information|a piece of wrong information|a wrong piece of information|incorrect information", "information không đếm được, không dùng a.", "→ wrong information.", "Chúng tôi ngừng tìm kiếm vì có thông tin sai."),
 fix("A team [consists] of five players will clean each classroom.", "consisting|which consists|that consists", "Rút gọn mệnh đề quan hệ: which consists of → consisting of.", "Động từ chính là will clean → consisting.", "Mỗi đội gồm năm người sẽ dọn một phòng học."),
], """• resemble + O. • Cấu trúc song song: physics and chemistry. • while V-ing. • information không đếm được. • consisting of.""")

preps = ([
 pp("Mum always gets anxious ___ our exam results.", "about|over", "anxious about: lo lắng về.", "anxious đi với about.", "Mẹ luôn lo lắng về kết quả thi của chúng tôi."),
 pp("Riding a motorbike without a helmet is ___ the law.", "against", "against the law: trái luật.", "Cụm cố định → against.", "Đi xe máy không đội mũ bảo hiểm là trái luật."),
 pp("You should be ashamed ___ yourself for laughing at that old man!", "of", "ashamed of: xấu hổ về.", "ashamed đi với of.", "Con phải thấy xấu hổ vì đã cười nhạo ông cụ đó!"),
 pp("The two friends met again quite ___ chance, in a bookshop in Da Nang.", "by", "by chance: tình cờ.", "Cụm cố định → by.", "Hai người bạn tình cờ gặp lại nhau trong một hiệu sách ở Đà Nẵng."),
 pp("The bus was full, so we had to wait ___ the next one.", "for", "wait for: chờ.", "wait đi với for.", "Xe buýt chật kín nên chúng tôi phải chờ chuyến sau."),
], """• anxious about; against the law; ashamed of; by chance; wait for.""")

cl = ("Đọc bài về loài chó và khả năng hiểu con người, rồi chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Dog owners often say that their pet knows how they feel. Scientists used to smile {1} this idea, but they are not smiling any more. In one study, dogs were shown two pictures of the same person, one happy and one angry. At the same time they {2} a voice. When the voice was angry, most of the dogs looked longer at the angry face. They were able to {3} the sound with the picture.

Dogs also understand pointing. If you hide some food under one of two cups and point to it, a dog will {4} go to the right one. Even chimpanzees, {5} are much closer to us, find this hard. The reason is probably that dogs have lived {6} people for more than fifteen thousand years.

But we should not misunderstand them. A dog that looks "guilty" beside a broken vase may not feel sorry at all. In one experiment, dogs looked just as guilty when they {7} nothing wrong, as long as their owners were cross. What we see is not guilt; it is simply fear {8} our angry voice.""",
[
 ("at|to|on|in", "smile at: mỉm cười, cười.", "smile đi với at.", ("Không nói smile to an idea.", "smile on: (vận may) mỉm cười với.", "Không nói smile in this idea.")),
 ("heard|listened|sounded|spoke", "hear + O: nghe thấy.", "They heard a voice.", ("listen cần to.", "sound: nghe có vẻ.", "Chó không nói.")),
 ("match|fit|suit|agree", "match A with B: ghép A với B.", "Ghép âm thanh với bức hình → match.", ("fit: vừa (kích cỡ).", "suit: hợp (với ai).", "agree with: đồng ý với; không có tân ngữ the sound.")),
 ("usually|hardly|never|rarely", "Trạng từ chỉ tần suất: usually.", "Câu sau: tinh tinh thấy khó, vậy chó thường làm được → usually.", ("hardly: hầu như không, ngược nghĩa.", "never: ngược nghĩa.", "rarely: ngược nghĩa.")),
 ("which|that|whose|what", "Mệnh đề quan hệ không xác định: , which.", "chimpanzees, which are much closer to us, ….", ("that không dùng sau dấu phẩy.", "whose cần danh từ theo sau.", "what không thay cho danh từ đứng trước.")),
 ("alongside|across|against|beyond", "live alongside: sống cạnh, sống cùng.", "Chó sống cùng con người → alongside.", ("across: ngang qua.", "against: chống lại.", "beyond: bên kia, vượt quá.")),
 ("had done|have done|do|will do", "Quá khứ hoàn thành: việc xảy ra trước một việc quá khứ.", "looked guilty when they had done nothing wrong.", ("Hiện tại hoàn thành không đi với looked.", "Sai thì.", "Sai thì: câu kể ở quá khứ.")),
 ("of|from|about|with", "fear of: nỗi sợ.", "fear đi với of.", ("Không nói fear from.", "Không nói fear about một giọng nói.", "Không nói fear with.")),
],
"""• smile at; hear khác listen to; match A with B; , which; alongside: cùng với; quá khứ hoàn thành; fear of.""",
"""Người nuôi chó thường nói thú cưng của họ biết họ đang cảm thấy thế nào. {1}Các nhà khoa học từng mỉm cười trước ý nghĩ này, nhưng giờ họ không cười nữa. Trong một nghiên cứu, người ta cho chó xem hai bức ảnh của cùng một người, một bức vui, một bức giận. {2}Cùng lúc đó, chúng nghe thấy một giọng nói. Khi giọng nói giận dữ, hầu hết chó nhìn khuôn mặt giận dữ lâu hơn. {3}Chúng có thể ghép âm thanh với bức hình.

Chó cũng hiểu hành động chỉ tay. {4}Nếu bạn giấu thức ăn dưới một trong hai chiếc cốc rồi chỉ vào đó, con chó thường sẽ tới đúng chiếc cốc. {5}Ngay cả tinh tinh, loài gần với chúng ta hơn nhiều, cũng thấy việc này khó. {6}Lí do có lẽ là chó đã sống cùng con người hơn mười lăm nghìn năm.

Nhưng chúng ta không nên hiểu lầm chúng. Một con chó trông "có lỗi" bên cạnh lọ hoa vỡ có thể chẳng hề hối hận. {7}Trong một thí nghiệm, những con chó trông cũng có lỗi y như vậy khi chúng chẳng làm gì sai, miễn là chủ của chúng đang bực. {8}Điều ta thấy không phải là cảm giác tội lỗi; đó đơn giản là nỗi sợ trước giọng nói giận dữ của chúng ta.""")

reading = ("Đọc bài về loài lạc đà và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Ask people what a camel keeps in its hump, and many will answer "water". It is a good story, but it is wrong. The hump is a store of fat. When there is nothing to eat, the camel slowly uses this fat, and the hump becomes soft and leans to one side.

How, then, can the animal walk for a week or more without a drink? It is extremely good at not wasting water. Its nose catches most of the water in the air that it breathes out. Its body can become several degrees warmer during the day before it begins to sweat, and at night it cools down again. A person who lost a quarter of the water in their body would die; a camel can do so and still walk. When it finally reaches a well, it can drink a hundred litres in about ten minutes.

The rest of its body fits the desert just as well. Two rows of long eyelashes keep sand out of its eyes, and it can close its nose completely in a storm. Its wide, soft feet do not sink. Even its habit of keeping its legs folded under its body when it rests has a purpose, since less of its skin touches the burning ground.

For thousands of years, people in dry lands have depended on camels for transport, milk and wool. Lorries have taken over most of the carrying, but not all of the work. In parts of Kenya, camels bring books to children in villages that no road can reach. A lorry may be faster, but it still needs a road.""",
[
 ask("What does the hump of a camel contain?", "Fat|Water|Milk|Sand", "Tìm ý: The hump is a store of fat.", "Bài khẳng định chứa nước là sai, bướu dự trữ mỡ.", ("“It is a good story, but it is wrong.”", "Bài nhắc tới sữa ở đoạn cuối, không phải trong bướu.", "Cát chỉ được nhắc tới khi nói về mắt."), "Bướu lạc đà chứa gì? – Mỡ."),
 ask("Which is NOT mentioned as a way of saving water?", "Sleeping during the day|Letting the body get warmer before sweating|Catching water in the nose|Cooling down at night", "Câu hỏi NOT: loại các ý có trong đoạn 2.", "Bài không nói lạc đà ngủ ban ngày.", ("Có: “several degrees warmer … before it begins to sweat”.", "Có: “Its nose catches most of the water”.", "Có: “at night it cools down again”."), "Cách tiết kiệm nước nào KHÔNG được nhắc tới? – Ngủ ban ngày."),
 ask("What does the writer say about losing a quarter of the body's water?", "A camel can survive it, but a person cannot.|Neither people nor camels can survive it.|It takes only ten minutes.|It happens to camels every night.", "Tìm ý: A person … would die; a camel can do so and still walk.", "Người chết, lạc đà vẫn đi được.", ("Lạc đà vẫn sống được.", "Mười phút là thời gian uống một trăm lít nước.", "Bài không nói việc này xảy ra hằng đêm."), "Tác giả nói gì về việc mất một phần tư lượng nước trong cơ thể? – Lạc đà sống sót được, còn người thì không."),
 ask("Why does a camel fold its legs when it rests?", "To keep more of its skin off the hot ground|To hide from sandstorms|To protect its soft feet from animals|To make its hump smaller", "Tìm ý: since less of its skin touches the burning ground.", "Ít da chạm đất nóng hơn.", ("Khi có bão cát, nó khép mũi lại.", "Bài không nói tới việc bị con vật khác tấn công.", "Bướu nhỏ đi do dùng hết mỡ."), "Vì sao lạc đà gập chân khi nghỉ? – Để da ít chạm đất nóng hơn."),
 ask("Why are camels used to carry books in Kenya?", "Lorries cannot get to some villages.|Camels are faster than lorries.|Lorries are not allowed to carry books.|Children there are afraid of lorries.", "Tìm ý: villages that no road can reach.", "Không có đường → xe tải không tới được.", ("“A lorry may be faster.”", "Bài không nói tới luật cấm.", "Bài không nói trẻ em sợ xe tải."), "Vì sao người ta dùng lạc đà chở sách ở Kenya? – Xe tải không tới được một số ngôi làng."),
], """• hump: bướu. • sweat: đổ mồ hôi. • eyelash: lông mi. • sink: lún. • depend on: dựa vào.
Mẹo làm bài: với câu hỏi NOT, tìm từng phương án trong bài và loại dần; phương án không có trong bài là đáp án.""",
"""Hãy hỏi mọi người xem lạc đà chứa gì trong bướu, và nhiều người sẽ trả lời "nước". Đó là một câu chuyện hay, nhưng sai. Bướu là kho dự trữ mỡ. Khi không có gì ăn, lạc đà dùng dần số mỡ này, và cái bướu mềm đi rồi ngả sang một bên.

Vậy làm sao con vật có thể đi một tuần hoặc hơn mà không uống nước? Nó cực kì giỏi trong việc không lãng phí nước. Mũi nó giữ lại phần lớn hơi nước trong không khí thở ra. Ban ngày cơ thể nó có thể nóng thêm vài độ rồi mới bắt đầu đổ mồ hôi, và ban đêm lại mát xuống. Một người mất một phần tư lượng nước trong cơ thể sẽ chết; lạc đà mất chừng ấy mà vẫn đi được. Khi cuối cùng tới được một cái giếng, nó có thể uống một trăm lít nước trong khoảng mười phút.

Phần còn lại của cơ thể nó cũng hợp với sa mạc như vậy. Hai hàng lông mi dài ngăn cát bay vào mắt, và nó có thể khép kín mũi khi có bão. Bàn chân rộng và mềm không bị lún. Ngay cả thói quen gập chân dưới thân khi nghỉ cũng có mục đích, vì như thế da ít chạm vào mặt đất nóng bỏng hơn.

Hàng nghìn năm nay, người dân ở những vùng đất khô hạn dựa vào lạc đà để đi lại, lấy sữa và lấy lông. Xe tải đã đảm nhận phần lớn việc chuyên chở, nhưng không phải tất cả. Ở một số vùng của Kenya, lạc đà chở sách tới cho trẻ em trong những ngôi làng không có con đường nào tới được. Xe tải có thể nhanh hơn, nhưng nó vẫn cần một con đường.""")

op = ("Đọc bài về việc ở nhà dân khi đi du lịch và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""A homestay is a holiday {1} which you stay with a local family instead of in a hotel. It is usually cheaper, {2} that is not the main reason why people choose it. They want to see how others really live.

In our village, guests eat {3} the same table as the family. If they like, they can help to cook dinner or take the buffaloes {4} to the field. Most of them have never done anything like this before, so they {5} plenty of funny mistakes!

There are a few simple rules. Take {6} your shoes before you go into the house. Ask before you take photos of people. And don't expect everything to be the same {7} at home: the bathroom may be outside, and the rooster will wake you at five. But if you are friendly and curious, you will arrive as a guest and leave as a {8}.""",
[
 ("in|during|on", "a holiday in which: kì nghỉ mà trong đó.", "giới từ + which: a holiday in which you stay …"),
 ("but|though|although|yet", "but: nhưng.", "Rẻ hơn, nhưng đó không phải lí do chính → but."),
 ("at|around|round", "at the same table: cùng bàn.", "eat at the same table."),
 ("out|back|down|over|up|off|along", "take somebody/something out to: dắt ra.", "take the buffaloes out to the field."),
 ("make", "make a mistake: mắc lỗi.", "make plenty of funny mistakes."),
 ("off", "take off: cởi.", "Take off your shoes."),
 ("as", "the same as: giống như.", "the same as at home."),
 ("friend", "Đối chiếu: đến là khách, đi là bạn; as + a + danh từ.", "arrive as a guest and leave as a friend."),
],
"""• in which; at the same table; make mistakes; take off your shoes; the same as; leave as a friend.""",
"""{1}Homestay là kiểu đi nghỉ mà bạn ở cùng một gia đình địa phương thay vì ở khách sạn. {2}Nó thường rẻ hơn, nhưng đó không phải lí do chính khiến người ta chọn. Họ muốn xem người khác thật sự sống ra sao.

{3}Ở làng tôi, khách ăn cùng bàn với gia đình. {4}Nếu thích, họ có thể giúp nấu bữa tối hoặc dắt trâu ra đồng. {5}Hầu hết họ chưa từng làm việc gì như vậy, nên họ mắc vô số lỗi buồn cười!

Có vài quy tắc đơn giản. {6}Hãy cởi giày trước khi vào nhà. Hãy hỏi trước khi chụp ảnh người khác. {7}Và đừng mong mọi thứ đều giống như ở nhà: phòng tắm có thể ở ngoài trời, và gà trống sẽ đánh thức bạn lúc năm giờ. {8}Nhưng nếu bạn thân thiện và ham tìm hiểu, bạn sẽ đến như một người khách và ra về như một người bạn.""")

rws = ([
 re_("The price of petrol has risen dramatically. → There has been a ___ the price of petrol.", ["dramatic rise in", "dramatic increase in"], "There has been a + adj + rise in.", "has risen dramatically → a dramatic rise in.", "Giá xăng đã tăng chóng mặt."),
 re_("My sister sings better than I do. → I can't ___ my sister.", ["sing as well as", "sing so well as"], "not as + trạng từ + as: không bằng.", "better than → not as well as.", "Tôi không hát hay bằng chị tôi."),
 re_("A dentist is going to look at my teeth tomorrow. → I am going to have ___ tomorrow.", ["my teeth looked at", "my teeth looked at by a dentist", "my teeth checked", "my teeth examined", "my teeth examined by a dentist", "my teeth checked by a dentist", "a dentist look at my teeth"], "have something + V3: nhờ ai làm gì cho mình.", "→ have my teeth looked at.", "Ngày mai tôi sẽ đi khám răng."),
 re_("My grandparents moved to this village forty years ago. → It is forty years ___ to this village.", ["since my grandparents moved", "since they moved"], "It is + khoảng thời gian + since + quá khứ đơn.", "→ since my grandparents moved.", "Đã bốn mươi năm kể từ khi ông bà tôi chuyển đến làng này."),
 re_("I had only just closed my eyes when the baby started to cry. → Hardly ___ when the baby started to cry.", ["had I closed my eyes", "had I shut my eyes"], "Hardly had + S + V3 + when …: vừa mới … thì.", "→ had I closed my eyes.", "Tôi vừa nhắm mắt thì em bé bắt đầu khóc."),
 re_("“You should have told me about the test,” my mother said to me. → My mother scolded me for ___ about the test.", ["not telling her", "not having told her"], "scold somebody for + (not) V-ing: mắng ai vì.", "should have told → for not telling her.", "Mẹ mắng tôi vì đã không nói với mẹ về bài kiểm tra."),
], """• a dramatic rise in. • not as well as. • have something V3. • It is … since + quá khứ đơn. • Hardly had … when …. • scold somebody for not V-ing.""")

kws = ([
 key("He wore a hat so that his fans wouldn't recognise him. (AVOID) → He wore a hat ___ by his fans.", ["to avoid being recognised", "to avoid being recognized", "in order to avoid being recognised", "in order to avoid being recognized", "so as to avoid being recognised", "so as to avoid being recognized"], "avoid + V-ing; bị động: being V3.", "→ to avoid being recognised.", "Anh ấy đội mũ để khỏi bị người hâm mộ nhận ra."),
 key("Drivers often don't notice this road sign. (ATTENTION) → Drivers often don't ___ this road sign.", ["pay attention to", "pay any attention to", "pay much attention to"], "pay attention to: chú ý tới.", "notice → pay attention to.", "Tài xế thường không để ý biển báo này."),
 key("My father earns the money while my mother looks after the farm. (BACON) → My father ___ while my mother looks after the farm.", ["brings home the bacon", "brings the bacon home"], "bring home the bacon: kiếm tiền nuôi gia đình.", "earns the money → brings home the bacon.", "Bố tôi kiếm tiền còn mẹ tôi trông nom nông trại."),
 key("Khanh looks exactly like his father. (IMAGE) → Khanh is ___ his father.", ["the spitting image of", "the living image of", "the very image of", "the image of", "the exact image of"], "the spitting image of: giống hệt.", "looks exactly like → is the spitting image of.", "Khánh giống bố như đúc."),
 key("I'm sorry that I didn't follow your advice. (ONLY) → If ___ your advice!", ["only I had followed", "only I had taken", "only I had listened to", "only I'd followed", "only I'd taken", "only I'd listened to"], "If only + quá khứ hoàn thành: giá mà đã.", "didn't follow (quá khứ) → If only I had followed.", "Giá mà tôi đã nghe lời khuyên của bạn!"),
], """• avoid being V3. • pay attention to. • bring home the bacon: kiếm tiền nuôi cả nhà. • the spitting image of: giống hệt. • If only + had V3.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Mark và Lucy nói chuyện về một trận bóng đá. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Lucy: Hi, Mark. Did you go to the match yesterday?
Mark: Yes, I did, and I'm still tired. We stood in the rain for two hours.
Lucy: Poor you! I watched it at home with my dad. Who did you go with?
Mark: My cousin was going to come, but he had a cold. So I took my neighbour. She's seventy-one!
Lucy: Seventy-one! Did she enjoy it?
Mark: She shouted louder than anyone. She's been a fan since she was a girl.
Lucy: The first half was awful, wasn't it? Nobody could keep the ball.
Mark: The grass was too wet. But the second half was brilliant. We were losing by one goal, and then we scored twice in five minutes.
Lucy: I missed the last goal. My dad was so excited that he knocked over the television!
Mark: Oh no! Is it broken?
Lucy: I'm afraid so. Mum isn't speaking to him.
Mark: Well, you can watch the next match with us. It's on Saturday, not Sunday this time.
Lucy: I'd love to, but I'm working in my aunt's café all weekend.
Mark: What a pity! I'll ring you and tell you every goal.""",
[
 lq("Who went to the match with Mark?", "His neighbour|His cousin|His father|Lucy", "“My cousin was going to come, but he had a cold. So I took my neighbour.”", ("Anh họ bị cảm nên không đi.", "Người bố được nhắc tới là bố của Lucy.", "Lucy xem ở nhà."), "Ai đi xem trận đấu cùng Mark? – Người hàng xóm."),
 lq("Why was the first half bad?", "The ground was too wet.|The players were too old.|Too many people were shouting.|The match started late.", "“The grass was too wet.”", ("Bảy mươi mốt tuổi là bà hàng xóm.", "Bà hàng xóm hét to, nhưng không phải lí do.", "Bài không nói trận đấu bắt đầu muộn."), "Vì sao hiệp một dở? – Mặt sân quá ướt."),
 lq("How did the match end?", "Mark's team won by one goal.|Mark's team lost by one goal.|Neither team won.|The match was stopped by the rain.", "Đang thua một bàn, sau đó ghi hai bàn → thắng cách biệt một bàn.", ("Họ thua một bàn ở giữa hiệp hai, rồi lật ngược.", "Ghi hai bàn thì đã vượt lên.", "Trận đấu vẫn diễn ra tới cuối."), "Trận đấu kết thúc thế nào? – Đội của Mark thắng cách biệt một bàn."),
 lq("Why didn't Lucy see the last goal?", "The television fell over.|Her mother turned it off.|She fell asleep.|She went out with her dad.", "“he knocked over the television!”", ("Mẹ chỉ giận bố, không tắt ti vi.", "Bài không nói Lucy ngủ quên.", "Lucy xem ở nhà cùng bố."), "Vì sao Lucy không xem được bàn cuối? – Ti vi bị đổ."),
 lq("What will Lucy do on Saturday?", "Work in a café|Go to the match|Buy a new television|Visit Mark's cousin", "“I'm working in my aunt's café all weekend.”", ("Lucy rất muốn đi nhưng bận.", "Bài không nói mua ti vi mới.", "Bài không nhắc tới việc thăm anh họ Mark."), "Thứ Bảy Lucy làm gì? – Làm việc ở quán cà phê."),
], """• knock over: làm đổ. • score: ghi bàn. • What a pity!: Tiếc quá!
Mẹo làm bài: câu hỏi về kết quả trận đấu cần tính: thua một bàn, rồi ghi hai bàn.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người đăng kí chạy bộ trong công viên. Hoàn thành phiếu đăng kí, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Helper: Hello! Would you like to join our Saturday park run?
Nina: Yes, please. It's my first time. What do I have to do?
Helper: Just answer a few questions for this form. Your name?
Nina: Nina Fox. Fox, like the animal.
Helper: And how far would you like to run, Nina? There's a two-kilometre run and a five-kilometre one.
Nina: I'm not very fit, so the shorter one, please.
Helper: No problem. Next, what size T-shirt do you wear? Small, medium or large?
Nina: Small is usually too tight for me. Medium, please.
Helper: Good. Whom should we ring if you have an accident?
Nina: My sister. My parents are away on holiday.
Helper: OK. How did you hear about us?
Nina: I saw a poster at the dentist's.
Helper: Great. The run starts at half past eight, but please come at eight. We meet by the lake.
Nina: By the lake at eight. Do I have to pay?
Helper: No, it's free. But bring a bottle of water, because it's going to be hot.""",
[
 ln("Family name: ___", "Fox", "“Nina Fox. Fox, like the animal.”", "Họ: Fox."),
 ln("Distance: ___ kilometres", "2|two", "Có hai cự li hai và năm ki-lô-mét; Nina chọn “the shorter one”.", "Cự li: 2 ki-lô-mét."),
 ln("Size of T-shirt: ___", "medium|M", "“Small is usually too tight for me. Medium, please.”", "Cỡ áo: vừa (M)."),
 ln("Person to ring: her ___", "sister", "“My sister. My parents are away on holiday.”", "Người cần gọi: chị (em) gái."),
 ln("Meeting place: by the ___", "lake", "“We meet by the lake.”", "Nơi gặp: bên hồ."),
 ln("Bring: a bottle of ___", "water", "“bring a bottle of water, because it's going to be hot.”", "Mang theo: một chai nước."),
], """• fit: khỏe mạnh, dẻo dai. • tight: chật. • poster: áp phích.
Mẹo làm bài: đáp án có khi không được nói thẳng: the shorter one = two kilometres.""")

build(24, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
