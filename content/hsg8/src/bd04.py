from kit8 import *

mcq = (
 mc(V, "I still haven't ___ up my mind about which club to join.", "made|done|taken|put", "make up one's mind: quyết định.", "Cụm make up my mind.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Tôi vẫn chưa quyết định tham gia câu lạc bộ nào."),
 mc(G, "Everyone in the team has to wear a uniform, ___?", "don't they|do they|hasn't he|has he", "everyone → they; has to → don't.", "has to → don't they.", ("Vế trước khẳng định.", "has to dùng trợ động từ do.", "Sai trợ động từ."), "Mọi người trong đội phải mặc đồng phục, phải không?"),
 mc(G, "They spent nearly a year ___ this playground.", "building|to build|built|build", "spend + thời gian + V-ing.", "spent … building.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Họ mất gần một năm để xây sân chơi này."),
 mc(C, "“Shall I hold the ladder for you?” – “___”", "That would be nice, thanks.|No, I'm not.|What a pity!|My pleasure.", "Nhận lời giúp đỡ: That would be nice.", "Đồng ý được giúp.", ("Không hợp với Shall I.", "Tiếc cho ai đó.", "Đáp lời cảm ơn."), "“Mình giữ thang giúp bạn nhé?” – “Thế thì hay quá, cảm ơn.”"),
 mc(V, "Both French and English are ___ languages in Canada.", "official|office|officer|officially", "official language: ngôn ngữ chính thức.", "Tính từ trước danh từ.", ("office: văn phòng.", "officer: sĩ quan.", "officially là trạng từ."), "Tiếng Pháp và tiếng Anh đều là ngôn ngữ chính thức ở Canada."),
 mc(G, "It's two hours since the boat ___ the harbour.", "left|has left|leaves|was leaving", "It's … since + quá khứ đơn.", "since + left.", ("Sau since cần quá khứ đơn.", "Sai thì.", "Sai thì."), "Thuyền rời cảng được hai tiếng rồi."),
 mc(G, "Of my two sisters, Lien is the ___.", "taller|tallest|more tall|most tall", "So sánh giữa hai người: the + so sánh hơn.", "two sisters → the taller.", ("Dùng cho từ ba người trở lên.", "tall là tính từ ngắn.", "tall là tính từ ngắn."), "Trong hai chị em gái tôi, Liên cao hơn."),
 mc(G, "I usually cook at home, but now and ___ we eat in a restaurant.", "then|next|once|that", "now and then: thỉnh thoảng.", "Cụm now and then.", ("next: tiếp theo.", "Sai cụm.", "Sai cụm."), "Tôi thường nấu ở nhà, nhưng thỉnh thoảng chúng tôi ăn nhà hàng."),
 mc(G, "I'd rather you ___ your music down. The baby is sleeping.", "turned|turn|to turn|turning", "would rather + S + quá khứ đơn.", "I'd rather you turned.", ("Khác chủ ngữ cần quá khứ đơn.", "Sai cấu trúc.", "Sai cấu trúc."), "Mình mong bạn vặn nhỏ nhạc. Em bé đang ngủ."),
 mc(V, "The recipe says you should ___ the eggs and sugar in a large bowl.", "mix|join|connect|fix", "mix: trộn.", "eggs and sugar → mix.", ("join: tham gia, nối.", "connect: kết nối.", "fix: sửa."), "Công thức bảo trộn trứng với đường trong tô lớn."),
 """• make up one's mind. • everyone … they. • spend V-ing. • It's … since + quá khứ đơn. • the taller of the two. • now and then. • would rather S + quá khứ.""")

verbs = (
 vb("There ___ (be) no rain here for six months, and the lake is dry.", "has been || 's been", "for + khoảng thời gian → hiện tại hoàn thành.", "for six months → has been.", "Sáu tháng nay ở đây không mưa và hồ đã cạn."),
 vb("She looks after the stray kitten as if it ___ (be) her own baby.", "were || was", "as if + quá khứ (không có thật).", "as if it were.", "Bạn ấy chăm con mèo hoang như thể con mình."),
 vb("Prisoners were made ___ (break) stones all day.", "to break", "be made + to V.", "were made to break.", "Tù nhân bị bắt đập đá cả ngày."),
 vb("Remember ___ (lock) the door before you go to bed.", "to lock", "remember + to V: nhớ phải làm.", "Việc chưa làm → to lock.", "Nhớ khóa cửa trước khi đi ngủ."),
 vb("The hats ___ (make) in this village are sold all over the country.", "made || which are made || that are made", "Rút gọn mệnh đề quan hệ bị động: V3.", "which are made → made.", "Nón làm ở làng này được bán khắp cả nước."),
 """• has been … for. • as if + were. • be made to V. • remember to V. • V3 rút gọn mệnh đề.""")

wfs = (
 fw("The twins look the same, but they have quite ___ characters. (DIFFER)", "different", "differ → different: khác nhau.", "quite + tính từ.", "Cặp sinh đôi trông giống nhau nhưng tính cách khá khác.", ["different|ˈdɪfrənt|khác nhau"]),
 fw("You can hear the ___ of every new word if you tap the small speaker. (PRONOUNCE)", "pronunciation", "pronounce → pronunciation (bỏ chữ o).", "the + danh từ + of.", "Bạn nghe được cách phát âm mỗi từ mới khi chạm vào chiếc loa nhỏ.", ["pronunciation|prəˌnʌnsiˈeɪʃn|cách phát âm"]),
 fw("She is one of the best ___ to appear in this theatre. (PERFORM)", "performers", "perform → performer: người biểu diễn.", "one of the best + danh từ số nhiều.", "Cô là một trong những nghệ sĩ hay nhất từng diễn ở nhà hát này.", ["performer|pəˈfɔːmə(r)|người biểu diễn"]),
 fw("After many tries, he ___ climbed the mountain. (SUCCESS)", "successfully", "success → successfully.", "Trạng từ bổ nghĩa cho climbed.", "Sau nhiều lần thử, anh đã leo núi thành công.", ["successfully|səkˈsesfəli|thành công"]),
 fw("There are two ___ a day from Hanoi to Con Dao. (FLY)", "flights", "fly → flight: chuyến bay.", "two + danh từ số nhiều.", "Mỗi ngày có hai chuyến bay từ Hà Nội đi Côn Đảo.", ["flight|flaɪt|chuyến bay"]),
 """• different. • pronunciation. • performer. • successfully. • flight.""")

errors = (
 fix("Lan looked [happily] when she opened her present.", "happy", "look + tính từ.", "happily → happy.", "Lan trông rất vui khi mở quà."),
 fix("We don't have [flour enough] to make two cakes.", "enough flour", "enough + danh từ.", "flour enough → enough flour.", "Chúng tôi không đủ bột làm hai cái bánh."),
 fix("Put the small table [among] the sofa and the armchair.", "between", "between: giữa hai vật.", "among → between.", "Hãy đặt cái bàn nhỏ giữa ghế sô pha và ghế bành."),
 fix("Is this the [better] hotel you could find in the whole town?", "best", "the + so sánh nhất.", "in the whole town → best.", "Đây có phải khách sạn tốt nhất bạn tìm được trong cả thị trấn?"),
 fix("Old tires are used to [making] shoes in some countries.", "make", "be used to V: được dùng để.", "making → make.", "Lốp cũ được dùng để làm giày ở một số nước."),
 """• look + tính từ. • enough + N. • between hai vật. • the best. • be used to V.""")

preps = (
 pp("I'm bored ___ staying at home every weekend.", "with|of", "bored with + V-ing.", "bored + with.", "Tôi chán ở nhà mỗi cuối tuần."),
 pp("Life in the village is changing ___ the better.", "for", "change for the better: thay đổi tốt lên.", "Cụm for the better.", "Cuộc sống ở làng đang tốt lên."),
 pp("The film begins ___ 7.30, so we should leave now.", "at", "at + giờ.", "at 7.30.", "Phim bắt đầu lúc 7 giờ 30 nên ta nên đi ngay."),
 pp("Our house is ___ the top of the hill, so it is always windy.", "at|on|near", "at the top of.", "at the top of the hill.", "Nhà tôi ở trên đỉnh đồi nên lúc nào cũng nhiều gió."),
 pp("The secret of the recipe was passed ___ from mother to daughter.", "down|on", "pass down: truyền lại.", "passed down from … to.", "Bí quyết nấu ăn được truyền từ mẹ sang con gái."),
 """• bored with. • for the better. • at + giờ. • at the top of. • pass down.""")

cl = ("""When Ngan was eight, her swimming teacher told her mother that she would never be a good swimmer. She was small, she was afraid of deep water, and she {1} tired very quickly. Her mother thanked the teacher politely and brought Ngan {2} to the pool the next day.

For two years Ngan came last in {3} race. She did not enjoy losing, but she noticed one thing: her time was a little shorter every month. She wrote the numbers on a piece of paper and stuck it above her bed.

At eleven she stopped being last. At thirteen she won a silver medal, and the teacher shook her hand. “I made a mistake,” he said. “I looked at how tall you were {4} of how hard you worked.” Now Ngan teaches children to swim during the summer holidays, and she never tells {5} that they will not be good at it.""", [
 ("got|became|felt|grew", "get tired: mệt.", "got tired very quickly."),
 ("back", "bring sb back: đưa trở lại.", "brought Ngan back the next day."),
 ("every|each", "every + danh từ số ít.", "in every race."),
 ("instead", "instead of: thay vì.", "looked at … instead of …."),
 ("anyone|anybody|them|children|parents|kids|students|people|others", "never + anyone.", "never tells anyone."),
], """• get tired. • bring back. • every + N số ít. • instead of. • never … anyone.""",
"""Khi Ngân tám tuổi, thầy dạy bơi nói với mẹ em rằng em sẽ không bao giờ bơi giỏi. Em nhỏ con, sợ nước sâu, và em {1} mệt rất nhanh. Mẹ lịch sự cảm ơn thầy và hôm sau đưa Ngân {2} trở lại bể bơi.

Suốt hai năm Ngân về cuối trong {3} mọi cuộc đua. Em không thích thua, nhưng nhận ra một điều: mỗi tháng thời gian của em ngắn hơn một chút. Em ghi các con số ra giấy và dán phía trên giường.

Mười một tuổi, em không còn về cuối nữa. Mười ba tuổi em giành huy chương bạc, và thầy bắt tay em. “Thầy đã sai,” thầy nói. “Thầy đã nhìn vào chiều cao của em {4} thay vì nhìn em chăm chỉ thế nào.” Giờ Ngân dạy trẻ em bơi vào kì nghỉ hè, và không bao giờ nói với {5} bất cứ ai rằng họ sẽ không bơi giỏi.""")

reading = ("""Dear Aunt Hoa,

I've been in Edinburgh for three weeks now, and I'm finally used to the weather. That means I carry an umbrella, a coat and sunglasses every single day!

My host family is lovely. Mrs. Reid is a nurse, and her husband repairs old clocks. There are about forty clocks in the house, and none of them tells the same time. On my first night I woke up at three because they were ringing one after another. Now I don't hear them at all.

School starts at nine and finishes at half past three. The lessons aren't difficult, but the teachers speak very fast. I was too shy to ask questions in the first week. Then a girl called Isla told me that she couldn't understand our history teacher either! We have been good friends since then.

Last Saturday we went up a hill called Arthur's Seat. From the top you can see the castle, the sea and hundreds of grey roofs. It was so windy that Mr. Reid's hat flew away, and a dog brought it back with a hole in it.

I miss Mum's cooking most of all. Tell her that I tried to make spring rolls on Sunday. The Reids ate every one, but the kitchen looked terrible.

Love,
Thao""", [
 ask("Why did Thao write this letter?", "To tell her aunt about life in Edinburgh|To ask her aunt for money|To invite her aunt to visit|To complain about the family", "Xét cả bức thư.", "Thư kể về nhà ở, trường học, chuyến đi.", ("Bài không nói vậy.", "Bài không nói vậy.", "My host family is lovely."), "Thảo viết thư để làm gì? – Kể về cuộc sống ở Edinburgh."),
 ask("What woke Thao up on her first night?", "The clocks|The weather|A dog|Mr. Reid", "Đọc đoạn 2.", "I woke up at three because they were ringing one after another.", ("Bài không nói vậy.", "Con chó xuất hiện ở đoạn khác.", "Bài không nói vậy."), "Điều gì làm Thảo thức giấc đêm đầu? – Những chiếc đồng hồ."),
 ask("How did Thao and Isla become friends?", "They had the same problem at school.|They lived in the same house.|They walked up a hill together.|They both repaired clocks.", "Đọc đoạn 3.", "she couldn't understand our history teacher either.", ("Bài không nói vậy.", "Đi cùng gia đình Reid.", "Ông Reid sửa đồng hồ."), "Vì sao Thảo và Isla thành bạn? – Cùng gặp khó khăn ở trường."),
 ask("What happened to Mr. Reid's hat?", "The wind blew it off.|He left it at home.|He sold it.|Thao sat on it.", "Đọc đoạn 4.", "so windy that Mr. Reid's hat flew away.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Mũ ông Reid bị sao? – Gió thổi bay."),
 ask("What can we learn about the spring rolls?", "The family liked them.|They were bought in a shop.|Thao's mother made them.|Nobody wanted to try them.", "Đọc đoạn cuối.", "The Reids ate every one.", ("Thảo tự làm.", "Thảo làm.", "Ngược lại."), "Nem rán thế nào? – Cả nhà đều thích."),
], """Bức thư kể chuyện du học: đọc theo từng đoạn, mỗi đoạn một chủ đề.""",
"""Dì Hoa thân mến,

Cháu ở Edinburgh được ba tuần rồi và cuối cùng đã quen với thời tiết. Nghĩa là ngày nào cháu cũng mang ô, áo khoác và kính râm!

Gia đình cháu ở cùng rất dễ thương. Cô Reid là y tá, còn chú sửa đồng hồ cổ. Trong nhà có khoảng bốn mươi chiếc đồng hồ và không chiếc nào chỉ giờ giống nhau. Đêm đầu tiên cháu thức giấc lúc ba giờ vì chúng lần lượt reo hết chiếc này đến chiếc khác. Giờ cháu chẳng nghe thấy gì nữa.

Trường bắt đầu lúc chín giờ và tan lúc ba rưỡi. Bài học không khó nhưng thầy cô nói rất nhanh. Tuần đầu cháu ngại không dám hỏi. Rồi một bạn tên Isla bảo cháu rằng bạn ấy cũng không hiểu thầy dạy sử! Từ đó chúng cháu là bạn thân.

Thứ Bảy vừa rồi cả nhà leo ngọn đồi tên là Arthur's Seat. Từ trên đỉnh có thể thấy lâu đài, biển và hàng trăm mái nhà xám. Gió mạnh đến mức mũ chú Reid bay mất, và một con chó mang nó về với một lỗ thủng.

Cháu nhớ nhất là món mẹ nấu. Dì nói với mẹ là Chủ nhật cháu thử làm nem rán. Nhà Reid ăn hết sạch, nhưng căn bếp trông thật kinh khủng.

Thương dì,
Thảo""")

rws = (
 rw("I have never seen such a big fish before.", "This is", "the biggest fish {I have|that I have} ever seen || the first time {I have|that I have} {seen|ever seen} such a big fish", "This is + so sánh nhất + hoàn thành.", "never … such a big → the biggest … ever.", "Đây là con cá to nhất tôi từng thấy."),
 rw("A mechanic repaired my father's car yesterday.", "My father had", "his car repaired {yesterday|by a mechanic yesterday|yesterday by a mechanic}", "have sth V3: nhờ ai làm.", "had his car repaired.", "Hôm qua bố tôi mang xe đi sửa."),
 rw("If you don't leave now, you will miss the train.", "Unless", "you leave now, {you will|you'll} miss the train", "Unless = If … not.", "If you don't → Unless you.", "Nếu không đi ngay, bạn sẽ lỡ tàu."),
 rw("The tea is too hot for me to drink.", "The tea is so", "hot that I {can't|cannot|can not} drink it", "so … that + S + can't.", "too … to → so … that; thêm it.", "Trà nóng đến mức tôi không uống được."),
 rw("They think that the painting was destroyed in the fire.", "The painting is", "thought to have been destroyed in the fire", "be thought + to have V3 (việc đã xảy ra).", "was destroyed → to have been destroyed.", "Người ta nghĩ bức tranh đã bị cháy."),
 """• the biggest … ever. • have sth V3. • Unless. • so … that … it. • be thought to have been V3.""")

cues = (
 cu("The internet / bring / us / not only / information / but also / entertainment.", "The internet brings us not only information but also entertainment || The internet has brought us not only information but also entertainment", "not only … but also.", "brings us not only … but also.", "Internet mang lại cho ta không chỉ thông tin mà cả giải trí."),
 cu("Farmers / often / look / other work / when / they / need / more money.", "Farmers often look for other work when they need more money", "look for.", "look for other work.", "Nông dân thường tìm việc khác khi cần thêm tiền."),
 cu("My uncle / go / back / Canada / two weeks' time.", "My uncle is going back to Canada in two weeks' time || My uncle will go back to Canada in two weeks' time || My uncle is going to go back to Canada in two weeks' time", "in + khoảng thời gian → tương lai.", "is going back … in two weeks' time.", "Hai tuần nữa chú tôi quay lại Canada."),
 cu("This box / not / big / enough / hold / all / these books.", "This box {is not|isn't} big enough to hold all these books", "adj + enough + to V.", "isn't big enough to hold.", "Chiếc hộp này không đủ to để đựng hết chỗ sách này."),
 cu("Many people / the countryside / still / work / seven days / week.", "Many people in the countryside still work seven days a week", "seven days a week.", "in the countryside; a week.", "Nhiều người ở nông thôn vẫn làm việc bảy ngày một tuần."),
 """• not only … but also. • look for. • in two weeks' time. • big enough to V. • seven days a week.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
