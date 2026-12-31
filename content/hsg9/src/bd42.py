from kit9 import *

mcq = ([
 mc(G, "Hard ___, the team could not open the frozen gate.", "as they tried|they tried|as tried they|were they trying", "Adv + as + S + V: mặc dù.", "→ Hard as they tried.", ("Thiếu as.", "Sai trật tự từ.", "Sai cấu trúc."), "Dù cố hết sức, cả đội vẫn không mở được cánh cổng đóng băng."),
 mc(G, "My uncle speaks four languages, ___ he never went to university.", "even though|despite|however|as though", "even though + mệnh đề: mặc dù.", "Hai ý trái ngược → even though.", ("despite + danh từ/V-ing.", "however cần dấu chấm hoặc chấm phẩy.", "as though: như thể."), "Chú tôi nói được bốn thứ tiếng dù chưa từng học đại học."),
 mc(G, "The path is all wet. It ___ in the night.", "must have rained|can't have rained|must rain|should have rained", "must have V3: chắc hẳn đã.", "Đường ướt hết → chắc đã mưa.", ("can't have: chắc chắn không.", "must rain nói về hiện tại.", "should have: đáng lẽ đã."), "Lối đi ướt hết cả. Chắc đêm qua trời mưa."),
 mc(G, "Not for one second ___ that the dog would bite.", "did I think|I thought|I did think|thought I", "Not for one second đứng đầu → đảo ngữ.", "→ did I think.", ("Thiếu đảo ngữ.", "Thiếu đảo ngữ.", "Cần trợ động từ did."), "Không một giây nào tôi nghĩ con chó sẽ cắn."),
 mc(G, "The doctor insisted that Mr Hoa ___ in bed until Monday.", "stay|to stay|staying|will stay", "insist that + S + V nguyên mẫu.", "→ that Mr Hoa stay.", ("Không dùng to V sau that + S.", "Không dùng V-ing sau that + S.", "Không dùng will."), "Bác sĩ khăng khăng bảo ông Hòa phải nằm nghỉ tới thứ Hai."),
 mc(G, "___ awful news! I hope nobody was hurt.", "What|What an|How|Such an", "What + (adj) + danh từ không đếm được!", "news không đếm được → What awful news!", ("news không đi với a/an.", "How + tính từ, không có danh từ sau.", "news không đi với a/an."), "Tin dữ quá! Tôi mong không ai bị thương."),
 mc(V, "She is allergic ___ milk, so she drinks tea without it.", "to|with|from|of", "allergic to: dị ứng với.", "→ allergic to milk.", ("Không nói allergic with.", "Không nói allergic from.", "Không nói allergic of."), "Cô ấy dị ứng với sữa nên uống trà không sữa."),
 mc(V, "After prison he turned over a new ___ and opened a small bakery.", "leaf|page|book|chapter", "turn over a new leaf: làm lại cuộc đời.", "Thành ngữ → leaf.", ("turn over a page: lật trang sách.", "Không có thành ngữ này.", "Không có thành ngữ này."), "Ra tù, anh làm lại cuộc đời và mở một tiệm bánh nhỏ."),
 mc(V, "We were ___ up by a herd of cows for nearly an hour.", "held|taken|brought|turned", "hold up: làm chậm trễ, chặn lại.", "Đàn bò chắn đường → held up.", ("take up: chiếm (chỗ, thời gian).", "bring up: nuôi dạy.", "turn up: xuất hiện."), "Chúng tôi bị một đàn bò chặn lại gần một tiếng."),
 mc(V, "My brother could not bear to ___ with his old football boots.", "part|leave|separate from|go", "part with: rời bỏ, cho đi.", "+ with → part.", ("Không nói leave with theo nghĩa này.", "Thừa from.", "go with: đi cùng, hợp với."), "Em trai tôi không nỡ bỏ đôi giày bóng đá cũ."),
 mc(V, "Which secondary school did you ___ before you moved here?", "attend|go|study|join in", "attend a school: học ở trường.", "Tân ngữ trực tiếp → attend.", ("go to a school.", "study at a school.", "join in: tham gia (hoạt động)."), "Trước khi chuyển tới đây bạn học trường cấp hai nào?"),
 mc(C, "“How much did that painting cost you?” – “___”", "I'd rather not say.|I'd rather don't say.|That's very cheap of you.|You can say that again.", "Từ chối trả lời lịch sự: I'd rather not say.", "would rather not + V.", ("Sai ngữ pháp: would rather not.", "Không phù hợp câu hỏi.", "Dùng để đồng tình hoàn toàn."), "“Bức tranh đó bạn mua bao nhiêu tiền?” – “Mình không muốn nói thì hơn.”"),
], """• Hard as they tried. • even though. • must have V3. • Not for one second + đảo ngữ. • insist that S + V nguyên mẫu. • What awful news! • allergic to; turn over a new leaf; hold up; part with; attend; I'd rather not say.""")

wfs = ([
 fw("Can you ___ this ten-page article in fifty words? (SUMMARY)", "summarise|summarize", "summary → summarise: tóm tắt.", "Can you + động từ nguyên mẫu.", "Bạn có thể tóm tắt bài báo mười trang này trong năm mươi từ không?", ["summarise|ˈsʌməraɪz|tóm tắt"]),
 fw("Your ticket is ___ only on the day that you buy it. (VALIDATE)", "valid", "validate → valid: có hiệu lực.", "is + tính từ.", "Vé của bạn chỉ có giá trị trong ngày mua.", ["valid|ˈvælɪd|có hiệu lực"]),
 fw("I love the ___ of this room: one table, one chair, one window. (SIMPLE)", "simplicity", "simple → simplicity: sự giản dị.", "the … of → danh từ.", "Tôi thích sự giản dị của căn phòng này: một cái bàn, một cái ghế, một ô cửa sổ.", ["simplicity|sɪmˈplɪsəti|sự giản dị"]),
 fw("The two keys look ___, but only one of them opens the door. (IDENTITY)", "identical", "identity → identical: giống hệt.", "look + tính từ.", "Hai chiếc chìa khóa trông giống hệt nhau, nhưng chỉ một chiếc mở được cửa.", ["identical|aɪˈdentɪkl|giống hệt"]),
 fw("Books in the library are ___ by subject. (CLASS)", "classified", "class → classify → classified: được phân loại.", "are … by → bị động.", "Sách trong thư viện được phân loại theo chủ đề.", ["classify|ˈklæsɪfaɪ|phân loại"]),
 fw("The town has both a fishing port and a ___ port. (COMMERCE)", "commercial", "commerce → commercial: thương mại.", "Trước port cần tính từ.", "Thị trấn có cả cảng cá lẫn cảng thương mại.", ["commercial|kəˈmɜːʃl|thuộc thương mại"]),
 fw("It is wrong to ___ about a whole country after one short visit. (GENERAL)", "generalise|generalize", "general → generalise: khái quát hóa, quơ đũa cả nắm.", "It is wrong to + động từ.", "Thật sai lầm khi quơ đũa cả nắm về cả một đất nước sau một chuyến thăm ngắn.", ["generalise|ˈdʒenrəlaɪz|khái quát hóa"]),
 fw("Small children can't always ___ between dreams and real life. (DIFFERENT)", "differentiate", "different → differentiate: phân biệt.", "can't + động từ; differentiate between.", "Trẻ nhỏ không phải lúc nào cũng phân biệt được giấc mơ với đời thực.", ["differentiate|ˌdɪfəˈrenʃieɪt|phân biệt"]),
], """• summarise, classified, generalise, differentiate. • valid, identical, commercial. • simplicity.""")

errors = ([
 fix("Yesterday Tuan said that he [has to] finish his model before dinner.", "had to", "Lời nói gián tiếp: has to → had to.", "said … → had to.", "Hôm qua Tuấn nói cậu phải làm xong mô hình trước bữa tối."),
 fix("The price of rice and vegetables [have] gone up since May.", "has", "Chủ ngữ chính The price: số ít.", "→ The price … has.", "Giá gạo và rau đã tăng từ tháng Năm."),
 fix("Lien [can't hardly] see the board without her glasses.", "can hardly|can't|cannot|could hardly", "hardly đã mang nghĩa phủ định.", "→ can hardly see.", "Không có kính, Liên hầu như không nhìn thấy bảng."),
 fix("Our flat is [in] the ninth floor.", "on", "on the … floor: ở tầng.", "→ on the ninth floor.", "Căn hộ của chúng tôi ở tầng chín."),
 fix("Every one of the drivers [were] asked to show a licence.", "was", "Every one of + N số nhiều + V số ít.", "→ was asked.", "Từng tài xế đều được yêu cầu xuất trình bằng lái."),
], """• has to → had to (gián tiếp). • The price of … + V số ít. • hardly đã phủ định. • on the ninth floor. • Every one of … + V số ít.""")

preps = ([
 pp("The small hotel is well equipped ___ everything a family needs.", "with", "equipped with: được trang bị.", "→ equipped with.", "Khách sạn nhỏ được trang bị đủ mọi thứ một gia đình cần."),
 pp("Try to focus ___ one problem at a time.", "on|upon", "focus on: tập trung vào.", "→ focus on.", "Hãy cố tập trung vào từng vấn đề một."),
 pp("All the younger players look up ___ the captain.", "to", "look up to: kính trọng.", "→ look up to.", "Tất cả cầu thủ trẻ đều kính trọng đội trưởng."),
 pp("I didn't like the plan, but I went along ___ it.", "with", "go along with: đồng ý theo.", "→ went along with it.", "Tôi không thích kế hoạch đó, nhưng vẫn làm theo."),
 pp("What do you think ___ my new haircut?", "of|about", "think of: nghĩ gì về.", "→ think of.", "Bạn thấy kiểu tóc mới của tôi thế nào?"),
], """• equipped with; focus on; look up to; go along with; think of.""")

cl = ("Đọc bài về những người thuận tay trái và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""About one person in ten is left-handed, and nobody is completely sure {1}. It runs in some families, but two right-handed parents can easily have a left-handed child.

In the past, many teachers thought that it was a bad habit. My grandfather was made {2} with his right hand, and if he forgot, the teacher hit him with a ruler. He still writes beautifully with his right hand, but he does everything {3} with his left.

These days nobody is punished, but the world is still built for the other nine people. Scissors hurt. The ink {4} dry before your hand moves across it. At a crowded table you hit your neighbour's elbow {5} you lift your spoon.

{6}, there are places where left-handers have an advantage. In tennis and boxing their opponents are not used to {7} them, so they are often surprised. There are more left-handers among top players in these sports than you would expect.

My little sister is left-handed. On her birthday Grandfather gave her a pair of left-handed scissors. She cut paper {8} the whole afternoon, and he sat and watched her. I had never seen him look so pleased.""",
[
 ("why|what|which|whose", "sure why: chắc chắn vì sao.", "Không ai rõ nguyên nhân → why.", ("what cần đóng vai trò chủ ngữ/tân ngữ.", "which: cái nào.", "whose: của ai.")),
 ("to write|write|writing|wrote", "Bị động: be made to V.", "→ was made to write.", ("Bị động của make cần to.", "Không dùng V-ing.", "Không dùng quá khứ.")),
 ("else|other|more|another", "everything else: mọi thứ khác.", "Sau everything → else.", ("other đứng trước danh từ.", "Không hợp nghĩa.", "another đứng trước danh từ số ít.")),
 ("doesn't|don't|hasn't|not", "doesn't dry: không khô kịp.", "Chủ ngữ The ink + dry (động từ) → doesn't.", ("The ink là danh từ không đếm được, đi với doesn't.", "hasn't + V3 (dried).", "Thiếu trợ động từ.")),
 ("every time|sometimes|all the time|at times", "every time + S + V: mỗi lần.", "Nối hai mệnh đề → every time.", ("Trạng từ, không nối mệnh đề.", "Trạng từ, không nối mệnh đề.", "Trạng từ, không nối mệnh đề.")),
 ("However|Therefore|For example|As a result", "However: tuy nhiên.", "Từ bất lợi chuyển sang lợi thế → However.", ("Therefore: vì vậy.", "For example: ví dụ.", "As a result: kết quả là.")),
 ("playing|play|played|be playing", "be used to V-ing: quen với việc.", "→ are not used to playing.", ("to ở đây là giới từ → V-ing.", "Sau to không dùng V3.", "Sai cấu trúc.")),
 ("for|at|since|until", "for + khoảng thời gian.", "→ for the whole afternoon.", ("at + thời điểm, không đi với the whole afternoon.", "since + mốc thời gian.", "until: cho tới khi.")),
],
"""• sure why; be made to V; everything else; doesn't dry; every time + mệnh đề; However; be used to V-ing; for the whole afternoon.""",
"""{1}Cứ mười người thì có khoảng một người thuận tay trái, và không ai hoàn toàn chắc vì sao. Một số gia đình có nhiều người như vậy, nhưng bố mẹ đều thuận tay phải vẫn dễ dàng sinh ra một đứa con thuận tay trái.

Ngày xưa, nhiều thầy cô nghĩ đó là thói quen xấu. {2}Ông tôi bị bắt viết bằng tay phải, và nếu ông quên, thầy giáo lấy thước đánh ông. {3}Đến giờ ông vẫn viết tay phải rất đẹp, nhưng mọi việc khác ông đều làm bằng tay trái.

Ngày nay không ai bị phạt nữa, nhưng thế giới vẫn được tạo ra cho chín người còn lại. Kéo làm đau tay. {4}Mực không kịp khô trước khi bàn tay bạn lướt qua. {5}Ở bàn ăn đông người, mỗi lần nhấc thìa bạn lại va vào khuỷu tay người bên cạnh.

{6}Tuy nhiên, có những nơi người thuận tay trái có lợi thế. {7}Trong quần vợt và quyền anh, đối thủ không quen đấu với họ nên thường bị bất ngờ. Trong số các vận động viên hàng đầu ở những môn này, người thuận tay trái nhiều hơn bạn tưởng.

Em gái tôi thuận tay trái. Vào sinh nhật em, ông tặng em một chiếc kéo dành cho người thuận tay trái. {8}Em cắt giấy suốt cả buổi chiều, còn ông ngồi nhìn em. Tôi chưa từng thấy ông vui như vậy.""")

reading = ("Đọc bài về cái ngáp và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""You will probably yawn before you reach the end of this page. That is not because the page is boring, or at least I hope not. It is because reading the word is often enough.

People used to believe that we yawn when we need more air. It sounds sensible, but it does not seem to be true. In one experiment, students were given extra oxygen to breathe, and they yawned exactly as much as before. Another idea is that a yawn cools the brain, rather like opening a window in a hot kitchen. There is some support for this, although not everyone is convinced. For something that all of us do every day, a yawn is still surprisingly mysterious.

What we do know is that yawns travel. When one person in a room starts, others follow, even if they are not tired. Babies do not catch yawns; children begin to do it at about the age of four or five, which is also when they start to understand other people's feelings. Some researchers have noticed that we are more likely to catch a yawn from a friend than from a stranger. Dogs, it seems, can catch one from their owners.

Last month I decided to test this on the number 12 bus. I sat at the back, chose a serious-looking man in a grey suit, and gave him my biggest yawn. Nothing happened. I tried again. A woman near the door yawned, then two students, then a man with a baby. It moved through the bus like a wave, and it finally reached the driver at the traffic lights.

The man in the grey suit did not yawn once. He got off at my stop, and I must have been staring at him, because he turned round. "I teach biology," he said. "I give the same lesson every year.\"""",
[
 ask("Why does the writer think that you will yawn?", "Because you are reading about yawning|Because the text is boring|Because you need more air|Because it is late", "Tìm ý: “reading the word is often enough”.", "Chỉ đọc chữ “yawn” cũng đủ khiến ta ngáp.", ("Người viết mong là không phải vậy.", "Đó là quan niệm cũ, có vẻ sai.", "Bài không nhắc tới giờ giấc."), "Vì sao người viết nghĩ bạn sẽ ngáp? – Vì bạn đang đọc về cái ngáp."),
 ask("What did the experiment with oxygen show?", "Lack of air is probably not the cause of yawning.|Extra oxygen stops people yawning.|Students yawn more than other people.|Oxygen cools the brain.", "Tìm ý: “they yawned exactly as much as before”.", "Thêm ô-xi mà vẫn ngáp như cũ nên không phải do thiếu không khí.", ("Họ vẫn ngáp như trước.", "Bài không so sánh như vậy.", "Làm mát não là một giả thuyết khác."), "Thí nghiệm với ô-xi cho thấy gì? – Có lẽ ngáp không phải do thiếu không khí."),
 ask("What is true of very young babies?", "They don't yawn when others do.|They yawn more than adults.|They never yawn.|They catch yawns only from friends.", "Tìm ý: “Babies do not catch yawns”.", "Trẻ sơ sinh không bị lây ngáp.", ("Bài không so sánh.", "Bài chỉ nói không bị lây.", "Bạn bè lây ngáp là nói về người lớn hơn."), "Điều gì đúng với em bé? – Các bé không ngáp theo người khác."),
 ask("What was the result of the writer's test on the bus?", "The yawn spread to several people.|Everybody yawned except the driver.|Nobody noticed the writer.|A baby started yawning first.", "Tìm ý: “It moved through the bus like a wave”.", "Cái ngáp lan từ người này sang người khác.", ("Tài xế cũng ngáp.", "Người đàn ông áo xám đã nhận ra.", "Bài chỉ nói người đàn ông bế em bé ngáp."), "Phép thử trên xe buýt cho kết quả gì? – Cái ngáp lan sang nhiều người."),
 ask("What does the man's last remark suggest?", "He is used to seeing people yawn.|He was offended by the writer.|He was too tired to yawn.|He did not know what the writer was doing.", "Suy luận: ông dạy bài này mỗi năm, học sinh ngáp suốt.", "Ông đã quá quen với cảnh người khác ngáp.", ("Ông nói đùa, không tỏ ra giận.", "Bài không nói vậy.", "Ông hiểu rõ thí nghiệm."), "Câu nói cuối của người đàn ông gợi ý điều gì? – Ông quen nhìn người khác ngáp."),
], """• yawn: ngáp. • sensible: hợp lí. • oxygen: ô-xi. • convinced: tin chắc. • mysterious: bí ẩn. • stranger: người lạ. • stare at: nhìn chằm chằm.
Mẹo làm bài: “People used to believe that …” báo trước rằng quan niệm đó có thể sai.""",
"""Có lẽ bạn sẽ ngáp trước khi đọc tới cuối trang này. Không phải vì trang này chán, hay ít ra tôi hi vọng thế. Mà vì chỉ đọc từ đó thôi cũng thường là đủ.

Người ta từng tin rằng ta ngáp khi cần thêm không khí. Nghe thì hợp lí, nhưng có vẻ không đúng. Trong một thí nghiệm, các sinh viên được cho thở thêm ô-xi, và họ vẫn ngáp đúng bằng lúc trước. Một ý kiến khác cho rằng cái ngáp làm mát não, gần giống như mở cửa sổ trong căn bếp nóng. Có một số bằng chứng ủng hộ ý này, dù không phải ai cũng tin. Với một việc mà tất cả chúng ta làm mỗi ngày, cái ngáp vẫn bí ẩn đến ngạc nhiên.

Điều ta biết chắc là cái ngáp lan đi. Khi một người trong phòng bắt đầu, những người khác làm theo, dù họ không mệt. Em bé không bị lây ngáp; trẻ em bắt đầu bị lây lúc khoảng bốn, năm tuổi, cũng là lúc các em bắt đầu hiểu cảm xúc của người khác. Một số nhà nghiên cứu nhận thấy ta dễ lây ngáp từ bạn bè hơn là từ người lạ. Hình như chó cũng có thể lây ngáp từ chủ.

Tháng trước, tôi quyết định thử điều này trên xe buýt số 12. Tôi ngồi cuối xe, chọn một người đàn ông mặc bộ đồ xám trông nghiêm nghị, và tặng ông cái ngáp to nhất của mình. Chẳng có gì xảy ra. Tôi thử lại. Một phụ nữ gần cửa ngáp, rồi hai sinh viên, rồi một người đàn ông bế em bé. Nó lan qua xe như một làn sóng, và cuối cùng tới người lái xe ở chỗ đèn giao thông.

Người đàn ông mặc đồ xám không ngáp lần nào. Ông xuống cùng bến với tôi, và chắc là tôi đã nhìn ông chằm chằm, vì ông quay lại. "Tôi dạy sinh học," ông nói. "Năm nào tôi cũng dạy đúng bài này.\"""")

op = ("Đọc bài về một cây cầu treo và nỗi sợ độ cao, rồi điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""I have been afraid of heights {1} I was a small child. I cannot even stand {2} a chair to change a light bulb. So when my class went to see a hanging bridge in Sa Pa, I planned to stay in the café.

“You {3} have to cross it,” said our guide, Miss May. “Just walk to the first post and come back.” That did not sound {4} difficult, so I agreed. At the first post she pointed at a yellow flower a little further on and asked {5} I could tell her its name. I could not see it well, so I took ten more steps. Then she wanted me to look at a bird. Then she needed someone to {6} her bag.

After about five minutes I noticed that everybody was clapping. I was standing on the {7} side! I looked back at the bridge and my legs began to shake. “You tricked me!” I said. Miss May smiled. “I did,” she said. “And now I'm going to think of something {8} the way back.”""",
[
 ("since", "Hiện tại hoàn thành + since + mốc thời gian.", "→ since I was a small child."),
 ("on", "stand on a chair.", "→ on a chair."),
 ("don't|won't", "don't have to: không bắt buộc phải.", "Chị bảo chỉ cần đi tới cột đầu tiên → don't."),
 ("too|particularly|terribly|really|especially|very|so|that", "Trạng từ mức độ + tính từ.", "→ too difficult."),
 ("if|whether", "ask if: hỏi có … không.", "Câu hỏi có/không → if."),
 ("carry|hold|take", "carry a bag: xách túi.", "Nhờ cầm hộ túi → carry."),
 ("other|far|opposite", "the other side: bờ bên kia.", "→ on the other side."),
 ("for|on", "for the way back: cho đường về.", "Nghĩ ra điều gì đó cho lượt về → for."),
],
"""• since; stand on; don't have to; too difficult; ask if; carry a bag; the other side; for the way back.""",
"""{1}Tôi sợ độ cao từ khi còn bé. {2}Tôi thậm chí không đứng nổi trên ghế để thay bóng đèn. Vì vậy, khi lớp tôi đi xem một cây cầu treo ở Sa Pa, tôi định ở lại quán cà phê.

{3}“Em không bắt buộc phải qua cầu,” chị Mây, hướng dẫn viên của chúng tôi, nói. “Chỉ cần đi tới cây cột đầu tiên rồi quay lại.” {4}Nghe không quá khó, nên tôi đồng ý. {5}Tới cây cột đầu tiên, chị chỉ một bông hoa vàng ở xa hơn một chút và hỏi tôi có biết tên nó không. Tôi không nhìn rõ nên bước thêm mười bước. Rồi chị muốn tôi nhìn một con chim. {6}Rồi chị cần người xách hộ túi.

Sau khoảng năm phút, tôi nhận ra mọi người đang vỗ tay. {7}Tôi đang đứng ở bờ bên kia! Tôi ngoái nhìn cây cầu và chân bắt đầu run. “Chị lừa em!” tôi nói. Chị Mây mỉm cười. “Đúng thế,” chị nói. {8}“Và giờ chị sẽ nghĩ ra cách gì đó cho đường về.”""")

rws = ([
 re_("She wore gloves because she didn't want to leave any marks. → She wore gloves to ___ any marks.", ["avoid leaving"], "avoid V-ing: tránh.", "→ avoid leaving.", "Cô đeo găng tay để tránh để lại dấu vết."),
 re_("I'm sure that wasn't Bao on the phone, because he has lost his voice. → It ___ Bao on the phone, because he has lost his voice.", ["can't have been", "couldn't have been", "cannot have been", "could not have been"], "can't have V3: chắc chắn đã không.", "→ can't have been.", "Người gọi điện không thể là Bảo được, vì cậu ấy mất tiếng rồi."),
 re_("The storm broke all the windows of the school. → The school had all its windows ___ the storm.", ["broken by", "broken in", "broken during"], "have something V3: bị (chuyện không may).", "→ broken by.", "Trường học bị bão làm vỡ hết cửa sổ."),
 re_("You really should stop biting your nails. → It's time you ___ your nails.", ["stopped biting", "gave up biting", "quit biting"], "It's time + S + quá khứ đơn.", "→ stopped biting.", "Đã đến lúc bạn thôi cắn móng tay."),
 re_("Duy is glad that he learned to cook. → Duy has no regrets ___ to cook.", ["about learning", "about having learned", "about having learnt", "for learning"], "have no regrets about V-ing: không hối tiếc.", "→ about learning.", "Duy không hối tiếc vì đã học nấu ăn."),
 re_("Shall we ask somebody the way? → How about ___ the way?", ["asking somebody", "asking someone", "us asking somebody", "us asking someone"], "How about + V-ing?: gợi ý.", "→ asking somebody.", "Hay là mình hỏi đường ai đó nhé?"),
], """• avoid V-ing. • can't have V3. • have something V3. • It's time + quá khứ. • no regrets about V-ing. • How about V-ing.""")

kws = ([
 key("They offered him a job in Paris, but he said no. (TURNED) → He ___ a job in Paris.", ["turned down", "turned down the offer of", "turned down an offer of"], "turn down: từ chối.", "said no → turned down.", "Anh ấy từ chối một công việc ở Paris."),
 key("I still find eating with a fork strange. (ACCUSTOMED) → I am still not ___ with a fork.", ["accustomed to eating"], "accustomed to V-ing: quen với.", "→ accustomed to eating.", "Tôi vẫn chưa quen ăn bằng nĩa."),
 key("You forgot my birthday, and no reason is good enough! (EXCUSE) → There is ___ my birthday!", ["no excuse for forgetting", "no excuse for having forgotten", "no excuse for your forgetting", "no excuse for you forgetting"], "There is no excuse for V-ing.", "→ no excuse for forgetting.", "Quên sinh nhật tôi thì không có lí do nào biện minh được!"),
 key("Trang didn't take the lift; she walked up. (INSTEAD) → Trang walked up ___ the lift.", ["instead of taking", "instead of using"], "instead of V-ing: thay vì.", "→ instead of taking.", "Trang đi bộ lên thay vì đi thang máy."),
 key("I'm sure you were frightened when the lights went out. (MUST) → You ___ when the lights went out.", ["must have been frightened", "must have been scared", "must have been afraid", "must have felt frightened"], "must have V3: chắc hẳn đã.", "→ must have been frightened.", "Hẳn là bạn đã sợ lắm khi mất điện."),
], """• turn down. • accustomed to V-ing. • no excuse for V-ing. • instead of V-ing. • must have been.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cô Judith gọi điện nhờ Kevin, một cậu hàng xóm, trông con. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Judith: Hello, Kevin. It's Judith from number eight. Are you free on Friday evening?
Kevin: Hi, Judith. I've got a history project, but I can do that on Saturday. Why?
Judith: My sister was going to look after the twins, but she's broken her leg. Could you come?
Kevin: Sure. What time?
Judith: The film starts at half past seven, so come at seven, please. We'll be back by eleven.
Kevin: OK. Do they need dinner?
Judith: No, they'll have eaten. They can have one biscuit each. One! They'll tell you it's three.
Kevin: And what time do they go to bed?
Judith: At half past eight. They'll ask for a story. Don't read the one about the wolf, or they'll want to sleep in the kitchen.
Kevin: In the kitchen? Why?
Judith: Because the dog sleeps there, and they think he can fight wolves.
Kevin: Fine, no wolves. Is there anything else?
Judith: Yes. Last time, you built a castle with all my cushions. It was lovely, but please put them back this time.
Kevin: That wasn't me, Judith. That was your husband!""",
[
 lq("What was Kevin planning to do on Friday?", "Some school work|See a film|Visit his sister|Look after his brother", "“I've got a history project, but I can do that on Saturday.”", ("Judith mới là người đi xem phim.", "Chị em được nhắc tới là của Judith.", "Bài không nhắc tới em trai."), "Thứ Sáu Kevin định làm gì? – Làm bài ở trường."),
 lq("Why does Judith need Kevin's help?", "Her sister has had an accident.|Her sister is going to the cinema.|The twins are ill.|Her husband is working late.", "“My sister was going to look after the twins, but she's broken her leg.”", ("Judith đi xem phim.", "Bài không nói cặp song sinh ốm.", "Bài không nói vậy."), "Vì sao Judith cần Kevin giúp? – Chị gái cô bị tai nạn."),
 lq("What time should Kevin arrive?", "At seven o'clock|At half past seven|At half past eight|At eleven o'clock", "“The film starts at half past seven, so come at seven, please.”", ("Đó là giờ chiếu phim.", "Đó là giờ các bé đi ngủ.", "Đó là giờ Judith về."), "Kevin nên đến lúc mấy giờ? – Bảy giờ."),
 lq("Why shouldn't Kevin read the wolf story?", "The children will be too frightened to stay in their room.|The children know it by heart.|It is too long.|The dog doesn't like it.", "“or they'll want to sleep in the kitchen”", ("Bài không nói vậy.", "Bài không nói truyện dài.", "Bọn trẻ nghĩ con chó đánh được sói."), "Vì sao Kevin không nên đọc truyện chó sói? – Bọn trẻ sẽ sợ không dám ở trong phòng."),
 lq("What do we learn at the end?", "Judith's husband made a mess.|Kevin forgot to clean the kitchen.|The twins broke the cushions.|Kevin doesn't want to come.", "“That wasn't me, Judith. That was your husband!”", ("Bài không nói về dọn bếp.", "Gối chỉ bị lấy xây lâu đài.", "Kevin đã nhận lời."), "Cuối bài ta biết được điều gì? – Chồng Judith là người bày bừa."),
], """• twins: cặp song sinh. • look after: trông nom. • biscuit: bánh quy. • wolf: chó sói. • cushion: gối tựa. • put back: để lại chỗ cũ.
Mẹo làm bài: bài có bốn mốc giờ; hãy ghi nhanh mỗi giờ kèm việc gì (film, come, back, bed).""")

lb = ("Nghe và điền từ", "Em sẽ nghe một sinh viên gọi điện hỏi thuê phòng. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Woman: Hello, Greenfield nine double four.
Oliver: Good evening. I'm ringing about the room for students. Is it still free?
Woman: Yes, it is. It's on the second floor, with a view of the park. It's not big, but it's very quiet.
Oliver: That sounds good. How much is it?
Woman: Eighty-five pounds a week. That includes heating and hot water, but not the telephone.
Oliver: And is there any furniture in it?
Woman: A bed, a desk and a wardrobe. There's no bookcase, I'm afraid. The last student burned it.
Oliver: Burned it? Why?
Woman: He was studying chemistry. What do you study?
Oliver: Music. I play the drums.
Woman: Oh dear. Well, you can practise in the garage, but not after nine in the evening.
Oliver: That's fine. Can I use the kitchen?
Woman: Of course, but please, no smoking in the house, and no pets. When would you like to see the room?
Oliver: Would Wednesday be all right, at about six?
Woman: Perfect. It's the house with the blue door.""",
[
 ln("The room has a view of the ___.", "park", "“with a view of the park”", "Phòng nhìn ra công viên."),
 ln("Rent: £___ a week", "85|eighty-five|eighty five", "“Eighty-five pounds a week.”", "Tiền thuê: 85 bảng một tuần."),
 ln("Furniture: a bed, a ___ and a wardrobe", "desk", "“A bed, a desk and a wardrobe.”", "Đồ đạc: giường, bàn và tủ quần áo."),
 ln("Oliver can play the drums in the ___.", "garage", "“you can practise in the garage”", "Oliver có thể chơi trống trong nhà để xe."),
 ln("Not allowed: smoking and ___", "pets", "“no smoking in the house, and no pets”", "Không được: hút thuốc và nuôi thú cưng."),
 ln("Visit: ___, at about 6 p.m.", "Wednesday", "“Would Wednesday be all right, at about six?”", "Đến xem phòng: thứ Tư, khoảng 6 giờ tối."),
], """• rent: tiền thuê. • include: bao gồm. • furniture: đồ đạc. • wardrobe: tủ quần áo. • drums: trống. • garage: nhà để xe.
Mẹo làm bài: “There's no bookcase” – đồ bị nói là không có thì không điền vào phiếu.""")

build(42, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
