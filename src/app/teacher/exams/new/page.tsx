import type { Metadata } from "next";
import { CopyPicker, type CopySource } from "@/components/teacher-exam/CopyPicker";
import { NewExam, type Way } from "@/components/teacher-exam/NewExam";
import { UNTITLED } from "@/lib/teacher-exam/model";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listShared } from "@/server/services/teacher-exam-release.service";
import { listExams, listLibrary } from "@/server/services/teacher-exam.service";

export const metadata: Metadata = { title: "Đăng đề" };

export default async function NewExamPage({ searchParams }: { searchParams: Promise<{ cach?: string }> }) {
  const user = await requireRole(["TEACHER"], "/teacher/exams/new");
  const { cach } = await searchParams;
  const way = (["word", "paste", "manual", "copy"] as const).find((w) => w === cach) ?? null;
  let sources: CopySource[] = [];
  if (way === "copy") {
    const [mine, shared, library] = await Promise.all([listExams(getDb(), user.id), listShared(getDb()), listLibrary(getDb())]);
    sources = [
      ...mine.map((e) => ({ from: "mine" as const, ref: e.id, title: e.title || UNTITLED, grade: e.grade, questionCount: e.questionCount })),
      ...shared.map((e) => ({ from: "release" as const, ref: e.id, title: e.title, grade: e.grade, questionCount: e.questionCount, author: e.author })),
      ...library.map((e) => ({ from: "library" as const, ref: e.code, title: e.title, grade: e.grade, questionCount: e.questionCount })),
    ];
  }
  // key: đổi cách tạo đề thì bắt đầu lại, không trộn bản thảo của hai cách
  return <NewExam key={way ?? "none"} way={way as Way | null} copyList={way === "copy" ? <CopyPicker sources={sources} /> : null} />;
}
