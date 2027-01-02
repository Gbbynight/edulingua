import type { Metadata } from "next";
import { Trophy, School, Mic, GraduationCap, ClipboardCheck, AudioLines, BookOpenCheck, Shapes, Headphones, Network } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getStudentDashboard } from "@/server/services/student.service";
import { GRAMMAR_GRADES, GRAMMAR_TOPIC_COUNT } from "@/server/services/grammar.service";
import { VOCAB_GRADES, VOCAB_WORD_COUNT } from "@/server/services/vocab-topics.service";
import { dueMaps, mapProgress, VOCAB_MAP_WORD_COUNT, VOCAB_MAPS } from "@/server/services/vocab-maps.service";
import { LISTENING_GRADES } from "@/server/services/listening.service";
import { localDate } from "@/lib/learning";
import { PRONUNCIATION_LESSON_COUNT } from "@/server/services/pronunciation-lessons.service";
import { SOUND_COUNT } from "@/lib/ipa-sounds";
import { HubHeader, HubList } from "@/components/student/HubList";
import { ENTRANCE_GRADE } from "@/lib/exam-grade";

export const metadata: Metadata = { title: "Luyện" };

/** Mục "Luyện" (v0.12.0): gom các phân hệ luyện tập. Số liệu lấy từ CSDL. */
export default async function PracticeHub() {
  const user = await requireRole(["STUDENT"], "/student/practice");
  const [d, maps] = await Promise.all([getStudentDashboard(getDb(), user.id), mapProgress(getDb(), user.id)]);
  const mapsDue = dueMaps(maps, localDate()).length;
  const hasClass = d.classes.length > 0;
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <HubHeader title="Luyện" intro="Chọn kiểu luyện tập em muốn làm hôm nay." />
      <HubList
        label="Các phần luyện tập"
        items={[
          { href: "/student/lessons", title: "Bài học của thầy cô", note: hasClass ? `Lớp ${d.classes.map((c) => c.name).join(", ")}` : "Nhập mã lớp để nhận bài của thầy cô", Icon: GraduationCap, tint: "bg-[#FBE4D2] text-[#7A3409]" },
          { href: "/student/hsg", title: "Ôn luyện HSG", note: `${d.catalog.examSets} đề · thi thử 4 kỹ năng`, Icon: Trophy, tint: "bg-[#F1E3F4] text-[#6A2C77]" },
          { href: `/student/hsg?grade=${ENTRANCE_GRADE}`, title: "Ôn thi vào 10 THPT", note: d.catalog.entranceSetsOpen > 0 ? `${d.catalog.entranceSetsOpen} bộ đề theo cấu trúc thi tuyển sinh` : "Đang chuẩn bị bộ đề", Icon: School, tint: "bg-[#DCE8F8] text-[#1D4480]" },
          { href: "/student/grammar", title: "Ôn luyện ngữ pháp", note: `${GRAMMAR_TOPIC_COUNT} chuyên đề lớp ${GRAMMAR_GRADES.join(", ")} · lý thuyết, ví dụ, bài tập`, Icon: BookOpenCheck, tint: "bg-[#DDEFEC] text-[#0A524B]" },
          { href: "/student/vocab", title: "Từ vựng theo chủ đề", note: `${VOCAB_WORD_COUNT} từ lớp ${VOCAB_GRADES.join(", ")} · học bằng hình, tự viết, nhắc ôn`, Icon: Shapes, tint: "bg-[#FBE4D2] text-[#7A3409]" },
          { href: "/student/vocab/so-do", title: "Từ vựng bằng mind map", note: mapsDue > 0 ? `Hôm nay cần ôn ${mapsDue} sơ đồ` : `${VOCAB_MAPS.length} sơ đồ, ${VOCAB_MAP_WORD_COUNT} từ · theo từ cùng gốc, chủ đề, vần`, Icon: Network, tint: "bg-[#F1E3F4] text-[#6A2C77]" },
          { href: "/student/listening", title: "Luyện nghe 6 bước", note: `Bài nghe lớp ${LISTENING_GRADES.join(", ")} · nghe kèm lời, chép từng câu, đổi tốc độ`, Icon: Headphones, tint: "bg-[#DCE8F8] text-[#1D4480]" },
          { href: "/student/speaking", title: "Luyện nói theo chủ đề", note: `${d.catalog.speakingTopics.length} chủ đề · quy trình 5 bước`, Icon: Mic, tint: "bg-[#DDEFEC] text-[#0A524B]" },
          { href: "/student/practice/sounds", title: "Học phát âm", note: `${PRONUNCIATION_LESSON_COUNT} bài có hình miệng, mẹo đọc, bài tập · bảng ${SOUND_COUNT} âm IPA`, Icon: AudioLines, tint: "bg-[#FBE4D2] text-[#7A3409]" },
          { href: "/student/placement", title: "Kiểm tra đầu vào", note: "Biết em mạnh, yếu ở kỹ năng nào", Icon: ClipboardCheck, tint: "bg-[#ECEEF2] text-cham" },
        ]}
      />
    </div>
  );
}
