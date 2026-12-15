import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Mic, MessageSquareText } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { classStoryReport } from "@/server/services/story-exercise.service";

export const metadata: Metadata = { title: "Kết quả đọc truyện" };

export default async function ClassStories({ params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/classes/${classId}/stories`);
  const r = await classStoryReport(getDb(), user.id, classId).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });
  return (
    <div className="flex flex-col gap-4">
      <Link href={`/teacher/classes/${classId}`} className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Lớp {r.cls.name}</Link>
      <h1 className="font-headline text-2xl font-bold">Kết quả đọc truyện – {r.cls.name}</h1>
      <p className="text-sm text-ink-muted">Mỗi ô: số câu đã đọc • số bản ghi đọc thành tiếng • điểm bài tập gần nhất (đọc hiểu + từ vựng) • trạng thái nhận xét phần kể lại. Bấm vào ô để nghe bản ghi và nhận xét.</p>
      {r.students.length === 0 ? (
        <p className="card p-5 text-sm text-ink-muted">Lớp chưa có học sinh.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-left text-sm" data-testid="story-report">
            <thead className="bg-slate-50 text-xs text-ink-muted">
              <tr>
                <th className="px-3 py-2">Học sinh</th>
                {r.stories.map((s) => <th key={s.id} className="px-3 py-2" lang="en">{s.title}<span className="block font-normal">Level {s.readingLevel}</span></th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {r.students.map((st) => (
                <tr key={st.id} data-student={st.fullName}>
                  <td className="px-3 py-2 font-semibold">{st.fullName}</td>
                  {r.stories.map((s) => {
                    const c = st.stories[s.id];
                    const touched = c.read || c.recordings || c.attempts;
                    return (
                      <td key={s.id} className="px-3 py-2 align-top text-xs">
                        {touched ? (
                          <Link href={`/teacher/classes/${classId}/stories/${st.id}/${s.slug}`} className="flex flex-col gap-0.5 rounded-lg p-1 hover:bg-slate-50" data-testid="story-cell">
                            <span>{c.completed ? <span className="inline-flex items-center gap-1 text-success"><CheckCircle2 className="h-3 w-3" aria-hidden /> Đọc xong</span> : `Đọc ${c.read}/${c.total} câu`}</span>
                            {c.recordings > 0 && <span className="inline-flex items-center gap-1"><Mic className="h-3 w-3" aria-hidden /> {c.recordings} bản ghi</span>}
                            {c.latest && <span className="font-bold">Bài tập {c.latest.score}/{c.latest.maxScore}</span>}
                            {c.latest?.hasRetell && (
                              <span className={`inline-flex items-center gap-1 ${c.latest.reviewed ? "text-success" : "text-amber-700"}`}>
                                <MessageSquareText className="h-3 w-3" aria-hidden /> {c.latest.reviewed ? "Đã nhận xét" : "Chờ nhận xét"}
                              </span>
                            )}
                          </Link>
                        ) : (
                          <span className="text-ink-muted">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
