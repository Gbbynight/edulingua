import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { entriesByHeadword } from "@/server/services/dictionary.service";
import { SOUND_COUNT, SOUND_GROUPS, SOUND_WORDS } from "@/lib/ipa-sounds";
import { phonemeTip } from "@/lib/pronunciation";
import { BackLink } from "@/components/ui/BackLink";
import { SpeakButton } from "@/components/student/SpeakButton";
import { PairListening } from "@/components/pronunciation/PairListening";
import { WordPracticeButton } from "@/components/pronunciation/WordPracticeButton";

export const metadata: Metadata = { title: "Bảng âm IPA" };

/** Bảng 44 âm tiếng Anh: khẩu hình, từ mẫu, ghi âm so sánh; nghe phân biệt các cặp âm dễ nhầm. */
export default async function SoundsPage() {
  await requireRole(["STUDENT"], "/student/practice/sounds");
  // Từ nào có trong từ điển mới có nút "Chạm để Nói"
  const entries = await entriesByHeadword(getDb(), SOUND_WORDS);
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-2">
        <BackLink href="/student/practice" label="Luyện" />
        <h1 className="font-headline text-2xl font-extrabold">Bảng {SOUND_COUNT} âm tiếng Anh (IPA)</h1>
        <p className="text-sm text-ink-muted">Bấm vào một âm để xem cách đặt miệng, nghe từ mẫu và ghi âm giọng của em.</p>
        <p className="text-xs text-ink-muted">Phiên âm theo giọng Anh – Anh. Từ mẫu do giọng máy trên thiết bị đọc, không phải bản thu của người bản xứ. Nếu máy không có giọng Anh – Anh, từ sẽ được đọc bằng giọng tiếng Anh khác. Nội dung đang chờ giáo viên rà soát.</p>
        <a href="#cap-am" className="inline-flex min-h-11 items-center self-start text-sm font-bold text-ngoc-dam underline-offset-4 hover:underline">Đến phần nghe phân biệt cặp âm</a>
      </div>

      {SOUND_GROUPS.map((g) => (
        <section key={g.id} aria-labelledby={g.id} className="flex flex-col gap-3">
          <div>
            <h2 id={g.id} className="font-headline text-lg font-extrabold">{g.title}</h2>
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
