import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { getTeacherClass } from "@/server/services/class.service";
import { classPlacementProfiles } from "@/server/services/placement.service";
import { BAND_VI, PASS_PERCENT, PLACEMENT_SKILLS, PLACEMENT_SKILL_VI, type PlacementSkill } from "@/lib/placement";

export const metadata: Metadata = { title: "Hồ sơ năng lực lớp" };
const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });
const CELL: Record<string, string> = { WEAK: "bg-amber-50 text-amber-900", OK: "bg-blue-50 text-aurora-blue", STRONG: "bg-emerald-50 text-emerald-800" };

export default async function ClassSkills({ params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/classes/${classId}/skills`);
  const db = getDb();
  let cls, rows;
  try {
    [{ cls }, rows] = await Promise.all([getTeacherClass(db, user.id, classId), classPlacementProfiles(db, user.id, classId)]);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  const done = rows.filter((r) => r.profile);
  // Trung bình lớp từng kỹ năng – chỉ tính học sinh đã làm và có chấm kỹ năng đó
  const avg = Object.fromEntries(
    PLACEMENT_SKILLS.map((s) => {
      const vals = done.map((r) => r.profile!.skills.find((x) => x.skill === s)?.percent).filter((v): v is number => v !== undefined);
      return [s, vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null];
    }),
  ) as Record<PlacementSkill, number | null>;
  const focusCount = Object.fromEntries(PLACEMENT_SKILLS.map((s) => [s, done.filter((r) => r.profile!.focus.includes(s)).length])) as Record<PlacementSkill, number>;
  return (
    <div className="flex flex-col gap-5">
      <Link href={`/teacher/classes/${classId}`} className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> {cls.name}</Link>
      <div>
        <h1 className="font-headline text-2xl font-bold">Hồ sơ năng lực – {cls.name}</h1>
        <p className="text-sm text-ink-muted">Theo bài kiểm tra đầu vào gần nhất của từng học sinh. {done.length}/{rows.length} học sinh đã làm. Mức lớp: lớp cao nhất em làm đúng từ {PASS_PERCENT}% số câu. Phần trăm kỹ năng tính trên các chặng từ lớp em đang học trở xuống. Ô màu cam: kỹ năng dưới 50% (cần củng cố).</p>
      </div>
      {done.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" data-testid="class-skill-summary">
          {PLACEMENT_SKILLS.map((s) => (
            <div key={s} className="card p-3">
              <p className="text-xs font-bold text-ink-muted">{PLACEMENT_SKILL_VI[s]}</p>
              <p className="font-headline text-2xl font-extrabold tabular">{avg[s] === null ? "—" : `${avg[s]}%`}</p>
              <p className="text-[11px] text-ink-muted">{focusCount[s]} học sinh cần củng cố</p>
            </div>
          ))}
        </div>
      )}
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full min-w-[46rem] text-sm" data-testid="class-skill-table">
          <thead className="bg-slate-50 text-left text-xs">
            <tr>
              <th className="px-3 py-2">Học sinh</th>
              {PLACEMENT_SKILLS.map((s) => <th key={s} className="px-2 py-2 text-center">{PLACEMENT_SKILL_VI[s]}</th>)}
              <th className="px-2 py-2 text-center">Mức lớp</th>
              <th className="px-2 py-2">Ngày làm</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.studentId} className="border-t border-slate-100">
                <td className="px-3 py-2 font-semibold">{r.name}</td>
                {r.profile ? (
                  <>
                    {PLACEMENT_SKILLS.map((s) => {
                      const sc = r.profile!.skills.find((x) => x.skill === s);
                      return (
                        <td key={s} className="px-1 py-1 text-center">
                          {sc ? <span className={`inline-block min-w-12 rounded-lg px-1.5 py-1 font-mono text-xs font-bold tabular ${CELL[sc.band]}`} title={`${BAND_VI[sc.band]} – ${sc.correct}/${sc.total} câu${sc.preliminary ? " (sơ bộ)" : ""}`}>{sc.percent}%</span> : <span className="text-xs text-ink-muted" title="Không chấm (bỏ qua phần nghe)">—</span>}
                        </td>
                      );
                    })}
                    <td className="px-2 py-2 text-center font-bold">{r.profile.gradeLevel === undefined ? <span className="text-xs font-normal text-ink-muted" title="Làm bài bản cũ, chưa có mức lớp">—</span> : r.profile.gradeLevel === 5 ? "Dưới 6" : r.profile.gradeLevel}</td>
                    <td className="px-2 py-2 text-xs">{r.submittedAt ? fmt.format(r.submittedAt) : ""}</td>
                  </>
                ) : (
                  <td colSpan={PLACEMENT_SKILLS.length + 2} className="px-3 py-2 text-xs text-ink-muted">Chưa làm bài kiểm tra đầu vào</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-muted">Bài kiểm tra đầu vào là bài ngắn để xếp lộ trình, không thay bài thi. Câu hỏi có sẵn do AI biên soạn, chưa được giáo viên rà soát; câu thầy cô đã duyệt ở mục Đề đầu vào được dùng trước.</p>
    </div>
  );
}
