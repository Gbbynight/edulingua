import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { roleCounts } from "@/server/services/admin.service";
import { retentionDays, usageSummary } from "@/server/services/pronunciation-core";
import { storageStatus } from "@/server/storage";
import { PERMISSIONS, ROLES, ROLE_LABEL_VI, ROLE_PERMISSIONS, type Permission } from "@/lib/rbac";
import { PhaseNotice } from "@/components/ui/Status";

export const metadata: Metadata = { title: "Quản trị hệ thống" };

export default async function AdminHome() {
  await requireRole(["ADMIN"], "/admin");
  const db = getDb();
  const [counts, usage] = await Promise.all([roleCounts(db), usageSummary(db)]);
  const ai = [
    { name: "LLM (chấm Viết/Nói, giải thích)", ok: Boolean(process.env.AI_LLM_PROVIDER && process.env.AI_LLM_API_KEY), provider: process.env.AI_LLM_PROVIDER },
    { name: "Speech (STT & Pronunciation Assessment)", ok: Boolean(process.env.AI_SPEECH_PROVIDER && process.env.AI_SPEECH_API_KEY), provider: process.env.AI_SPEECH_PROVIDER },
  ];
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-2xl font-bold">Quản trị hệ thống</h1>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {ROLES.map((r) => (
          <article key={r} className="rounded-lg border border-outline-variant bg-surface p-4">
            <p className="text-xs text-ink-muted">{ROLE_LABEL_VI[r]}</p>
            <p className="mt-1 font-headline text-3xl font-bold tabular" data-testid={`count-${r}`}>{counts[r] ?? 0}</p>
          </article>
        ))}
      </section>
      <section className="rounded-lg border border-outline-variant bg-surface p-5" aria-labelledby="ai-h">
        <h2 id="ai-h" className="font-headline text-base font-bold">Trạng thái cấu hình dịch vụ AI</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {ai.map((a) => (
            <li key={a.name} className={`flex items-center justify-between rounded-lg border p-3 text-sm ${a.ok ? "border-emerald-200 bg-success-container" : "border-amber-200 bg-warning-container"}`}>
              <span className="font-semibold">{a.name}</span>
              <span className="text-xs font-bold">{a.ok ? `Đã cấu hình (${a.provider})` : "Chưa cấu hình"}</span>
            </li>
          ))}
        </ul>
        <p className={`mt-3 rounded-lg border p-3 text-sm ${storageStatus().ok ? "border-emerald-200 bg-success-container" : "border-red-200 bg-error-container"}`} data-testid="storage-status">
          <b>Lưu trữ file (audio, bản ghi âm):</b> {storageStatus().message}
        </p>
        <p className="mt-3 text-sm" data-testid="ai-usage">
          Chấm phát âm tháng này: <b>{usage.month.toLocaleString("vi-VN")}</b> lượt gọi ({usage.monthOk.toLocaleString("vi-VN")} thành công) •
          hạn mức toàn trường {usage.monthlyTotal ? usage.monthlyTotal.toLocaleString("vi-VN") : "không giới hạn"}/tháng •
          mỗi học sinh {usage.perUserDaily || "không giới hạn"} lượt/24 giờ • lưu bản ghi âm {retentionDays() || "không giới hạn"} ngày
        </p>
        <p className="mt-2 text-xs text-ink-muted">Khóa API chỉ đọc ở server từ biến môi trường, không bao giờ gửi xuống trình duyệt. Hạn mức chỉnh trong .env (PRONUNCIATION_DAILY_LIMIT_PER_USER, PRONUNCIATION_MONTHLY_LIMIT, RECORDING_RETENTION_DAYS).</p>
      </section>
      <section className="rounded-lg border border-outline-variant bg-surface" aria-labelledby="rbac-h">
        <h2 id="rbac-h" className="border-b border-outline-variant px-5 py-3 font-headline text-base font-bold">Ma trận phân quyền RBAC (đang áp dụng ở Backend)</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm" data-testid="rbac-matrix">
            <thead className="bg-surface-low text-xs text-ink-muted">
              <tr>
                <th className="px-5 py-2 font-semibold">Quyền</th>
                {ROLES.map((r) => <th key={r} className="px-3 py-2 text-center font-semibold">{ROLE_LABEL_VI[r]}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(Object.keys(PERMISSIONS) as Permission[]).map((p) => (
                <tr key={p}>
                  <td className="px-5 py-2"><span className="font-mono text-[11px] text-ink-muted">{p}</span><br />{PERMISSIONS[p]}</td>
                  {ROLES.map((r) => (
                    <td key={r} className="px-3 py-2 text-center">
                      {ROLE_PERMISSIONS[r].includes(p) ? <Check className="mx-auto h-4 w-4 text-success" aria-label="Có" /> : <Minus className="mx-auto h-4 w-4 text-slate-300" aria-label="Không" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <PhaseNotice>Quản lý học liệu CMS (import/export Excel/Word/JSON), ngân hàng câu hỏi, giám sát AI &amp; chi phí API, sao lưu/khôi phục sẽ triển khai ở Giai đoạn 4.</PhaseNotice>
    </div>
  );
}
