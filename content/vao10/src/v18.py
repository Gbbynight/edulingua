from kit10 import *
seed(18)

phon = ([
 p("**a**nimal|ˈænɪml|æ|động vật", "**a**gree|əˈɡriː|ə|đồng ý", "**a**bout|əˈbaʊt|ə|về, khoảng", "**a**lone|əˈləʊn|ə|một mình"),
 p("p**o**litics|ˈpɒlətɪks|ɒ|chính trị", "gh**o**st|ɡəʊst|əʊ|con ma", "p**o**em|ˈpəʊɪm|əʊ|bài thơ", "r**o**bot|ˈrəʊbɒt|əʊ|rô-bốt"),
 p("**s**ure|ʃʊə|ʃ|chắc chắn", "**s**urface|ˈsɜːfɪs|s|bề mặt", "**s**ailor|ˈseɪlə|s|thủy thủ", "**s**eldom|ˈseldəm|s|hiếm khi"),
 p("t**i**ger|ˈtaɪɡə|aɪ|con hổ", "v**i**sion|ˈvɪʒn|ɪ|tầm nhìn", "s**i**gnal|ˈsɪɡnəl|ɪ|tín hiệu", "l**i**quid|ˈlɪkwɪd|ɪ|chất lỏng"),
 p("de**ss**ert|dɪˈzɜːt|z|món tráng miệng", "pa**ss**|pɑːs|s|vượt qua, thi đỗ", "le**ss**on|ˈlesn|s|bài học", "cla**ss**|klɑːs|s|lớp học"),
], """• a ở âm tiết đầu không trọng âm đọc /ə/: agree, about, alone. • o trong ghost, poem, robot đọc /əʊ/.
• s trong sure, sugar đọc /ʃ/. • i trong tiger đọc /aɪ/; trong vision, signal, liquid đọc /ɪ/.
• ss thường đọc /s/, nhưng trong dessert, scissors đọc /z/.""")

mcq = ([
 mc(V, "The head teacher has a ___ of a school where every child enjoys learning.", "vision|sight|scene|view", "vision: tầm nhìn (hình dung về tương lai).", "has a vision of → vision.", ("sight: thị lực; cảnh tượng.", "scene: cảnh (phim, kịch).", "view: khung cảnh, quan điểm."), "Cô hiệu trưởng hình dung về một ngôi trường nơi mọi trẻ em đều thích học.", ["vision|ˈvɪʒn|tầm nhìn"]),
 mc(G, "Nobody knows the reason ___ the old library was closed.", "why|which|what|when", "the reason why + mệnh đề: lí do vì sao.", "the reason → why.", ("which phải làm chủ ngữ hoặc tân ngữ.", "what không đứng sau danh từ.", "when thay cho thời gian."), "Không ai biết lí do vì sao thư viện cũ bị đóng cửa."),
 mc(V, "People in Switzerland ___ four official languages.", "speak|say|tell|talk", "speak + tên/số ngôn ngữ.", "speak four languages.", ("say + lời nói.", "tell + người/câu chuyện.", "talk to/about, không đi thẳng với language."), "Người dân Thụy Sĩ nói bốn ngôn ngữ chính thức."),
 mc(G, "The girls stopped ___ when the teacher came in.", "laughing and talking|to laugh and talk|laughing and talk|laugh and talking", "stop + V-ing: ngừng việc đang làm; hai động từ nối bằng and phải cùng dạng.", "Cô giáo vào → ngừng cười nói.", ("stop to V: dừng lại để làm việc khác.", "Hai động từ không cùng dạng.", "Sai dạng động từ sau stop."), "Các bạn gái ngừng cười nói khi cô giáo bước vào."),
 mc(V, "Water is ___ for all living things. Nothing can live without it.", "essential|natural|careful|famous", "essential: thiết yếu, không thể thiếu.", "Câu sau: không gì sống được nếu thiếu nước → essential.", ("natural: tự nhiên, không nêu được ý không thể thiếu.", "careful: cẩn thận.", "famous: nổi tiếng."), "Nước thiết yếu với mọi sinh vật. Không gì sống được nếu thiếu nước.", ["essential|ɪˈsenʃl|thiết yếu"]),
 mc(V, "We're going on a two-day guided ___ of the caves in Quang Binh.", "tour|travel|voyage|travelling", "a guided tour: chuyến tham quan có hướng dẫn.", "guided + tour.", ("travel không đếm được, không đi với a.", "voyage: chuyến đi dài bằng tàu biển.", "travelling là hoạt động đi lại nói chung."), "Chúng tôi sắp tham gia chuyến tham quan hang động ở Quảng Bình có hướng dẫn viên trong hai ngày.", ["guided tour|ˌɡaɪdɪd ˈtʊə|chuyến tham quan có hướng dẫn"]),
 mc(G, "I clearly remember ___ you to close the window yesterday.", "asking|to ask|asked|ask", "remember V-ing: nhớ đã làm; remember to V: nhớ phải làm.", "yesterday: việc đã xảy ra → asking.", ("remember to V: nhớ phải làm, chưa làm.", "Sau remember không dùng động từ chia ở quá khứ.", "Sau remember không dùng nguyên thể không to."), "Tôi nhớ rõ là hôm qua đã nhờ bạn đóng cửa sổ."),
 mc(V, "Oranges and lemons are ___ sources of vitamin C.", "rich|heavy|wealthy|numerous of", "a rich source of: nguồn dồi dào.", "Kết hợp từ rich sources of vitamin C.", ("heavy: nặng.", "wealthy chỉ người giàu có.", "Thừa of, sai cấu trúc."), "Cam và chanh là nguồn vitamin C dồi dào."),
 mc(V, "This short song ___ only five different words.", "uses|spends|wears|eats", "use: sử dụng.", "Bài hát chỉ dùng năm từ → uses.", ("spend: tiêu (tiền), dành (thời gian).", "wear: mặc, đội.", "eat: ăn."), "Bài hát ngắn này chỉ dùng năm từ khác nhau."),
 mc(G, "Marie Curie, ___ was born in Poland, won two Nobel Prizes.", "who|which|that|she", "Mệnh đề quan hệ có dấu phẩy, thay cho người → who.", "Marie Curie là người → who.", ("which thay cho vật.", "that không dùng sau dấu phẩy.", "she không nối được mệnh đề."), "Marie Curie, người sinh ra ở Ba Lan, đã giành hai giải Nobel."),
], """• vision. • the reason why. • speak a language. • stop V-ing. • essential. • a guided tour. • remember V-ing; ask sb to V. • a rich source of. • who sau dấu phẩy.""")

wfs = ([
 fw("Galileo made many important ___ about the stars and planets. (DISCOVER)", "discoveries", "discover → discovery (danh từ): khám phá.", "many + danh từ số nhiều → discoveries.", "Galileo có nhiều khám phá quan trọng về các vì sao và hành tinh.", ["discovery|dɪˈskʌvəri|khám phá"]),
 fw("The students did a ___ experiment with plants and light. (SCIENCE)", "scientific", "science → scientific (tính từ): thuộc khoa học.", "a + tính từ + experiment.", "Học sinh làm một thí nghiệm khoa học với cây và ánh sáng.", ["scientific|ˌsaɪənˈtɪfɪk|thuộc khoa học"]),
 fw("In space, astronauts are ___ and can float in the air. (WEIGHT)", "weightless", "weight → weightless (tính từ): không trọng lượng.", "can float → không trọng lượng.", "Trong vũ trụ, phi hành gia ở trạng thái không trọng lượng và có thể lơ lửng.", ["weightless|ˈweɪtləs|không trọng lượng"]),
 fw("This museum gives children a very ___ experience. (EDUCATE)", "educational|educative", "educate → educational (tính từ): mang tính giáo dục.", "very + tính từ + experience.", "Bảo tàng này mang đến cho trẻ em một trải nghiệm rất bổ ích.", ["educational|ˌedʒuˈkeɪʃənl|mang tính giáo dục"]),
 fw("He became a ___ football player when he was only eighteen. (PROFESSION)", "professional", "profession → professional (tính từ): chuyên nghiệp.", "a + tính từ + danh từ.", "Anh ấy trở thành cầu thủ chuyên nghiệp khi mới mười tám tuổi.", ["professional|prəˈfeʃənl|chuyên nghiệp"]),
], """• many + danh từ số nhiều (discoveries). • scientific, educational, professional: tính từ + danh từ. • -less: không có.""")

cl = ("""My name is Pao, and I study at a boarding school in the mountains. My home is thirty kilometres away, so I only go back at weekends. At first I was sad, but now I enjoy living with my friends.

We get up at half past five and {1} morning exercise in the yard. After lunch, some of us grow vegetables behind the kitchen, and others work on their school {2} in the library. In the evening, the classrooms are {3} with students who are doing their homework together. We share one phone line, so we {4} call our parents, perhaps once a week.

The food is simple and the rooms are cold in winter, but nobody feels alone here. When I finish school, I would like to become a teacher and work in the {5}, because children in the villages need good teachers.""", [
 ("do|make|play|take part", "do exercise: tập thể dục.", "Kết hợp từ do morning exercise.", ("Không nói make exercise với nghĩa này.", "Không nói play exercise.", "Phải là take part in.")),
 ("projects|playgrounds|workers|uniforms", "school project: dự án học tập.", "work on their school projects.", ("playground: sân chơi.", "worker: công nhân.", "uniform: đồng phục.")),
 ("crowded|bored|surprised|tired", "crowded with: đông.", "The classrooms are crowded with students.", ("bored with tả người.", "surprised tả người.", "tired tả người.")),
 ("rarely|always|usually|often", "rarely: hiếm khi.", "Chung một đường dây, chỉ khoảng một lần mỗi tuần → rarely.", ("always: luôn luôn, trái ý.", "usually: thường xuyên, trái ý.", "often: thường, trái ý.")),
 ("mountains|cities|hospitals|factories", "Dựa vào vế because: trẻ em ở làng bản cần thầy cô giỏi.", "work in the mountains.", ("cities trái với ý trẻ em ở làng bản.", "hospitals không hợp với giáo viên.", "factories không hợp với giáo viên.")),
], """• do exercise. • school project. • crowded with. • rarely: hiếm khi. • Chọn từ theo ý vế because.""",
"""Tôi tên là Pao, học ở một trường nội trú trên núi. Nhà tôi cách trường ba mươi ki-lô-mét nên tôi chỉ về vào cuối tuần. Lúc đầu tôi buồn, nhưng giờ tôi thích sống cùng bạn bè.

Chúng tôi dậy lúc năm giờ rưỡi và {1} tập thể dục buổi sáng ở sân. Sau bữa trưa, một số bạn trồng rau sau bếp, số khác làm {2} dự án học tập trong thư viện. Buổi tối, các lớp học {3} đông học sinh cùng nhau làm bài tập. Chúng tôi dùng chung một đường dây điện thoại nên {4} hiếm khi gọi cho bố mẹ, có lẽ mỗi tuần một lần.

Đồ ăn đơn giản và phòng ở lạnh vào mùa đông, nhưng ở đây không ai thấy cô đơn. Khi học xong, tôi muốn làm giáo viên và làm việc ở {5} vùng núi, vì trẻ em ở làng bản cần những thầy cô giỏi.""")

reading = ("""Nobody is sure who made the first ice cream. Long ago, people in China mixed snow with milk and rice, and rich people in Rome ate snow with fruit and honey. For hundreds of years, however, ice cream was only for kings and queens, because ice was difficult to keep in summer.

In the nineteenth century, ice became cheaper and ice cream was sold in the streets of London and New York. It was usually served in small glass cups. Customers licked the glass clean and gave it back, and the seller used it again for the next person. This was not very healthy, and many cups were broken or stolen.

The answer to the problem was the ice cream cone. A popular story says that it was born at the World's Fair in St Louis, in the USA, in 1904. An ice cream seller had run out of dishes, and the man next to him, Ernest Hamwi, was selling thin, crisp cakes. Hamwi rolled one of his warm cakes into a cone and put some ice cream inside. The customers loved it. Several other people at the fair later said that the idea was theirs, and an Italian living in New York, Italo Marchiony, had already made edible cups before that. We may never know who was first, but we can all enjoy the result.""", [
 ask("Why was ice cream only for kings and queens in the past?", "It was hard to keep ice in summer.|Ordinary people did not like it.|There was no milk.|It was sold only in London.", "Đọc vế because ở đoạn 1.", "Đoạn 1: because ice was difficult to keep in summer.", ("Bài không nói vậy.", "Bài không nói thiếu sữa.", "Việc bán trên phố London diễn ra ở thế kỉ 19."), "Vì sao ngày xưa kem chỉ dành cho vua và hoàng hậu? – Vì khó giữ đá vào mùa hè."),
 ask("What was the problem with the glass cups?", "They were not healthy to share.|They were too expensive to buy.|They were too big.|They made the ice cream warm.", "Đọc câu cuối đoạn 2.", "Đoạn 2: This was not very healthy, and many cups were broken or stolen.", ("Bài không nói về giá cốc.", "Bài nói cốc nhỏ.", "Bài không nhắc đến điều này."), "Cốc thủy tinh có vấn đề gì? – Dùng chung không hợp vệ sinh."),
 ask("What did Ernest Hamwi do in 1904?", "He rolled a cake into a cone.|He sold ice cream in New York.|He invented ice cream.|He bought more dishes.", "Tìm tên Hamwi ở đoạn 3.", "Đoạn 3: Hamwi rolled one of his warm cakes into a cone.", ("Hội chợ ở St Louis; Hamwi bán bánh.", "Kem có từ rất lâu trước đó.", "Người bán kem hết đĩa, Hamwi không mua đĩa."), "Ernest Hamwi làm gì năm 1904? – Cuộn bánh thành hình nón."),
 ask("The word “edible” in the last paragraph describes something that you can ___.", "eat|wash|break|sell", "edible: ăn được.", "edible cups: những chiếc cốc ăn được, giống ý bánh ốc quế.", ("wash: rửa.", "break: làm vỡ.", "sell: bán."), "Từ “edible” tả thứ có thể ăn được."),
 ask("Which of the following is stated in the passage?", "Several people said that they invented the cone.|The first cone was made in China.|Glass cups are still used at fairs.|Italo Marchiony worked for Hamwi.", "Tìm ý có trong bài.", "Đoạn 3: Several other people at the fair later said that the idea was theirs.", ("Trung Quốc được nhắc khi nói về kem, không phải ốc quế.", "Bài không nói vậy.", "Bài không nói vậy."), "Điều nào được nêu trong bài? – Nhiều người nói mình phát minh ra ốc quế."),
], """Bài đọc kể lịch sử kem và ốc quế: nguồn gốc → vấn đề của cốc thủy tinh → ốc quế ra đời. Đoán nghĩa từ mới nhờ ý xung quanh (edible cups).""",
"""Không ai biết chắc ai làm ra cây kem đầu tiên. Ngày xưa, người Trung Quốc trộn tuyết với sữa và gạo, còn người giàu ở La Mã ăn tuyết với hoa quả và mật ong. Thế nhưng trong hàng trăm năm, kem chỉ dành cho vua và hoàng hậu, vì khó giữ đá vào mùa hè.

Đến thế kỉ 19, đá rẻ hơn và kem được bán trên đường phố London và New York. Kem thường được đựng trong những cốc thủy tinh nhỏ. Khách liếm sạch cốc rồi trả lại, và người bán lại dùng cho người tiếp theo. Cách này không hợp vệ sinh, và nhiều cốc bị vỡ hoặc mất trộm.

Lời giải cho vấn đề là chiếc ốc quế. Một câu chuyện phổ biến kể rằng nó ra đời tại Hội chợ Thế giới ở St Louis, nước Mỹ, năm 1904. Một người bán kem hết đĩa, còn người đứng cạnh, Ernest Hamwi, đang bán những chiếc bánh mỏng và giòn. Hamwi cuộn một chiếc bánh còn ấm thành hình nón và cho kem vào trong. Khách rất thích. Sau này nhiều người khác ở hội chợ cũng nói ý tưởng là của mình, và trước đó Italo Marchiony, một người Ý sống ở New York, đã làm những chiếc cốc ăn được. Có thể ta không bao giờ biết ai là người đầu tiên, nhưng tất cả chúng ta đều được thưởng thức thành quả.""")

rws = ([
 rw("We visited a museum last week. The museum was about the history of trains. (WHICH)", "The museum", "which we visited last week was about the history of trains", "Dùng which nối hai câu có danh từ chung chỉ vật.", "The museum which we visited last week …", "Bảo tàng chúng tôi thăm tuần trước nói về lịch sử tàu hỏa."),
 rw("The writer is very friendly. We met the writer at the book fair. (WHOM)", "The writer", "whom we met at the book fair is very friendly", "whom thay cho người, làm tân ngữ.", "We met the writer → whom we met.", "Nhà văn chúng tôi gặp ở hội sách rất thân thiện."),
 rw("Although {the boy|he} is very young, {he|the boy} can cook well. (DESPITE)", "Despite", "{his|the boy's} young age, {he|the boy} can cook well || being very young, the boy can cook well || being very young, he can cook well || his age, {he|the boy} can cook well || the fact that {the boy|he} is very young, {he|the boy} can cook well || the boy being very young, he can cook well", "Although + mệnh đề = Despite + danh từ/V-ing.", "is very young → being very young / his young age.", "Mặc dù còn rất nhỏ, cậu bé nấu ăn giỏi."),
 rw("Fishing isn't my cup of tea. (INTERESTED)", "I am not", "{|really |very }interested in fishing || {|really |very }interested in going fishing", "not my cup of tea = not interested in.", "not my cup of tea → am not interested in.", "Tôi không thật sự thích câu cá."),
 rw("No natural lake in Vietnam is larger than Ba Be Lake. (THE)", "Ba Be Lake is", "the largest natural lake in Vietnam", "No … larger than = the largest.", "larger than → the largest natural lake.", "Hồ Ba Bể là hồ tự nhiên lớn nhất Việt Nam."),
], """• which, whom trong mệnh đề quan hệ. • Despite + V-ing/danh từ. • interested in. • No … than = so sánh nhất.""")

cues = ([
 cu("She / not / win / the prize / in spite / her hard work.", "She {did not|didn't} win the prize in spite of her hard work", "in spite of + danh từ.", "didn't win … in spite of her hard work.", "Cô ấy không đoạt giải mặc dù đã rất chăm chỉ."),
 cu("Children / need / learn / life skills / before / they / leave / school.", "Children need to learn life skills before they leave school", "need + to V: cần làm gì.", "need to learn.", "Trẻ em cần học kĩ năng sống trước khi rời trường."),
 cu("He / be / such / patient teacher / all the students / respect / him.", "He is such a patient teacher that all the students respect him || He was such a patient teacher that all the students respected him", "such + a + tính từ + danh từ + that.", "such a patient teacher that.", "Thầy kiên nhẫn đến nỗi học sinh nào cũng kính trọng thầy."),
 cu("I / think / we / have / too much / homework / and / not enough / time / sport.", "I think {that |}we have too much homework and not enough time for sport || I think {that |}we have too much homework and not enough time for sports", "too much + danh từ không đếm được; enough time for.", "too much homework and not enough time for sport.", "Tôi nghĩ chúng tôi có quá nhiều bài tập và không đủ thời gian cho thể thao."),
 cu("As / a tour guide, / my sister / have / many chances / meet / foreigners.", "As a tour guide, my sister {has|has had} many chances to meet foreigners", "As + nghề nghiệp: với tư cách là; a chance to V.", "has many chances to meet.", "Là hướng dẫn viên du lịch, chị tôi có nhiều cơ hội gặp người nước ngoài."),
], """• in spite of + danh từ. • need to V. • such a … that. • too much / not enough. • As a …; a chance to V.""")

build(18, Y21, phon, mcq, wfs, cl, reading, rws, cues)
