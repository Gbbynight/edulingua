from kit10 import *
seed(36)

phon = ([
 p("incl**u**de|ɪnˈkluːd|uː|bao gồm", "l**u**cky|ˈlʌki|ʌ|may mắn", "h**u**ngry|ˈhʌŋɡri|ʌ|đói", "c**u**stom|ˈkʌstəm|ʌ|phong tục"),
 p("s**e**vere|sɪˈvɪə|ɪ|dữ dội", "sp**e**nd|spend|e|dành, tiêu", "**e**ducated|ˈedʒukeɪtɪd|e|có học thức", "m**e**mber|ˈmembə|e|thành viên"),
 p("w**ea**r|weə|eə|mặc", "sp**ea**k|spiːk|iː|nói", "m**ea**t|miːt|iː|thịt", "r**ea**d|riːd|iː|đọc"),
 p("**wh**o|huː|h|ai", "**w**ater|ˈwɔːtə|w|nước", "**w**indow|ˈwɪndəʊ|w|cửa sổ", "**w**ait|weɪt|w|chờ"),
 p("friend**s**|frendz|z|bạn bè", "cook**s**|kʊks|s|đầu bếp", "map**s**|mæps|s|bản đồ", "hat**s**|hæts|s|mũ"),
], """• u trong lucky, hungry, custom đọc /ʌ/; include đọc /uː/. • e trong spend, educated, member đọc /e/; e đầu severe đọc /ɪ/.
• ea trong speak, meat, read đọc /iː/; wear đọc /eə/. • wh trong who đọc /h/. • -s đọc /s/ sau /k, p, t/; friends tận cùng /d/ → /z/.""")

mcq = ([
 mc(G, "___ the shoes were expensive, my father bought them for me.", "Although|Because of|So|Therefore", "Although: mặc dù.", "Đắt nhưng vẫn mua → Although.", ("Because of + danh từ và sai nghĩa.", "So không đứng đầu mệnh đề phụ.", "Therefore: vì thế, sai nghĩa."), "Mặc dù đôi giày đắt, bố vẫn mua cho tôi."),
 mc(G, "If you ___ more slowly, I would understand you.", "spoke|speak|will speak|speaking", "Điều kiện loại 2: If + quá khứ đơn, would + V.", "would understand → spoke.", ("speak dùng trong câu loại 1.", "Không dùng will sau if.", "Thiếu động từ chia."), "Nếu bạn nói chậm hơn, tôi sẽ hiểu."),
 mc(V, "If you don't know the word, ___ it up in a dictionary.", "look|get|turn|take", "look something up: tra cứu.", "tra từ điển → look it up.", ("get up: thức dậy.", "turn up: vặn to, xuất hiện.", "take up: bắt đầu một sở thích."), "Nếu không biết từ đó, hãy tra từ điển."),
 mc(G, "The man ___ repaired our roof is my friend's uncle.", "who|which|whose|whom", "who thay cho người, làm chủ ngữ.", "The man … repaired → who.", ("which thay cho vật.", "whose + danh từ.", "whom làm tân ngữ."), "Người đàn ông sửa mái nhà cho chúng tôi là chú của bạn tôi."),
 mc(G, "The librarian asked Mai ___.", "what she was looking for|what was she looking for|what is she looking for|what does she look for", "Câu hỏi gián tiếp: từ hỏi + S + V (lùi thì).", "what she was looking for.", ("Câu gián tiếp không đảo.", "Câu gián tiếp không đảo, phải lùi thì.", "Câu gián tiếp không dùng does."), "Cô thủ thư hỏi Mai đang tìm gì."),
 mc(G, "It ___ in this area for nearly two months, so the wells are dry.", "hasn't rained|doesn't rain|didn't rain|won't rain", "Hiện tại hoàn thành với for, kết quả ở hiện tại.", "for nearly two months; giếng đang cạn → hasn't rained.", ("Hiện tại đơn không đi với for nghĩa này.", "Kết quả còn ở hiện tại nên không dùng quá khứ đơn.", "Tương lai không hợp nghĩa."), "Gần hai tháng nay vùng này không mưa nên giếng cạn."),
 mc(G, "The shops are always full of people ___ Christmas time.", "at|on|of|to", "at Christmas time: vào dịp Giáng sinh.", "Cụm cố định at Christmas time.", ("on Christmas Day, nhưng at Christmas time.", "Sai giới từ.", "Sai giới từ."), "Các cửa hàng luôn đông người vào dịp Giáng sinh."),
 mc(C, "Old man: “Thank you for carrying my bag, dear.” – Girl: “___”", "You're welcome.|Thanks a lot.|Yes, please.|Congratulations!", "Đáp lại lời cảm ơn: You're welcome.", "Được cảm ơn → You're welcome.", ("Đây lại là lời cảm ơn.", "Nhận lời mời.", "Lời chúc mừng."), "Ông cụ: “Cảm ơn cháu đã xách túi giúp ông.” – Cô bé: “Không có gì ạ.”"),
 mc(G, "The little girl was ___ about her first day at school.", "excited|exciting|excite|excitement", "excited about: hào hứng về (tả người).", "The little girl was excited.", ("exciting tả sự việc.", "was cần tính từ.", "was cần tính từ."), "Cô bé hào hứng về ngày đầu đi học."),
 mc(G, "Nobody forgot the homework today, ___?", "did they|didn't they|did he not|do they", "Nobody mang nghĩa phủ định → đuôi khẳng định, dùng they.", "Nobody forgot → did they?", ("Nobody đã phủ định nên đuôi phải khẳng định.", "Đuôi phải khẳng định.", "Câu ở quá khứ."), "Hôm nay không ai quên bài tập, đúng không?"),
], """• Although. • điều kiện loại 2. • look up. • who. • câu hỏi gián tiếp. • haven't/hasn't V3 for. • at Christmas time. • You're welcome. • excited about. • Nobody …, did they?""")

wfs = ([
 fw("My parents take great ___ in their garden. (PROUD)", "pride", "proud → pride (danh từ): niềm tự hào.", "take pride in: tự hào về.", "Bố mẹ tôi rất tự hào về khu vườn của mình.", ["pride|praɪd|niềm tự hào"]),
 fw("The people in this small town are very ___ to visitors. (FRIEND)", "friendly", "friend → friendly (tính từ): thân thiện.", "are very + tính từ → friendly.", "Người dân thị trấn nhỏ này rất thân thiện với du khách.", ["friendly|ˈfrendli|thân thiện"]),
 fw("The singer has a ___ voice. (BEAUTY)", "beautiful", "beauty → beautiful (tính từ): đẹp, hay.", "a + tính từ + voice → beautiful.", "Ca sĩ có giọng hát hay.", ["beautiful|ˈbjuːtɪfl|đẹp, hay"]),
 fw("I didn't ___ my old friend at first because he had grown so tall. (RECOGNITION)", "recognize|recognise", "recognition → recognize/recognise (động từ): nhận ra.", "didn't + động từ nguyên thể.", "Lúc đầu tôi không nhận ra bạn cũ vì cậu ấy cao quá.", ["recognize|ˈrekəɡnaɪz|nhận ra"]),
 fw("The hospital needs money to ___ its equipment. (MODERN)", "modernize|modernise", "modern → modernize/modernise (động từ): hiện đại hóa.", "to + động từ → modernize.", "Bệnh viện cần tiền để hiện đại hóa thiết bị.", ["modernize|ˈmɒdənaɪz|hiện đại hóa"]),
], """• take pride in. • friend + -ly = tính từ. • a + tính từ + danh từ. • didn't + V. • -ize tạo động từ.""")

cl = ("""Most of us think that we are good listeners, but listening is {1} more difficult than hearing. When we hear, sounds simply come into our ears. When we listen, we have to think about what the other person means.

Good listening can be divided {2} three steps. First, stop what you are doing and look at the speaker. Put your phone away! Second, don't interrupt. Wait until the person has finished, even if you already have an answer. Third, show that you have understood. This {3} asking short questions and saying the main idea again in your own words.

Why is this so {4}? People who listen well make friends easily and have fewer arguments. They also learn more, because you cannot learn anything new while you are talking. In some companies, new workers even have to take a listening {5} before they get the job.""", [
 ("much|very|many|lot", "much + so sánh hơn: hơn nhiều.", "much more difficult than.", ("very không đi với so sánh hơn.", "many không đi trước more + tính từ.", "Cần a lot, thiếu a.")),
 ("into|to|for|with", "divide into: chia thành.", "divided into three steps.", ("Không nói divided to three steps.", "Không nói divided for.", "Không nói divided with.")),
 ("includes|consists|contains of|is included", "include + V-ing/danh từ: bao gồm.", "This includes asking short questions.", ("consist phải đi với of.", "contain không đi với of.", "Sai thể.")),
 ("important|importance|importantly|unimportant", "Sau is so cần tính từ.", "Câu sau nêu lợi ích → important.", ("Danh từ không đứng sau is so.", "Trạng từ không đứng sau is so.", "Trái nghĩa với các câu sau.")),
 ("test|proof|prize|speech", "take a test: làm bài kiểm tra.", "take a listening test.", ("proof: bằng chứng.", "prize: giải thưởng.", "speech: bài phát biểu.")),
], """• much + so sánh hơn. • divide into. • include, khác consist of. • is so + tính từ. • take a test.""",
"""Phần lớn chúng ta nghĩ mình biết lắng nghe, nhưng lắng nghe khó hơn {1} nhiều so với nghe thấy. Khi nghe thấy, âm thanh chỉ đơn giản lọt vào tai. Khi lắng nghe, ta phải nghĩ xem người kia muốn nói gì.

Lắng nghe tốt có thể chia {2} thành ba bước. Thứ nhất, dừng việc đang làm và nhìn người nói. Cất điện thoại đi! Thứ hai, đừng ngắt lời. Hãy đợi đến khi người đó nói xong, dù bạn đã có câu trả lời. Thứ ba, cho thấy bạn đã hiểu. Việc này {3} bao gồm đặt câu hỏi ngắn và nhắc lại ý chính bằng lời của mình.

Vì sao điều này {4} quan trọng đến vậy? Người biết lắng nghe dễ kết bạn và ít cãi nhau hơn. Họ cũng học được nhiều hơn, vì bạn không thể học điều gì mới khi đang nói. Ở một số công ti, nhân viên mới còn phải làm bài {5} kiểm tra nghe trước khi được nhận.""")

reading = ("""Not long ago, if you wanted to learn how to fix a bike or bake bread, you asked your grandparents or bought a book. Today, most young people do something else first: they look for a video.

How-to videos can teach you almost anything. Some show you how to tie a tie or remove a stain. Others explain how to draw a horse or solve a Maths problem. Because you can see every movement, they are often clearer than written instructions. You can also stop the video, go back and watch the hard part again. A book cannot show you that, and a busy teacher may not have time for it.

However, not every video is worth your time. Anybody can make one, so the person on the screen may not be an expert. Some tricks don't work at all, and a few are dangerous, especially those with fire, electricity or strong chemicals. Before you try something, check who made the video and read the comments. If you are not sure, ask an adult.

Remember, too, that watching is not the same as doing. You may watch ten videos about swimming, but you will not learn to swim until you get into the water. Choose one good video, turn it off when it ends, and start practising.""", [
 ask("What is the passage mainly about?", "Learning from how-to videos|How to bake bread|Buying books online|Learning to swim", "Hỏi ý chính: từ lặp lại là how-to videos.", "Các đoạn nói lợi ích, hạn chế và cách dùng video hướng dẫn.", ("Chỉ là một ví dụ.", "Bài không nói mua sách trên mạng.", "Chỉ là một ví dụ."), "Bài chủ yếu nói về việc học từ video hướng dẫn."),
 ask("What does the word “it” in “a busy teacher may not have time for it” refer to?", "showing the hard part again|making a video|buying a book|solving a Maths problem", "Xem ý ngay trước: go back and watch the hard part again.", "it = cho xem lại phần khó.", ("Bài không nói giáo viên làm video.", "Bài không nói vậy.", "Đó chỉ là ví dụ về nội dung video."), "Từ “it” chỉ việc chỉ lại phần khó."),
 ask("Why are videos often clearer than written instructions?", "You can see every movement.|They are always made by experts.|They are shorter than books.|They have music.", "Tìm clearer ở đoạn 2.", "Đoạn 2: Because you can see every movement.", ("Trái với đoạn 3.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao video thường rõ hơn hướng dẫn viết? – Vì thấy được từng động tác."),
 ask("According to paragraph 3, what should you do before trying something?", "Find out who made the video.|Watch ten more videos.|Write a comment.|Buy strong chemicals.", "Tìm Before you try something ở đoạn 3.", "Đoạn 3: check who made the video and read the comments.", ("Bài không khuyên vậy.", "Nên đọc bình luận, không phải viết.", "Hóa chất mạnh là thứ nguy hiểm."), "Theo đoạn 3, trước khi thử nên làm gì? – Xem ai làm video."),
 ask("What can we infer from the last paragraph?", "People only learn a skill by practising it.|Swimming videos are useless for everyone.|Long videos are better than short ones.|People should learn without videos.", "Suy luận từ watching is not the same as doing.", "Phải xuống nước mới biết bơi → phải luyện tập.", ("Bài chỉ nói xem thôi chưa đủ.", "Bài không so sánh độ dài.", "Bài khuyên chọn một video tốt."), "Đoạn cuối cho thấy phải luyện tập mới học được kĩ năng."),
], """Bài đọc nói về video hướng dẫn: lợi ích, điều cần cẩn thận, lời khuyên. Câu infer: tìm ý được ngụ ý, không chép nguyên văn.""",
"""Cách đây không lâu, nếu muốn học sửa xe đạp hay nướng bánh mì, bạn hỏi ông bà hoặc mua sách. Ngày nay, phần lớn người trẻ làm việc khác trước: họ tìm video.

Video hướng dẫn có thể dạy bạn gần như mọi thứ. Có video chỉ cách thắt cà vạt hoặc tẩy vết bẩn. Video khác giải thích cách vẽ con ngựa hay giải một bài toán. Vì thấy được từng động tác, chúng thường rõ hơn hướng dẫn viết. Bạn cũng có thể dừng video, quay lại và xem lại phần khó. Sách không cho bạn xem được như thế, còn một giáo viên bận rộn có thể không có thời gian.

Tuy nhiên, không phải video nào cũng đáng xem. Ai cũng làm video được, nên người trên màn hình có thể không phải chuyên gia. Một số mẹo hoàn toàn không hiệu quả, và vài mẹo nguy hiểm, nhất là những mẹo dùng lửa, điện hoặc hóa chất mạnh. Trước khi thử, hãy xem ai làm video và đọc bình luận. Nếu không chắc, hãy hỏi người lớn.

Cũng nên nhớ rằng xem không giống như làm. Bạn có thể xem mười video về bơi lội, nhưng sẽ không biết bơi cho đến khi xuống nước. Hãy chọn một video tốt, tắt đi khi hết, và bắt đầu luyện tập.""")

rws = ([
 rw("You will miss the beginning of the film unless you leave now.", "If you", "{don't|do not} leave now, you {will|'ll} miss the beginning of the film", "Unless = If … not.", "unless you leave → If you don't leave.", "Nếu không đi ngay, bạn sẽ lỡ phần đầu phim."),
 rw("We couldn't sleep because the music was very loud.", "The music was so", "loud that we {couldn't|could not} sleep", "so + tính từ + that: quá … đến nỗi.", "very loud → so loud that.", "Nhạc to đến nỗi chúng tôi không ngủ được."),
 rw("The house is small, but it is very comfortable.", "Although", "the house is small, it is very comfortable || it is small, the house is very comfortable", "but = Although (bỏ but).", "Although + the house is small.", "Mặc dù nhỏ, ngôi nhà rất thoải mái."),
 rw("They opened a new swimming pool in our town last month.", "A new swimming pool", "was opened in our town last month {|by them} || was opened last month in our town", "Bị động quá khứ đơn: was + V3.", "opened → was opened.", "Một bể bơi mới được khai trương ở thị trấn tôi tháng trước."),
 rw("“You shouldn't stay up so late, Hung,” said his mother.", "Hung's mother advised", "{him|Hung} not to stay up so late || {him|Hung} against staying up so late || {him|Hung} that he {shouldn't|should not} stay up so late", "advise sb (not) to V: khuyên ai (không) làm gì.", "shouldn't stay → not to stay.", "Mẹ khuyên Hùng không nên thức khuya như vậy."),
], """• If … not. • so … that. • Although (bỏ but). • was V3. • advise sb not to V.""")

cues = ([
 cu("It / be / dangerous / swim / this river.", "{It is|It's} dangerous to swim in this river", "It is + tính từ + to V.", "dangerous to swim in.", "Bơi ở con sông này rất nguy hiểm."),
 cu("Three days ago, / Lan / not go / school / because / she / have / a cold.", "Three days ago, Lan {didn't|did not} go to school because she had a cold", "ago → quá khứ đơn.", "didn't go; had.", "Ba ngày trước Lan không đi học vì bị cảm."),
 cu("My uncle / be / a driver / but / he / not like / drive / night.", "My uncle is a driver but he {doesn't|does not} like {driving|to drive} at night || My uncle is a driver, but he {doesn't|does not} like {driving|to drive} at night", "like + V-ing; at night.", "doesn't like driving at night.", "Chú tôi là tài xế nhưng không thích lái xe ban đêm."),
 cu("The more / you / read, / the more / you / learn.", "The more you read, the more you learn", "The more …, the more …: càng … càng ….", "The more you read, the more you learn.", "Càng đọc nhiều, bạn càng học được nhiều."),
 cu("The students / be / asked / keep / their classroom / clean.", "The students {are|were} asked to keep their classroom clean", "be asked to V; keep sth + tính từ.", "are asked to keep … clean.", "Học sinh được yêu cầu giữ lớp học sạch sẽ."),
], """• It is + adj + to V. • ago + quá khứ đơn. • at night. • The more …, the more …. • be asked to V.""")

build(36, Y21, phon, mcq, wfs, cl, reading, rws, cues)
