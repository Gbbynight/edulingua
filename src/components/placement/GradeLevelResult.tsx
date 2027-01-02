/** Kết luận mức lớp sau bài kiểm tra đầu vào: căn cứ từng chặng, bảng kỹ năng theo lớp và việc nên làm tiếp. */
import Link from "next/link";
import { CheckCircle2, CircleDashed } from "lucide-react";
import { PASS_PERCENT, PLACEMENT_SKILLS, PLACEMENT_SKILL_VI, gradeLevelVi, type PlacementProfile } from "@/lib/placement";

/** Câu so mức lớp với lớp em đang học. */
function compare(level: number, own: number): string {
  if (level > own) return `Em đang học lớp ${own} và đã vững kiến thức tới lớp ${level}.`;
  if (level === own) return level === 9 ? "Em đã vững kiến thức tới lớp 9." : `Đúng với lớp em đang học. Em sẵn sàng làm quen dần với kiến thức lớp ${level + 1}.`;
  if (own - level === 1) return `Em đang học lớp ${own} và còn vài chỗ của lớp ${own} cần luyện thêm.`;
  return `Em đang học lớp ${own}. Em nên củng cố lại từ lớp ${level + 1} trước, chắc phần này thì học lớp ${own} sẽ nhẹ hơn nhiều.`;
}

export function GradeLevelResult({ profile }: { profile: PlacementProfile }) {
  const { gradeLevel: level, stages = [], grid = [], ownGrade } = profile;
  if (level === undefined) return null;
  const next = Math.min(9, level + 1);
  return (
    <section className="card flex flex-col gap-4 p-5" aria-labelledby="level-h" data-testid="grade-level">
      <div className="rounded-2xl bg-cham p-4 text-white">
        <h2 id="level-h" className="text-sm font-semibold text-[#D3DCEC]">Mức tiếng Anh của em</h2>
        <p className="font-headline text-4xl font-bold" data-testid="grade-level-value">{gradeLevelVi(level)}</p>
        {ownGrade !== undefined && <p className="mt-1 text-sm">{compare(level, ownGrade)}</p>}
      </div>
      <div>
        <h3 className="mb-1 font-headline font-bold">Căn cứ</h3>
        <p className="mb-2 text-xs text-ink-muted">Đúng từ {PASS_PERCENT}% số câu của một lớp thì coi là vững lớp đó.</p>
        <ul className="flex flex-col gap-1.5 text-sm">
          {stages.map((s) => (
            <li key={s.grade} className="flex items-center gap-2" data-testid={`stage-${s.grade}`}>
              {s.passed ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> : <CircleDashed className="h-4 w-4 shrink-0 text-amber-600" aria-hidden />}
              <span><b>Lớp {s.grade}</b>: đúng {s.correct}/{s.total} câu ({s.percent}%) – {s.passed ? "đã vững" : "chưa vững"}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" data-testid="skill-grade-grid">
          <caption className="pb-1 text-left font-headline font-bold">Số câu đúng theo kỹ năng và lớp</caption>
          <thead className="text-xs text-ink-muted"><tr><th className="py-1 text-left">Kỹ năng</th>{stages.map((s) => <th key={s.grade} className="px-2 py-1 text-center">Lớp {s.grade}</th>)}</tr></thead>
          <tbody>
            {PLACEMENT_SKILLS.filter((k) => grid.some((c) => c.skill === k)).map((k) => (
              <tr key={k} className="border-t border-slate-100">
                <th className="py-1.5 text-left font-semibold">{PLACEMENT_SKILL_VI[k]}</th>
                {stages.map((s) => {
                  const c = grid.find((x) => x.skill === k && x.grade === s.grade);
                  return <td key={s.grade} className="px-2 py-1.5 text-center font-mono font-bold tabular">{c ? `${c.correct}/${c.total}` : "—"}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-headline font-bold">Em nên học gì tiếp?</h3>
        <p className="text-sm">
          {profile.hsgReady ? "Em làm rất tốt cả phần lớp 9. Hãy thử sức với các bộ đề học sinh giỏi lớp 9." : level === 9 ? "Em luyện tiếp các bài lớp 9 để chắc hơn trước khi làm đề khó." : `Em bắt đầu với bài lớp ${next}, ưu tiên những kỹ năng có ít câu đúng trong bảng trên.`}
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href={`/student/hsg?grade=${next}`} className="btn-primary" data-testid="level-next">Luyện tập lớp {next}</Link>
          <Link href="/student/journey" className="btn-ghost">Xem hành trình của em</Link>
        </div>
      </div>
    </section>
  );
}
