from kit10 import *
seed(25)

phon = ([
 p("p**u**dding|ˈpʊdɪŋ|ʊ|bánh pút-đinh", "comp**u**ter|kəmˈpjuːtə|juː|máy tính", "exc**u**se|ɪkˈskjuːs|juː|lời bào chữa", "h**u**ge|hjuːdʒ|juː|khổng lồ"),
 p("**c**orner|ˈkɔːnə|k|góc", "**c**eiling|ˈsiːlɪŋ|s|trần nhà", "de**c**ide|dɪˈsaɪd|s|quyết định", "pen**c**il|ˈpensl|s|bút chì"),
 p("**e**vil|ˈiːvl|iː|xấu xa", "l**e**tter|ˈletə|e|lá thư", "m**e**mber|ˈmembə|e|thành viên", "h**e**lmet|ˈhelmɪt|e|mũ bảo hiểm"),
 p("m**i**nd|maɪnd|aɪ|tâm trí", "w**i**ndy|ˈwɪndi|ɪ|có gió", "g**i**ft|ɡɪft|ɪ|món quà", "k**i**tchen|ˈkɪtʃɪn|ɪ|nhà bếp"),
 p("mou**th**|maʊθ|θ|miệng", "brea**th**e|briːð|ð|thở", "ei**th**er|ˈaɪðə|ð|một trong hai", "toge**th**er|təˈɡeðə|ð|cùng nhau"),
], """• u trong pudding, put đọc /ʊ/; trong computer, huge đọc /juː/. • c trước e, i đọc /s/; trước o đọc /k/.
• e trong evil đọc /iː/. • i trong mind, kind đọc /aɪ/. • th trong mouth đọc /θ/; trong breathe, together đọc /ð/.""")

mcq = ([
 mc(V, "How much did this helmet ___ you?", "cost|price|pay|worth", "cost somebody + số tiền: tốn của ai bao nhiêu.", "did … cost you.", ("price là danh từ, giá cả.", "Người trả tiền mới pay.", "worth là tính từ: be worth."), "Chiếc mũ bảo hiểm này bạn mua hết bao nhiêu tiền?"),
 mc(V, "Let's go for a walk in the park and get some ___ air.", "fresh|soft|new|raw", "fresh air: không khí trong lành.", "Kết hợp từ fresh air.", ("Không nói soft air.", "Không nói new air.", "raw: sống, chưa nấu."), "Mình đi dạo trong công viên hít thở không khí trong lành nhé."),
 mc(G, "Many shops give their customers presents ___ New Year.", "at|in|to|of", "at + dịp lễ: at New Year, at Christmas, at Tet.", "at New Year.", ("in + tháng, năm, mùa.", "to không chỉ thời điểm.", "of không chỉ thời điểm."), "Nhiều cửa hàng tặng quà cho khách vào dịp năm mới."),
 mc(G, "We ___ any rain in this area for three months, so the rice is dying.", "haven't had|don't have|didn't have|won't have", "for + khoảng thời gian, còn liên quan hiện tại → hiện tại hoàn thành.", "for three months → haven't had.", ("Hiện tại đơn không đi với for three months như vậy.", "is dying cho thấy việc còn tiếp diễn đến hiện tại.", "Sai thì."), "Ba tháng nay vùng này không có mưa nên lúa đang chết."),
 mc(G, "He was born in Sa Dec, ___ is famous for its flower gardens.", "which|where|that|what", "which thay cho vật/nơi chốn, làm chủ ngữ, sau dấu phẩy.", "Sa Dec, which is famous.", ("where không làm chủ ngữ của is.", "that không dùng sau dấu phẩy.", "what không thay cho danh từ đứng trước."), "Ông ấy sinh ra ở Sa Đéc, nơi nổi tiếng với những vườn hoa."),
 mc(G, "If plastic bags ___ more expensive, people would use fewer of them.", "were|are|will be|would be", "Câu điều kiện loại 2: If + were, would + V.", "would use → were.", ("are dùng trong câu loại 1.", "Mệnh đề if không dùng will.", "Mệnh đề if không dùng would."), "Nếu túi ni lông đắt hơn, người ta sẽ dùng ít hơn."),
 mc(G, "It's Dad's birthday tomorrow. I suggest ___ him a cake.", "baking|bake|to bake|baked", "suggest + V-ing.", "Sau suggest → baking.", ("Thiếu -ing.", "suggest không đi với to V.", "Sai dạng động từ."), "Mai là sinh nhật bố. Con đề nghị mình nướng bánh cho bố."),
 mc(G, "You ___ less tired if you went to bed earlier.", "would feel|will feel|feel|felt", "Câu điều kiện loại 2: would + V.", "went → would feel.", ("will dùng trong câu loại 1.", "Mệnh đề chính cần would.", "Mệnh đề chính cần would."), "Bạn sẽ thấy đỡ mệt hơn nếu đi ngủ sớm hơn."),
 mc(G, "The Eiffel Tower ___ in 1889 in Paris.", "was finished|finished by|finishes|is finished", "Bị động quá khứ đơn: was + V3.", "in 1889 → was finished.", ("Sai cấu trúc.", "Chủ động, sai thì.", "Sai thì vì có in 1889."), "Tháp Eiffel được hoàn thành năm 1889 ở Paris."),
 mc(C, "Waitress: “Would you prefer rice or noodles?” – Customer: “___”", "Noodles, please.|Yes, please.|No, I wouldn't.|You're welcome.", "Câu hỏi lựa chọn → trả lời một trong hai.", "rice or noodles → Noodles, please.", ("Câu hỏi lựa chọn không trả lời Yes.", "Câu hỏi lựa chọn không trả lời No.", "Đáp lại lời cảm ơn."), "Phục vụ: “Anh dùng cơm hay mì ạ?” – Khách: “Cho tôi mì.”"),
], """• cost sb. • fresh air. • at New Year. • haven't had … for. • which sau dấu phẩy. • điều kiện loại 2. • suggest + V-ing. • was finished. • câu hỏi lựa chọn.""")

wfs = ([
 fw("My sister reads magazines to learn about ___ clothes. (FASHION)", "fashionable", "fashion → fashionable (tính từ): hợp thời trang.", "Đứng trước clothes → tính từ.", "Chị tôi đọc tạp chí để tìm hiểu về quần áo hợp mốt.", ["fashionable|ˈfæʃnəbl|hợp thời trang"]),
 fw("Their ___ began when they were in kindergarten. (FRIEND)", "friendship", "friend → friendship (danh từ): tình bạn.", "Their + danh từ + began → friendship.", "Tình bạn của họ bắt đầu từ khi học mẫu giáo.", ["friendship|ˈfrendʃɪp|tình bạn"]),
 fw("The city needs a lot of money to ___ its old hospital. (MODERN)", "modernise|modernize", "modern → modernise (động từ): hiện đại hóa.", "to + động từ → modernise.", "Thành phố cần rất nhiều tiền để hiện đại hóa bệnh viện cũ.", ["modernise|ˈmɒdənaɪz|hiện đại hóa"]),
 fw("The doctors ___ removed a coin from the baby's stomach. (SUCCESS)", "successfully", "success → successful → successfully (trạng từ): thành công.", "Bổ nghĩa cho động từ removed → trạng từ.", "Các bác sĩ đã lấy thành công đồng xu khỏi dạ dày em bé.", ["successfully|səkˈsesfəli|một cách thành công"]),
 fw("The twins often ___ about which film to watch. (AGREE)", "disagree", "dis- + agree: bất đồng.", "about which film to watch → bất đồng; chủ ngữ số nhiều → disagree.", "Hai anh em sinh đôi thường bất đồng về việc xem phim nào.", ["disagree|ˌdɪsəˈɡriː|bất đồng"]),
], """• -able: tính từ. • -ship: danh từ. • -ise: động từ. • trạng từ + động từ. • dis-: không.""")

cl = ("""Ten years ago, most travellers carried a paper map. Today, nearly everyone uses a map on a phone. An online map {1} people to find the quickest road in a few seconds, and it can even warn them about traffic jams.

Drivers can share information {2} each other. For example, if there is an accident, one driver reports it and thousands of {3} people see the message immediately. Small restaurants and hotels like online maps, too, because customers can find them without asking the way.

However, it {4} not always wise to trust a phone completely. Sometimes the map is wrong, and drivers end up on a narrow path or in front of a river. In the mountains there may be no signal at all. So before you {5} home, look at the whole journey first and remember the names of a few villages on the way.""", [
 ("allows|lets|makes|says", "allow somebody to V: cho phép ai làm gì.", "Phía sau có to find → allows.", ("let sb + V, không có to.", "make sb + V, không có to.", "say không đi với tân ngữ chỉ người như vậy.")),
 ("with|for|to|by", "share something with somebody: chia sẻ với ai.", "share information with each other.", ("Không nói share for each other với nghĩa này.", "Không nói share to.", "Không nói share by.")),
 ("other|another|others|the others", "other + danh từ số nhiều.", "thousands of other people.", ("another + danh từ số ít.", "others đứng một mình, không có danh từ theo sau.", "the others đứng một mình.")),
 ("is|are|can|does", "It is (not) + tính từ + to V.", "it is not always wise to trust.", ("it không đi với are.", "Sau can cần động từ nguyên mẫu.", "does không đi với tính từ wise.")),
 ("leave|go|come|attend", "leave home: rời khỏi nhà.", "before you leave home.", ("go home: về nhà, trái ý.", "come home: về nhà, trái ý.", "attend: tham dự.")),
], """• allow sb to V. • share with. • other + danh từ số nhiều. • It is wise to V. • leave home.""",
"""Mười năm trước, phần lớn khách du lịch mang theo bản đồ giấy. Ngày nay, gần như ai cũng dùng bản đồ trên điện thoại. Bản đồ trực tuyến {1} cho phép người ta tìm con đường nhanh nhất trong vài giây, và còn có thể cảnh báo về tắc đường.

Các tài xế có thể chia sẻ thông tin {2} với nhau. Chẳng hạn, nếu có tai nạn, một tài xế báo lại và hàng nghìn người {3} khác thấy tin ngay lập tức. Các nhà hàng, khách sạn nhỏ cũng thích bản đồ trực tuyến, vì khách có thể tìm đến mà không cần hỏi đường.

Tuy nhiên, không phải lúc nào tin hoàn toàn vào điện thoại cũng {4} là khôn ngoan. Đôi khi bản đồ sai, và tài xế đi vào lối hẹp hoặc đến trước một con sông. Trên núi có thể không có sóng. Vì vậy, trước khi {5} rời nhà, hãy xem toàn bộ hành trình và nhớ tên vài ngôi làng trên đường.""")

reading = ("""A day in the mountains can be wonderful, but every year some hikers get lost or hurt because they are not well prepared.

Start by choosing a path that suits you. If you have never hiked before, do not try to climb the highest mountain first. Check the weather forecast the evening before and be ready to change your plans. It is no shame to stay at home if a storm is coming. Tell someone where you are going and what time you expect to be back.

Pack light, but do not leave out the important things: water, some food, a raincoat, a torch and a small first-aid box. Wear shoes that you have already walked in many times, because new ones may hurt your feet. A phone is useful, but cold weather makes the battery run down quickly, so keep it in an inside pocket.

On the way, drink a little water often instead of waiting until you are thirsty. Stay with your group and walk at the speed of the slowest person. If you do get lost, stay calm and stay where you are; it is much easier for rescuers to find someone who is not moving. Finally, take all your rubbish home with you.""", [
 ask("Which can be the best title for the passage?", "Advice for hikers|The highest mountains in the world|How to choose a phone|Weather in the mountains", "Tiêu đề phải bao quát cả bài.", "Cả bài gồm các lời khuyên cho người đi bộ leo núi.", ("Bài không kể tên núi.", "Điện thoại chỉ là một chi tiết.", "Thời tiết chỉ là một chi tiết."), "Tiêu đề phù hợp nhất? – Lời khuyên cho người đi bộ leo núi."),
 ask("Which of these is NOT advisable according to the passage?", "Wearing new shoes for a long walk.|Checking the weather forecast.|Taking a torch.|Telling someone about your plan.", "Tìm việc bài khuyên không nên làm.", "Đoạn 3: new ones may hurt your feet.", ("Đoạn 2 khuyên nên làm.", "Đoạn 3 khuyên nên mang.", "Đoạn 2 khuyên nên làm."), "Việc nào KHÔNG nên làm? – Đi giày mới khi đi đường dài."),
 ask("Why should you keep your phone in an inside pocket?", "To keep the battery warm.|To stop people stealing it.|To use it more easily.|To keep it dry in the rain.", "Tìm từ battery ở đoạn 3.", "Trời lạnh làm pin nhanh hết → giữ điện thoại ấm.", ("Bài không nói đến trộm.", "Bài không nêu lí do này.", "Bài không nêu lí do này."), "Vì sao nên để điện thoại ở túi trong? – Để giữ ấm cho pin."),
 ask("The word “it” in “keep it in an inside pocket” refers to ___.", "a phone|the battery|the weather|a raincoat", "Tìm danh từ là chủ ngữ của câu.", "A phone is useful … so keep it → a phone.", ("Pin nằm trong điện thoại, không để riêng.", "Thời tiết không thể bỏ túi.", "Áo mưa được nhắc ở câu trước, không liên quan đến pin."), "Từ “it” chỉ điện thoại."),
 ask("It can be inferred from the passage that a lost hiker should ___.", "wait for help in one place|walk faster to find the path|throw away the heavy things|drink all the water at once", "Đọc câu về get lost ở đoạn cuối.", "stay where you are; it is much easier for rescuers to find someone who is not moving.", ("Trái với lời khuyên đứng yên.", "Bài không khuyên vứt đồ.", "Bài khuyên uống từng ít một."), "Người bị lạc nên đợi giúp đỡ ở một chỗ."),
], """Bài đọc gồm nhiều lời khuyên, sắp theo trình tự: chuẩn bị → đồ mang theo → trên đường đi. Câu hỏi NOT advisable: tìm việc trái với lời khuyên.""",
"""Một ngày trên núi có thể rất tuyệt, nhưng năm nào cũng có người bị lạc hoặc bị thương vì không chuẩn bị kĩ.

Hãy bắt đầu bằng việc chọn con đường hợp với mình. Nếu chưa từng leo núi, đừng cố leo ngọn cao nhất trước tiên. Hãy xem dự báo thời tiết vào tối hôm trước và sẵn sàng thay đổi kế hoạch. Ở nhà khi sắp có bão không có gì đáng xấu hổ. Hãy cho ai đó biết bạn đi đâu và dự định mấy giờ về.

Mang ít đồ, nhưng đừng bỏ sót những thứ quan trọng: nước, một ít đồ ăn, áo mưa, đèn pin và một hộp sơ cứu nhỏ. Hãy đi đôi giày bạn đã đi nhiều lần, vì giày mới có thể làm đau chân. Điện thoại rất có ích, nhưng trời lạnh làm pin nhanh hết, vì vậy hãy để nó ở túi trong.

Trên đường đi, hãy uống từng ít nước nhiều lần thay vì đợi đến khi khát. Đi cùng nhóm và đi theo tốc độ của người chậm nhất. Nếu bị lạc, hãy bình tĩnh và đứng yên tại chỗ; đội cứu hộ dễ tìm thấy một người không di chuyển hơn nhiều. Cuối cùng, hãy mang hết rác của bạn về nhà.""")

rws = ([
 rw("“I'm studying for my exams now,” Hanh said.", "Hanh said that", "she was studying for her exams {then|now|at that time|at that moment} || she is studying for her exams now", "Câu tường thuật: am studying → was studying; now → then.", "I'm studying for my → she was studying for her.", "Hạnh nói lúc đó cô ấy đang ôn thi."),
 rw("He hasn't played table tennis since last summer.", "The last time", "he played table tennis was last summer", "haven't/hasn't V3 since … = The last time + quá khứ đơn + was ….", "hasn't played since → The last time he played was.", "Lần cuối anh ấy chơi bóng bàn là mùa hè năm ngoái."),
 rw("This tent is very big. Six people can sleep in it.", "This tent is big", "enough for {six|6} people to sleep in || enough {that|so that} {six|6} people can sleep in it", "tính từ + enough + for sb + to V.", "big enough for six people to sleep in (không có it).", "Chiếc lều này đủ rộng cho sáu người ngủ."),
 rw("My father was busy, but he came to my school concert.", "Although", "my father was busy, he came to my school concert || he was busy, my father came to my school concert", "Although + mệnh đề, không dùng but.", "but → Although.", "Mặc dù bận, bố tôi vẫn đến buổi hòa nhạc của trường."),
 rw("The dentist is checking my sister's teeth.", "My sister's teeth", "are being checked {|by the dentist}", "Bị động hiện tại tiếp diễn: am/is/are being + V3.", "is checking → are being checked (teeth là số nhiều).", "Răng của em gái tôi đang được nha sĩ kiểm tra."),
], """• was V-ing trong câu tường thuật. • The last time. • adj + enough + for sb to V. • Although. • are being V3.""")

cues = ([
 cu("I / can / not / play / outside / because / I / have to / help / my father.", "I {cannot|can't|can not} play outside because I have to help my father || I {could not|couldn't} play outside because I had to help my father", "can't + V; have to + V.", "can't play … because I have to help.", "Tôi không chơi ngoài trời được vì phải giúp bố."),
 cu("We / collect / used paper / raise / money / poor students.", "We {collect|are collecting|collected|will collect} used paper to raise money for poor students", "to V chỉ mục đích; raise money for.", "to raise money for.", "Chúng tôi thu gom giấy đã dùng để gây quỹ cho học sinh nghèo."),
 cu("Wind / be / clean / cheap / source / energy.", "Wind is a clean and cheap source of energy || Wind is a clean, cheap source of energy || Wind is a clean cheap source of energy", "a source of energy; nối hai tính từ bằng and.", "is a clean and cheap source of.", "Gió là nguồn năng lượng sạch và rẻ."),
 cu("Why / not / we / ask / the teacher / explain / this lesson / again / ?", "Why don't we ask the teacher to explain this lesson again? || Why not ask the teacher to explain this lesson again? || Why do we not ask the teacher to explain this lesson again?", "Why don't we + V? để gợi ý; ask somebody to V.", "Why don't we ask … to explain.", "Sao chúng ta không nhờ cô giáo giảng lại bài này?"),
 cu("Although / he / be / hungry, / he / share / his bread / his friend / yesterday.", "Although he was hungry, he shared his bread with his friend yesterday", "Although + mệnh đề; share something with somebody.", "was hungry; shared … with.", "Mặc dù đói, hôm qua cậu ấy vẫn chia bánh mì cho bạn."),
], """• can't … because. • raise money for. • a source of energy. • Why don't we + V? • share with.""")

build(25, Y21, phon, mcq, wfs, cl, reading, rws, cues)
