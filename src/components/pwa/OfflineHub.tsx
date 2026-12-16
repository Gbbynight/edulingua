"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Download, HardDrive, Trash2, WifiOff } from "lucide-react";
import { StoryReader } from "@/components/stories/StoryReader";
import { OfflineSync } from "@/components/shell/OfflineSync";
import { deletePack, formatBytes, getOfflineUser, listPacks, storageUsage, type StoryPack } from "@/lib/offline-packs";

/**
 * Trang “Học ngoại tuyến” (v0.8.9) – chạy được khi mất mạng (service worker lưu sẵn trang này).
 * Chỉ đọc học liệu học sinh đã tải về máy; tiến độ lưu trên máy và tự gửi khi có mạng (cho tài khoản đăng nhập gần nhất).
 */
export function OfflineHub() {
  const [packs, setPacks] = useState<StoryPack[] | null>(null);
  const [open, setOpen] = useState<StoryPack | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [usage, setUsage] = useState<string | null>(null);

  const load = useCallback(async () => {
    const list = await listPacks();
    setPacks(list);
    const slug = new URLSearchParams(window.location.search).get("story");
    setOpen(slug ? list.find((p) => p.slug === slug) ?? null : null);
    const u = await storageUsage();
    setUsage(u ? `${formatBytes(u.usage)} / ${formatBytes(u.quota)}` : null);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setUserId(getOfflineUser());
      void load();
    }, 0);
    const onPop = () => void load();
    window.addEventListener("popstate", onPop);
    return () => {
      clearTimeout(t);
      window.removeEventListener("popstate", onPop);
    };
  }, [load]);

  const openPack = (p: StoryPack | null) => {
    history.pushState(null, "", p ? `/offline?story=${p.slug}` : "/offline");
    setOpen(p);
    window.scrollTo(0, 0);
  };

  if (open) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-3 py-4 sm:px-6" data-testid="offline-reader">
        <button type="button" onClick={() => openPack(null)} className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-teal"><ArrowLeft className="h-4 w-4" aria-hidden /> Truyện đã tải</button>
        <header>
          <p className="text-[11px] font-extrabold uppercase text-teal-800">Level {open.readingLevel} • {open.cefrRange}</p>
          <h1 className="font-headline text-2xl font-extrabold" lang="en" data-testid="story-title">{open.title}</h1>
          <p className="text-sm font-semibold text-ink-muted">{open.titleVi}</p>
        </header>
        {!userId && <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800" data-testid="offline-no-user">Máy này chưa có tài khoản đăng nhập: em vẫn đọc và nghe được, nhưng tiến độ sẽ không được lưu. Đăng nhập lại (khi có mạng) để lưu tiến độ.</p>}
        {userId && <OfflineSync userId={userId} />}
        <StoryReader
          key={open.slug}
          slug={open.slug}
          userId={userId ?? "offline-guest"}
          noTracking={!userId}
          offline
          body={open.body}
          hasAudio={open.hasAudio}
          audioVersion={open.audioVersion ?? null}
          initialRead={[]}
          ai={{ configured: false, message: "Chấm phát âm cần có mạng." }}
          sync={open.sync}
          translations={open.translations}
        />
        {open.source && <p className="text-xs text-ink-muted">Nguồn: {open.source}</p>}
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6" data-testid="offline-hub">
      <div className="flex items-start gap-3">
        <span className="rounded-2xl bg-aurora-navy p-3 text-white"><WifiOff className="h-6 w-6" aria-hidden /></span>
        <div>
          <h1 className="font-headline text-2xl font-extrabold">Học ngoại tuyến</h1>
          <p className="text-sm text-ink-muted">Đọc và nghe các truyện đã tải về máy – không cần mạng. Tiến độ sẽ tự gửi khi có mạng trở lại.</p>
        </div>
      </div>
      {usage && <p className="flex items-center gap-1.5 text-xs text-ink-muted" data-testid="offline-usage"><HardDrive className="h-4 w-4" aria-hidden /> Bộ nhớ trình duyệt đang dùng: {usage}</p>}
      {packs === null ? (
        <p className="text-sm text-ink-muted">Đang mở học liệu trên máy…</p>
      ) : packs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm" data-testid="offline-empty">
          Chưa có truyện nào được tải về máy. Khi có mạng, vào <b>Kho truyện → Học ngoại tuyến</b> để tải truyện.
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {packs.map((p) => (
            <li key={p.slug} className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4" data-testid="offline-pack" data-slug={p.slug}>
              <BookOpen className="h-6 w-6 shrink-0 text-aurora-teal" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="font-bold" lang="en">{p.title}</p>
                <p className="text-xs text-ink-muted">{p.titleVi} • {formatBytes(p.textBytes + p.audioBytes)}{p.hasAudio ? " • có audio" : " • giọng máy"}</p>
                {!p.contentVersion && <p className="text-xs font-semibold text-amber-700" data-testid="pack-legacy">Bản tải từ phiên bản cũ – khi có mạng hãy tải lại để audio khớp chữ chạy.</p>}
              </div>
              <button type="button" onClick={() => openPack(p)} className="btn-primary min-h-11 px-4 py-2 text-sm" data-testid="offline-open">Đọc</button>
              <button type="button" onClick={async () => { await deletePack(p.slug); await load(); }} className="btn-ghost min-h-11 px-3 py-2 text-xs" aria-label={`Xóa ${p.title} khỏi máy`}><Trash2 className="h-4 w-4" aria-hidden /></button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-2 text-sm">
        <Link href="/student/downloads" className="btn-ghost min-h-11 px-4 py-2"><Download className="h-4 w-4" aria-hidden /> Tải thêm truyện (cần mạng)</Link>
        <Link href="/install" className="btn-ghost min-h-11 px-4 py-2">Cài EduLingua lên điện thoại</Link>
      </div>
    </div>
  );
}
