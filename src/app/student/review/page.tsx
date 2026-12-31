import Link from "next/link";
import type { Metadata } from "next";
import { Brain, ChevronLeft, ChevronRight, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listReviewItems, reviewSummary, weaknessAnalysis, type ReviewTab } from "@/server/services/review.service";
import { MountainHero } from "@/components/brand/MountainHero";
import { MarkedText, PromptText } from "@/components/ui/MarkedText";
import { PausedNotice } from "@/components/review/PausedNotice";
import { filtersFromParams } from "@/lib/review-validation";
import { KNOWLEDGE_GROUPS, MASTERY_VI, type MasteryLevel } from "@/lib/knowledge-tags";
import { MASTERED_STAGE, STAGE_LABEL_VI } from "@/lib/smart-review";
import { gradeLabel } from "@/lib/exam-grade";

export const metadata: Metadata = { title: "Smart Review – Ôn tập thông minh" };

const fmt = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });
const fmtTime = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });
const TABS: { id: ReviewTab; label: string }[] = [
  { id: "today", label: "Cần ôn hôm nay" },
  { id: "new", label: "Mới làm sai" },
  { id: "learning", label: "Đang củng cố" },
  { id: "mastered", label: "Đã ghi nhớ" },
  { id: "all", label: "Tất cả" },
];
const LEVEL_CLS: Record<MasteryLevel, string> = {
  INSUFFICIENT: "bg-slate-100 text-slate-800",
  NEEDS_WORK: "bg-rose-100 text-rose-900",
  IMPROVING: "bg-amber-100 text-amber-900",
  GOOD: "bg-sky-100 text-sky-900",
  MASTERED: "bg-emerald-100 text-emerald-900",
};
const BUCKET_CLS = { NEW: "bg-sky-50 text-sky-900", DUE: "bg-orange-50 text-[#7A3409]", LEARNING: "bg-violet-50 text-violet-900", MASTERED: "bg-emerald-50 text-emerald-800" } as const;

type SP = Record<string, string | string[] | undefined>;

export default async function ReviewHub({ searchParams }: { searchParams: Promise<SP> }) {
  const user = await requireRole(["STUDENT"], "/student/review");
  const sp = await searchParams;
  const db = getDb();
  const tab = (TABS.find((t) => t.id === sp.tab)?.id ?? "today") as ReviewTab;
  const page = Math.max(1, Number(Array.isArray(sp.page) ? sp.page[0] : sp.page) || 1);
  const filters = filtersFromParams(sp);
  const [s, list, weak] = await Promise.all([reviewSummary(db, user.id), listReviewItems(db, user.id, { tab, filters, page }), weaknessAnalysis(db, user.id)]);
  const filterQs = new URLSearchParams(Object.entries(filters).map(([k, v]) => [k, String(v)])).toString();
  const href = (o: Record<string, string | number | undefined>) => {
    const p = new URLSearchParams(filterQs);
    p.set("tab", tab);
    for (const [k, v] of Object.entries(o)) {
      if (v === undefined) p.delete(k);
      else p.set(k, String(v));
    }
    return `/student/review?${p.toString()}`;
  };
  const tabCount = list.tabCounts;
  const filtered = Object.keys(filters).length > 0;

  return (
    <>
      <MountainHero
        id="review-title"
        eyebrow="Smart Review"
        Icon={Brain}
        title="Ôn tập thông minh"
        subtitle="Câu em làm sai được ôn lại đúng lúc: đúng thì giãn dần 1 – 3 – 7 – 14 – 30 ngày, sai thì ôn lại ngay. Đúng 6 lần đúng hạn là đã ghi nhớ."
        mascot="thinking"
        back={{ href: "/student/hsg", label: "Ôn luyện HSG" }}
        overlap
        stats={[
          { label: "Cần ôn hôm nay", value: s.toReview },
          { label: "Mới làm sai", value: s.newCount },
          { label: "Đang củng cố", value: s.learningCount },
          { label: "Đã ghi nhớ", value: s.masteredCount },
        ]}
      />
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pb-10 sm:px-6">
        {/* Chọn phiên ôn */}
        <section className="relative -mt-16 flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-[0_2px_10px_rgb(27_42_74/0.15)]" aria-labelledby="start-h" data-testid="review-start-box">
          <h2 id="start-h" className="font-headline text-xl font-semibold">Bắt đầu phiên ôn</h2>
          <PausedNotice paused={s.paused} />
          {s.total === 0 && s.paused.count > 0 ? null : s.total === 0 ? (
            <p className="text-base text-ink-muted" data-testid="review-empty">
              Em chưa có câu sai nào – rất tốt! Hãy làm một đề trong <Link href="/student/hsg" className="font-bold text-ngoc-dam underline">Ngân hàng đề</Link> hoặc{" "}
              <Link href="/student/placement" className="font-bold text-ngoc-dam underline">bài kiểm tra đầu vào</Link>; câu chưa đúng sẽ tự vào đây.
            </p>
          ) : s.toReview === 0 ? (
            <p className="text-base text-ink-muted">Hôm nay không có câu cần ôn. {s.learningCount > 0 ? `${s.learningCount} câu đang củng cố sẽ quay lại theo lịch.` : ""}</p>
          ) : (
            <>
              <p className="text-sm text-ink-muted">
                {s.toReview} câu cần ôn ({s.newCount} mới làm sai, {s.dueCount} đến hạn{s.overdueCount ? `, trong đó ${s.overdueCount} quá hạn` : ""}) · khoảng {s.minutes} phút. Ưu tiên câu quá hạn, câu sai nhiều lần và nhóm kiến thức còn yếu.
                {filtered ? " Phiên ôn dùng bộ lọc đang chọn bên dưới." : ""}
              </p>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 20].map((n) => (
                  <Link key={n} href={`/student/review/session?n=${n}${filterQs ? `&${filterQs}` : ""}`} className={n === 5 ? "btn-primary" : "btn-ghost"} data-testid={`review-start-${n}`}>
                    {n === 5 ? "Ôn nhanh 5 câu" : `Ôn ${n} câu`}
                  </Link>
                ))}
                <Link href={`/student/review/session?n=all${filterQs ? `&${filterQs}` : ""}`} className="btn-ghost" data-testid="review-start-all">Ôn tất cả câu cần ôn</Link>
              </div>
            </>
          )}
        </section>

        {/* Kiến thức em cần củng cố */}
        {weak.groups.length > 0 && (
          <section className="flex flex-col gap-3" aria-labelledby="weak-h" data-testid="weakness">
            <h2 id="weak-h" className="font-headline text-2xl font-semibold">Kiến thức em cần củng cố</h2>
            {/* Máy tính/máy tính bảng: bảng; điện thoại: thẻ (không phải cuộn ngang bảng rộng) */}
            <div className="hidden overflow-x-auto rounded-3xl bg-white shadow-sm md:block">
              <table className="w-full text-sm" data-testid="weak-table">
                <thead className="bg-nen text-left text-xs uppercase tracking-wide text-ink-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3">Nhóm kiến thức</th>
                    <th scope="col" className="px-2 py-3 text-right">Số câu khác nhau</th>
                    <th scope="col" className="px-2 py-3 text-right">Tổng lượt trả lời</th>
                    <th scope="col" className="px-2 py-3 text-right">Lượt đúng</th>
                    <th scope="col" className="px-2 py-3 text-right">Lượt sai</th>
                    <th scope="col" className="px-2 py-3 text-right">Tỷ lệ đúng</th>
                    <th scope="col" className="px-2 py-3">Ghi nhớ</th>
                    <th scope="col" className="px-4 py-3">Mức độ</th>
                  </tr>
                </thead>
                <tbody>
                  {weak.groups.map((g) => (
                    <tr key={g.group} className="border-t border-ke" data-testid="weak-row">
                      <th scope="row" className="px-4 py-3 text-left font-semibold">
                        <Link href={href({ group: g.group, topic: undefined, page: undefined })} className="hover:underline">{g.label}</Link>
                      </th>
                      <td className="px-2 py-3 text-right tabular">{g.questionsDone}</td>
                      <td className="px-2 py-3 text-right tabular">{g.answered}</td>
                      <td className="px-2 py-3 text-right tabular">{g.correct}</td>
                      <td className="px-2 py-3 text-right tabular">{g.answered - g.correct}</td>
                      <td className="px-2 py-3 text-right font-bold tabular">{g.accuracy === null ? "–" : `${g.accuracy}%`}</td>
                      <td className="px-2 py-3 text-xs font-semibold">{g.reviewing} đang ôn · {g.mastered} đã ghi nhớ</td>
                      <td className="px-4 py-3"><Level g={g} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="flex flex-col gap-2 md:hidden" data-testid="weak-cards">
              {weak.groups.map((g) => (
                <li key={g.group} className="flex flex-col gap-2 rounded-3xl bg-white p-4 shadow-sm" data-testid="weak-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link href={href({ group: g.group, topic: undefined, page: undefined })} className="font-headline text-lg font-semibold hover:underline">{g.label}</Link>
                    <Level g={g} />
                  </div>
                  <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
                    <dt className="text-ink-muted">Tỷ lệ đúng</dt><dd className="text-right font-bold tabular">{g.accuracy === null ? "–" : `${g.accuracy}%`}</dd>
                    <dt className="text-ink-muted">Lượt đúng / tổng lượt</dt><dd className="text-right tabular">{g.correct}/{g.answered}</dd>
                    <dt className="text-ink-muted">Lượt sai</dt><dd className="text-right tabular">{g.answered - g.correct}</dd>
                    <dt className="text-ink-muted">Số câu khác nhau</dt><dd className="text-right tabular">{g.questionsDone}</dd>
                    <dt className="text-ink-muted">Ghi nhớ</dt><dd className="text-right">{g.reviewing} đang ôn · {g.mastered} đã nhớ</dd>
                  </dl>
                </li>
              ))}
            </ul>
            <p className="text-xs text-ink-muted">
              Tỷ lệ đúng = lượt đúng ÷ tổng lượt trả lời (một câu làm nhiều lần thì tính nhiều lượt; “số câu khác nhau” đếm mỗi câu một lần). Tính từ mọi câu trả lời khách quan của em (bài thi đã nộp và các lượt ôn), không chỉ câu sai. Dưới 5 lượt trả lời: chưa đủ dữ liệu. Tỷ lệ đúng dưới 50%: cần củng cố; 50–69%: đang tiến bộ; 70–84%: nắm khá vững; từ 85% (ít nhất 10 lượt, không còn câu chờ ôn): thành thạo. Đây là chỉ báo hỗ trợ tự học, không phải điểm đánh giá chính thức.
            </p>
          </section>
        )}

        {s.total > 0 && (
          <section className="flex flex-col gap-3" aria-labelledby="list-h">
            <h2 id="list-h" className="sr-only">Danh sách câu ôn tập</h2>
            <nav aria-label="Trạng thái ôn tập" className="flex gap-2 overflow-x-auto pb-1" data-testid="review-tabs">
              {TABS.map((t) => (
                <Link key={t.id} href={href({ tab: t.id, page: undefined })} aria-current={tab === t.id ? "page" : undefined}
                  className={`chip shrink-0 border-2 px-3.5 py-1.5 text-sm font-bold ${tab === t.id ? "border-cham bg-cham text-white" : "border-slate-300 bg-white text-ink"}`}>
                  {t.label} ({tabCount[t.id]})
                </Link>
              ))}
            </nav>

            {/* Bộ lọc: biểu mẫu GET, không cần JavaScript */}
            <form method="get" action="/student/review" className="flex flex-wrap items-end gap-3 rounded-3xl bg-white p-4 shadow-sm" data-testid="review-filters">
              <input type="hidden" name="tab" value={tab} />
              <Select name="grade" label="Khối lớp" value={filters.grade} options={list.facets.grades.map((g) => [String(g), gradeLabel(g)])} />
              <Select name="group" label="Dạng bài" value={filters.group} options={list.facets.groups.map((g) => [g, KNOWLEDGE_GROUPS[g]])} />
              <Select name="topic" label="Chủ điểm" value={filters.topic} options={list.facets.topics} />
              <Select name="set" label="Bộ đề" value={filters.set} options={list.facets.sets} />
              <Select name="minWrong" label="Số lần sai" value={filters.minWrong} options={[["2", "Từ 2 lần"], ["3", "Từ 3 lần"]]} />
              <button type="submit" className="btn-primary">Lọc</button>
              {filtered && <Link href={`/student/review?tab=${tab}`} className="btn-ghost">Bỏ lọc</Link>}
            </form>

            {list.items.length === 0 ? (
              <p className="rounded-3xl bg-white p-5 text-base text-ink-muted" data-testid="review-list-empty">Không có câu nào trong mục này{filtered ? " với bộ lọc đang chọn" : ""}.</p>
            ) : (
              <ul className="flex flex-col gap-3" data-testid="review-list">
                {list.items.map((i) => (
                  <li key={i.questionId} className="flex flex-col gap-2 rounded-3xl bg-white p-4 shadow-sm" data-testid="review-item">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className={`chip ${BUCKET_CLS[i.bucket]}`}>{i.overdue ? "Quá hạn" : STAGE_LABEL_VI[Math.min(i.stage, 6)]}</span>
                      <span className="chip bg-sky-50 text-sky-900">{i.tagLabel}</span>
                      <span className="chip bg-rose-50 text-rose-800">Sai {i.wrongCount + i.lapseCount} lần</span>
                      {i.resolved && <span className="chip bg-emerald-50 text-emerald-800">Đã làm đúng lại trong bài thi</span>}
                    </div>
                    <p className="font-mono text-xs font-bold text-ink-muted" data-testid="review-item-ref">{i.setName} · Câu {i.position} · {gradeLabel(i.grade)} · {i.section}</p>
                    <p className="de-thi line-clamp-3 whitespace-pre-line text-base font-semibold"><PromptText text={i.prompt} /></p>
                    {i.options && (
                      <p className="de-thi flex flex-wrap gap-x-4 gap-y-1 break-words text-base" data-testid="review-item-options">
                        {i.options.map((o, k) => <span key={k}><span className="font-bold">{String.fromCharCode(65 + k)}.</span> <MarkedText text={o.length > 60 ? `${o.slice(0, 57)}…` : o} /></span>)}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-ink-muted">
                      <span className="inline-flex items-center gap-2" data-testid="review-item-progress">
                        Ghi nhớ {Math.min(i.stage, MASTERED_STAGE)}/{MASTERED_STAGE}
                        <span className="inline-flex gap-0.5" aria-hidden>
                          {Array.from({ length: MASTERED_STAGE }, (_, k) => <span key={k} className={`h-1.5 w-3 rounded-full ${k < i.stage ? "bg-ngoc-dam" : "bg-slate-200"}`} />)}
                        </span>
                      </span>
                      <span>{i.masteredAt ? `Đã ghi nhớ ngày ${fmt.format(i.masteredAt)}` : i.bucket === "LEARNING" && i.nextReviewAt ? `Ôn tiếp từ ${fmtTime.format(i.nextReviewAt)}` : "Có thể ôn ngay"}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {list.pages > 1 && (
              <nav aria-label="Phân trang" className="flex items-center justify-center gap-3" data-testid="review-pages">
                {list.page > 1 ? <Link href={href({ page: list.page - 1 })} className="btn-ghost"><ChevronLeft className="h-4 w-4" aria-hidden /> Trang trước</Link> : null}
                <span className="text-sm font-bold tabular">Trang {list.page}/{list.pages}</span>
                {list.page < list.pages ? <Link href={href({ page: list.page + 1 })} className="btn-ghost">Trang sau <ChevronRight className="h-4 w-4" aria-hidden /></Link> : null}
              </nav>
            )}
            <p className="text-sm text-ink-muted">
              Xem toàn bộ câu sai trong <Link href="/student/hsg/mistakes" className="font-bold text-ngoc-dam underline">Kho câu làm sai</Link> (đáp án câu đang cần ôn được thu gọn, em vẫn mở xem được khi cần).
            </p>
          </section>
        )}
      </div>
    </>
  );
}

function Level({ g }: { g: { level: MasteryLevel; trend: "UP" | "DOWN" | "FLAT" | null } }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span className={`chip ${LEVEL_CLS[g.level]}`}>{MASTERY_VI[g.level]}</span>
      {g.trend && (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
          {g.trend === "UP" ? <TrendingUp className="h-4 w-4 text-emerald-700" aria-hidden /> : g.trend === "DOWN" ? <TrendingDown className="h-4 w-4 text-rose-700" aria-hidden /> : <Minus className="h-4 w-4" aria-hidden />}
          {g.trend === "UP" ? "tiến bộ" : g.trend === "DOWN" ? "giảm" : "ổn định"}
        </span>
      )}
    </span>
  );
}

function Select({ name, label, value, options }: { name: string; label: string; value: string | number | undefined; options: [string, string][] }) {
  return (
    <label className="flex min-w-36 flex-col gap-1 text-sm font-semibold">
      {label}
      <select name={name} defaultValue={value === undefined ? "" : String(value)} className="field min-h-11 py-2">
        <option value="">Tất cả</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>{l}</option>
        ))}
      </select>
    </label>
  );
}
