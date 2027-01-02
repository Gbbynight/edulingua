"use client";
import { useState } from "react";
import { EXAM_KINDS, KIND_VI, LEVELS, LEVEL_VI, fmtPoints, type ExamKind, type ExamMeta, type Level } from "@/lib/teacher-exam/model";

/** Ô số: giữ nguyên chữ đang gõ, chỉ báo ra ngoài khi hợp lệ. */
function NumberField({ label, value, min, max, step, onChange, suffix, testId, required }: { label: string; value: number | null; min: number; max: number; step?: boolean; onChange: (n: number | null) => void; suffix?: string; testId?: string; required?: boolean }) {
  const [text, setText] = useState<string | null>(null);
  const shown = text ?? (value === null ? "" : fmtPoints(value));
  const parse = (t: string) => (t.trim() ? Number(t.trim().replace(",", ".")) : null);
  const check = (t: string): string | null => {
    const n = parse(t);
    if (n === null) return required ? "Hãy nhập số." : null;
    if (!Number.isFinite(n) || (!step && !Number.isInteger(n)) || n < min || n > max) return `Nhập số từ ${min} đến ${max}.`;
    return null;
  };
  const err = text === null ? null : check(text);
  return (
    <label className="flex flex-col gap-1.5">
      <span className="label">{label}</span>
      <span className="flex items-center gap-2">
        <input className="field" inputMode="decimal" value={shown} aria-invalid={Boolean(err)} data-testid={testId}
          onChange={(e) => {
            setText(e.target.value);
            if (!check(e.target.value)) onChange(parse(e.target.value));
          }}
          onBlur={() => !err && setText(null)} />
        {suffix && <span className="shrink-0 text-sm text-ink-muted">{suffix}</span>}
      </span>
      {err && <span role="alert" className="text-sm font-bold text-error">{err}</span>}
    </label>
  );
}

export function MetaFields({ meta, onChange, autoHint }: { meta: ExamMeta; onChange: (patch: Partial<ExamMeta>) => void; autoHint?: boolean }) {
  const [custom, setCustom] = useState(![10, 20, 100].includes(meta.scale));
  const isCustom = custom || ![10, 20, 100].includes(meta.scale);
  const [year, setYear] = useState<string | null>(null);
  const yearBad = year !== null && year.trim() !== "" && !/^\d{4}\s*[-–]\s*\d{4}$/.test(year.trim());
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <label className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-4">
        <span className="label">Tên đề</span>
        <input className="field" value={meta.title} maxLength={160} onChange={(e) => onChange({ title: e.target.value })} placeholder={autoHint ? "Để trống, hệ thống lấy tên trong file" : "Ví dụ: Kiểm tra Unit 3 lớp 8"} data-testid="exam-title" />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="label">Khối</span>
        <select className="field" value={meta.grade ?? ""} onChange={(e) => onChange({ grade: e.target.value ? Number(e.target.value) : null })} data-testid="exam-grade">
          <option value="">{autoHint ? "Tự nhận từ file" : "Chưa chọn"}</option>
          {[6, 7, 8, 9].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="label">Loại đề</span>
        <select className="field" value={meta.kind} onChange={(e) => onChange({ kind: e.target.value as ExamKind })} data-testid="exam-kind">
          {EXAM_KINDS.map((k) => <option key={k} value={k}>{KIND_VI[k]}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="label">Mức độ</span>
        <select className="field" value={meta.level ?? ""} onChange={(e) => onChange({ level: (e.target.value || null) as Level | null })}>
          <option value="">Chưa chọn</option>
          {LEVELS.map((l) => <option key={l} value={l}>{LEVEL_VI[l]}</option>)}
        </select>
      </label>
      <NumberField label="Thời gian làm bài" value={meta.durationMinutes} min={1} max={300} suffix="phút" onChange={(n) => onChange({ durationMinutes: n })} testId="exam-minutes" />
      <label className="flex flex-col gap-1.5">
        <span className="label">Thang điểm</span>
        <select className="field" value={isCustom ? "custom" : String(meta.scale)} data-testid="exam-scale"
          onChange={(e) => {
            setCustom(e.target.value === "custom");
            if (e.target.value !== "custom") onChange({ scale: Number(e.target.value) });
          }}>
          <option value="10">10 điểm</option>
          <option value="20">20 điểm</option>
          <option value="100">100 điểm</option>
          <option value="custom">Tự nhập</option>
        </select>
      </label>
      {isCustom && <NumberField label="Số điểm tối đa" value={meta.scale} min={1} max={200} step required onChange={(n) => n !== null && onChange({ scale: n })} />}
      <label className="flex flex-col gap-1.5">
        <span className="label">Năm học <span className="font-normal text-ink-muted">(không bắt buộc)</span></span>
        <input className="field" value={year ?? meta.schoolYear} placeholder="2026-2027" aria-invalid={yearBad} data-testid="exam-year"
          onChange={(e) => {
            const v = e.target.value;
            setYear(v);
            if (!v.trim() || /^\d{4}\s*[-–]\s*\d{4}$/.test(v.trim())) onChange({ schoolYear: v.trim().replace(/\s*[-–]\s*/, "-") });
          }}
          onBlur={() => !yearBad && setYear(null)} />
        {yearBad && <span role="alert" className="text-sm font-bold text-error">Ghi dạng 2026-2027.</span>}
      </label>
    </div>
  );
}
