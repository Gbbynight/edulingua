"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, Download, Share, Smartphone, SquarePlus, MoreVertical } from "lucide-react";

/** Hướng dẫn cài EduLingua lên màn hình chính (Android & iPhone) + nút cài trực tiếp khi trình duyệt cho phép. */
export function InstallGuide() {
  const [platform, setPlatform] = useState<"ios" | "android" | "other">("other");
  const [installed, setInstalled] = useState(false);
  const [canPrompt, setCanPrompt] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      const ua = navigator.userAgent;
      const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
      setPlatform(ios ? "ios" : /Android/i.test(ua) ? "android" : "other");
      setInstalled(window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true);
      setCanPrompt(Boolean(window.__edulinguaInstall));
    }, 0);
    const on = () => setCanPrompt(true);
    window.addEventListener("edulingua:installable", on);
    return () => {
      clearTimeout(t);
      window.removeEventListener("edulingua:installable", on);
    };
  }, []);

  async function install() {
    const e = window.__edulinguaInstall;
    if (!e) return;
    await e.prompt();
    const c = await e.userChoice;
    window.__edulinguaInstall = null;
    setCanPrompt(false);
    setResult(c.outcome === "accepted" ? "Đã cài! Tìm biểu tượng EduLingua trên màn hình chính." : "Em có thể cài lại bất cứ lúc nào.");
  }

  const step = (n: number, Icon: typeof Share, text: React.ReactNode) => (
    <li className="flex items-start gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-aurora-navy text-xs font-bold text-white">{n}</span><Icon className="mt-0.5 h-5 w-5 shrink-0 text-aurora-teal" aria-hidden /><span>{text}</span></li>
  );

  return (
    <div className="flex flex-col gap-5" data-testid="install-guide" data-platform={platform}>
      {installed ? (
        <p className="flex items-center gap-2 rounded-2xl bg-success-container px-4 py-3 text-sm font-semibold text-on-success-container" data-testid="install-done"><CheckCircle2 className="h-5 w-5" aria-hidden /> EduLingua đang chạy như một ứng dụng trên máy này.</p>
      ) : canPrompt ? (
        <button type="button" onClick={() => void install()} className="btn-primary min-h-12 self-start px-5 py-3 text-base" data-testid="install-button"><Download className="h-5 w-5" aria-hidden /> Cài EduLingua lên máy</button>
      ) : null}
      {result && <p role="status" className="text-sm font-semibold">{result}</p>}

      <section className={`rounded-2xl border bg-white p-4 ${platform === "android" ? "border-aurora-teal" : "border-slate-200"}`} data-testid="guide-android">
        <h2 className="mb-3 flex items-center gap-2 font-headline text-lg font-bold"><Smartphone className="h-5 w-5" aria-hidden /> Điện thoại Android (Chrome)</h2>
        <ol className="flex flex-col gap-3 text-sm">
          {step(1, Smartphone, <>Mở <b>edulingua-gbbynight.vercel.app</b> bằng <b>Chrome</b> và đăng nhập.</>)}
          {step(2, MoreVertical, <>Bấm nút <b>⋮</b> (góc trên bên phải) → chọn <b>“Cài đặt ứng dụng”</b> hoặc <b>“Thêm vào màn hình chính”</b>.</>)}
          {step(3, SquarePlus, <>Bấm <b>“Cài đặt”</b>. Biểu tượng EduLingua xuất hiện trên màn hình chính, mở ra như một ứng dụng riêng (không có thanh địa chỉ).</>)}
        </ol>
      </section>
      <section className={`rounded-2xl border bg-white p-4 ${platform === "ios" ? "border-aurora-teal" : "border-slate-200"}`} data-testid="guide-ios">
        <h2 className="mb-3 flex items-center gap-2 font-headline text-lg font-bold"><Smartphone className="h-5 w-5" aria-hidden /> iPhone, iPad (Safari)</h2>
        <ol className="flex flex-col gap-3 text-sm">
          {step(1, Smartphone, <>Mở trang bằng <b>Safari</b> (iOS 16.4 trở lên cũng dùng được Chrome) và đăng nhập.</>)}
          {step(2, Share, <>Bấm nút <b>Chia sẻ</b> (hình vuông có mũi tên đi lên) ở thanh dưới cùng.</>)}
          {step(3, SquarePlus, <>Kéo xuống, chọn <b>“Thêm vào Màn hình chính”</b> → bấm <b>“Thêm”</b>.</>)}
        </ol>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 text-sm">
        <h2 className="mb-2 font-headline text-lg font-bold">Học khi không có mạng</h2>
        <p>Khi có mạng, vào <b>Kho truyện → Học ngoại tuyến</b> và bấm <b>“Tải về”</b> các truyện muốn học. Lúc mất mạng, mở ứng dụng sẽ tự vào trang <b>Học ngoại tuyến</b>. Tiến độ đọc được lưu trên máy và tự gửi lên khi có mạng.</p>
        <p className="mt-2 text-xs text-ink-muted">Máy dùng chung (phòng máy, máy của gia đình): nhớ đăng xuất sau khi học. Ứng dụng không lưu mật khẩu, bài làm hay bản ghi âm trên máy.</p>
      </section>
    </div>
  );
}

/** Lời nhắc nhỏ ở trang chủ học sinh: chỉ hiện khi chưa cài, có thể ẩn (ghi nhớ trên máy). */
export function InstallHint() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      let dismissed = false;
      try {
        dismissed = localStorage.getItem("edulingua:install-hint") === "hidden";
      } catch {
        /* bỏ qua */
      }
      setShow(!dismissed && !window.matchMedia("(display-mode: standalone)").matches);
    }, 0);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm" data-testid="install-hint">
      <Download className="h-4 w-4 text-aurora-teal" aria-hidden />
      <span className="flex-1">Cài EduLingua lên màn hình chính để mở nhanh và học cả khi mất mạng.</span>
      <a href="/install" className="inline-flex min-h-11 items-center font-bold text-aurora-teal underline">Xem cách cài</a>
      <button type="button" className="min-h-9 px-2 text-xs text-ink-muted" onClick={() => { try { localStorage.setItem("edulingua:install-hint", "hidden"); } catch { /* bỏ qua */ } setShow(false); }}>Ẩn</button>
    </div>
  );
}
