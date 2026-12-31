import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireRole } from "@/server/auth/current";
import { vocabTopic } from "@/server/services/vocab-topics.service";
import { BackLink } from "@/components/ui/BackLink";
import { PrintButton } from "@/components/vocab-topics/PrintButton";
import { WordPicture } from "@/components/vocab-topics/WordPicture";

export const metadata: Metadata = { title: "Phiếu từ vựng" };

/** Phiếu giấy: hai cột đầu để học, che từng cột rồi viết vào cột trống. */
export default async function VocabSheet({ params }: { params: Promise<{ grade: string; slug: string }> }) {
  const { grade: g, slug } = await params;
  await requireRole(["STUDENT"], `/student/vocab/${encodeURIComponent(g)}/${encodeURIComponent(slug)}/phieu`);
  const topic = vocabTopic(Number(g), slug);
  if (!topic) notFound();
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6 print:max-w-none print:gap-3 print:p-0">
      <div className="flex flex-col items-start gap-3 print:hidden">
        <BackLink href={`/student/vocab/${g}/${slug}`} label={topic.titleVi} />
        <p>Học hai cột bên trái. Che cột Từ, nhìn nghĩa rồi viết từ; sau đó che cột Nghĩa, nhìn từ rồi viết nghĩa. Mỗi nhóm nằm trên một trang giấy A4.</p>
        <PrintButton />
      </div>
      {topic.groups.map((group, i) => (
        <section key={group.title} className="card overflow-x-auto p-4 break-after-page last:break-after-auto print:overflow-visible print:rounded-none print:border-0 print:p-0 print:shadow-none" data-testid="vocab-sheet">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-headline text-lg font-bold">{topic.titleVi}, nhóm {i + 1}: {group.title}</h2>
            <p className="text-sm">Lớp {g}, Unit {topic.unit}. Ngày: ....../......</p>
          </div>
          <table className="w-full min-w-[640px] table-fixed border-collapse text-left print:w-[calc(100%-2px)] print:min-w-0">
            <thead><tr className="bg-[#DDEFEC] font-headline text-sm [print-color-adjust:exact]">{["Từ", "Nghĩa", "Em viết từ", "Em viết nghĩa"].map((h) => <th key={h} scope="col" className="border border-slate-300 px-3 py-2">{h}</th>)}</tr></thead>
            <tbody>
              {group.words.map((w) => (
                <tr key={w.word} className="break-inside-avoid">
                  <td className="border border-slate-300 px-3 py-2"><strong lang="en">{w.word}</strong><span className="block text-xs text-ink-muted">{w.pos}. <span className="ipa">{w.ipa}</span></span></td>
                  <td className="border border-slate-300 px-3 py-2"><span className="flex items-center gap-2">{w.image && <WordPicture image={w.image} size={30} />}<span>{w.meaning}</span></span></td>
                  <td className="border border-slate-300" /><td className="border border-slate-300" />
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="mt-3 hidden list-disc pl-5 text-sm print:block">
            {group.words.map((w) => <li key={w.word}><span lang="en">{w.example.replace(/\*[^*]+\*/, "................")}</span> <span className="text-ink-muted">({w.exampleVi})</span></li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}
