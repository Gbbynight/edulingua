import {
  pgTable,
  pgEnum,
  uuid,
  text,
  varchar,
  integer,
  smallint,
  timestamp,
  boolean,
  jsonb,
  primaryKey,
  uniqueIndex,
  index,
  date,
  real,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import type { Payload as AiPayload } from "@/lib/teacher-exam/ai/model";
import type { PronunciationResult } from "@/lib/pronunciation";
import type { RetellRubric, StoryExerciseResult, StoryExercises } from "@/lib/story-exercises";
import type { Answers, ItemResult, LessonContent } from "@/lib/lessons";
import type { LocalLessonMeta, Rubric } from "@/lib/discover";
import type { ExamContent, OriginalDoc } from "@/lib/teacher-exam/model";
import type { PlacementAnswers, PlacementItemResult, PlacementProfile, PlacementSkill, PlacementTest } from "@/lib/placement";

// ---------- Enums ----------
export const roleEnum = pgEnum("user_role", ["STUDENT", "TEACHER", "ADMIN"]);
export const userStatusEnum = pgEnum("user_status", ["ACTIVE", "LOCKED"]);
export const cefrEnum = pgEnum("cefr_level", ["A1", "A2", "B1", "B2", "C1", "C2"]);
export const moduleEnum = pgEnum("learning_module", ["HSG", "SPEAKING", "STORIES", "DICTIONARY", "UTILITIES", "LESSONS", "PLACEMENT"]);
export const contentStatusEnum = pgEnum("content_status", ["DRAFT", "IN_REVIEW", "PUBLISHED", "ARCHIVED"]);
export const classTypeEnum = pgEnum("class_type", ["REGULAR", "HSG_TEAM"]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

// ---------- Identity & access ----------
export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar("email", { length: 254 }).notNull(),
    username: varchar("username", { length: 40 }),
    passwordHash: text("password_hash").notNull(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    role: roleEnum("role").notNull().default("STUDENT"),
    status: userStatusEnum("status").notNull().default("ACTIVE"),
    grade: smallint("grade"), // 6–9, only for students
    level: cefrEnum("level"), // self-declared or placement result
    // Consent for processing a minor's learning data (Section VIII)
    consentAcceptedAt: timestamp("consent_accepted_at", { withTimezone: true }),
    guardianEmail: varchar("guardian_email", { length: 254 }),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("users_email_lower_uq").on(sql`lower(${t.email})`),
    uniqueIndex("users_username_lower_uq").on(sql`lower(${t.username})`),
    index("users_role_idx").on(t.role),
  ],
);

export const sessions = pgTable(
  "sessions",
  {
    // SHA-256 of the random token; the raw token only lives in the httpOnly cookie
    id: varchar("id", { length: 64 }).primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    userAgent: varchar("user_agent", { length: 300 }),
  },
  (t) => [index("sessions_user_idx").on(t.userId), index("sessions_expires_idx").on(t.expiresAt)],
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    actorId: uuid("actor_id").references(() => users.id, { onDelete: "set null" }),
    action: varchar("action", { length: 80 }).notNull(),
    // free-form subject (e.g. login identifier, target user id)
    subject: varchar("subject", { length: 254 }),
    meta: jsonb("meta").$type<Record<string, unknown>>(),
    ip: varchar("ip", { length: 64 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("audit_action_subject_idx").on(t.action, t.subject, t.createdAt), index("audit_created_idx").on(t.createdAt)],
);

// ---------- Classes (teacher scope) ----------
export const classes = pgTable(
  "classes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 80 }).notNull(),
    grade: smallint("grade").notNull(),
    type: classTypeEnum("type").notNull().default("REGULAR"),
    schoolYear: varchar("school_year", { length: 9 }).notNull(),
    joinCode: varchar("join_code", { length: 12 }).notNull(),
    teacherId: uuid("teacher_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    archived: boolean("archived").notNull().default(false),
    ...timestamps,
  },
  (t) => [uniqueIndex("classes_join_code_uq").on(t.joinCode), index("classes_teacher_idx").on(t.teacherId)],
);

export const classMembers = pgTable(
  "class_members",
  {
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    studentId: uuid("student_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    joinedAt: timestamp("joined_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.classId, t.studentId] }), index("class_members_student_idx").on(t.studentId)],
);

export const assignments = pgTable(
  "assignments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    createdBy: uuid("created_by")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    title: varchar("title", { length: 160 }).notNull(),
    instructions: text("instructions"),
    module: moduleEnum("module").notNull(),
    // slug / code of the learning resource (topic slug, story slug, exam code...)
    resourceRef: varchar("resource_ref", { length: 80 }),
    dueAt: timestamp("due_at", { withTimezone: true }).notNull(),
    ...timestamps,
  },
  (t) => [index("assignments_class_idx").on(t.classId, t.dueAt)],
);

// ---------- Learning content (seeded, managed by CMS later) ----------
export const speakingTopics = pgTable("speaking_topics", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  titleEn: varchar("title_en", { length: 120 }).notNull(),
  titleVi: varchar("title_vi", { length: 160 }).notNull(),
  descriptionVi: text("description_vi").notNull(),
  imageKey: varchar("image_key", { length: 60 }),
  sortOrder: smallint("sort_order").notNull().default(0),
  status: contentStatusEnum("status").notNull().default("DRAFT"),
  ...timestamps,
});

export type VocabItem = { term: string; ipa: string; meaningVi: string; example?: string };

export const speakingTopicLevels = pgTable(
  "speaking_topic_levels",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    topicId: uuid("topic_id")
      .notNull()
      .references(() => speakingTopics.id, { onDelete: "cascade" }),
    band: varchar("band", { length: 8 }).notNull(), // A1_A2 | B1_B2 | C1_C2
    focusVi: text("focus_vi").notNull(),
    vocabulary: jsonb("vocabulary").$type<VocabItem[]>().notNull().default([]),
    inMvp: boolean("in_mvp").notNull().default(true),
  },
  (t) => [uniqueIndex("topic_band_uq").on(t.topicId, t.band)],
);

export const stories = pgTable("stories", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  title: varchar("title", { length: 160 }).notNull(),
  titleVi: varchar("title_vi", { length: 160 }).notNull(),
  readingLevel: smallint("reading_level").notNull(), // 1–3
  cefrRange: varchar("cefr_range", { length: 30 }).notNull(),
  targetWords: varchar("target_words", { length: 20 }).notNull(), // e.g. "150–250"
  summaryVi: text("summary_vi").notNull(),
  imageKey: varchar("image_key", { length: 60 }),
  status: contentStatusEnum("status").notNull().default("DRAFT"),
  /** Nội dung truyện: đoạn văn cách nhau bằng dòng trống. */
  body: text("body"),
  /** File audio giọng đọc mẫu (đường dẫn trong thư mục lưu trữ, không công khai). */
  audioPath: varchar("audio_path", { length: 200 }),
  audioMime: varchar("audio_mime", { length: 60 }),
  /** Nguồn gốc & bản quyền do người tải lên khai báo. */
  source: text("source"),
  rightsConfirmed: boolean("rights_confirmed").notNull().default(false),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  /** Bài tập sau truyện: đọc hiểu, từ vựng, kể lại (có đáp án – không gửi xuống trình duyệt trước khi nộp). */
  exercises: jsonb("exercises").$type<StoryExercises>(),
  ...timestamps,
});

/**
 * Mốc thời gian THẬT của từng từ trong giọng đọc truyện (v0.8.8) – tính một lần, dùng lại cho mọi lần nghe.
 * Gắn với đúng file audio (audio_path): đổi audio → mốc cũ không còn dùng.
 * source: azure-tts (WordBoundary khi tạo giọng đọc) | azure-align (căn audio giáo viên tải lên).
 */
export const storyAudioTimings = pgTable(
  "story_audio_timings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storyId: uuid("story_id").notNull().references(() => stories.id, { onDelete: "cascade" }),
    audioPath: varchar("audio_path", { length: 200 }).notNull(),
    source: varchar("source", { length: 20 }).notNull(),
    /** READY | FAILED */
    status: varchar("status", { length: 12 }).notNull(),
    granularity: varchar("granularity", { length: 10 }).notNull().default("sentence"),
    coverage: real("coverage").notNull().default(0),
    /** Chuỗi văn bản truyện lúc căn (để biết khi nội dung truyện đổi). */
    bodyHash: varchar("body_hash", { length: 64 }).notNull(),
    words: jsonb("words").$type<({ startMs: number; endMs: number } | null)[]>().notNull().default([]),
    sentences: jsonb("sentences").$type<({ startMs: number; endMs: number } | null)[]>().notNull().default([]),
    voice: varchar("voice", { length: 80 }),
    error: text("error"),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (t) => [uniqueIndex("story_audio_timings_story_audio").on(t.storyId, t.audioPath)],
);

/** Bản dịch tiếng Việt từng câu truyện (v0.8.8) – lưu sẵn, giáo viên sửa & duyệt; không gọi AI mỗi lần học sinh bấm. */
export const storyTranslations = pgTable(
  "story_translations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storyId: uuid("story_id").notNull().references(() => stories.id, { onDelete: "cascade" }),
    sentenceIndex: integer("sentence_index").notNull(),
    /** Câu tiếng Anh lúc dịch – câu truyện bị sửa thì bản dịch được đánh dấu cần xem lại. */
    sourceText: text("source_text").notNull(),
    textVi: text("text_vi").notNull(),
    /** DRAFT (chưa duyệt) | APPROVED */
    status: varchar("status", { length: 12 }).notNull().default("DRAFT"),
    /** seed | ai | teacher */
    origin: varchar("origin", { length: 12 }).notNull(),
    updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
    approvedBy: uuid("approved_by").references(() => users.id, { onDelete: "set null" }),
    approvedAt: timestamp("approved_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [uniqueIndex("story_translations_story_sentence").on(t.storyId, t.sentenceIndex)],
);

/** Một lượt làm bài tập truyện (đọc hiểu + từ vựng chấm tự động; kể lại do giáo viên nhận xét). */
export const storyExerciseAttempts = pgTable(
  "story_exercise_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    storyId: uuid("story_id").notNull().references(() => stories.id, { onDelete: "cascade" }),
    answers: jsonb("answers").$type<Record<string, string | number>>().notNull(),
    results: jsonb("results").$type<StoryExerciseResult[]>().notNull(),
    score: integer("score").notNull(),
    maxScore: integer("max_score").notNull(),
    retellText: text("retell_text"),
    retellAudioPath: varchar("retell_audio_path", { length: 200 }),
    retellAudioMs: integer("retell_audio_ms"),
    teacherRating: smallint("teacher_rating"),
    /** Rubric kể lại: 4 tiêu chí, mỗi tiêu chí 1–4 điểm. */
    teacherRubric: jsonb("teacher_rubric").$type<RetellRubric>(),
    teacherComment: text("teacher_comment"),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("story_ex_attempts_user_story_idx").on(t.userId, t.storyId, t.createdAt)],
);

export const recordingStatusEnum = pgEnum("recording_status", ["PENDING_AI", "ASSESSED", "FAILED"]);

/** Bản ghi âm đọc truyện của học sinh – file được mã hóa AES-256-GCM trên đĩa. */
export const storyRecordings = pgTable(
  "story_recordings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    storyId: uuid("story_id").notNull().references(() => stories.id, { onDelete: "cascade" }),
    sentenceIndex: smallint("sentence_index").notNull(),
    /** null = cả câu; số = luyện riêng một từ trong câu */
    wordIndex: smallint("word_index"),
    targetText: text("target_text").notNull(),
    accent: varchar("accent", { length: 5 }).notNull().default("en-US"),
    filePath: varchar("file_path", { length: 200 }).notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    durationMs: integer("duration_ms"),
    status: recordingStatusEnum("status").notNull().default("PENDING_AI"),
    assessment: jsonb("assessment").$type<PronunciationResult>(),
    errorMessage: text("error_message"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("story_recordings_user_story_idx").on(t.userId, t.storyId)],
);

/** Bản ghi luyện phát âm từ vựng (Từ điển, Sổ tay, tra từ trong truyện) – file mã hóa AES-256-GCM. */
export const wordRecordings = pgTable(
  "word_recordings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    entryId: uuid("entry_id").notNull().references(() => dictionaryEntries.id, { onDelete: "cascade" }),
    targetText: varchar("target_text", { length: 80 }).notNull(),
    accent: varchar("accent", { length: 5 }).notNull().default("en-US"),
    filePath: varchar("file_path", { length: 200 }).notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    durationMs: integer("duration_ms"),
    status: recordingStatusEnum("status").notNull().default("PENDING_AI"),
    assessment: jsonb("assessment").$type<PronunciationResult>(),
    errorMessage: text("error_message"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("word_recordings_user_entry_idx").on(t.userId, t.entryId, t.createdAt)],
);

/** Nhật ký lượt gọi dịch vụ AI để áp hạn mức sử dụng (không lưu nội dung). */
export const aiUsageEvents = pgTable(
  "ai_usage_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    kind: varchar("kind", { length: 30 }).notNull(),
    ok: boolean("ok").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("ai_usage_kind_time_idx").on(t.kind, t.createdAt)],
);

/** Tiến độ đọc truyện của học sinh. */
export const storyProgress = pgTable(
  "story_progress",
  {
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    storyId: uuid("story_id").notNull().references(() => stories.id, { onDelete: "cascade" }),
    /**
     * Câu đã XEM trên màn hình (hiển thị ≥ 90% trong 2,5 giây). Chỉ là dấu hiệu "đã xem nội dung",
     * không phải bằng chứng chắc chắn đã đọc (v0.8.5). Tên cột giữ nguyên để không mất dữ liệu cũ.
     */
    sentencesRead: integer("sentences_read").array().notNull().default(sql`'{}'::integer[]`),
    /** Câu đã NGHE đọc mẫu trọn vẹn (audio giáo viên hoặc giọng máy). */
    sentencesListened: integer("sentences_listened").array().notNull().default(sql`'{}'::integer[]`),
    totalSentences: integer("total_sentences").notNull(),
    /** Lần đầu mở truyện (trang đọc hoặc bài tập). */
    openedAt: timestamp("opened_at", { withTimezone: true }),
    /** Thời gian đọc thực tế (giây) – cộng dồn từ tín hiệu khi trang truyện đang mở và hiển thị. */
    secondsSpent: integer("seconds_spent").notNull().default(0),
    lastActiveAt: timestamp("last_active_at", { withTimezone: true }),
    /** Thời điểm đã XEM hết mọi câu (không đồng nghĩa "hoàn thành truyện" – xem summarize()). */
    completedAt: timestamp("completed_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.storyId] })],
);

export const examSets = pgTable("exam_sets", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: varchar("code", { length: 20 }).notNull().unique(),
  title: varchar("title", { length: 160 }).notNull(),
  grade: smallint("grade").notNull(),
  skills: text("skills").array().notNull(),
  difficulty: varchar("difficulty", { length: 20 }).notNull(), // NHAN_BIET | THONG_HIEU | VAN_DUNG | VAN_DUNG_CAO
  durationMinutes: smallint("duration_minutes").notNull(),
  plannedQuestions: smallint("planned_questions").notNull(),
  status: contentStatusEnum("status").notNull().default("DRAFT"),
  /** v0.12: ghi chú nguồn, vd "Biên soạn theo dạng đề HSG lớp 9 …" – hiển thị cho học sinh và khi trình chiếu. */
  sourceNote: varchar("source_note", { length: 300 }),
  ...timestamps,
});

export const dictionaryEntries = pgTable(
  "dictionary_entries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    headword: varchar("headword", { length: 80 }).notNull(),
    partOfSpeech: varchar("part_of_speech", { length: 40 }).notNull(),
    /** Phiên âm IPA (Anh-Anh, hoặc phiên âm duy nhất của nguồn nhập). */
    ipaUk: varchar("ipa_uk", { length: 120 }).notNull(),
    ipaUs: varchar("ipa_us", { length: 120 }),
    meaningVi: text("meaning_vi").notNull(),
    definitionEn: text("definition_en"),
    example: text("example"),
    exampleVi: text("example_vi"),
    grade: smallint("grade"),
    reviewed: boolean("reviewed").notNull().default(false),
    cefr: varchar("cefr", { length: 2 }),
    /** Nguồn nhập (vd. "oxford3000"); null = bộ từ do nhóm biên soạn. */
    source: varchar("source", { length: 40 }),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    /** Lần cuối giáo viên/quản trị SỬA TAY mục từ (v0.8.5). Cập nhật học liệu tự động không điền/ghi đè mục đã sửa tay. */
    editedAt: timestamp("edited_at", { withTimezone: true }),
    editedBy: uuid("edited_by").references(() => users.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (t) => [uniqueIndex("dict_headword_pos_uq").on(sql`lower(${t.headword})`, t.partOfSpeech)],
);

// ---------- Personal learning data ----------
export const notebookEntries = pgTable(
  "notebook_entries",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    entryId: uuid("entry_id")
      .notNull()
      .references(() => dictionaryEntries.id, { onDelete: "cascade" }),
    source: varchar("source", { length: 20 }).notNull().default("DICTIONARY"),
    // Spaced repetition: stage 0..4 maps to 1, 3, 7, 30 day intervals (BRD 5.1)
    stage: smallint("stage").notNull().default(0),
    nextReviewAt: timestamp("next_review_at", { withTimezone: true }).notNull(),
    lastReviewedAt: timestamp("last_reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.entryId] }), index("notebook_due_idx").on(t.userId, t.nextReviewAt)],
);

export const learningActivities = pgTable(
  "learning_activities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    module: moduleEnum("module").notNull(),
    kind: varchar("kind", { length: 40 }).notNull(), // e.g. "dictionary.lookup", "notebook.save"
    resourceRef: varchar("resource_ref", { length: 80 }),
    durationSeconds: integer("duration_seconds").notNull().default(0),
    // local calendar day (Asia/Ho_Chi_Minh) for streak computation
    activityDate: date("activity_date").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("activities_user_date_idx").on(t.userId, t.activityDate)],
);

// ---------- Ôn luyện HSG: câu hỏi, lượt làm bài, kho câu sai ----------
export const questionTypeEnum = pgEnum("question_type", ["MCQ", "TEXT", "ESSAY"]);
export const examPartEnum = pgEnum("exam_part", ["LISTENING", "LANGUAGE", "READING", "WRITING"]);
export const gradingStatusEnum = pgEnum("grading_status", ["AUTO", "PENDING_MANUAL", "GRADED"]);

/** Nhóm câu hỏi: 1 bài nghe / 1 bài đọc / 1 dạng bài, kèm hướng dẫn. */
export const examQuestionGroups = pgTable(
  "exam_question_groups",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    examSetId: uuid("exam_set_id")
      .notNull()
      .references(() => examSets.id, { onDelete: "cascade" }),
    position: smallint("position").notNull(),
    part: examPartEnum("part").notNull(),
    title: varchar("title", { length: 160 }).notNull(),
    instructions: text("instructions").notNull(),
    // Bài đọc hiển thị cho học sinh
    passage: text("passage"),
    // Bài nghe: file audio (ưu tiên) và lời thoại. Lời thoại KHÔNG gửi xuống trình duyệt
    // trước khi nộp, trừ khi đang phát bằng giọng máy (xem listen API).
    audioUrl: varchar("audio_url", { length: 300 }),
    transcript: text("transcript"),
    maxPlays: smallint("max_plays").notNull().default(2),
  },
  (t) => [uniqueIndex("exam_group_pos_uq").on(t.examSetId, t.position)],
);
export const attemptStatusEnum = pgEnum("attempt_status", ["IN_PROGRESS", "SUBMITTED"]);

export type QuestionAnswer = { correctIndex?: number; accepted?: string[] };
/** Giải thích chi tiết (v0.12): vì sao đúng, vì sao từng phương án sai, kiến thức liên quan. Chỉ gửi sau khi nộp bài. */
export type ExplanationDetail = {
  whyCorrect: string;
  wrongOptions?: { index: number; why: string }[];
  grammar?: string[];
  vocabulary?: { term: string; meaningVi: string; note?: string }[];
  /** Bản dịch tiếng Việt của câu (v0.13.1). */
  translationVi?: string;
  /** Câu tiếng Anh hoàn chỉnh để nghe phát âm bằng giọng máy (v0.13.1). Chứa đáp án → chỉ gửi sau khi kiểm tra/nộp bài. */
  speakEn?: string;
  /** Giải thích chung của cả bài (v0.13.1) – chỉ lưu ở câu đầu tiên của bài, không cần thêm cột trong CSDL. */
  groupNotes?: { summaryVi?: string; passageVi?: string };
};

export const examQuestions = pgTable(
  "exam_questions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    examSetId: uuid("exam_set_id")
      .notNull()
      .references(() => examSets.id, { onDelete: "cascade" }),
    position: smallint("position").notNull(),
    groupId: uuid("group_id").references(() => examQuestionGroups.id, { onDelete: "set null" }),
    // Mã Unit trong khung chương trình, vd "G8-U9"
    curriculumRef: varchar("curriculum_ref", { length: 12 }),
    // Gợi ý chấm cho câu tự luận (giáo viên xem)
    rubric: text("rubric"),
    section: varchar("section", { length: 80 }).notNull(),
    skill: varchar("skill", { length: 30 }).notNull(),
    type: questionTypeEnum("type").notNull(),
    prompt: text("prompt").notNull(),
    options: jsonb("options").$type<string[]>(),
    // Đáp án chỉ đọc ở server, không bao giờ gửi xuống trước khi nộp bài
    answer: jsonb("answer").$type<QuestionAnswer>().notNull(),
    explanationVi: text("explanation_vi").notNull(),
    // v0.12: giải thích chi tiết – cũng chỉ gửi xuống sau khi nộp bài
    explanationDetail: jsonb("explanation_detail").$type<ExplanationDetail>(),
    // v0.12: dấu vân tay nội dung (sha256 của câu hỏi đã chuẩn hóa) để phát hiện câu trùng khi nhập đề
    contentHash: varchar("content_hash", { length: 64 }),
    points: smallint("points").notNull().default(1),
    // v0.13: nhãn kiến thức do giáo viên gắn (ưu tiên hơn nhãn suy ra từ mục/kỹ năng – xem lib/knowledge-tags.ts).
    // Chỉ là siêu dữ liệu, không thay đổi nội dung câu hỏi.
    knowledgeGroup: varchar("knowledge_group", { length: 30 }),
    knowledgeTopic: varchar("knowledge_topic", { length: 60 }),
    knowledgeSetBy: uuid("knowledge_set_by").references(() => users.id, { onDelete: "set null" }),
    knowledgeSetAt: timestamp("knowledge_set_at", { withTimezone: true }),
  },
  (t) => [uniqueIndex("exam_question_pos_uq").on(t.examSetId, t.position), index("exam_question_hash_idx").on(t.contentHash)],
);

export type AnswerMap = Record<string, string | number | null>;
export type QuestionResult = { questionId: string; correct: boolean; given: string | number | null; points: number; pending?: boolean };
export type ManualScore = { score: number; comment: string | null; gradedBy: string; gradedAt: string };

export const examAttempts = pgTable(
  "exam_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    examSetId: uuid("exam_set_id")
      .notNull()
      .references(() => examSets.id, { onDelete: "cascade" }),
    status: attemptStatusEnum("status").notNull().default("IN_PROGRESS"),
    answers: jsonb("answers").$type<AnswerMap>().notNull().default({}),
    results: jsonb("results").$type<QuestionResult[]>(),
    // real: giáo viên chấm tự luận theo bước 0,25
    score: real("score"),
    maxScore: real("max_score"),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    deadlineAt: timestamp("deadline_at", { withTimezone: true }).notNull(),
    lastSavedAt: timestamp("last_saved_at", { withTimezone: true }).notNull().defaultNow(),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    autoSubmitted: boolean("auto_submitted").notNull().default(false),
    gradingStatus: gradingStatusEnum("grading_status").notNull().default("AUTO"),
    manualScores: jsonb("manual_scores").$type<Record<string, ManualScore>>().notNull().default({}),
    // Số lần đã nghe từng bài nghe (server đếm)
    listenCounts: jsonb("listen_counts").$type<Record<string, number>>().notNull().default({}),
  },
  (t) => [index("attempts_user_idx").on(t.userId, t.examSetId, t.startedAt)],
);

export const mistakeEntries = pgTable(
  "mistake_entries",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    questionId: uuid("question_id")
      .notNull()
      .references(() => examQuestions.id, { onDelete: "cascade" }),
    lastAttemptId: uuid("last_attempt_id").references(() => examAttempts.id, { onDelete: "set null" }),
    wrongCount: smallint("wrong_count").notNull().default(1),
    lastGiven: text("last_given"),
    // resolved = đã làm ĐÚNG LẠI trong một bài thi sau đó (giữ nguyên ý nghĩa cũ). Khác với "đã ghi nhớ" của Smart Review.
    resolved: boolean("resolved").notNull().default(false),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    // v0.13 Smart Review – lịch ôn cách quãng (lib/smart-review.ts). Câu sai cũ: mốc 0, ôn được ngay, không tự đánh dấu ghi nhớ.
    reviewStage: smallint("review_stage").notNull().default(0),
    nextReviewAt: timestamp("next_review_at", { withTimezone: true }).defaultNow(),
    lastReviewedAt: timestamp("last_reviewed_at", { withTimezone: true }),
    correctStreak: smallint("correct_streak").notNull().default(0),
    reviewCount: integer("review_count").notNull().default(0),
    lapseCount: integer("lapse_count").notNull().default(0),
    bestStage: smallint("best_stage").notNull().default(0),
    masteredAt: timestamp("mastered_at", { withTimezone: true }),
    // v0.13 (0017) – thời điểm câu vào Smart Review. NULL = câu cũ ĐÃ KHẮC PHỤC trước khi có Smart Review: chỉ còn trong lịch sử,
    // không tự vào lịch ôn (trừ khi học sinh chủ động đưa vào, hoặc làm sai lại).
    reviewEnrolledAt: timestamp("review_enrolled_at", { withTimezone: true }).defaultNow(),
    // LEGACY = câu có trước khi triển khai Smart Review (migration 0017); LIVE = phát sinh sau đó.
    reviewOrigin: varchar("review_origin", { length: 8 }).notNull().default("LIVE"),
    // Số lần sai mà lịch ôn đã "biết". Nếu wrong_count lớn hơn (vd câu sai lại khi đang chạy bản cũ v0.12.1 sau rollback),
    // bản v0.13 đưa câu về mốc 0 khi đọc (reconcileSchedules) – tiến độ không bị sai sau rollback.
    syncedWrongCount: integer("synced_wrong_count").notNull().default(0),
    // Học sinh vừa xem đáp án/lời giải câu này (Kho câu sai): lượt đúng trước thời điểm này là "có hỗ trợ", không tăng mốc.
    assistedUntil: timestamp("assisted_until", { withTimezone: true }),
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.questionId] }),
    index("mistakes_user_idx").on(t.userId, t.resolved),
    index("mistakes_review_due_idx").on(t.userId, t.nextReviewAt).where(sql`${t.masteredAt} is null`),
  ],
);

/**
 * v0.13 Smart Review – lịch sử từng lượt ôn / luyện thêm. Không bao giờ sửa hay xóa (chỉ thêm).
 * requestId (do trình duyệt sinh cho mỗi lần bấm "Kiểm tra") + unique theo học sinh → gửi lặp chỉ ghi một lần.
 */
export const reviewEvents = pgTable(
  "review_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    questionId: uuid("question_id")
      .notNull()
      .references(() => examQuestions.id, { onDelete: "cascade" }),
    requestId: uuid("request_id").notNull(),
    mode: varchar("mode", { length: 10 }).notNull(), // REVIEW | PRACTICE
    sourceQuestionId: uuid("source_question_id").references(() => examQuestions.id, { onDelete: "set null" }),
    given: text("given"),
    correct: boolean("correct").notNull(),
    stageBefore: smallint("stage_before"),
    stageAfter: smallint("stage_after"),
    advanced: boolean("advanced").notNull().default(false),
    early: boolean("early").notNull().default(false),
    // v0.13 (0017): lượt có hỗ trợ – học sinh vừa xem đáp án/lời giải; không tăng mốc.
    assisted: boolean("assisted").notNull().default(false),
    nextReviewAt: timestamp("next_review_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("review_events_request_uq").on(t.userId, t.requestId),
    index("review_events_user_idx").on(t.userId, t.createdAt),
    index("review_events_question_idx").on(t.questionId),
  ],
);

export type User = typeof users.$inferSelect;
export type Role = (typeof roleEnum.enumValues)[number];
export type LearningModule = (typeof moduleEnum.enumValues)[number];

/**
 * Cài đặt hệ thống do quản trị viên đặt (v0.8.9), vd. "translations.showDrafts" – cho phép học sinh xem bản dịch tham khảo chưa duyệt.
 * Không lưu khóa API/mật khẩu ở đây (khóa chỉ nằm trong biến môi trường máy chủ).
 */
export const appSettings = pgTable("app_settings", {
  key: varchar("key", { length: 80 }).primaryKey(),
  value: jsonb("value").$type<unknown>().notNull(),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

// ---------- Bài học do giáo viên soạn (v0.9.0) ----------

/**
 * Bài học giáo viên tự soạn: 6 loại câu (lib/lessons.ts). Đáp án nằm trong `content`,
 * không gửi xuống trình duyệt học sinh trước khi nộp. `version` tăng mỗi lần sửa nội dung;
 * lượt làm cũ giữ nguyên kết quả đã chấm (results lưu kèm đề và đáp án lúc chấm).
 */
export const lessons = pgTable(
  "lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: varchar("title", { length: 160 }).notNull(),
    description: text("description"),
    grade: smallint("grade"), // 6–9, null = mọi khối
    cefr: cefrEnum("cefr"),
    /** Kỹ năng chính (VOCABULARY | GRAMMAR | READING | WRITING | LISTENING | SPEAKING). */
    skill: varchar("skill", { length: 20 }).notNull(),
    /** Ảnh minh họa: khóa trong stitch-assets.json. */
    imageKey: varchar("image_key", { length: 60 }),
    /** DRAFT | PUBLISHED | ARCHIVED */
    status: contentStatusEnum("status").notNull().default("DRAFT"),
    content: jsonb("content").$type<LessonContent>().notNull().default({ items: [] }),
    version: integer("version").notNull().default(1),
    createdBy: uuid("created_by").notNull().references(() => users.id, { onDelete: "restrict" }),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("lessons_creator_idx").on(t.createdBy, t.updatedAt), index("lessons_status_idx").on(t.status)],
);

/** Một lượt làm bài học. Tự luận: giáo viên chấm (essay_points), hệ thống không tự cho điểm. */
export const lessonAttempts = pgTable(
  "lesson_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    lessonId: uuid("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    lessonVersion: integer("lesson_version").notNull(),
    answers: jsonb("answers").$type<Answers>().notNull(),
    results: jsonb("results").$type<ItemResult[]>().notNull(),
    /** Điểm chấm tự động (không gồm tự luận). */
    score: integer("score").notNull(),
    maxScore: integer("max_score").notNull(),
    essayPending: boolean("essay_pending").notNull().default(false),
    essayPoints: integer("essay_points"),
    teacherComment: text("teacher_comment"),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    durationSeconds: integer("duration_seconds").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("lesson_attempts_user_idx").on(t.userId, t.lessonId, t.createdAt), index("lesson_attempts_lesson_idx").on(t.lessonId, t.createdAt)],
);

// ---------- Kiểm tra đầu vào & hồ sơ năng lực (GĐ1 dự thi) ----------

/**
 * Một lượt kiểm tra đầu vào. `test` lưu đề đã sinh KÈM đáp án và lời thoại bài nghe – chỉ đọc ở máy chủ.
 * `profile` = điểm từng kỹ năng tính từ câu trả lời thật (lib/placement.ts).
 */
export const placementAttempts = pgTable(
  "placement_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    grade: smallint("grade"),
    /** Bộ đề HSG làm nguồn câu hỏi (vd HSG6-01). */
    sourceCode: varchar("source_code", { length: 20 }).notNull(),
    test: jsonb("test").$type<PlacementTest>().notNull(),
    status: attemptStatusEnum("status").notNull().default("IN_PROGRESS"),
    answers: jsonb("answers").$type<PlacementAnswers>(),
    skipped: jsonb("skipped").$type<PlacementSkill[]>(),
    results: jsonb("results").$type<PlacementItemResult[]>(),
    profile: jsonb("profile").$type<PlacementProfile>(),
    listenCounts: jsonb("listen_counts").$type<Record<string, number>>().notNull().default({}),
    durationSeconds: integer("duration_seconds").notNull().default(0),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
  },
  (t) => [index("placement_user_idx").on(t.userId, t.startedAt)],
);

// ---------- Ngân hàng câu kiểm tra đầu vào theo khối & độ khó (v0.10.1) ----------

/** Bài đọc / bài nghe dùng chung cho nhiều câu trong ngân hàng đầu vào. */
export const placementBankGroups = pgTable("placement_bank_groups", {
  key: varchar("key", { length: 40 }).primaryKey(),
  grade: smallint("grade").notNull(),
  skill: varchar("skill", { length: 20 }).notNull(),
  difficulty: smallint("difficulty").notNull(),
  title: varchar("title", { length: 160 }).notNull(),
  instructions: text("instructions").notNull(),
  passage: text("passage"),
  /** Lời thoại bài nghe – chỉ ở máy chủ. */
  transcript: text("transcript"),
  ...timestamps,
});

/**
 * Câu hỏi đầu vào. status: IN_REVIEW (chờ duyệt – KHÔNG dùng trong bài kiểm tra) → PUBLISHED (đã duyệt)
 * → ARCHIVED (bỏ). source: AI_DRAFT (AI soạn nháp, quyết định 3B) | TEACHER.
 */
export const placementBankItems = pgTable(
  "placement_bank_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    code: varchar("code", { length: 40 }).notNull().unique(),
    grade: smallint("grade").notNull(),
    skill: varchar("skill", { length: 20 }).notNull(),
    difficulty: smallint("difficulty").notNull(),
    kind: varchar("kind", { length: 8 }).notNull(),
    prompt: text("prompt").notNull(),
    options: jsonb("options").$type<string[]>(),
    answer: jsonb("answer").$type<{ correctIndex?: number; accepted?: string[] }>().notNull(),
    explanationVi: text("explanation_vi").notNull(),
    groupKey: varchar("group_key", { length: 40 }).references(() => placementBankGroups.key, { onDelete: "restrict" }),
    status: contentStatusEnum("status").notNull().default("IN_REVIEW"),
    source: varchar("source", { length: 20 }).notNull().default("AI_DRAFT"),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("placement_bank_grade_idx").on(t.grade, t.skill, t.status)],
);

/**
 * DISCOVER LANG SON – thông tin địa phương gắn với một truyện (v0.11.0).
 * Bài học = truyện (nội dung, dịch, bài tập, tiến độ dùng chung Kho truyện) + phần này.
 * Trạng thái xuất bản theo truyện (giáo viên duyệt ở Kho truyện); reviewed_* ghi người đã rà soát nguồn tham khảo.
 */
export const localLessons = pgTable(
  "local_lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storyId: uuid("story_id").notNull().unique().references(() => stories.id, { onDelete: "cascade" }),
    placeKey: varchar("place_key", { length: 60 }).notNull(),
    position: smallint("position").notNull().default(100),
    meta: jsonb("meta").$type<LocalLessonMeta>().notNull(),
    /** AI_DRAFT | AI_EDITED | TEACHER */
    origin: varchar("origin", { length: 12 }).notNull().default("AI_DRAFT"),
    /** Ảnh bìa thật do giáo viên tải lên (kèm nguồn) – null = dùng hình minh họa. */
    coverPath: varchar("cover_path", { length: 200 }),
    coverMime: varchar("cover_mime", { length: 60 }),
    coverCredit: text("cover_credit"),
    sourcesReviewedBy: uuid("sources_reviewed_by").references(() => users.id, { onDelete: "set null" }),
    sourcesReviewedAt: timestamp("sources_reviewed_at", { withTimezone: true }),
    updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (t) => [index("local_lessons_place_idx").on(t.placeKey)],
);

/**
 * "Be a Local Tour Guide" – bài nói học sinh nộp cho giáo viên (v0.11.0).
 * File WAV mã hóa AES-256-GCM (như mọi bản ghi học sinh), không công khai. Giáo viên chấm rubric 5 tiêu chí.
 * KHÔNG có điểm phát âm tự động.
 */
export const tourGuideTalks = pgTable(
  "tour_guide_talks",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    storyId: uuid("story_id").notNull().references(() => stories.id, { onDelete: "cascade" }),
    level: varchar("level", { length: 2 }).notNull(),
    filePath: varchar("file_path", { length: 200 }).notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    durationMs: integer("duration_ms"),
    noteText: text("note_text"),
    /** SUBMITTED | REVIEWED */
    status: varchar("status", { length: 12 }).notNull().default("SUBMITTED"),
    rubric: jsonb("rubric").$type<Rubric>(),
    total: smallint("total"),
    commentVi: text("comment_vi"),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("tour_guide_talks_user_story_idx").on(t.userId, t.storyId), index("tour_guide_talks_status_idx").on(t.status)],
);

// ---------- Đề do giáo viên đăng (Góc giáo viên → Đăng đề) ----------
/**
 * Bản thảo đề của giáo viên. Luôn riêng tư: chỉ người soạn đọc được, học sinh không có đường nào tới bảng này.
 * `content` chứa cả đáp án nên chỉ trả về cho người soạn. Khi giao cho lớp (giai đoạn sau), nội dung được chụp
 * thành một bản cố định trong exam_sets; sửa bản thảo không làm đổi bài học sinh đã làm.
 */
export const teacherExams = pgTable(
  "teacher_exams",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull().references(() => users.id, { onDelete: "restrict" }),
    title: varchar("title", { length: 160 }).notNull(),
    grade: smallint("grade"), // 6–9, null = chưa chọn
    /** Loại đề: xem EXAM_KINDS trong lib/teacher-exam/model.ts */
    kind: varchar("kind", { length: 20 }).notNull().default("PRACTICE"),
    /** BASIC | MEDIUM | ADVANCED | HSG */
    level: varchar("level", { length: 20 }),
    durationMinutes: smallint("duration_minutes"),
    scale: real("scale").notNull().default(10),
    schoolYear: varchar("school_year", { length: 9 }),
    /** WORD | PASTE | MANUAL | COPY | AI */
    method: varchar("method", { length: 10 }).notNull(),
    status: contentStatusEnum("status").notNull().default("DRAFT"),
    content: jsonb("content").$type<ExamContent>().notNull().default({ groups: [], notes: [] }),
    /** Bản gốc rút gọn để đối chiếu hai bên. */
    original: jsonb("original").$type<OriginalDoc[]>().notNull().default([]),
    /** Tăng 1 mỗi lần lưu – chống ghi đè bản mới hơn. */
    version: integer("version").notNull().default(1),
    /** Số câu và số câu cần sửa, tính lúc lưu để trang danh sách không phải đọc cả nội dung. */
    questionCount: smallint("question_count").notNull().default(0),
    issueCount: smallint("issue_count").notNull().default(0),
    /** Mã do trình duyệt tạo cho mỗi lần đăng: bấm nhiều lần chỉ tạo một đề. */
    clientKey: uuid("client_key").notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex("teacher_exams_client_uq").on(t.ownerId, t.clientKey), index("teacher_exams_owner_idx").on(t.ownerId, t.status, t.updatedAt)],
);

/** File giáo viên tải lên (đề, đáp án, bài nghe, hình) – lưu riêng tư, chỉ đọc qua API sau khi kiểm tra người sở hữu. */
export const teacherExamFiles = pgTable(
  "teacher_exam_files",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    examId: uuid("exam_id").notNull().references(() => teacherExams.id, { onDelete: "cascade" }),
    /** EXAM | ANSWER | GUIDE | AUDIO | SCRIPT | IMAGE */
    role: varchar("role", { length: 10 }).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    mime: varchar("mime", { length: 100 }).notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    sha256: varchar("sha256", { length: 64 }).notNull(),
    storageKey: varchar("storage_key", { length: 200 }).notNull(),
    /** Hình lấy ra từ file Word (không hiện trong danh sách file). */
    extractedFrom: uuid("extracted_from"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("teacher_exam_files_uq").on(t.examId, t.sha256, t.name), index("teacher_exam_files_key_idx").on(t.storageKey)],
);

/**
 * Bản phát hành của một đề (Giai đoạn 3): nội dung CHỤP LẠI tại lúc giao hoặc gửi duyệt, không bao giờ sửa.
 * Giáo viên sửa tiếp bản thảo thì lần giao sau tạo bản phát hành mới; bài làm cũ vẫn trỏ về bản đã làm.
 */
export const teacherExamReleases = pgTable(
  "teacher_exam_releases",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** null khi bản thảo đã bị xóa hẳn – bản phát hành và bài làm vẫn giữ. */
    examId: uuid("exam_id").references(() => teacherExams.id, { onDelete: "set null" }),
    ownerId: uuid("owner_id").notNull().references(() => users.id, { onDelete: "restrict" }),
    number: smallint("number").notNull(),
    /** `version` của bản thảo lúc chụp: chưa sửa gì thì dùng lại bản phát hành cũ. */
    sourceVersion: integer("source_version").notNull(),
    title: varchar("title", { length: 160 }).notNull(),
    grade: smallint("grade"),
    kind: varchar("kind", { length: 20 }).notNull(),
    level: varchar("level", { length: 20 }),
    durationMinutes: smallint("duration_minutes"),
    scale: real("scale").notNull(),
    schoolYear: varchar("school_year", { length: 9 }),
    content: jsonb("content").$type<ExamContent>().notNull(),
    questionCount: smallint("question_count").notNull(),
    /** NONE | PENDING | CHANGES | REJECTED | PUBLISHED | WITHDRAWN – trạng thái ở kho đề chung. */
    shareStatus: varchar("share_status", { length: 10 }).notNull().default("NONE"),
    shareNote: text("share_note"),
    shareRequestedAt: timestamp("share_requested_at", { withTimezone: true }),
    reviewedBy: uuid("reviewed_by").references(() => users.id, { onDelete: "set null" }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("teacher_exam_releases_uq").on(t.examId, t.number), index("teacher_exam_releases_share_idx").on(t.shareStatus, t.shareRequestedAt), index("teacher_exam_releases_owner_idx").on(t.ownerId)],
);

/** Hình và bài nghe mà bản phát hành dùng: giữ file trong kho kể cả khi bản thảo bỏ file đó. */
export const teacherExamReleaseFiles = pgTable(
  "teacher_exam_release_files",
  {
    releaseId: uuid("release_id").notNull().references(() => teacherExamReleases.id, { onDelete: "cascade" }),
    fileId: uuid("file_id").notNull(),
    role: varchar("role", { length: 10 }).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    mime: varchar("mime", { length: 100 }).notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    sha256: varchar("sha256", { length: 64 }).notNull(),
    storageKey: varchar("storage_key", { length: 200 }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.releaseId, t.fileId] }), index("teacher_exam_release_files_key_idx").on(t.storageKey)],
);

/** Một lần giao đề cho một lớp; `class_id` null = đề đã duyệt vào kho chung, học sinh tự luyện. */
export const teacherExamAssignments = pgTable(
  "teacher_exam_assignments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Bản phát hành cho lượt làm MỚI. Lượt đã bắt đầu giữ bản riêng ở teacher_exam_submissions.release_id. */
    releaseId: uuid("release_id").notNull().references(() => teacherExamReleases.id, { onDelete: "restrict" }),
    classId: uuid("class_id").references(() => classes.id, { onDelete: "cascade" }),
    ownerId: uuid("owner_id").notNull().references(() => users.id, { onDelete: "restrict" }),
    /** PRACTICE | TEST */
    mode: varchar("mode", { length: 10 }).notNull(),
    instructions: varchar("instructions", { length: 1000 }),
    durationMinutes: smallint("duration_minutes"),
    maxAttempts: smallint("max_attempts"),
    opensAt: timestamp("opens_at", { withTimezone: true }),
    dueAt: timestamp("due_at", { withTimezone: true }),
    shuffleQuestions: boolean("shuffle_questions").notNull().default(false),
    shuffleOptions: boolean("shuffle_options").notNull().default(false),
    /** AFTER_SUBMIT | AFTER_DUE | MANUAL */
    revealWhen: varchar("reveal_when", { length: 12 }).notNull(),
    revealedAt: timestamp("revealed_at", { withTimezone: true }),
    closedAt: timestamp("closed_at", { withTimezone: true }),
    clientKey: uuid("client_key").notNull(),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("teacher_exam_assignments_client_uq").on(t.ownerId, t.clientKey, t.classId),
    index("teacher_exam_assignments_class_idx").on(t.classId, t.createdAt),
    index("teacher_exam_assignments_owner_idx").on(t.ownerId, t.createdAt),
    index("teacher_exam_assignments_release_idx").on(t.releaseId),
  ],
);

export type ExamGiven = Record<string, number[] | string>;
export type ExamMark = { right: boolean | null; points: number };
export type ExamManualMark = { points: number; comment?: string };

/** Một lượt làm bài của học sinh. */
export const teacherExamSubmissions = pgTable(
  "teacher_exam_submissions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    assignmentId: uuid("assignment_id").notNull().references(() => teacherExamAssignments.id, { onDelete: "cascade" }),
    releaseId: uuid("release_id").notNull().references(() => teacherExamReleases.id, { onDelete: "restrict" }),
    studentId: uuid("student_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    attemptNo: smallint("attempt_no").notNull(),
    status: attemptStatusEnum("status").notNull().default("IN_PROGRESS"),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    deadlineAt: timestamp("deadline_at", { withTimezone: true }),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    autoSubmitted: boolean("auto_submitted").notNull().default(false),
    /** Số gieo để đảo câu, đảo phương án giống nhau mỗi lần mở lại bài. */
    seed: integer("seed").notNull(),
    answers: jsonb("answers").$type<ExamGiven>().notNull().default({}),
    plays: jsonb("plays").$type<Record<string, number>>().notNull().default({}),
    marks: jsonb("marks").$type<Record<string, ExamMark>>(),
    manual: jsonb("manual").$type<Record<string, ExamManualMark>>().notNull().default({}),
    score: real("score"),
    maxScore: real("max_score"),
    gradingStatus: gradingStatusEnum("grading_status").notNull().default("AUTO"),
    feedback: text("feedback"),
    gradedBy: uuid("graded_by").references(() => users.id, { onDelete: "set null" }),
    gradedAt: timestamp("graded_at", { withTimezone: true }),
    lastSavedAt: timestamp("last_saved_at", { withTimezone: true }),
  },
  (t) => [
    uniqueIndex("teacher_exam_submissions_no_uq").on(t.assignmentId, t.studentId, t.attemptNo),
    uniqueIndex("teacher_exam_submissions_open_uq").on(t.assignmentId, t.studentId).where(sql`${t.status} = 'IN_PROGRESS'`),
    index("teacher_exam_submissions_student_idx").on(t.studentId, t.startedAt),
    index("teacher_exam_submissions_release_idx").on(t.releaseId),
  ],
);

/** Bản ghi âm câu nói của học sinh – file mã hóa, chỉ học sinh đó và giáo viên của lớp nghe được. */
export const teacherExamRecordings = pgTable(
  "teacher_exam_recordings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    submissionId: uuid("submission_id").notNull().references(() => teacherExamSubmissions.id, { onDelete: "cascade" }),
    questionId: varchar("question_id", { length: 40 }).notNull(),
    filePath: varchar("file_path", { length: 200 }).notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    durationMs: integer("duration_ms").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("teacher_exam_recordings_uq").on(t.submissionId, t.questionId)],
);

// ---------- AI hỗ trợ giáo viên soạn đề (Giai đoạn 4) ----------

/**
 * Nhật ký từng lần gọi AI, cũng là sổ giữ chỗ ngân sách: dòng RESERVED giữ số tiền tối đa của lượt gọi,
 * gọi xong đổi thành DONE/FAILED với số tiền thật. Tổng tháng không bao giờ vượt trần.
 */
export const aiUsage = pgTable(
  "ai_usage",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    examId: uuid("exam_id").references(() => teacherExams.id, { onDelete: "set null" }),
    task: varchar("task", { length: 12 }).notNull(),
    model: varchar("model", { length: 60 }).notNull(),
    /** Cùng một việc đang chạy thì không gọi thêm lần nữa. */
    requestKey: varchar("request_key", { length: 64 }).notNull(),
    /** RESERVED | DONE | FAILED */
    state: varchar("state", { length: 10 }).notNull().default("RESERVED"),
    items: smallint("items").notNull().default(0),
    /** Phần triệu đô la: tiền đang giữ (RESERVED) hoặc tiền đã tiêu. */
    costMicros: integer("cost_micros").notNull(),
    inputTokens: integer("input_tokens").notNull().default(0),
    outputTokens: integer("output_tokens").notNull().default(0),
    error: varchar("error", { length: 40 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
  },
  (t) => [index("ai_usage_created_idx").on(t.createdAt), index("ai_usage_user_idx").on(t.userId, t.createdAt)],
);

/** Gợi ý của AI chờ giáo viên duyệt. Không bao giờ tự vào đề; học sinh không có đường nào đọc bảng này. */
export const teacherExamSuggestions = pgTable(
  "teacher_exam_suggestions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    examId: uuid("exam_id").notNull().references(() => teacherExams.id, { onDelete: "cascade" }),
    /** Mã câu (hoặc câu đầu của cụm viết lại, hoặc khúc bản gốc c0, c1…). */
    target: varchar("target", { length: 40 }).notNull(),
    /** SOLVE | EXPLAIN | OPEN | NEW | STRUCT */
    kind: varchar("kind", { length: 10 }).notNull(),
    /** Dấu vân tay nội dung lúc hỏi AI: chưa đổi thì dùng lại, không trả tiền lần hai. */
    hash: varchar("hash", { length: 64 }).notNull(),
    /** PENDING | ACCEPTED | REJECTED */
    state: varchar("state", { length: 10 }).notNull().default("PENDING"),
    payload: jsonb("payload").$type<AiPayload[keyof AiPayload]>().notNull(),
    model: varchar("model", { length: 60 }).notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex("teacher_exam_suggestions_uq").on(t.examId, t.target, t.kind)],
);
