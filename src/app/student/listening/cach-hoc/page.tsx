import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/server/auth/current";
import { BackLink } from "@/components/ui/BackLink";
import { SoundNotes } from "@/components/listening/SoundNotes";
import { LISTEN_REVIEW_DAYS } from "@/lib/listening";

export const metadata: Metadata = { title: "Cách luyện nghe" };

const STEPS = [
  ["Nghe thử", "Nghe tối đa hai lần rồi trả lời câu hỏi như khi thi. Sai nhiều cũng không sao."],
  ["Nghe kèm lời", "Xem lại đáp án, vừa nghe vừa nhìn lời. Chạm vào từ mới để tra nghĩa."],
  ["Nghe lại", "Cất lời đi và nghe lại từng câu, tự đánh dấu câu nào đã nghe ra."],
  ["Chép, nói theo", "Bước quan trọng nhất. Nghe từng câu, chép lại, xem chỗ sai, rồi nói theo giọng đọc."],
  ["Đổi tốc độ", "Nghe cả bài từ 0,75x lên 1x. Khi 1x đã nghe rõ thì thử 1,25x và 1,5x."],
  ["Nghe cách ngày", `Nghe lại và trả lời lại sau ${LISTEN_REVIEW_DAYS.join(", ")} ngày. Đến ngày, web sẽ nhắc.`],
] as const;

export default async function ListeningGuidePage() {
  await requireRole(["STUDENT"], "/student/listening/cach-hoc");
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-1">
        <BackLink href="/student/listening" label="Luyện nghe 6 bước" />
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">Cách luyện nghe</h1>
      </header>
      <ol className="card divide-y divide-ke px-4 sm:px-5" data-testid="listening-guide">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="flex gap-3 py-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#DDEFEC] font-headline font-bold text-[#0A524B] tabular">{i + 1}</span>
            <p><strong className="block font-headline">{t}</strong>{d}</p>
          </li>
        ))}
      </ol>
      <SoundNotes open />
      <p>Không cần làm hết 6 bước trong một buổi. Em có thể làm bước 1 đến 3 hôm nay, bước 4 và 5 hôm sau.</p>
      <Link href="/student/listening" className="btn-quest self-start">Chọn bài nghe</Link>
    </div>
  );
}
