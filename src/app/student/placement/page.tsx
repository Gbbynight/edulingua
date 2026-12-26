import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import type { Metadata } from "next";
import { ClipboardCheck } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listPlacements } from "@/server/services/placement.service";
import { SkillProfile } from "@/components/placement/SkillProfile";
import { StartPlacementButton } from "@/components/placement/StartPlacementButton";
import { PLACEMENT_SKILL_VI, PLACEMENT_SKILLS } from "@/lib/placement";

export const metadata: Metadata = { title: "Kiểm tra đầu vào" };
const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

export default async function PlacementHome() {
  const user = await requireRole(["STUDENT"], "/student/placement");
  const attempts = await listPlacements(getDb(), user.id);
  const open = attempts.find((a) => a.status === "IN_PROGRESS");
  const latest = attempts.find((a) => a.status === "SUBMITTED");
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <BackLink href="/student/practice" label="Luyện" />
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-aurora-blue"><ClipboardCheck className="h-6 w-6" aria-hidden /></span>
        <div>
          <h1 className="font-headline text-2xl font-bold">Kiểm tra đầu vào</h1>
          <p className="text-sm text-ink-muted">Khoảng 20–25 phút. Kết quả cho biết em mạnh, yếu ở kỹ năng nào để chọn bài học phù hợp.</p>
        </div>
      </div>
      <div className="card flex flex-col gap-3 p-5">
        <p className="text-sm">Bài gồm {PLACEMENT_SKILLS.length} phần: {PLACEMENT_SKILLS.map((s) => PLACEMENT_SKILL_VI[s]).join(", ")}. Phần nghe cần loa hoặc tai nghe. Em cứ làm theo sức mình, không cần tra cứu – kết quả chỉ để xếp lộ trình, không phải điểm thi.</p>
        {open ? (
          <Link href={`/student/placement/${open.id}`} className="btn-primary self-start" data-testid="placement-continue">Làm tiếp bài đang dở</Link>
        ) : (
          <StartPlacementButton label={latest ? "Làm lại bài kiểm tra" : "Bắt đầu làm bài"} />
        )}
      </div>
      {latest?.profile && (
        <section className="card flex flex-col gap-3 p-5" aria-labelledby="latest-h">
          <h2 id="latest-h" className="font-headline text-lg font-bold">Kết quả gần nhất – {fmt.format(latest.submittedAt!)}</h2>
          <SkillProfile profile={latest.profile} />
          <Link href={`/student/placement/${latest.id}`} className="btn-ghost self-start">Xem lại từng câu</Link>
        </section>
      )}
      {attempts.filter((a) => a.status === "SUBMITTED").length > 1 && (
        <section className="flex flex-col gap-2" aria-labelledby="hist-h">
          <h2 id="hist-h" className="font-headline font-bold">Các lần trước</h2>
          <ul className="flex flex-col gap-1 text-sm">
            {attempts.filter((a) => a.status === "SUBMITTED").slice(1).map((a) => (
              <li key={a.id}><Link className="font-semibold text-aurora-blue hover:underline" href={`/student/placement/${a.id}`}>{fmt.format(a.submittedAt!)}</Link> – {a.profile?.correct}/{a.profile?.total} câu đúng</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
