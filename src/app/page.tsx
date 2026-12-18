import Link from "next/link";
import { Rocket, ClipboardCheck, Route, Users, ShieldCheck, FileSpreadsheet, Headphones, Mic, BookOpen, AudioLines, Trophy } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Illustration } from "@/components/ui/Illustration";
import { getCurrentUser } from "@/server/auth/current";
import { homePathFor } from "@/lib/rbac";

const MODULES = [
  { img: "module-hsg", tag: "Olympiad Prep", tagCls: "text-aurora-blue", Icon: Trophy, title: "Ôn luyện Tiếng Anh & HSG", desc: "10 bộ đề 4 kỹ năng • Phân tầng Nhận biết → Vận dụng cao • Giải thích chi tiết" },
  { img: "module-speaking", tag: "AI Speaking Studio", tagCls: "text-aurora-violet", Icon: Mic, title: "Luyện nói AI 5 bước", desc: "Từ vựng → Dàn ý → Nói → AI nhận xét → Nói lại và so sánh" },
  { img: "module-stories-alt", tag: "Story Adventure", tagCls: "text-aurora-teal", Icon: BookOpen, title: "Kho đọc truyện Song ngữ", desc: "5 truyện có audio • Chạm tra từ • Đọc thành tiếng" },
  { img: "module-dictionary", tag: "IPA & Flashcards", tagCls: "text-accent-orange", Icon: AudioLines, title: "Từ điển & Gia sư IPA", desc: "3.000 từ Oxford A1–B2 • IPA • Ôn tập ngắt quãng" },
];

export default async function LandingPage() {
  const user = await getCurrentUser();
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-aurora-navy text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:gap-4 sm:px-6">
          <Logo narrowIconOnly />
          <nav aria-label="Điều hướng trang giới thiệu" className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
            <a href="#modules" className="hover:text-white">4 Phân hệ</a>
            <a href="#placement" className="hover:text-white">Kiểm tra xếp lớp</a>
            <a href="#roles" className="hover:text-white">Dành cho Giáo viên</a>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <span className="hidden rounded-full bg-teal-500 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-950 sm:inline">VI–EN</span>
            {user ? (
              <Link href={homePathFor(user.role)} className="whitespace-nowrap rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 sm:px-4">
                Vào không gian học tập
              </Link>
            ) : (
              <>
                <Link href="/login" className="whitespace-nowrap rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 sm:px-4">Đăng nhập</Link>
                <Link href="/register" className="whitespace-nowrap rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 sm:px-4">Học thử miễn phí</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="aurora text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <span className="self-start rounded-full border border-teal-300/30 bg-teal-950/60 px-3 py-1 font-mono text-[11px] font-bold text-teal-200 sm:text-xs">
              CHUẨN GDPT 2018 &amp; ÔN THI HSG LỚP 6–9 • SONG NGỮ VI–EN
            </span>
            <h1 className="text-balance font-headline text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Biến việc học Tiếng Anh &amp; Ôn HSG thành hành trình khám phá!
            </h1>
            <p className="max-w-xl text-pretty text-base text-slate-200">
              Luyện nói theo chủ đề cùng trợ lý AI, đọc truyện phiêu lưu song ngữ, tra từ điển IPA và ôn luyện đề HSG 4 kỹ năng – dành riêng cho học sinh THCS 11–15 tuổi.
            </p>
            <p className="font-headline text-sm font-bold tracking-wide text-amber-300">Khám phá – Luyện tập – Tiến bộ – Chinh phục</p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href={user ? homePathFor(user.role) : "/register"} className="btn-quest px-6 py-3.5">
                <Rocket className="h-5 w-5" aria-hidden />
                {user ? "Tiếp tục hành trình" : "Bắt đầu hành trình miễn phí"}
              </Link>
              <a href="#modules" className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20">
                Khám phá 4 phân hệ
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Illustration assetKey="hero-explorers" priority className="h-56 w-full rounded-3xl object-cover shadow-2xl ring-2 ring-white/20 sm:h-72" />
          </div>
        </div>
      </section>

      <main id="main" className="flex-1">
        <section id="modules" className="mx-auto flex max-w-7xl scroll-mt-20 flex-col gap-10 px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-2xl font-extrabold sm:text-3xl">4 Phân hệ Học tập Tương tác</h2>
            <p className="mt-2 text-sm text-ink-muted">Mỗi phân hệ có màu sắc, hình minh họa và lộ trình riêng, bám sát chương trình GDPT 2018 và ôn thi HSG.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.map((m) => (
              <article key={m.title} className="hover-lift card flex flex-col overflow-hidden">
                <Illustration assetKey={m.img} className="h-44 w-full object-cover" />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className={`flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase ${m.tagCls}`}>
                    <m.Icon className="h-3.5 w-3.5" aria-hidden /> {m.tag}
                  </span>
                  <h3 className="font-headline text-base font-extrabold">{m.title}</h3>
                  <p className="text-xs text-ink-muted">{m.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="placement" className="scroll-mt-20 bg-surface-low">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <span className="chip self-start bg-teal-50 font-mono text-aurora-teal">PLACEMENT TEST • 20 PHÚT</span>
              <h2 className="font-headline text-2xl font-extrabold">Kiểm tra xếp lớp &amp; Lộ trình cá nhân</h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                Bài kiểm tra đầu vào đánh giá 4 kỹ năng và từ vựng – ngữ pháp để xếp trình độ phù hợp (A1, A2, B1 hoặc Đội tuyển HSG), sau đó gợi ý lộ trình học tập riêng.
              </p>
              <ul className="grid gap-3 text-sm sm:grid-cols-3">
                {[
                  { Icon: ClipboardCheck, t: "Chọn khối 6–9" },
                  { Icon: Headphones, t: "Làm bài 4 kỹ năng" },
                  { Icon: Route, t: "Nhận lộ trình riêng" },
                ].map(({ Icon, t }) => (
                  <li key={t} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3 font-semibold">
                    <Icon className="h-5 w-5 text-aurora-teal" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-ink-muted">
                Bài kiểm tra xếp lớp đang được biên soạn. Khi đăng ký, bạn tự chọn khối lớp và trình độ dự kiến; hệ thống sẽ đề nghị làm bài kiểm tra khi bài được mở.
              </p>
            </div>
            <Illustration assetKey="module-hsg" className="h-64 w-full rounded-3xl object-cover shadow-lg" />
          </div>
        </section>

        <section id="roles" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="font-headline text-2xl font-extrabold">Dành cho Giáo viên &amp; Nhà trường</h2>
            <p className="mt-2 text-sm text-ink-muted">Không gian riêng, phân quyền chặt chẽ: giáo viên chỉ xem dữ liệu lớp mình phụ trách.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { Icon: Users, title: "Quản lý lớp & đội tuyển", desc: "Tạo lớp, cấp mã tham gia, theo dõi danh sách học sinh, giao bài có hạn nộp." },
              { Icon: ShieldCheck, title: "Duyệt & hiệu chỉnh điểm AI", desc: "Nghe bản ghi âm, xem bài viết, sửa điểm từng tiêu chí – điểm AI chỉ mang tính hỗ trợ." },
              { Icon: FileSpreadsheet, title: "Báo cáo tiến độ", desc: "Tỷ lệ làm bài, điểm trung bình, học sinh chưa hoàn thành; xuất Excel/PDF." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="card flex flex-col gap-2 p-6">
                <Icon className="h-7 w-7 text-aurora-blue" aria-hidden />
                <h3 className="font-headline text-base font-extrabold">{title}</h3>
                <p className="text-sm text-ink-muted">{desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-ink-muted">Tài khoản Giáo viên do Quản trị viên nhà trường cấp. <Link href="/login" className="whitespace-nowrap font-bold text-aurora-blue hover:underline">Đăng nhập</Link></p>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-aurora-navy py-6 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-xs sm:px-6">
          <span>© {new Date().getFullYear()} EduLingua 6–9 • Nền tảng Học Tiếng Anh &amp; Ôn HSG THCS</span>
          <span className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Thông báo xử lý dữ liệu</Link>
            <span>Song ngữ Việt – Anh</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
