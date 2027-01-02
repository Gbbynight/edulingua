/** Hồ sơ năng lực theo kỹ năng (từ bài kiểm tra đầu vào) – chỉ hiển thị số liệu tính từ câu trả lời thật. */
import { BAND_VI, PLACEMENT_SKILL_VI, type PlacementProfile } from "@/lib/placement";

const BAR: Record<string, string> = { WEAK: "bg-amber-500", OK: "bg-aurora-blue", STRONG: "bg-emerald-500" };
const CHIP: Record<string, string> = { WEAK: "bg-amber-50 text-amber-800", OK: "bg-blue-50 text-aurora-blue", STRONG: "bg-emerald-50 text-emerald-800" };

export function SkillProfile({ profile, compact = false }: { profile: PlacementProfile; compact?: boolean }) {
  return (
    <div className="flex flex-col gap-3" data-testid="skill-profile">
      <ul className="flex flex-col gap-2.5">
        {profile.skills.map((s) => (
          <li key={s.skill} data-testid={`skill-${s.skill}`}>
            <div className="mb-1 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-bold">{PLACEMENT_SKILL_VI[s.skill]}</span>
              <span className={`chip ${CHIP[s.band]}`}>{BAND_VI[s.band]}</span>
              {s.preliminary && <span className="text-[11px] text-ink-muted">sơ bộ – ít câu</span>}
              <span className="ml-auto font-mono text-xs font-bold tabular">
                {s.correct}/{s.total} câu • {s.percent}%
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100" role="img" aria-label={`${PLACEMENT_SKILL_VI[s.skill]}: ${s.percent}%`}>
              <div className={`h-full rounded-full ${BAR[s.band]}`} style={{ width: `${Math.max(s.percent, 2)}%` }} />
            </div>
          </li>
        ))}
      </ul>
      {!compact && (
        <div className="flex flex-col gap-1.5 text-sm">
          {profile.gradeLevel === undefined && <p>
            <b>Vốn từ ước lượng:</b>{" "}
            {profile.vocabLevel ? <>trình độ <b>{profile.vocabLevel}</b> (đúng ít nhất 2/3 câu ở mỗi bậc từ A1 tới {profile.vocabLevel})</> : "chưa đạt bậc A1 trong bài này"}
          </p>}
          {profile.focus.length > 0 ? (
            <p><b>Nên ưu tiên củng cố:</b> {profile.focus.map((s) => PLACEMENT_SKILL_VI[s]).join(", ")}.</p>
          ) : (
            <p><b>Không có kỹ năng nào dưới 50%.</b> Tiếp tục duy trì và thử bài khó hơn.</p>
          )}
          {profile.skipped.length > 0 && (
            <p className="text-ink-muted">Không chấm: {profile.skipped.map((s) => PLACEMENT_SKILL_VI[s]).join(", ")} (máy không phát được bài nghe).</p>
          )}
          <p className="text-[11px] text-ink-muted">
            Đây là bài kiểm tra ngắn để xếp lộ trình, không thay thế bài thi chính thức. Kỹ năng ghi “sơ bộ” có ít câu nên cần thêm bài làm để chắc chắn.
          </p>
        </div>
      )}
    </div>
  );
}
