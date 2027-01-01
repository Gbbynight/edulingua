import { Check } from "lucide-react";
import { mapCells, sharedPart, type VocabMap } from "@/lib/vocab-maps";
import type { VocabWord } from "@/lib/vocab-topics";
import { WordPicture } from "@/components/vocab-topics/WordPicture";

type Props = { map: VocabMap; selected: string | null; onSelect: (w: VocabWord) => void; /** Các từ đã điền; có giá trị thì từ chưa điền bị che. */ filled?: ReadonlySet<string> };

/** Từ gốc hoặc tên chủ đề ở giữa, các từ cần học quanh nó; họ từ thì tô màu phần chung. Các hàng cao bằng nhau nên đường nối vẽ theo phần trăm, không cần đo. */
export function MindMap({ map, selected, onSelect, filled }: Props) {
  const cells = mapCells(map.words.length);
  return (
    <div className="relative" data-testid="mind-map">
      <svg className="absolute inset-0 h-full w-full text-ngoc" aria-hidden>
        {cells.map(([r, c]) => <line key={`${r}${c}`} x1="50%" y1="50%" x2={`${(c * 2 - 1) * (100 / 6)}%`} y2={`${(r * 2 - 1) * (100 / 6)}%`} stroke="currentColor" strokeWidth={3} strokeLinecap="round" opacity={0.5} />)}
      </svg>
      <ul className="relative grid auto-rows-fr grid-cols-3 gap-x-2.5 gap-y-4 sm:gap-x-8 sm:gap-y-6">
        <li style={{ gridArea: "2 / 2" }}><Node w={map.hub} shared={null} isHub on={selected === map.hub.word} onSelect={onSelect} /></li>
        {map.words.map((w, i) => (
          <li key={w.word} style={{ gridArea: cells[i].join(" / ") }}>
            <Node w={w} shared={map.kind === "family" ? sharedPart(map.hub.word, w.word) : null} on={selected === w.word} done={filled?.has(w.word)} hidden={filled && !filled.has(w.word)} onSelect={onSelect} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Cỡ chữ theo phần dài nhất của từ, để từ dài không bị ngắt giữa chừng trên điện thoại 360px. */
function wordSize(word: string) {
  const longest = Math.max(...word.split(/[ -]/).map((p) => p.length));
  if (longest <= 8) return "text-[15px] sm:text-lg";
  if (longest <= 10) return "text-[13px] sm:text-base";
  return longest <= 12 ? "text-[11.5px] sm:text-base" : "text-[9.5px] sm:text-sm";
}

function Node({ w, shared, isHub, on, done, hidden, onSelect }: { w: VocabWord; shared: ReturnType<typeof sharedPart> | null; isHub?: boolean; on: boolean; done?: boolean; hidden?: boolean; onSelect: (w: VocabWord) => void }) {
  const look = isHub ? "border-ngoc-dam bg-ngoc-dam text-white" : on ? "border-ngoc-dam bg-white" : done ? "border-success bg-success-container" : "border-ke bg-nen hover:border-ngoc";
  return (
    <button type="button" aria-pressed={on} onClick={() => onSelect(w)} data-testid="map-node" data-word={w.word} className={`relative flex h-full min-h-28 w-full flex-col items-center justify-center gap-0.5 rounded-2xl border-2 px-0.5 py-2 text-center leading-snug ${look} ${isHub && on ? "ring-4 ring-lua" : ""}`}>
      {w.image && <WordPicture image={w.image} size={40} />}
      {hidden ? <span className="my-1 block h-5 w-14 border-b-[3px] border-dashed border-ngoc-dam" role="img" aria-label="Từ đang che" /> : <span lang="en" className={`font-headline font-bold ${wordSize(w.word)}`} data-testid="map-word">{shared ? <>{shared[0]}<span className="text-ngoc-dam">{shared[1]}</span>{shared[2]}</> : w.word}</span>}
      <span className={`text-[13px] ${isHub ? "" : "text-ink-muted"}`}>{w.meaning}</span>
      {done && <Check className="absolute right-1 top-1 h-4 w-4 text-success" aria-label="Đã điền" />}
    </button>
  );
}
