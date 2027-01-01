import { useId } from "react";
import { lipPaths, mouthFor, tonguePath, type MouthShape } from "@/lib/mouth";

const SKIN = "#f6cfb4", LIP = "#e58f95", TONGUE = "#c94f60", DARK = "#3a1420", TOOTH = "#b8bec8";

function Front({ m, label }: { m: MouthShape; label: string }) {
  const id = useId();
  const p = lipPaths(m);
  return (
    <svg viewBox="0 0 200 142" role="img" aria-label={label} className="block h-auto w-full">
      <path d={p.outer} fill={LIP} />
      {m.open === 0 ? (
        <path d="M48 64Q74 61 100 65Q126 61 152 64" fill="none" stroke={DARK} strokeWidth={2.5} strokeLinecap="round" />
      ) : (
        <>
          <clipPath id={id}><path d={p.inner} /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect width={200} height={142} fill={DARK} />
            {!m.tongueOut && <ellipse cx={100} cy={p.bottom + 2} rx={38} ry={6 + m.open * 0.3} fill={TONGUE} />}
            {(m.round ?? 0) < 0.6 && <path d={`M40 0H160V${p.top + 9}Q100 ${p.top + 17} 40 ${p.top + 9}Z`} fill="#fff" />}
            {(m.round ?? 0) < 0.6 && <path d={`M100 0V${p.top + 13}M84 0V${p.top + 13}M116 0V${p.top + 13}M69 0V${p.top + 12}M131 0V${p.top + 12}`} stroke="#d5d9df" strokeWidth={1.2} />}
          </g>
          {m.tongueOut && <ellipse cx={100} cy={p.bottom - 3} rx={27} ry={8} fill={TONGUE} />}
          {m.lips === "teeth" && <path d={`M76 ${p.top + 4}h48v9q-24 6-48 0Z M92 ${p.top + 4}v11M108 ${p.top + 4}v11`} fill="#fff" stroke={TOOTH} />}
        </>
      )}
    </svg>
  );
}

function Side({ m, to, label }: { m: MouthShape; to?: MouthShape; label: string }) {
  const id = useId();
  const push = (m.round ?? 0) * 7;
  return (
    <svg viewBox="0 0 240 232" role="img" aria-label={label} className="block h-auto w-full">
      <clipPath id={id}><rect width={240} height={232} rx={18} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width={240} height={232} fill="#fff" />
        <path d="M128 236L136 196L192 196L192 236Z" fill={SKIN} />
        <path d="M84 4C74 22 76 34 72 44C66 58 50 72 45 82C43 90 52 93 62 94C58 102 52 108 53 114C55 121 66 121 74 117L82 112C86 96 108 84 134 85C150 85 162 90 170 96L192 78L206 74L206 236L244 236L244-4L86-4Z" fill={SKIN} />
        {/* Đường mũi; vòm mềm nâng lên bịt đường mũi, hạ xuống khi đọc âm mũi */}
        <path d="M54 88C84 70 140 64 198 84" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" />
        <path d={m.nasal ? "M166 92C176 98 182 106 184 120" : "M166 92C178 92 190 90 206 92"} fill="none" stroke={SKIN} strokeWidth={13} strokeLinecap="round" />
        <path d={`M82 112C86 96 108 84 134 85C148 85 158 88 166 93${m.nasal ? "C176 99 181 107 183 120" : "C178 98 192 97 205 98"}`} fill="none" stroke="#c9606c" strokeWidth={5} strokeLinecap="round" />
        <path d="M72 112h9l-2 17q-3 4-6 0Z" fill="#fff" stroke={TOOTH} />
        <ellipse cx={56 - push} cy={114} rx={9 + push / 2} ry={7} fill={LIP} />
        <g transform={`rotate(${-m.jaw} 196 104)`}>
          <path d="M58 132C52 138 54 148 62 151C56 158 56 166 62 176C70 188 90 192 110 194L140 206L192 206C188 194 184 176 170 168C140 160 100 160 84 150L80 134C74 128 64 127 58 132Z" fill={SKIN} />
          <path d="M73 148l2-16q4-4 7 0l1 16Z" fill="#fff" stroke={TOOTH} />
          {m.lips === "teeth" ? <ellipse cx={70} cy={134} rx={12} ry={7} fill={LIP} /> : <ellipse cx={60 - push} cy={138} rx={9 + push / 2} ry={8} fill={LIP} />}
        </g>
        <path d={tonguePath(m)} fill={TONGUE} />
        {to && <path d={tonguePath(to)} fill="none" stroke="#1b2a4a" strokeWidth={2.5} strokeDasharray="6 5" />}
        {m.air && <path d={m.nasal ? "M44 96L18 108m2-11l-3 11l11 3" : "M42 127H14m8-7l-8 7l8 7"} fill="none" stroke="#1b2a4a" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
        {m.voiced && <path d="M194 216q4-8 8 0t8 0t8 0t8 0" fill="none" stroke="#1b2a4a" strokeWidth={3} strokeLinecap="round" />}
      </g>
    </svg>
  );
}

/** Hình môi nhìn từ phía trước và lưỡi nhìn nghiêng của một âm. Nguyên âm đôi: hai hình môi, lưỡi kết thúc ở nét đứt. */
export function MouthDiagram({ symbol }: { symbol: string }) {
  const m = mouthFor(symbol);
  if (!m) return null;
  return (
    <div className="grid w-full grid-cols-2 items-center gap-2" data-testid="mouth">
      <div className="flex min-w-0 flex-col items-center">
        <Front m={m.from} label={`Môi nhìn từ phía trước ${m.to ? "lúc bắt đầu" : "khi"} đọc /${symbol}/`} />
        {m.to && (
          <>
            <svg viewBox="0 0 20 16" className="h-4 w-5" aria-hidden><path d="M10 1v12m-6-5l6 6l6-6" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
            <Front m={m.to} label={`Môi lúc kết thúc /${symbol}/`} />
          </>
        )}
      </div>
      <Side m={m.from} to={m.to} label={`Lưỡi và hàm nhìn nghiêng khi đọc /${symbol}/${m.to ? ", nét đứt là vị trí kết thúc" : ""}${m.from.air ? `, hơi đi ra ${m.from.nasal ? "mũi" : "miệng"}${m.from.voiced ? ", cổ họng rung" : ""}` : ""}`} />
    </div>
  );
}
