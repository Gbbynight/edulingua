"use client";
import { useState } from "react";
import { isPass, pickTest, TEST_SIZE, type VocabTopic, type WriteResult } from "@/lib/vocab-topics";
import { WordForm } from "./WordForm";

type Score = { correct: number; total: number };
type Check = Score & { results: WriteResult[]; best: Score };

/** Bài kiểm tra cuối chủ đề. Mỗi lần làm là một đề trộn mới; máy chủ giữ điểm cao nhất. */
export function VocabTest({ grade, topic, best }: { grade: number; topic: VocabTopic; best: Score | null }) {
  const [seed, setSeed] = useState<number | null>(null);
  const start = () => { setSeed(Math.floor(Math.random() * 1_000_000)); window.scrollTo({ top: 0 }); };
  const count = Math.min(TEST_SIZE, topic.groups.reduce((n, g) => n + g.words.length, 0));
  if (seed === null) {
    return (
      <div className="card flex flex-col items-start gap-3 p-5">
        <p>{count} câu: điền từ vào câu, viết từ theo nghĩa, nghe rồi viết từ (có kèm nghĩa). Đạt khi đúng từ 80%.</p>
        <p>Em được làm lại nhiều lần, mỗi lần một đề khác, và web giữ điểm cao nhất.</p>
        {best && <p className="font-bold text-ngoc-dam">Điểm cao nhất: {best.correct}/{best.total}</p>}
        <button type="button" className="btn-quest" onClick={start}>Bắt đầu</button>
      </div>
    );
  }
  // Máy không có giọng đọc: câu nghe đổi thành câu nhìn nghĩa, máy chủ chấm như nhau
  const canListen = "speechSynthesis" in window;
  return (
    <WordForm<Check>
      key={seed}
      items={pickTest(topic, seed).map((q) => (q.kind === "listen" && !canListen ? { ...q, kind: "meaning" as const } : q))}
      intro="Viết từ còn thiếu, từ đúng nghĩa hoặc từ em nghe được."
      url={`/api/v1/vocab-topics/${grade}/${topic.slug}`}
      body={{ seed }}
      summary={(c) => (
        <>
          <p className="font-headline text-xl font-bold">Em đúng {c.correct}/{c.total} câu. {isPass(c) ? "Đạt." : "Chưa đạt."}</p>
          <p>Điểm cao nhất của em: {c.best.correct}/{c.best.total}.{!isPass(c) && " Em ôn lại các từ sai rồi làm lại nhé."}</p>
        </>
      )}
      actions={() => <button type="button" className="btn-quest" onClick={start}>Làm đề khác</button>}
    />
  );
}
