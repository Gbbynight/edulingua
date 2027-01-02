import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import type { Metadata } from "next";
import { ClipboardCheck } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listPlacements } from "@/server/services/placement.service";
import { SkillProfile } from "@/components/placement/SkillProfile";
import { StartPlacementButton } from "@/components/placement/StartPlacementButton";
import { PLACEMENT_SKILL_VI, PLACEMENT_SKILLS, PLACEMENT_VERSION, gradeLevelVi } from "@/lib/placement";

export const metadata: Metadata = { title: "Kiểm tra đầu vào" };
const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

export default async function PlacementHome() {
  const user = await requireRole(["STUDENT"], "/student/placement");
  const attempts = await listPlacements(getDb(), user.id);
  const unfinished = attempts.find((a) => a.status === "IN_PROGRESS");
  const open = unfinished?.version === PLACEMENT_VERSION ? unfinished : undefined;
  const latest = attempts.find((a) => a.status === "SUBMITTED");
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <BackLink href="/student/practice" label="Luyện" />
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-aurora-blue"><ClipboardCheck className="h-6 w-6" aria-hidden /></span>
        <div>
          <h1 className="font-headline text-2xl font-bold">Kiểm tra đầu vào</h1>
          <p className="text-sm text-ink-muted">Khoảng 20 phút. Kết quả cho biết em đang ở mức lớp 6, 7, 8 hay 9 và mạnh, yếu ở kỹ năng nào.</p>
        </div>
      </div>
      <div className="card flex flex-col gap-3 p-5">
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm">
          <li>Bài chia thành từng chặng, mỗi chặng 18 câu của một lớp, đủ {PLACEMENT_SKILLS.length} phần: {PLACEMENT_SKILLS.map((s) => PLACEMENT_SKILL_VI[s]).join(", ")}.</li>
          <li>Em bắt đầu ở lớp đang học. Làm tốt thì sang chặng lớp trên, chưa vững thì về chặng lớp dưới. Thường chỉ cần 2 chặng, nhiều nhất 4.</li>
          <li>Phần nghe cần loa hoặc tai nghe. Em cứ làm theo sức mình, không cần tra cứu. Kết quả chỉ để xếp lộ trình, không phải điểm thi.</li>
        </ul>
        {unfinished && !open && <p className="rounded-2xl bg-amber-50 p-3 text-sm font-semibold text-amber-900" data-testid="placement-renewed">Bài kiểm tra đã được làm mới để biết được mức lớp của em, nên bài đang dở trước đây sẽ được thay bằng bài mới.</p>}
        {open ? (
          <Link href={`/student/placement/${open.id}`} className="btn-primary self-start" data-testid="placement-continue">Làm tiếp bài đang dở</Link>
        ) : (
          <StartPlacementButton label={latest ? "Làm lại bài kiểm tra" : "Bắt đầu làm bài"} />
        )}
      </div>
      {latest?.profile && (
        <section className="card flex flex-col gap-3 p-5" aria-labelledby="latest-h">
          <h2 id="latest-h" className="font-headline text-lg font-bold">Kết quả gần nhất – {fmt.format(latest.submittedAt!)}</h2>
          {latest.profile.gradeLevel !== undefined ? <p className="text-sm">Mức tiếng Anh của em: <b data-testid="latest-level">{gradeLevelVi(latest.profile.gradeLevel)}</b></p> : <p className="text-sm text-ink-muted">Kết quả này thuộc bản cũ, chưa có mức lớp. Em làm lại bài để biết mình đang ở mức lớp nào nhé.</p>}
          <SkillProfile profile={latest.profile} />
          <Link href={`/student/placement/${latest.id}`} className="btn-ghost self-start">Xem kết quả đầy đủ và từng câu</Link>
        </section>
      )}
      {attempts.filter((a) => a.status === "SUBMITTED").length > 1 && (
        <section className="flex flex-col gap-2" aria-labelledby="hist-h">
          <h2 id="hist-h" className="font-headline font-bold">Các lần trước</h2>
          <ul className="flex flex-col gap-1 text-sm">
            {attempts.filter((a) => a.status === "SUBMITTED").slice(1).map((a) => (
              <li key={a.id}><Link className="font-semibold text-aurora-blue hover:underline" href={`/student/placement/${a.id}`}>{fmt.format(a.submittedAt!)}</Link> – {a.profile?.correct}/{a.profile?.total} câu đúng{a.profile?.gradeLevel !== undefined ? `, mức ${gradeLevelVi(a.profile.gradeLevel).toLowerCase()}` : ""}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
