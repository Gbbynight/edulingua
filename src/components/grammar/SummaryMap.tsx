import type { GrammarTopic } from "@/lib/grammar";

/** Sơ đồ tóm tắt đầu chuyên đề: từ một câu hỏi rẽ ra các nhánh. Nhánh nối bằng đường kẻ, đọc được cả khi không thấy màu. */
export function SummaryMap({ map }: { map: GrammarTopic["map"] }) {
  return (
    <figure className="my-2 rounded-3xl bg-cham p-4 text-white sm:p-5" data-testid="grammar-map">
      <figcaption className="inline-block rounded-2xl bg-lua px-4 py-2 font-headline font-bold text-cham">{map.title}</figcaption>
      <ul className="ml-5">
        {map.branches.map((b, i) => (
          <li key={b.when + b.use} className={`relative pl-6 pt-3 before:absolute before:left-0 before:top-0 before:w-0.5 before:bg-lua after:absolute after:left-0 after:top-9 after:h-0.5 after:w-5 after:bg-lua ${i === map.branches.length - 1 ? "before:h-9" : "before:h-full"}`}>
            <div className="grid grid-cols-1 gap-x-4 gap-y-0.5 rounded-2xl bg-cham-2 px-4 py-2.5 md:grid-cols-[1.1fr_1.1fr_1fr] md:items-center">
              <span>{b.when}</span>
              <strong className="text-lua">{b.use}</strong>
              <span lang="en" className="text-[#D3DCEC]">{b.example}</span>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
