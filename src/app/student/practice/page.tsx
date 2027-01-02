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
import { BoldCard, PracticeHero, SoftCard } from "@/components/student/PracticeCards";
import { ENTRANCE_GRADE } from "@/lib/exam-grade";

export const metadata: Metadata = { title: "Luyện" };

/** Mục "Luyện": gom các phân hệ luyện tập, mỗi phần một thẻ màu. Số liệu lấy từ CSDL và kho học liệu. */
export default async function PracticeHub() {
  const user = await requireRole(["STUDENT"], "/student/practice");
  const [d, maps] = await Promise.all([getStudentDashboard(getDb(), user.id), mapProgress(getDb(), user.id)]);
  const mapsDue = dueMaps(maps, localDate()).length;
  const hasClass = d.classes.length > 0;
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pb-10 pt-4 sm:gap-6 sm:px-6 sm:pt-6 xl:px-8">
      <PracticeHero title="Luyện" intro="Chọn kiểu luyện tập em muốn làm hôm nay." />
      <section aria-labelledby="practice-exam-h" className="flex flex-col gap-3">
        <h2 id="practice-exam-h" className="font-headline text-xl font-semibold sm:text-2xl">Bài của thầy cô và ôn thi</h2>
        <ul className="grid gap-3 md:grid-cols-3 lg:gap-4">
          <li className="flex *:flex-1"><BoldCard tone="orange" item={{ href: "/student/lessons", title: "Bài học của thầy cô", note: hasClass ? `Lớp ${d.classes.map((c) => c.name).join(", ")}` : "Nhập mã lớp để nhận bài của thầy cô", Icon: GraduationCap }} /></li>
          <li className="flex *:flex-1"><BoldCard tone="gold" item={{ href: "/student/hsg", title: "Ôn luyện HSG", note: `${d.catalog.examSets} đề · thi thử 4 kỹ năng`, Icon: Trophy }} /></li>
          <li className="flex *:flex-1"><BoldCard tone="blue" item={{ href: `/student/hsg?grade=${ENTRANCE_GRADE}`, title: "Ôn thi vào 10 THPT", note: d.catalog.entranceSetsOpen > 0 ? `${d.catalog.entranceSetsOpen} bộ đề theo cấu trúc thi tuyển sinh` : "Đang chuẩn bị bộ đề", Icon: School }} /></li>
        </ul>
      </section>
      <section aria-labelledby="practice-skill-h" className="flex flex-col gap-3">
        <h2 id="practice-skill-h" className="font-headline text-xl font-semibold sm:text-2xl">Luyện từng phần</h2>
        <ul className="grid gap-3 md:grid-cols-2 lg:gap-4">
          <li className="flex *:flex-1"><SoftCard tone="green" item={{ href: "/student/grammar", title: "Ôn luyện ngữ pháp", note: `${GRAMMAR_TOPIC_COUNT} chuyên đề lớp ${GRAMMAR_GRADES.join(", ")} · lý thuyết, ví dụ, bài tập`, Icon: BookOpenCheck }} /></li>
          <li className="flex *:flex-1"><SoftCard tone="orange" item={{ href: "/student/vocab", title: "Từ vựng theo chủ đề", note: `${VOCAB_WORD_COUNT} từ lớp ${VOCAB_GRADES.join(", ")} · học bằng hình, tự viết, nhắc ôn`, Icon: Shapes }} /></li>
          <li className="flex *:flex-1"><SoftCard tone="violet" item={{ href: "/student/vocab/so-do", title: "Từ vựng bằng mind map", note: mapsDue > 0 ? `Hôm nay cần ôn ${mapsDue} sơ đồ` : `${VOCAB_MAPS.length} sơ đồ, ${VOCAB_MAP_WORD_COUNT} từ · theo từ cùng gốc, chủ đề, vần`, Icon: Network }} /></li>
          <li className="flex *:flex-1"><SoftCard tone="blue" item={{ href: "/student/listening", title: "Luyện nghe 6 bước", note: `Bài nghe lớp ${LISTENING_GRADES.join(", ")} · nghe kèm lời, chép từng câu, đổi tốc độ`, Icon: Headphones }} /></li>
          <li className="flex *:flex-1"><SoftCard tone="cyan" item={{ href: "/student/speaking", title: "Luyện nói theo chủ đề", note: `${d.catalog.speakingTopics.length} chủ đề · quy trình 5 bước`, Icon: Mic }} /></li>
          <li className="flex *:flex-1"><SoftCard tone="rose" item={{ href: "/student/practice/sounds", title: "Học phát âm", note: `${PRONUNCIATION_LESSON_COUNT} bài có hình miệng, mẹo đọc, bài tập · bảng ${SOUND_COUNT} âm IPA`, Icon: AudioLines }} /></li>
          <li className="flex *:flex-1 md:col-span-2"><SoftCard tone="indigo" fox item={{ href: "/student/placement", title: "Kiểm tra đầu vào", note: "Biết em đang ở mức lớp mấy", Icon: ClipboardCheck }} /></li>
        </ul>
      </section>
    </div>
  );
}
