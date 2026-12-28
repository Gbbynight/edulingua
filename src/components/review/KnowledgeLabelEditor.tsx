"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { KNOWLEDGE_GROUP_ORDER, KNOWLEDGE_GROUPS, topicsOf, type KnowledgeGroup } from "@/lib/knowledge-tags";

/** Ô chọn nhóm + chủ điểm cho một câu hỏi. "Theo đề (tự suy ra)" = xóa nhãn giáo viên, dùng nhãn suy ra từ mục/kỹ năng. */
export function KnowledgeLabelEditor({ questionId, group, topic }: { questionId: string; group: string | null; topic: string | null }) {
  const router = useRouter();
  const [g, setG] = useState<string>(group ?? "");
  const [t, setT] = useState<string>(topic ?? "");
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [msg, setMsg] = useState("");
  const topics = g ? topicsOf(g as KnowledgeGroup) : [];
  async function save() {
    setState("saving");
    try {
      await apiFetch(`/api/v1/teacher/questions/${questionId}/knowledge`, { method: "PUT", json: { group: g || null, topic: t || null } });
      setState("saved");
      setMsg("Đã lưu");
      router.refresh();
    } catch (e) {
      setState("error");
      setMsg(e instanceof ClientApiError ? e.message : "Chưa lưu được, thử lại.");
    }
  }
  return (
    <div className="flex flex-wrap items-end gap-2" data-testid="label-editor">
      <label className="flex flex-col gap-1 text-xs font-semibold">
        Nhóm
        <select className="field min-h-11 py-1.5 text-sm" value={g} onChange={(e) => { setG(e.target.value); setT(""); setState("idle"); }} data-testid="label-group">
          <option value="">Theo đề (tự suy ra)</option>
          {KNOWLEDGE_GROUP_ORDER.map((x) => <option key={x} value={x}>{KNOWLEDGE_GROUPS[x]}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs font-semibold">
        Chủ điểm
        <select className="field min-h-11 py-1.5 text-sm" value={t} disabled={!g} onChange={(e) => { setT(e.target.value); setState("idle"); }} data-testid="label-topic">
          <option value="">Chưa chọn</option>
          {topics.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
        </select>
      </label>
      <button type="button" className="btn-ghost min-h-11" onClick={() => void save()} disabled={state === "saving"} data-testid="label-save">{state === "saving" ? "Đang lưu…" : "Lưu nhãn"}</button>
      {msg && state !== "idle" && <span role={state === "error" ? "alert" : "status"} className={`text-xs font-semibold ${state === "error" ? "text-error" : "text-ngoc-dam"}`}>{msg}</span>}
    </div>
  );
}
