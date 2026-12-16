"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Download, HardDrive, Loader2, RefreshCw, Trash2, WifiOff } from "lucide-react";
import { deleteAllPacks, deletePack, formatBytes, isOutdated, listPacks, PackError, requestPersist, savePack, storageUsage, type StoryPack } from "@/lib/offline-packs";

type Story = { slug: string; title: string; titleVi: string; hasAudio: boolean; version: string };

/** Tải truyện về máy để học ngoại tuyến, xem dung lượng, xóa từng truyện / xóa hết (v0.8.9). */
export function DownloadsManager({ stories }: { stories: Story[] }) {
  const [packs, setPacks] = useState<Map<string, StoryPack>>(new Map());
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [usage, setUsage] = useState<{ usage: number; quota: number; persisted: boolean } | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);

  const refresh = useCallback(async () => {
    setPacks(new Map((await listPacks()).map((p) => [p.slug, p])));
    setUsage(await storageUsage());
  }, []);
  useEffect(() => {
    const t = setTimeout(() => void refresh(), 0);
    return () => clearTimeout(t);
  }, [refresh]);

  async function download(list: Story[]) {
    setMsg(null);
    try {
      if (!usage?.persisted) await requestPersist().catch(() => false);
      for (const s of list) {
        setBusy(s.slug);
        await savePack(s.slug);
        await refresh();
      }
      setMsg({ ok: true, text: list.length === 1 ? `Đã tải “${list[0].title}” (bản mới nhất) – đọc được khi mất mạng.` : `Đã tải ${list.length} truyện.` });
    } catch (e) {
      setMsg({ ok: false, text: e instanceof PackError ? e.message : "Không tải được – kiểm tra kết nối mạng." });
    } finally {
      setBusy(null);
    }
  }

  const total = [...packs.values()].reduce((n, p) => n + p.textBytes + p.audioBytes, 0);
  const missing = stories.filter((s) => !packs.has(s.slug));
  const stale = stories.filter((s) => isOutdated(packs.get(s.slug), s.version));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm" data-testid="downloads-usage">
        <HardDrive className="h-5 w-5 text-aurora-teal" aria-hidden />
        <span>Đã tải <b>{packs.size}</b> truyện • <b>{formatBytes(total)}</b></span>
        {usage && <span className="text-xs text-ink-muted">(trình duyệt đang dùng {formatBytes(usage.usage)} / {formatBytes(usage.quota)}{usage.persisted ? ", được giữ lâu dài" : ""})</span>}
        <div className="ml-auto flex flex-wrap gap-2">
          {stale.length > 0 && (
            <button type="button" className="btn-primary min-h-11 px-4 py-2 text-sm" disabled={busy !== null} onClick={() => void download(stale)} data-testid="update-all">
              <RefreshCw className="h-4 w-4" aria-hidden /> Cập nhật {stale.length} truyện có bản mới
            </button>
          )}
          {missing.length > 0 && (
            <button type="button" className="btn-primary min-h-11 px-4 py-2 text-sm" disabled={busy !== null} onClick={() => void download(missing)} data-testid="download-all">
              <Download className="h-4 w-4" aria-hidden /> Tải tất cả ({missing.length})
            </button>
          )}
          {packs.size > 0 &&
            (confirmAll ? (
              <span className="flex items-center gap-2">
                <span className="text-xs font-semibold text-error">Xóa toàn bộ học liệu đã tải?</span>
                <button type="button" className="btn-ghost min-h-11 px-3 py-2 text-xs text-error" data-testid="confirm-delete-all" onClick={async () => { await deleteAllPacks(); setConfirmAll(false); await refresh(); setMsg({ ok: true, text: "Đã xóa toàn bộ học liệu đã tải." }); }}>Xóa hết</button>
                <button type="button" className="btn-ghost min-h-11 px-3 py-2 text-xs" onClick={() => setConfirmAll(false)}>Hủy</button>
              </span>
            ) : (
              <button type="button" className="btn-ghost min-h-11 px-3 py-2 text-xs" onClick={() => setConfirmAll(true)} data-testid="delete-all"><Trash2 className="h-4 w-4" aria-hidden /> Xóa tất cả</button>
            ))}
        </div>
      </div>
      {msg && <p role="status" className={`rounded-xl px-4 py-2 text-sm font-semibold ${msg.ok ? "bg-success-container text-on-success-container" : "bg-red-50 text-error"}`} data-testid="downloads-msg">{msg.text}</p>}
      <ul className="flex flex-col gap-2">
        {stories.map((s) => {
          const p = packs.get(s.slug);
          const old = isOutdated(p, s.version);
          return (
            <li key={s.slug} className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3" data-testid="download-row" data-slug={s.slug} data-saved={p ? "true" : "false"} data-outdated={old ? "true" : "false"}>
              <div className="min-w-0 flex-1">
                <p className="font-bold" lang="en">{s.title}</p>
                <p className="text-xs text-ink-muted">{s.titleVi}{s.hasAudio ? " • có audio" : " • giọng máy"}{p ? ` • đã tải ${formatBytes(p.textBytes + p.audioBytes)}` : ""}</p>
              </div>
              {busy === s.slug ? (
                <span className="flex items-center gap-1 text-xs text-ink-muted"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Đang tải…</span>
              ) : p && old ? (
                <>
                  <span className="text-xs font-semibold text-amber-700">Có bản mới (giáo viên vừa cập nhật)</span>
                  <button type="button" className="btn-primary min-h-11 px-4 py-2 text-sm" disabled={busy !== null} onClick={() => void download([s])} data-testid="update-pack"><RefreshCw className="h-4 w-4" aria-hidden /> Cập nhật</button>
                  <button type="button" className="btn-ghost min-h-11 px-3 py-2 text-xs" disabled={busy !== null} data-testid="delete-pack" onClick={async () => { await deletePack(s.slug); await refresh(); }} aria-label={`Xóa ${s.title} khỏi máy`}><Trash2 className="h-4 w-4" aria-hidden /></button>
                </>
              ) : p ? (
                <>
                  <span className="flex items-center gap-1 text-xs font-semibold text-success"><CheckCircle2 className="h-4 w-4" aria-hidden /> Đã tải</span>
                  <button type="button" className="btn-ghost min-h-11 px-3 py-2 text-xs" disabled={busy !== null} onClick={() => void download([s])} aria-label={`Tải lại ${s.title}`}><RefreshCw className="h-4 w-4" aria-hidden /></button>
                  <button type="button" className="btn-ghost min-h-11 px-3 py-2 text-xs" disabled={busy !== null} data-testid="delete-pack" onClick={async () => { await deletePack(s.slug); await refresh(); }} aria-label={`Xóa ${s.title} khỏi máy`}><Trash2 className="h-4 w-4" aria-hidden /></button>
                </>
              ) : (
                <button type="button" className="btn-primary min-h-11 px-4 py-2 text-sm" disabled={busy !== null} onClick={() => void download([s])} data-testid="download-one"><Download className="h-4 w-4" aria-hidden /> Tải về</button>
              )}
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap gap-2 text-sm">
        <Link href="/offline" className="btn-ghost min-h-11 px-4 py-2" data-testid="go-offline"><WifiOff className="h-4 w-4" aria-hidden /> Mở trang Học ngoại tuyến</Link>
        <Link href="/install" className="btn-ghost min-h-11 px-4 py-2">Cài EduLingua lên màn hình chính</Link>
      </div>
      <p className="text-xs text-ink-muted">Chỉ nội dung truyện, bản dịch đã duyệt và audio đọc mẫu được lưu trên máy. Tiến độ, điểm, bài làm và bản ghi âm không được lưu sẵn.</p>
    </div>
  );
}
