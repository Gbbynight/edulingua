import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ChevronDown, ChevronRight } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { entriesByHeadword } from "@/server/services/dictionary.service";
import { PRONUNCIATION_LESSON_COUNT, PRONUNCIATION_STAGES, pronunciationProgress } from "@/server/services/pronunciation-lessons.service";
import { showSymbol } from "@/components/pronunciation/lesson/sound-style";
import { SOUND_COUNT, SOUND_GROUPS, SOUND_WORDS } from "@/lib/ipa-sounds";
import { phonemeTip } from "@/lib/pronunciation";
import { BackLink } from "@/components/ui/BackLink";
import { SpeakButton } from "@/components/student/SpeakButton";
import { PairListening } from "@/components/pronunciation/PairListening";
import { WordPracticeButton } from "@/components/pronunciation/WordPracticeButton";

export const metadata: Metadata = { title: "Học phát âm" };

/** Học phát âm: danh sách bài theo nhóm âm; bên dưới là bảng 44 âm tiếng Anh: khẩu hình, từ mẫu, ghi âm so sánh; nghe phân biệt các cặp âm dễ nhầm. */
export default async function SoundsPage() {
  const user = await requireRole(["STUDENT"], "/student/practice/sounds");
  // Từ nào có trong từ điển mới có nút "Chạm để Nói"
  const [entries, best] = await Promise.all([entriesByHeadword(getDb(), SOUND_WORDS), pronunciationProgress(getDb(), user.id)]);
  const done = PRONUNCIATION_STAGES.flatMap((s) => s.lessons).filter((l) => best[l.slug]).length;
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-2">
        <BackLink href="/student/practice" label="Luyện" />
        <h1 className="font-headline text-2xl font-extrabold">Học phát âm</h1>
        <p>{PRONUNCIATION_LESSON_COUNT} bài, đi từ nguyên âm đến trọng âm. Mỗi bài có hình miệng, mẹo đọc cho người Việt, cặp từ dễ nhầm, phần nói theo và bài tập như trong đề thi.</p>
        {done > 0 && <p className="text-sm font-bold text-ngoc-dam" data-testid="lessons-done">Em đã làm bài tập của {done}/{PRONUNCIATION_LESSON_COUNT} bài</p>}
        <nav aria-label="Tra cứu" className="flex flex-wrap gap-x-5">
          <a href="#bang-am" className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline-offset-4 hover:underline">Bảng {SOUND_COUNT} âm IPA</a>
          <a href="#cap-am" className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline-offset-4 hover:underline">Nghe phân biệt cặp âm</a>
        </nav>
      </div>

      {PRONUNCIATION_STAGES.map((stage, i) => {
        const before = PRONUNCIATION_STAGES.slice(0, i).reduce((n, x) => n + x.lessons.length, 0);
        return (
          <section key={stage.title} aria-labelledby={`chang-${i + 1}`} className="flex flex-col gap-3">
            <div>
              <h2 id={`chang-${i + 1}`} className="font-headline text-lg font-extrabold">{stage.title}</h2>
              <p className="text-sm text-ink-muted">{stage.note}</p>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {stage.lessons.map((l, k) => {
                const b = best[l.slug];
                return (
                  <li key={l.slug}>
                    <Link href={`/student/practice/sounds/${l.slug}`} className="card flex h-full min-h-16 items-center gap-3 px-4 py-3 hover:border-ngoc-dam" data-testid="lesson-link">
                      <span className="w-6 shrink-0 text-center font-headline text-lg font-extrabold text-ink-muted">{before + k + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold">{l.title}</span>
                        <span className="ipa block text-sm text-ink-muted">{l.sounds.map((x) => showSymbol(x.symbol)).join(" – ")}</span>
                        {b && <span className="flex items-center gap-1 text-sm font-semibold text-ngoc-dam"><CheckCircle2 className="h-4 w-4" aria-hidden /> Tốt nhất {b.correct}/{b.total}</span>}
                      </span>
                      <ChevronRight className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <div className="flex flex-col gap-2 border-t border-ke pt-6">
        <h2 id="bang-am" className="font-headline text-xl font-extrabold">Bảng {SOUND_COUNT} âm tiếng Anh (IPA)</h2>
        <p className="text-sm text-ink-muted">Dùng để tra cứu. Bấm vào một âm để xem cách đặt miệng, nghe từ mẫu và ghi âm giọng của em.</p>
        <p className="text-xs text-ink-muted">Phiên âm theo giọng Anh – Anh. Từ mẫu trong bảng do giọng máy trên thiết bị đọc, không phải bản thu của người bản xứ. Nếu máy không có giọng Anh – Anh, từ sẽ được đọc bằng giọng tiếng Anh khác. Nội dung đang chờ giáo viên rà soát.</p>
      </div>

      {SOUND_GROUPS.map((g) => (
        <section key={g.id} aria-labelledby={g.id} className="flex flex-col gap-3">
          <div>
            <h3 id={g.id} className="font-headline text-lg font-extrabold">{g.title}</h3>
            <p className="text-sm text-ink-muted">{g.hint}</p>
          </div>
          <ul className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.sounds.map((x) => (
              <li key={x.symbol}>
                <details className="card group" data-testid="sound">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-2 [&::-webkit-details-marker]:hidden">
                    <span className="ipa min-w-14 text-xl font-bold text-accent-orange">/{x.symbol}/</span>
                    <span lang="en" className="flex-1 text-sm font-bold">{x.words[0].word}</span>
                    <ChevronDown className="h-5 w-5 text-ink-muted group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="flex flex-col gap-3 border-t border-ke px-4 py-3">
                    <p className="text-sm">{phonemeTip(x.symbol)}</p>
                    {x.note && <p className="text-xs text-ink-muted">{x.note}</p>}
                    <ul className="flex flex-col gap-3">
                      {x.words.map((y) => {
                        const entry = entries.get(y.word);
                        return (
                          <li key={y.word} className="flex flex-col gap-1">
                            <p className="text-sm"><b lang="en">{y.word}</b> <span className="ipa text-ink-muted">/{y.ipa}/</span>: {y.vi}</p>
                            <div className="flex flex-wrap gap-1.5">
                              <SpeakButton text={y.word} touch />
                              <SpeakButton text={y.word} rate={0.7} touch />
                              {entry && <WordPracticeButton entry={{ ...entry, ipaUk: `/${y.ipa}/` }} touch defaultAccent="en-GB" />}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="cap-am" className="flex flex-col gap-3">
        <div>
          <h2 id="cap-am" className="font-headline text-lg font-extrabold">Nghe phân biệt cặp âm dễ nhầm</h2>
          <p className="text-sm text-ink-muted">Nghe từng cặp từ trước, rồi bấm “Nghe và chọn từ đúng” để tự thử. Phần này không tính điểm và không lưu kết quả.</p>
        </div>
        <PairListening />
      </section>
    </div>
  );
}
