"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/client-api";
import { errorText } from "@/lib/teacher-exam/upload-client";

export function RestoreExam({ id }: { id: string }) {
  const router = useRouter();
  const [err, setErr] = useState<string | null>(null);
  return (
    <>
      <button type="button" className="btn-primary" onClick={() => apiFetch(`/api/v1/teacher/exams/${id}`, { method: "PATCH", json: { archived: false } }).then(() => router.refresh(), (e) => setErr(errorText(e)))}>Khôi phục đề</button>
      {err && <p role="alert" className="font-bold text-error">{err}</p>}
    </>
  );
}
