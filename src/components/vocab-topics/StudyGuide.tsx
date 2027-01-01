import { VOCAB_REVIEW_DAYS } from "@/lib/vocab-topics";

const STEPS = [
  ["Gặp từ", "Nhìn hình, nghe, đọc to theo. Xem mẹo nhớ của từ khó."],
  ["Nhớ lại", "Nhìn hình rồi tự nói từ ra tiếng trước khi lật thẻ. Cố nhớ dù chưa chắc: chính lúc cố nhớ là lúc em nhớ lâu hơn."],
  ["Luyện", "Nghe chọn từ, nhìn nghĩa chọn từ, chọn từ điền vào câu. Từ nào sai sẽ quay lại."],
  ["Nghe chép", "Nghe cả câu, nói theo, rồi chép lại. Khó thì bấm Nghe chậm."],
  ["Tự viết", "Nhìn nghĩa, tự viết từ, không xem lại bài."],
] as const;

/** Từ tiếng Anh nằm giữa câu tiếng Việt đặt trong **…** để in đậm, tránh đọc nhầm thành tiếng Việt. */
const TIPS: { title: string; text: string; examples?: [string, string][] }[] = [
  { title: "Học cả cụm, không học từ lẻ", text: "Tiếng Việt nói “nghe nhạc”, nhưng tiếng Anh phải thêm từ **to** sau **listen**: **listen to music**. Em nhớ cả cụm thì đặt câu mới đúng. Trong mẫu câu, **sth** viết tắt của **something** (cái gì, việc gì), **sb** viết tắt của **somebody** (ai đó).", examples: [["listen to music", "nghe nhạc"], ["want to do sth", "muốn làm gì"], ["enjoy doing sth", "thích làm gì"]] },
  { title: "Học một từ, biết cả họ", text: "Đổi đuôi của từ là có thêm từ mới. Phần này hay gặp trong bài cấu tạo từ.", examples: [["care", "sự cẩn thận, chăm sóc"], ["careful", "cẩn thận"], ["carefully", "một cách cẩn thận"]] },
  { title: "Mượn hình để nhớ nghĩa", text: "Gắn từ với một hình ảnh trong đầu, càng lạ càng dễ nhớ. Từ ghép thì tách ra: **playground** gồm **play** (chơi) và **ground** (mặt đất)." },
  { title: "Mỗi ngày một ít", text: `Mỗi ngày chỉ học 6 đến 8 từ mới, rồi ôn nhóm cũ khi web nhắc. Lịch ôn là sau ${VOCAB_REVIEW_DAYS.join(", ")} ngày.` },
];

/** Nội dung trang "Cách học từ vựng". */
export function StudyGuide() {
  return (
    <div className="flex flex-col gap-6" data-testid="vocab-guide">
      <section aria-labelledby="nam-buoc" className="flex flex-col gap-3">
        <h2 id="nam-buoc" className="font-headline text-xl font-bold">Năm bước cho mỗi nhóm từ</h2>
        <ol className="card divide-y divide-ke px-4 sm:px-5">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="flex gap-3 py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#DDEFEC] font-headline font-bold text-[#0A524B] tabular">{i + 1}</span>
              <p><strong className="block font-headline">{t}</strong>{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="meo" className="flex flex-col gap-3">
        <h2 id="meo" className="font-headline text-xl font-bold">Bốn điều giúp nhớ lâu</h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TIPS.map((t) => (
            <li key={t.title} className="card flex flex-col gap-2 p-4">
              <h3 className="font-headline font-semibold">{t.title}</h3>
              <p>{t.text.split("**").map((x, i) => (i % 2 ? <strong key={i} lang="en" className="text-ngoc-dam">{x}</strong> : x))}</p>
              {t.examples && <ul className="text-sm">{t.examples.map(([en, vi]) => <li key={en}><strong lang="en" className="text-ngoc-dam">{en}</strong>: {vi}</li>)}</ul>}
            </li>
          ))}
        </ul>
      </section>
      <p>Quên là chuyện bình thường. Bấm “Chưa nhớ” đúng sự thật thì web mới cho em gặp lại từ đó.</p>
    </div>
  );
}
