-- EduLingua: nâng cấp CSDL 0013_placement_bank
-- Sinh bởi scripts/migration-sql.ts. Chạy MỘT lần trong Supabase → SQL Editor. Chỉ thêm bảng/cột/giá trị, không xóa dữ liệu.
BEGIN;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'edulingua_app') THEN
    RAISE EXCEPTION 'Không có tài khoản edulingua_app. Không thay đổi gì.';
  END IF;
  -- PostgreSQL 16+: cần quyền SET ROLE; bản cũ hơn: là thành viên là đủ
  IF NOT pg_has_role(current_user, 'edulingua_app', CASE WHEN current_setting('server_version_num')::int >= 160000 THEN 'SET' ELSE 'MEMBER' END) THEN
    EXECUTE format('GRANT %I TO %I', 'edulingua_app', current_user);
    PERFORM set_config('edulingua.tam_cap_quyen', 'co', true);
  END IF;
END $$;
SET LOCAL ROLE edulingua_app;
DO $$
DECLARE last_ms bigint;
BEGIN
  SELECT max(created_at) INTO last_ms FROM drizzle.__drizzle_migrations;
  IF last_ms IS DISTINCT FROM 1797756303648 THEN
    RAISE EXCEPTION 'CSDL không ở đúng trạng thái mong đợi (migration cuối phải là 0012_placement). Không thay đổi gì. Gửi thông báo này cho người phụ trách kỹ thuật.';
  END IF;
END $$;
-- ===== 0013_placement_bank =====
CREATE TABLE "placement_bank_groups" (
	"key" varchar(40) PRIMARY KEY NOT NULL,
	"grade" smallint NOT NULL,
	"skill" varchar(20) NOT NULL,
	"difficulty" smallint NOT NULL,
	"title" varchar(160) NOT NULL,
	"instructions" text NOT NULL,
	"passage" text,
	"transcript" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE "placement_bank_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(40) NOT NULL,
	"grade" smallint NOT NULL,
	"skill" varchar(20) NOT NULL,
	"difficulty" smallint NOT NULL,
	"kind" varchar(8) NOT NULL,
	"prompt" text NOT NULL,
	"options" jsonb,
	"answer" jsonb NOT NULL,
	"explanation_vi" text NOT NULL,
	"group_key" varchar(40),
	"status" "content_status" DEFAULT 'IN_REVIEW' NOT NULL,
	"source" varchar(20) DEFAULT 'AI_DRAFT' NOT NULL,
	"reviewed_by" uuid,
	"reviewed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "placement_bank_items_code_unique" UNIQUE("code")
);
ALTER TABLE "placement_bank_items" ADD CONSTRAINT "placement_bank_items_group_key_placement_bank_groups_key_fk" FOREIGN KEY ("group_key") REFERENCES "public"."placement_bank_groups"("key") ON DELETE restrict ON UPDATE no action;
ALTER TABLE "placement_bank_items" ADD CONSTRAINT "placement_bank_items_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
CREATE INDEX "placement_bank_grade_idx" ON "placement_bank_items" USING btree ("grade","skill","status");
INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('5a20871cf45de611a01434944d69d1dab869853b664348eabf9790989352454a', 1797771217780);
-- ===== Ngân hàng câu kiểm tra đầu vào (bản nháp AI, CHỜ GIÁO VIÊN DUYỆT) =====
INSERT INTO "placement_bank_groups" ("key", "grade", "skill", "difficulty", "title", "instructions", "passage", "transcript") VALUES
  ('g6-read', 6, 'READING', 1, 'Đọc: Một ngày của Linh', 'Đọc đoạn văn rồi chọn đáp án đúng.', 'My name is Linh. I am in grade 6. I live in a small village in Lang Son. Every morning, I get up at 5:30 and help my mother feed the chickens. Then I walk to school with my friend Mai. The school is two kilometres from my house. My favourite subject is English because the teacher sings songs with us. After school, I do my homework and play badminton with my brother.', NULL),
  ('g6-listen', 6, 'LISTENING', 1, 'Nghe: Ở cửa hàng', 'Nghe đoạn hội thoại rồi chọn đáp án đúng. Em được nghe tối đa 2 lần.', NULL, 'Shop assistant: Good morning. Can I help you?
Nam: Yes, please. I want a notebook and two pens.
Shop assistant: Here you are. The notebook is fifteen thousand dong, and the pens are five thousand dong each.
Nam: So that''s twenty-five thousand dong. Here you are.
Shop assistant: Thank you. Have a nice day!'),
  ('g7-read', 7, 'READING', 2, 'Đọc: Phiên chợ vùng cao', 'Đọc đoạn văn rồi chọn đáp án đúng.', 'Every Sunday, people from the villages around Dong Van go to the market. They start walking very early, some of them before 4 a.m. At the market, they sell vegetables, honey and colourful clothes made by hand. Young people also go there to meet their friends. The market is not only a place for buying and selling; it is also a place where people share news and keep their traditions. Tourists love the market because it is noisy, bright and friendly. However, many old people say the market was even busier twenty years ago.', NULL),
  ('g7-listen', 7, 'LISTENING', 2, 'Nghe: Kế hoạch cuối tuần', 'Nghe đoạn hội thoại rồi chọn đáp án đúng. Em được nghe tối đa 2 lần.', NULL, 'Hoa: What are you going to do this weekend, Tuan?
Tuan: On Saturday morning I''m going to help my grandparents on their farm. In the afternoon I''m going to play football.
Hoa: That sounds fun. Are you free on Sunday?
Tuan: Yes, I am. Why?
Hoa: Our class is going to clean the river bank. Would you like to join us?
Tuan: Sure. What time should we meet?
Hoa: At seven o''clock, in front of the school gate.'),
  ('g8-read', 8, 'READING', 2, 'Đọc: Homestay trên ruộng bậc thang', 'Đọc đoạn văn rồi chọn đáp án đúng.', 'In recent years, more and more tourists have visited the rice terraces in the northern mountains. Many families in the villages have opened homestays. Guests sleep in traditional stilt houses, eat local food and learn how farmers grow rice. This kind of tourism brings extra money to the villagers, so young people do not have to move to big cities to find jobs. However, there are also problems. Some visitors leave rubbish on the paths, and loud music can disturb the quiet life of the village. Local leaders now ask every homestay to teach guests simple rules to protect the environment.', NULL),
  ('g8-listen', 8, 'LISTENING', 2, 'Nghe: Câu lạc bộ tiếng Anh', 'Nghe thông báo rồi chọn đáp án đúng. Em được nghe tối đa 2 lần.', NULL, 'Good afternoon, everyone. The English Club will meet every Thursday from four to five p.m. in Room 12. This term we will practise speaking through games and short plays. At the end of the term, each group will perform a play for the whole school. If you want to join, please write your name on the list at the library before Friday. Membership is free, but please bring a notebook to every meeting.'),
  ('g9-read', 9, 'READING', 3, 'Đọc: Đèn năng lượng mặt trời', 'Đọc đoạn văn rồi chọn đáp án đúng.', 'Until three years ago, students in Pa Vi village did their homework by the light of oil lamps, which were dim and produced smoke. Then a volunteer group installed solar lamps on every house. During the day, small panels on the roofs collect energy from the sun; at night, the lamps provide clean, bright light for about eight hours. Teachers report that students now finish more homework and their marks have improved. The lamps have also reduced the cost of oil for each family. The only difficulty is that, after several cloudy days in a row, the batteries cannot be fully charged, so families have learned to use the light carefully in the rainy season.', NULL),
  ('g9-listen', 9, 'LISTENING', 3, 'Nghe: Lễ hội văn hóa các dân tộc', 'Nghe bản tin rồi chọn đáp án đúng. Em được nghe tối đa 2 lần.', NULL, 'Welcome to Highland Radio. The Ethnic Culture Festival will take place in the town square from the fifteenth to the seventeenth of March. Visitors can watch traditional dances, try local dishes and join a bamboo dancing competition. This year, for the first time, students from five secondary schools will guide tourists in English. The organisers hope that this will help young people practise the language and introduce their culture to the world. Entrance is free, but visitors are asked to bring their own water bottles to reduce plastic waste.')
ON CONFLICT DO NOTHING;
INSERT INTO "placement_bank_items" ("code", "grade", "skill", "difficulty", "kind", "prompt", "options", "answer", "explanation_vi", "group_key", "status", "source") VALUES
  ('6-GR-1a', 6, 'GRAMMAR', 1, 'MCQ', 'My sister ___ a teacher.', '["is","are","am","be"]'::jsonb, '{"correctIndex":0}'::jsonb, 'Chủ ngữ số ít (my sister) đi với “is”.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-GR-1b', 6, 'GRAMMAR', 1, 'MCQ', 'There ___ two books on the table.', '["is","are","am","be"]'::jsonb, '{"correctIndex":1}'::jsonb, '“There are” + danh từ số nhiều (two books).', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-GR-2a', 6, 'GRAMMAR', 2, 'MCQ', 'She usually ___ to school by bike.', '["go","goes","going","is go"]'::jsonb, '{"correctIndex":1}'::jsonb, 'Hiện tại đơn với trạng từ tần suất “usually”, chủ ngữ ngôi thứ ba số ít → goes.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-GR-2b', 6, 'GRAMMAR', 2, 'MCQ', 'Look! The children ___ in the garden.', '["play","plays","are playing","played"]'::jsonb, '{"correctIndex":2}'::jsonb, '“Look!” báo hiệu hành động đang diễn ra → hiện tại tiếp diễn.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-GR-3a', 6, 'GRAMMAR', 3, 'MCQ', 'Fansipan is ___ mountain in Viet Nam.', '["high","higher","the highest","more high"]'::jsonb, '{"correctIndex":2}'::jsonb, 'So sánh nhất với tính từ ngắn: the + adj-est (the highest).', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-GR-3b', 6, 'GRAMMAR', 3, 'TEXT', 'Viết dạng đúng của động từ trong ngoặc: Hoa ___ (not like) milk.', NULL, '{"accepted":["doesn''t like","does not like"]}'::jsonb, 'Phủ định hiện tại đơn, ngôi thứ ba số ít: doesn''t + động từ nguyên mẫu.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-PR-1', 6, 'PRONUNCIATION', 1, 'MCQ', 'Chọn từ có phần in đậm được phát âm khác các từ còn lại:', '["c**a**t","h**a**t","m**a**p","n**a**me"]'::jsonb, '{"correctIndex":3}'::jsonb, '“name” đọc /eɪ/, các từ còn lại đọc /æ/.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-PR-2', 6, 'PRONUNCIATION', 2, 'MCQ', 'Chọn từ có phần in đậm được phát âm khác các từ còn lại:', '["d**o**g","h**o**t","h**o**me","b**o**x"]'::jsonb, '{"correctIndex":2}'::jsonb, '“home” đọc /əʊ/, các từ còn lại đọc /ɒ/.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-PR-3', 6, 'PRONUNCIATION', 3, 'MCQ', 'Chọn từ có trọng âm chính rơi vào âm tiết khác các từ còn lại:', '["teacher","student","about","pencil"]'::jsonb, '{"correctIndex":2}'::jsonb, '“about” nhấn âm tiết thứ hai; các từ còn lại nhấn âm tiết thứ nhất.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-WR-1', 6, 'WRITING', 1, 'TEXT', 'Sắp xếp thành câu đúng: name / my / is / Lan', NULL, '{"accepted":["My name is Lan"]}'::jsonb, 'Câu giới thiệu tên: My name is + tên.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-WR-2', 6, 'WRITING', 2, 'TEXT', 'Hoàn thành câu sao cho nghĩa không đổi: My classroom has thirty desks. → There ___ thirty desks in my classroom.', NULL, '{"accepted":["are"]}'::jsonb, '“There are” + danh từ số nhiều.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-WR-3', 6, 'WRITING', 3, 'TEXT', 'Hoàn thành câu sao cho nghĩa không đổi: Nam is taller than Minh. → Minh is ___ than Nam.', NULL, '{"accepted":["shorter"]}'::jsonb, 'Đảo vị trí so sánh: Nam cao hơn → Minh thấp hơn (shorter).', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('6-RD-1', 6, 'READING', 1, 'MCQ', 'Where does Linh live?', '["In a big city","In a small village","Near the sea","At her school"]'::jsonb, '{"correctIndex":1}'::jsonb, '“I live in a small village in Lang Son.”', 'g6-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('6-RD-2', 6, 'READING', 1, 'MCQ', 'How does Linh go to school?', '["By bike","By bus","On foot","By motorbike"]'::jsonb, '{"correctIndex":2}'::jsonb, '“I walk to school with my friend Mai.” – walk = đi bộ (on foot).', 'g6-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('6-RD-3', 6, 'READING', 2, 'MCQ', 'Why does Linh like English?', '["Because it is easy","Because her friend likes it","Because the teacher sings songs with the class","Because she has no homework"]'::jsonb, '{"correctIndex":2}'::jsonb, '“…because the teacher sings songs with us.”', 'g6-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('6-LS-1', 6, 'LISTENING', 1, 'MCQ', 'What does Nam want to buy?', '["A notebook and a pen","A notebook and two pens","Two notebooks","Two pens and a ruler"]'::jsonb, '{"correctIndex":1}'::jsonb, '“I want a notebook and two pens.”', 'g6-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('6-LS-2', 6, 'LISTENING', 1, 'MCQ', 'How much is one pen?', '["Five thousand dong","Fifteen thousand dong","Ten thousand dong","Twenty-five thousand dong"]'::jsonb, '{"correctIndex":0}'::jsonb, '“…the pens are five thousand dong each.”', 'g6-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('6-LS-3', 6, 'LISTENING', 2, 'MCQ', 'How much does Nam pay in total?', '["15,000 dong","20,000 dong","25,000 dong","30,000 dong"]'::jsonb, '{"correctIndex":2}'::jsonb, '15.000 + 2 × 5.000 = 25.000 đồng (“twenty-five thousand dong”).', 'g6-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('7-GR-1a', 7, 'GRAMMAR', 1, 'MCQ', 'We ___ to Ha Long Bay last summer.', '["go","went","goes","going"]'::jsonb, '{"correctIndex":1}'::jsonb, '“last summer” → quá khứ đơn: went.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-GR-1b', 7, 'GRAMMAR', 1, 'MCQ', 'How ___ milk do you drink every day?', '["many","much","few","lot"]'::jsonb, '{"correctIndex":1}'::jsonb, '“milk” là danh từ không đếm được → How much.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-GR-2a', 7, 'GRAMMAR', 2, 'MCQ', 'I ___ my homework when my mother came home.', '["did","was doing","am doing","do"]'::jsonb, '{"correctIndex":1}'::jsonb, 'Hành động đang diễn ra (quá khứ tiếp diễn) thì hành động khác xen vào (quá khứ đơn).', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-GR-2b', 7, 'GRAMMAR', 2, 'MCQ', 'You ___ wear a helmet when you ride a motorbike.', '["must","mustn''t","needn''t","can''t"]'::jsonb, '{"correctIndex":0}'::jsonb, 'Bắt buộc theo luật → must.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-GR-3a', 7, 'GRAMMAR', 3, 'MCQ', 'This is the ___ film I have ever seen.', '["more interesting","most interesting","interestingest","much interesting"]'::jsonb, '{"correctIndex":1}'::jsonb, 'So sánh nhất với tính từ dài: the most + adj.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-GR-3b', 7, 'GRAMMAR', 3, 'TEXT', 'Viết dạng đúng của từ trong ngoặc: He is good at ___ (play) the guitar.', NULL, '{"accepted":["playing"]}'::jsonb, 'Sau giới từ “at” dùng V-ing.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-PR-1', 7, 'PRONUNCIATION', 1, 'MCQ', 'Chọn từ có phần in đậm được phát âm khác các từ còn lại:', '["play**ed**","clean**ed**","open**ed**","want**ed**"]'::jsonb, '{"correctIndex":3}'::jsonb, '“wanted” đọc /ɪd/ (sau âm /t/); các từ còn lại đọc /d/.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-PR-2', 7, 'PRONUNCIATION', 2, 'MCQ', 'Chọn từ có phần in đậm được phát âm khác các từ còn lại:', '["b**ea**ch","t**ea**ch","br**ea**d","s**ea**t"]'::jsonb, '{"correctIndex":2}'::jsonb, '“bread” đọc /e/; các từ còn lại đọc /iː/.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-PR-3', 7, 'PRONUNCIATION', 3, 'MCQ', 'Chọn từ có trọng âm chính rơi vào âm tiết khác các từ còn lại:', '["festival","holiday","computer","family"]'::jsonb, '{"correctIndex":2}'::jsonb, '“computer” nhấn âm tiết thứ hai; các từ còn lại nhấn âm tiết thứ nhất.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-WR-1', 7, 'WRITING', 1, 'TEXT', 'Sắp xếp thành câu đúng: often / I / go / swimming', NULL, '{"accepted":["I often go swimming"]}'::jsonb, 'Trạng từ tần suất đứng trước động từ thường.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-WR-2', 7, 'WRITING', 2, 'TEXT', 'Hoàn thành câu sao cho nghĩa không đổi: It is not necessary for you to come early. → You ___ come early.', NULL, '{"accepted":["don''t have to","do not have to","needn''t","need not","don''t need to","do not need to"]}'::jsonb, 'Không cần thiết → don''t have to / needn''t.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-WR-3', 7, 'WRITING', 3, 'TEXT', 'Hoàn thành câu sao cho nghĩa không đổi: My house is smaller than Lan''s house. → Lan''s house is ___ than my house.', NULL, '{"accepted":["bigger","larger"]}'::jsonb, 'Đảo vị trí so sánh: nhỏ hơn → lớn hơn (bigger / larger).', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('7-RD-1', 7, 'READING', 2, 'MCQ', 'When do people go to the market?', '["Every day","Every Saturday","Every Sunday","Once a month"]'::jsonb, '{"correctIndex":2}'::jsonb, '“Every Sunday, people … go to the market.”', 'g7-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('7-RD-2', 7, 'READING', 2, 'MCQ', 'Which thing is NOT mentioned as being sold at the market?', '["Vegetables","Honey","Clothes","Rice"]'::jsonb, '{"correctIndex":3}'::jsonb, 'Đoạn văn nhắc rau, mật ong và quần áo, không nhắc gạo.', 'g7-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('7-RD-3', 7, 'READING', 3, 'MCQ', 'According to old people, the market twenty years ago was ___.', '["quieter","busier","smaller","more expensive"]'::jsonb, '{"correctIndex":1}'::jsonb, '“…the market was even busier twenty years ago.”', 'g7-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('7-LS-1', 7, 'LISTENING', 1, 'MCQ', 'What is Tuan going to do on Saturday morning?', '["Play football","Help his grandparents on the farm","Clean the river bank","Go to school"]'::jsonb, '{"correctIndex":1}'::jsonb, '“On Saturday morning I''m going to help my grandparents on their farm.”', 'g7-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('7-LS-2', 7, 'LISTENING', 2, 'MCQ', 'What is the class going to do on Sunday?', '["Play football","Visit a farm","Clean the river bank","Have a party"]'::jsonb, '{"correctIndex":2}'::jsonb, '“Our class is going to clean the river bank.”', 'g7-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('7-LS-3', 7, 'LISTENING', 2, 'MCQ', 'Where will they meet?', '["At the river bank","At Tuan''s house","In front of the school gate","At the farm"]'::jsonb, '{"correctIndex":2}'::jsonb, '“At seven o''clock, in front of the school gate.”', 'g7-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('8-GR-1a', 8, 'GRAMMAR', 1, 'MCQ', 'I have lived in this village ___ 2015.', '["for","since","in","at"]'::jsonb, '{"correctIndex":1}'::jsonb, 'Hiện tại hoàn thành + since + mốc thời gian.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-GR-1b', 8, 'GRAMMAR', 1, 'MCQ', 'If it rains tomorrow, we ___ at home.', '["stay","will stay","stayed","would stay"]'::jsonb, '{"correctIndex":1}'::jsonb, 'Câu điều kiện loại 1: If + hiện tại đơn, will + V.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-GR-2a', 8, 'GRAMMAR', 2, 'MCQ', 'The new bridge ___ last year.', '["built","was built","is built","has built"]'::jsonb, '{"correctIndex":1}'::jsonb, 'Bị động quá khứ đơn (last year): was/were + V3.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-GR-2b', 8, 'GRAMMAR', 2, 'MCQ', 'She asked me where I ___.', '["live","lived","am living","will live"]'::jsonb, '{"correctIndex":1}'::jsonb, 'Câu hỏi gián tiếp, động từ tường thuật ở quá khứ → lùi thì: lived.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-GR-3a', 8, 'GRAMMAR', 3, 'MCQ', 'He suggested ___ to the museum by bus.', '["go","to go","going","went"]'::jsonb, '{"correctIndex":2}'::jsonb, 'suggest + V-ing.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-GR-3b', 8, 'GRAMMAR', 3, 'TEXT', 'Viết dạng đúng của từ trong ngoặc: Our village is famous for the ___ (beautiful) of its rice terraces.', NULL, '{"accepted":["beauty"]}'::jsonb, 'Sau “the” và trước “of” cần danh từ: beautiful → beauty.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-PR-1', 8, 'PRONUNCIATION', 1, 'MCQ', 'Chọn từ có phần in đậm được phát âm khác các từ còn lại:', '["c**ou**ntry","m**ou**ntain","h**ou**se","ab**ou**t"]'::jsonb, '{"correctIndex":0}'::jsonb, '“country” đọc /ʌ/; các từ còn lại đọc /aʊ/.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-PR-2', 8, 'PRONUNCIATION', 2, 'MCQ', 'Chọn từ có phần in đậm được phát âm khác các từ còn lại:', '["**ch**emistry","**ch**orus","**ch**ildren","s**ch**ool"]'::jsonb, '{"correctIndex":2}'::jsonb, '“children” đọc /tʃ/; các từ còn lại đọc /k/.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-PR-3', 8, 'PRONUNCIATION', 3, 'MCQ', 'Chọn từ có trọng âm chính rơi vào âm tiết khác các từ còn lại:', '["tradition","important","festival","together"]'::jsonb, '{"correctIndex":2}'::jsonb, '“festival” nhấn âm tiết thứ nhất; các từ còn lại nhấn âm tiết thứ hai.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-WR-1', 8, 'WRITING', 1, 'TEXT', 'Hoàn thành câu bị động: They grow rice on the terraces. → Rice ___ on the terraces.', NULL, '{"accepted":["is grown"]}'::jsonb, 'Bị động hiện tại đơn: is/are + V3.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-WR-2', 8, 'WRITING', 2, 'TEXT', 'Hoàn thành câu gián tiếp: “I am tired,” she said. → She said that she ___ tired.', NULL, '{"accepted":["was"]}'::jsonb, 'Lùi thì: am → was.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-WR-3', 8, 'WRITING', 3, 'TEXT', 'Hoàn thành câu sao cho nghĩa không đổi: Although it was raining, they went to the market. → Despite ___, they went to the market.', NULL, '{"accepted":["the rain","the rain,","it raining","the fact that it was raining"]}'::jsonb, 'Despite + danh từ / V-ing: Despite the rain.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('8-RD-1', 8, 'READING', 2, 'MCQ', 'What can guests do at the homestays?', '["Stay in hotels in the city","Learn how farmers grow rice","Buy cheap clothes","Play loud music"]'::jsonb, '{"correctIndex":1}'::jsonb, '“…eat local food and learn how farmers grow rice.”', 'g8-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('8-RD-2', 8, 'READING', 2, 'MCQ', 'How does tourism help young people in the villages?', '["They can travel abroad","They do not have to move to big cities to find jobs","They can stop going to school","They get free stilt houses"]'::jsonb, '{"correctIndex":1}'::jsonb, '“…so young people do not have to move to big cities to find jobs.”', 'g8-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('8-RD-3', 8, 'READING', 3, 'MCQ', 'The word “disturb” in the passage is closest in meaning to ___.', '["protect","improve","interrupt","decorate"]'::jsonb, '{"correctIndex":2}'::jsonb, 'disturb = làm phiền, quấy rầy ≈ interrupt.', 'g8-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('8-LS-1', 8, 'LISTENING', 1, 'MCQ', 'When does the English Club meet?', '["Every Tuesday","Every Thursday","Every Friday","Every Saturday"]'::jsonb, '{"correctIndex":1}'::jsonb, '“…every Thursday from four to five p.m.”', 'g8-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('8-LS-2', 8, 'LISTENING', 2, 'MCQ', 'What will each group do at the end of the term?', '["Take a test","Perform a play","Visit the library","Write a story"]'::jsonb, '{"correctIndex":1}'::jsonb, '“…each group will perform a play for the whole school.”', 'g8-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('8-LS-3', 8, 'LISTENING', 3, 'MCQ', 'What should members bring to every meeting?', '["Money","A notebook","A dictionary","A costume"]'::jsonb, '{"correctIndex":1}'::jsonb, '“Membership is free, but please bring a notebook to every meeting.”', 'g8-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('9-GR-1a', 9, 'GRAMMAR', 1, 'MCQ', 'I wish I ___ more free time.', '["have","had","will have","having"]'::jsonb, '{"correctIndex":1}'::jsonb, 'Ước điều trái hiện tại: wish + quá khứ đơn.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-GR-1b', 9, 'GRAMMAR', 1, 'MCQ', 'The girl ___ is sitting next to Mai is my cousin.', '["who","which","whom","whose"]'::jsonb, '{"correctIndex":0}'::jsonb, 'Đại từ quan hệ chỉ người, làm chủ ngữ → who.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-GR-2a', 9, 'GRAMMAR', 2, 'MCQ', 'If I were you, I ___ that bike.', '["buy","will buy","would buy","bought"]'::jsonb, '{"correctIndex":2}'::jsonb, 'Câu điều kiện loại 2 (lời khuyên): If I were you, I would + V.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-GR-2b', 9, 'GRAMMAR', 2, 'MCQ', 'She is used to ___ up early.', '["get","getting","got","gets"]'::jsonb, '{"correctIndex":1}'::jsonb, 'be used to + V-ing (quen với việc gì).', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-GR-3a', 9, 'GRAMMAR', 3, 'MCQ', 'Hardly ___ the station when the train left.', '["I had reached","had I reached","I reached","did I reached"]'::jsonb, '{"correctIndex":1}'::jsonb, 'Đảo ngữ với “Hardly … when”: Hardly + had + S + V3.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-GR-3b', 9, 'GRAMMAR', 3, 'TEXT', 'Viết dạng đúng của từ trong ngoặc: The ___ (develop) of tourism has changed our village.', NULL, '{"accepted":["development"]}'::jsonb, 'Sau “The”, trước “of” cần danh từ: develop → development.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-PR-1', 9, 'PRONUNCIATION', 1, 'MCQ', 'Chọn từ có phần in đậm được phát âm khác các từ còn lại:', '["book**s**","map**s**","pen**s**","cat**s**"]'::jsonb, '{"correctIndex":2}'::jsonb, '“pens” đọc /z/; các từ còn lại đọc /s/ (sau âm vô thanh).', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-PR-2', 9, 'PRONUNCIATION', 2, 'MCQ', 'Chọn từ có phần in đậm được phát âm khác các từ còn lại:', '["**th**ink","**th**ank","**th**ough","**th**ree"]'::jsonb, '{"correctIndex":2}'::jsonb, '“though” đọc /ð/; các từ còn lại đọc /θ/.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-PR-3', 9, 'PRONUNCIATION', 3, 'MCQ', 'Chọn từ có trọng âm chính rơi vào âm tiết khác các từ còn lại:', '["economy","environment","photography","education"]'::jsonb, '{"correctIndex":3}'::jsonb, '“education” nhấn âm tiết thứ ba; các từ còn lại nhấn âm tiết thứ hai.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-WR-1', 9, 'WRITING', 1, 'TEXT', 'Hoàn thành câu sao cho nghĩa không đổi: I''m sorry I can''t help you. → I wish I ___ help you.', NULL, '{"accepted":["could"]}'::jsonb, 'wish + could + V cho điều không thể ở hiện tại.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-WR-2', 9, 'WRITING', 2, 'TEXT', 'Hoàn thành câu bị động: People say that he is a good doctor. → He is said ___ a good doctor.', NULL, '{"accepted":["to be"]}'::jsonb, 'Bị động với động từ tường thuật: S + is said + to V.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-WR-3', 9, 'WRITING', 3, 'TEXT', 'Hoàn thành câu sao cho nghĩa không đổi: Lan didn''t come to class because she was ill. → Because of ___, Lan didn''t come to class.', NULL, '{"accepted":["her illness","being ill","her being ill"]}'::jsonb, 'Because of + danh từ / V-ing: her illness.', NULL, 'IN_REVIEW', 'AI_DRAFT'),
  ('9-RD-1', 9, 'READING', 2, 'MCQ', 'What did students use for light before the solar lamps?', '["Candles","Oil lamps","Electric bulbs","Torches"]'::jsonb, '{"correctIndex":1}'::jsonb, '“…by the light of oil lamps, which were dim and produced smoke.”', 'g9-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('9-RD-2', 9, 'READING', 3, 'MCQ', 'Which is NOT mentioned as a benefit of the solar lamps?', '["Students finish more homework","Families spend less on oil","Houses become warmer","Light is clean and bright"]'::jsonb, '{"correctIndex":2}'::jsonb, 'Đoạn văn không nhắc việc nhà ấm hơn.', 'g9-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('9-RD-3', 9, 'READING', 3, 'MCQ', 'Why do families have to use the light carefully in the rainy season?', '["The lamps are often broken","The batteries cannot be fully charged after cloudy days","Oil is more expensive","The volunteers take the lamps away"]'::jsonb, '{"correctIndex":1}'::jsonb, '“…after several cloudy days in a row, the batteries cannot be fully charged…”', 'g9-read', 'IN_REVIEW', 'AI_DRAFT'),
  ('9-LS-1', 9, 'LISTENING', 2, 'MCQ', 'How long does the festival last?', '["One day","Two days","Three days","One week"]'::jsonb, '{"correctIndex":2}'::jsonb, 'Từ ngày 15 đến ngày 17 tháng 3 → 3 ngày.', 'g9-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('9-LS-2', 9, 'LISTENING', 3, 'MCQ', 'What is new at the festival this year?', '["A bamboo dancing competition","Students guide tourists in English","Free entrance","Local dishes"]'::jsonb, '{"correctIndex":1}'::jsonb, '“This year, for the first time, students … will guide tourists in English.”', 'g9-listen', 'IN_REVIEW', 'AI_DRAFT'),
  ('9-LS-3', 9, 'LISTENING', 3, 'MCQ', 'Why are visitors asked to bring their own water bottles?', '["Water is not sold there","To reduce plastic waste","Because it is very hot","To get free entrance"]'::jsonb, '{"correctIndex":1}'::jsonb, '“…to reduce plastic waste.”', 'g9-listen', 'IN_REVIEW', 'AI_DRAFT')
ON CONFLICT DO NOTHING;
SELECT set_config('edulingua.so_cau', (SELECT count(*) FROM placement_bank_items)::text, false), set_config('edulingua.cho_duyet', (SELECT count(*) FROM placement_bank_items WHERE status = 'IN_REVIEW')::text, false);
RESET ROLE;
DO $$
BEGIN
  IF current_setting('edulingua.tam_cap_quyen', true) = 'co' THEN
    EXECUTE format('REVOKE %I FROM %I', 'edulingua_app', current_user);
  END IF;
END $$;
COMMIT;
SELECT 'Xong: đã nâng cấp 0013_placement_bank' AS ket_qua, current_setting('edulingua.so_cau') AS so_cau_dau_vao, current_setting('edulingua.cho_duyet') AS cho_duyet;
