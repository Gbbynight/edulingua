from kit8 import *

mcq = (
 mc(V, "After a long discussion, we came ___ a good plan for the class trip.", "up with|out of|across to|down with", "come up with: nghĩ ra.", "came up with a plan.", ("come out of: ra khỏi.", "Sai cụm.", "come down with: mắc bệnh."), "Sau khi bàn lâu, chúng mình nghĩ ra kế hoạch hay cho chuyến đi."),
 mc(G, "Please tell me ___ this song so much.", "why you like|why do you like|why you do like|why are you like", "Câu hỏi gián tiếp: S + V.", "why you like.", ("Vẫn đảo ngữ.", "Sai trật tự.", "Sai cấu trúc."), "Hãy cho mình biết vì sao bạn thích bài hát này thế."),
 mc(G, "Old photographs show us what life ___ like a hundred years ago.", "was|did|is|has been", "a hundred years ago → quá khứ.", "what life was like.", ("Cần to be.", "Sai thì.", "Sai thì."), "Ảnh cũ cho ta thấy đời sống trăm năm trước thế nào."),
 mc(V, "It was dark, and I didn't notice the step ___ I fell over it.", "until|while|since|unless", "not … until: mãi đến khi.", "didn't notice until I fell.", ("while: trong khi.", "since: từ khi.", "unless: trừ khi."), "Trời tối, mãi đến khi vấp ngã mình mới thấy bậc thềm."),
 mc(G, "We enjoyed ___ very much at the party.", "ourselves|us|ourself|themselves", "enjoy oneself: vui vẻ.", "We … ourselves.", ("Cần đại từ phản thân.", "Sai dạng.", "Sai ngôi."), "Chúng mình rất vui ở bữa tiệc."),
 mc(V, "Could you ___ me a favour and post this letter?", "do|make|give|take", "do sb a favour: giúp ai.", "do me a favour.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Bạn giúp mình gửi lá thư này được không?"),
 mc(G, "You can borrow my bike as long as you ___ it back tomorrow.", "bring|will bring|brought|bringing", "as long as + hiện tại đơn.", "as long as you bring.", ("Không dùng will.", "Sai thì.", "Thiếu động từ chính."), "Bạn mượn xe mình được miễn là mai mang trả."),
 mc(G, "They bought ___ table at the market.", "a lovely old wooden|a wooden lovely old|an old wooden lovely|a lovely wooden old", "Ý kiến – tuổi – chất liệu.", "lovely – old – wooden.", ("Sai trật tự.", "Sai trật tự.", "Sai trật tự."), "Họ mua ở chợ một chiếc bàn gỗ cũ rất xinh."),
 mc(G, "How long ___ in this neighbourhood, Mrs. Ha?", "have you lived|do you live|are you living|did you lived", "How long + hiện tại hoàn thành.", "have you lived.", ("Sai thì.", "Sai thì.", "did + V nguyên."), "Cô Hà sống ở khu này bao lâu rồi ạ?"),
 mc(C, "“Can I speak to Mr. Dai, please?” – “___, please. I'll see if he's in.”", "Hold on|Hang up|Go on|Come off", "Hold on: chờ máy.", "Nói qua điện thoại.", ("Hang up: cúp máy.", "Go on: tiếp tục.", "Sai nghĩa."), "“Cho cháu gặp chú Đại ạ.” – “Chờ máy nhé. Để cô xem chú có nhà không.”"),
 """• come up with. • why you like. • what life was like. • not until. • enjoy oneself. • do sb a favour. • as long as. • Trật tự tính từ. • How long have you. • Hold on.""")

verbs = (
 vb("The nurse sat down beside the bed and ___ (tell) the boy a story.", "told", "Chuỗi hành động quá khứ.", "sat down and told.", "Cô y tá ngồi xuống bên giường và kể cho cậu bé nghe một câu chuyện."),
 vb("My cousin's family ___ (emigrate) to Canada when she was three.", "emigrated", "when she was three → quá khứ đơn.", "emigrated.", "Gia đình chị họ tôi di cư sang Canada khi chị ba tuổi."),
 vb("It ___ (get) darker and darker. Let's go home.", "is getting || 's getting", "Thay đổi đang diễn ra.", "is getting darker.", "Trời đang tối dần. Về nhà thôi."),
 vb("Look! The cat ___ (try) to open the door again.", "is trying || 's trying", "Look! → hiện tại tiếp diễn.", "is trying.", "Nhìn kìa! Con mèo lại đang cố mở cửa."),
 vb("I still remember ___ (build) my first house out of toy bricks when I was four.", "building", "remember V-ing: nhớ đã làm.", "remember building.", "Mình vẫn nhớ hồi bốn tuổi xếp ngôi nhà đầu tiên bằng gạch đồ chơi."),
 """• told. • emigrated. • is getting. • is trying. • remember V-ing.""")

wfs = (
 fw("The room was ___ decorated with paper flowers. (BEAUTY)", "beautifully", "beauty → beautifully: đẹp đẽ.", "Trạng từ trước decorated.", "Căn phòng được trang trí đẹp bằng hoa giấy.", ["decorate|ˈdekəreɪt|trang trí"]),
 fw("Have you made a ___ yet? We can't wait any longer. (DECIDE)", "decision", "decide → decision: quyết định.", "make a decision.", "Bạn quyết định chưa? Không đợi thêm được nữa.", ["decision|dɪˈsɪʒn|quyết định"]),
 fw("English is useful for international ___. (COMMUNICATE)", "communication", "communicate → communication: giao tiếp.", "international + danh từ.", "Tiếng Anh hữu ích cho giao tiếp quốc tế.", ["communication|kəˌmjuːnɪˈkeɪʃn|giao tiếp"]),
 fw("The last chapter of the novel was very ___. Nobody could have guessed it. (EXPECT)", "unexpected", "expect → unexpected: bất ngờ.", "very + tính từ.", "Chương cuối tiểu thuyết rất bất ngờ. Không ai đoán được.", ["unexpected|ˌʌnɪkˈspektɪd|bất ngờ"]),
 fw("The film was full of action and ___. (EXCITE)", "excitement", "excite → excitement: sự hồi hộp.", "action and + danh từ.", "Phim đầy hành động và hồi hộp.", ["excitement|ɪkˈsaɪtmənt|sự phấn khích"]),
 """• beautifully. • decision. • communication. • unexpected. • excitement.""")

errors = (
 fix("She is not only a good singer [and] also a talented painter.", "but", "not only … but also.", "and → but.", "Cô ấy không chỉ hát hay mà còn vẽ giỏi."),
 fix("Things will soon get [good]. Don't give up!", "better", "get + so sánh hơn.", "good → better.", "Mọi thứ sẽ sớm tốt hơn. Đừng bỏ cuộc!"),
 fix("He made his little brother [to carry] all the bags.", "carry", "make sb V.", "to carry → carry.", "Cậu ấy bắt em xách hết túi."),
 fix("This is the village [which] my grandfather was born.", "where|in which", "where chỉ nơi chốn.", "which → where.", "Đây là ngôi làng nơi ông tôi sinh ra."),
 fix("I have [saw] this action film three times.", "seen", "have + V3.", "saw → seen.", "Mình đã xem phim hành động này ba lần."),
 """• not only … but also. • get better. • make sb V. • where. • have seen.""")

preps = (
 pp("They finally came ___ the decision to sell the farm.", "to", "come to a decision.", "came + to.", "Cuối cùng họ đi đến quyết định bán trang trại."),
 pp("What is this word ___ English?", "in", "in English: bằng tiếng Anh.", "in English.", "Từ này tiếng Anh là gì?"),
 pp("The toy car is made ___ wood.", "of|from|out of", "made of: làm bằng.", "made + of.", "Chiếc ô tô đồ chơi làm bằng gỗ."),
 pp("I ran ___ my old teacher at the bookshop this morning.", "into|across", "run into: tình cờ gặp.", "ran + into.", "Sáng nay mình tình cờ gặp cô giáo cũ ở hiệu sách."),
 pp("It isn't kind to laugh ___ other people's mistakes.", "at", "laugh at: cười.", "laugh + at.", "Cười lỗi sai của người khác là không tốt."),
 """• come to a decision. • in English. • made of. • run into. • laugh at.""")

cl = ("""Take six toy bricks of the same colour, each with eight little knobs. In how many ways can you put them {1}? A mathematician once worked it out with a computer: more than nine hundred million.

The company that makes them began with nothing of the kind. In 1932 Ole Kirk Kristiansen, a carpenter in the Danish village of Billund, had almost no work. Nobody wanted new houses or furniture, {2} he used his wood to make yo-yos and little ducks. Two years later he found a name. He took it from two Danish words {3} mean “play well”.

One evening his son Godtfred told him proudly that he had saved money. He had given the ducks only two coats of paint {4} of three. His father sent him back to fetch the ducks from the station and paint them again, all night, alone. “Only the best is good enough” was his motto.

The plastic brick as we know it was born in 1958. Its tubes inside hold so well that a house doesn't fall down, but a child can still take it apart. And if you find a box from that year in your grandparents' attic, you can use it at once: the old bricks {5} fit the new ones.""", [
 ("together|altogether|each other|another", "put together: lắp vào nhau.", "put them together.", ("altogether: tổng cộng.", "Sai cấu trúc.", "Sai cấu trúc.")),
 ("so|but|because|or", "so: nên.", "Không có việc → nên làm đồ chơi.", ("but: nhưng.", "because: vì.", "or: hoặc.")),
 ("which|who|what|where", "which chỉ vật.", "two words which mean.", ("Chỉ người.", "Không dùng sau danh từ.", "Chỉ nơi chốn.")),
 ("instead|because|spite|out", "instead of: thay vì.", "two coats instead of three.", ("because of: vì.", "in spite of.", "out of: ra khỏi.")),
 ("still|yet|already|any more", "still: vẫn.", "the old bricks still fit.", ("Dùng trong phủ định.", "already: đã rồi.", "Dùng trong phủ định.")),
], """• put together. • so. • which. • instead of. • still.""",
"""Lấy sáu viên gạch đồ chơi cùng màu, mỗi viên có tám núm nhỏ. Có bao nhiêu cách lắp chúng {1} vào nhau? Một nhà toán học từng dùng máy tính tính ra: hơn chín trăm triệu.

Công ty làm ra chúng khởi đầu chẳng liên quan gì. Năm 1932 Ole Kirk Kristiansen, thợ mộc ở làng Billund, Đan Mạch, gần như không có việc. Không ai cần nhà mới hay đồ đạc, {2} nên ông dùng gỗ làm yo-yo và vịt con. Hai năm sau ông tìm được cái tên. Ông lấy từ hai từ tiếng Đan Mạch {3} có nghĩa là “chơi vui”.

Một tối con trai ông, Godtfred, tự hào khoe đã tiết kiệm được tiền. Cậu chỉ sơn cho vịt hai lớp {4} thay vì ba. Cha bắt cậu quay lại ga lấy vịt về sơn lại, suốt đêm, một mình. “Chỉ tốt nhất mới đủ tốt” là phương châm của ông.

Viên gạch nhựa như ta biết ra đời năm 1958. Các ống bên trong giữ chắc đến mức ngôi nhà không đổ, nhưng trẻ con vẫn tháo ra được. Và nếu bạn tìm thấy một hộp từ năm ấy trên gác xép nhà ông bà, bạn dùng được ngay: gạch cũ {5} vẫn khớp với gạch mới.""")

reading = ("""On the first day of Grade 8 our form teacher, Ms. Huong, gave each of us an envelope and a sheet of paper. “Write a letter to yourself,” she said. “Say what you are afraid of. I won't read it. You'll get it back on the last day.”

I wrote for half an hour. I was afraid of maths. I was afraid of the stairs near the canteen, where the Grade 9 boys stood. Most of all, I was afraid that nobody would sit next to me, because my best friend had moved to Da Lat in the summer. I closed the envelope with glue and two pieces of tape.

Then the year happened, and I forgot about it.

Yesterday Ms. Huong came in with a shoe box. We were noisy, because it was hot and the holidays were near. She went from desk to desk without a word, and little by little the room became quiet. You could hear only paper.

I read mine twice. Maths is still hard, but I got a seven in May, and I have stopped shaking when I go to the board. The boys on the stairs? One of them is called Phi, and he taught me to play chess. And while I was reading, someone was leaning on my shoulder and trying to see. It was Ngoc. She has sat next to me since the second week, and she talks too much.

“What did you write?” I asked her.

She showed me one line. It said: “I'm afraid of the girl at the next desk. She looks so sure of herself.”

We laughed until Ms. Huong looked up. Then she gave out new sheets of paper. “Grade 9,” she said. “You know what to do.”

I held my pen for a long time. In the end I wrote only one sentence: “Look around you. They are all writing the same letter.”""", [
 ask("What did Ms. Huong promise?", "Not to read the letters|To answer the letters|To send the letters home|To read the best one aloud", "Đọc đoạn 1.", "I won't read it.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Cô Hương hứa gì? – Không đọc thư."),
 ask("What was the writer's greatest fear?", "Being alone in class|Failing maths|The boys on the stairs|Moving to Da Lat", "Đọc đoạn 2.", "Most of all, I was afraid that nobody would sit next to me.", ("Có sợ nhưng không nhất.", "Có sợ nhưng không nhất.", "Bạn thân chuyển đi."), "Bạn ấy sợ nhất điều gì? – Không ai ngồi cạnh."),
 ask("What do we learn about Phi?", "He became a friend.|He is in Grade 8.|He moved away.|He was unkind all year.", "Đọc đoạn 5.", "he taught me to play chess.", ("Phi học lớp 9.", "Bài không nói vậy.", "Trái ý."), "Ta biết gì về Phi? – Đã trở thành bạn."),
 ask("Who was “the girl at the next desk” in Ngoc's letter?", "The writer|Ms. Huong|The friend from Da Lat|A Grade 9 student", "Suy luận.", "Ngọc ngồi cạnh người viết và từng sợ bạn ấy.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "“Bạn gái bàn bên” là ai? – Chính người viết."),
 ask("What does the writer's last sentence mean?", "Everybody has fears like yours.|Everybody copies your work.|The letters are boring.|You should write more neatly.", "Hiểu câu cuối.", "They are all writing the same letter.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu cuối nghĩa là gì? – Ai cũng có nỗi sợ như mình."),
], """Lá thư gửi chính mình: nỗi sợ, sự thay đổi, thông điệp.""",
"""Ngày đầu lớp 8, cô chủ nhiệm Hương phát cho mỗi đứa một phong bì và một tờ giấy. “Các em viết thư cho chính mình,” cô nói. “Viết xem em sợ gì. Cô sẽ không đọc. Ngày cuối năm các em sẽ nhận lại.”

Tôi viết nửa tiếng. Tôi sợ toán. Tôi sợ cầu thang gần căng tin, nơi các anh lớp 9 đứng. Hơn hết tôi sợ không ai ngồi cạnh, vì bạn thân nhất đã chuyển vào Đà Lạt hồi hè. Tôi dán phong bì bằng hồ và hai miếng băng dính.

Rồi năm học trôi qua, và tôi quên mất.

Hôm qua cô Hương mang vào một hộp giày. Lớp ồn ào vì trời nóng và sắp nghỉ hè. Cô đi từng bàn, không nói gì, và dần dần lớp im lặng. Chỉ còn nghe tiếng giấy.

Tôi đọc thư mình hai lần. Toán vẫn khó, nhưng tháng Năm tôi được bảy điểm, và lên bảng không còn run. Các anh ở cầu thang ư? Một anh tên Phi, anh dạy tôi chơi cờ. Và lúc tôi đang đọc, có người tựa vào vai tôi cố nhìn. Đó là Ngọc. Bạn ấy ngồi cạnh tôi từ tuần thứ hai và nói quá nhiều.

“Cậu viết gì?” tôi hỏi.

Bạn cho tôi xem một dòng: “Mình sợ bạn gái bàn bên. Bạn ấy trông tự tin quá.”

Chúng tôi cười đến khi cô Hương ngẩng lên. Rồi cô phát giấy mới. “Lớp 9,” cô nói. “Các em biết phải làm gì rồi.”

Tôi cầm bút rất lâu. Cuối cùng tôi chỉ viết một câu: “Nhìn quanh mà xem. Ai cũng đang viết cùng một lá thư.”""")

rws = (
 rw("“How long have you known Phi?” Ngoc asked me.", "Ngoc asked me how long", "I had known Phi", "Câu hỏi gián tiếp wh-.", "have you known → I had known.", "Ngọc hỏi mình quen Phi bao lâu rồi."),
 rw("The weather is becoming colder every day.", "It is getting", "colder and colder (every day) || colder every day", "get + so sánh kép.", "→ getting colder and colder.", "Trời ngày càng lạnh."),
 rw("You may stay here if you are quiet.", "You may stay here as", "long as you are quiet || long as you keep quiet || long as you stay quiet", "as long as: miễn là.", "if → as long as.", "Bạn được ở đây miễn là giữ yên lặng."),
 rw("She sings well, and she plays the piano, too.", "Not only", "does she sing well, but she also plays the piano || does she sing well, but she plays the piano too || does she sing well, but she plays the piano as well", "Not only + đảo ngữ.", "→ Not only does she sing well.", "Cô ấy không chỉ hát hay mà còn chơi piano."),
 rw("He was too excited to sleep.", "He was so", "excited that he {couldn't|could not} sleep || excited that he {didn't|did not} sleep", "so … that.", "too … to → so … that … couldn't.", "Cậu ấy háo hức đến mức không ngủ được."),
 """• how long I had known. • colder and colder. • as long as. • Not only does she. • so … that.""")

cues = (
 cu("I / learn / English / because / I / want / study / abroad.", "I am learning English because I want to study abroad || I'm learning English because I want to study abroad || I learn English because I want to study abroad", "want to V; abroad không có giới từ.", "want to study abroad.", "Mình học tiếng Anh vì muốn du học."),
 cu("The novel / tell / story / a poor boy / become / famous painter.", "The novel tells the story of a poor boy who {becomes|became} a famous painter || The novel tells a story about a poor boy who {becomes|became} a famous painter || The novel tells the story of a poor boy becoming a famous painter", "tell the story of; who.", "tells the story of a boy who.", "Tiểu thuyết kể về cậu bé nghèo trở thành họa sĩ nổi tiếng."),
 cu("She / teach / herself / play / the guitar / last summer.", "She taught herself to play the guitar last summer || She taught herself how to play the guitar last summer", "teach oneself (how) to V.", "taught herself to play.", "Hè trước cô ấy tự học ghi-ta."),
 cu("What / you / like / most / your best friend?", "What do you like most about your best friend || What do you like (the) most about your best friend", "like sth about sb.", "What do you like most about.", "Bạn thích nhất điều gì ở bạn thân?"),
 cu("By / the end / this year / I / read / twenty English books.", "By the end of this year, {I will|I'll} have read twenty English books", "By the end of → tương lai hoàn thành.", "will have read.", "Đến cuối năm nay mình sẽ đọc xong hai mươi cuốn sách tiếng Anh."),
 """• want to V. • tell the story of. • teach oneself. • like … about. • will have read.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
