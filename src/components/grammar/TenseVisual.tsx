import { Fragment } from "react";
import type { GrammarVisual, TileKind, TimeLane } from "@/lib/grammar";
import { markedParts, textLang } from "@/lib/grammar";

const TILE: Record<TileKind, string> = {
  s: "bg-cham text-white",
  x: "bg-lua text-cham",
  n: "bg-error text-white",
  v: "bg-ngoc-dam text-white",
  a: "bg-thocam text-white",
  w: "border-2 border-cham bg-white text-cham",
  o: "border-2 border-dashed border-outline bg-white text-ink",
  q: "text-ink",
};
const LEGEND: [TileKind, string][] = [["s", "Chủ ngữ (S)"], ["x", "be / trợ động từ"], ["n", "not"], ["v", "Động từ (V)"], ["a", "Trạng từ"], ["w", "Từ để hỏi"], ["o", "Phần còn lại"]];
const SIGN: Record<string, string> = { "+": "Khẳng định", "-": "Phủ định", "?": "Câu hỏi", Wh: "Câu hỏi có từ để hỏi" };
const h3 = "font-headline font-semibold";

/** Giữ V-ing, -sh... không bị ngắt đôi ở dấu gạch nối khi xuống dòng. */
function Unbroken({ text }: { text: string }) {
  return text.split(" ").map((w, i) => <Fragment key={i}>{i > 0 && " "}{w.includes("-") ? <span className="whitespace-nowrap">{w}</span> : w}</Fragment>);
}

/** Ghi chú tiếng Việt có xen tiếng Anh (*...*): phần tiếng Anh in đậm và gắn lang="en" để máy đọc đúng giọng. */
function Mixed({ text }: { text: string }) {
  return markedParts(text).map(([x, en], i) => (en ? <strong key={i} lang="en">{x}</strong> : <Fragment key={i}>{x}</Fragment>));
}

function Lane({ lane, y }: { lane: TimeLane; y: number }) {
  const ngoc = "var(--color-ngoc-dam)";
  return (
    <g>
      <line x1="10" x2="350" y1={y} y2={y} stroke="var(--color-outline-variant)" strokeWidth="2" />
      {lane.shape === "repeat" && [30, 75, 120, 160, 200, 240, 285, 330].map((x) => <circle key={x} cx={x} cy={y} r="8" fill={ngoc} />)}
      {lane.shape === "span" && <rect x="125" y={y - 9} width="110" height="18" rx="9" fill={ngoc} />}
      {(lane.shape === "pastspan" || lane.shape === "interrupt") && <rect x="35" y={y - 9} width="105" height="18" rx="9" fill={ngoc} />}
      {lane.shape === "interrupt" && <circle cx="100" cy={y} r="12" fill="var(--color-lua)" stroke="var(--color-cham)" strokeWidth="3" />}
      {lane.shape === "untilnow" && <rect x="50" y={y - 9} width="130" height="18" rx="9" fill={ngoc} />}
      {lane.shape === "sometime" && [45, 90, 135].map((x) => <circle key={x} cx={x} cy={y} r="8" fill="white" stroke={ngoc} strokeWidth="4" />)}
      {lane.shape === "result" && <><path d={`M85 ${y}H172M164 ${y - 7}l9 7l-9 7`} fill="none" stroke={ngoc} strokeWidth="4" /><circle cx="85" cy={y} r="10" fill={ngoc} /></>}
      {lane.shape === "past" && <circle cx="85" cy={y} r="10" fill={ngoc} />}
      {lane.shape === "future" && <circle cx="275" cy={y} r="10" fill={ngoc} />}
    </g>
  );
}

function Timeline({ lanes }: { lanes: TimeLane[] }) {
  const bottom = 40 + lanes.length * 48;
  return (
    <>
      <svg viewBox={`0 0 360 ${bottom + 26}`} role="img" aria-label={`Trục thời gian: ${lanes.map((l) => `${l.label}, ${l.note.replaceAll("*", "")}`).join("; ")}`} className="mx-auto w-full max-w-xl font-body">
        <text x="180" y="16" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--color-hoi-press)">Bây giờ</text>
        {lanes.map((l, i) => <Lane key={l.label} lane={l} y={50 + i * 48} />)}
        <line x1="180" x2="180" y1="24" y2={bottom} stroke="var(--color-hoi-press)" strokeWidth="3" strokeDasharray="6 4" />
        <path d={`M10 ${bottom}H344M338 ${bottom - 5}l8 5l-8 5`} fill="none" stroke="var(--color-ink-muted)" strokeWidth="1.5" />
        <text x="10" y={bottom + 20} fontSize="15" fill="var(--color-ink-muted)">Quá khứ</text>
        <text x="350" y={bottom + 20} textAnchor="end" fontSize="15" fill="var(--color-ink-muted)">Tương lai</text>
      </svg>
      <ul className="mt-2 flex flex-col gap-2">
        {lanes.map((l, i) => (
          <li key={l.label}>
            {lanes.length > 1 && <span className="font-bold">Hàng {i + 1}. </span>}<strong>{l.label}</strong>: <Mixed text={l.note} /><br />
            <span lang="en" className="font-semibold text-ngoc-dam">{l.example}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Scale({ levels }: { levels: [string, string, number][] }) {
  return (
    <ul className="flex flex-col gap-2">
      {levels.map(([en, vi, n]) => (
        <li key={en} className="grid grid-cols-[1fr_auto] items-center gap-x-3 sm:grid-cols-[18rem_auto] sm:justify-start">
          <span><strong lang="en">{en}</strong> <span className="text-ink-muted">{vi}</span></span>
          <span className="flex gap-1" aria-hidden>
            {[1, 2, 3, 4, 5].map((i) => <span key={i} className={`h-5 w-5 rounded sm:w-9 ${i <= n ? "bg-ngoc-dam" : "border border-outline bg-white"}`} />)}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Công thức ghép mảnh, biểu đồ và bài giải mẫu của chuyên đề về thì. Mỗi mảnh có chữ riêng, không chỉ phân biệt bằng màu. */
export function TenseVisual({ visual: v }: { visual: GrammarVisual }) {
  const used = new Set(v.groups.flatMap((g) => g.rows.flatMap((r) => r.tiles.map((t) => t.kind))));
  const flips = v.groups.some((g) => g.rows.some((r) => r.sign === "-"));
  // Câu khẳng định không có be hoặc trợ động từ: phải mượn do/does/did
  const borrows = v.groups.some((g) => g.rows.some((r) => r.sign === "+" && r.tiles.every((t) => t.kind !== "x")));
  const forms = v.groups.flatMap((g) => g.rows.flatMap((r) => r.tiles.map((t) => t.text))).join(" ");
  return (
    <div className="flex flex-col gap-4" data-testid="grammar-visual">
      <div className="rounded-3xl border-2 border-lua bg-white p-4 sm:p-5">
        <h3 className={h3}>Công thức cần nhớ</h3>
        {v.key.equations.map((e) => <p key={e} lang={textLang(e)} className="mt-2 font-headline text-xl font-bold text-ngoc-dam sm:text-2xl"><Unbroken text={e} /></p>)}
        <p className="mt-2"><Mixed text={v.key.note} /></p>
      </div>

      <figure className="card p-4 sm:p-5">
        <h3 className={`${h3} mb-3`}>{v.chart.type === "timeline" ? "Biểu đồ thời gian" : "Thang tần suất"}</h3>
        {v.chart.type === "timeline" ? <Timeline lanes={v.chart.lanes} /> : <Scale levels={v.chart.levels} />}
        <figcaption className="mt-3 text-sm text-ink-muted">{v.chart.caption}</figcaption>
      </figure>

      <div className="card p-4 sm:p-5">
        <h3 className={h3}>Ghép câu theo công thức</h3>
        {flips && <p className="mt-1">Phủ định: thêm <strong lang="en">not</strong> sau be hoặc trợ động từ. Câu hỏi: đưa be hoặc trợ động từ lên trước chủ ngữ.{borrows && <> Câu chỉ có động từ thường thì mượn trợ động từ như trong công thức bên dưới.</>}</p>}
        <ul className="mt-3 flex flex-wrap gap-2 text-sm" aria-label="Chú thích màu">
          {LEGEND.filter(([k]) => used.has(k)).map(([k, label]) => <li key={k} className="inline-flex items-center gap-1.5"><span className={`h-4 w-4 rounded ${TILE[k]}`} aria-hidden />{label}</li>)}
        </ul>
        {v.groups.map((g) => (
          <div key={g.title} className="mt-4">
            <h4 className="font-bold text-ngoc-dam">{g.title}</h4>
            <ul className="divide-y divide-ke">
              {g.rows.map((r) => (
                <li key={r.example} className="py-3" data-testid="formula-row">
                  {SIGN[r.sign] && <p className="mb-1.5 text-sm font-bold text-ink-muted">{SIGN[r.sign]}</p>}
                  <p className="flex flex-wrap items-center gap-x-1.5 gap-y-2 font-headline font-semibold">
                    {r.tiles.map((t, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5">
                        {i > 0 && t.kind !== "q" && <span className="text-ink-muted">+</span>}
                        <span className={`rounded-xl ${t.kind === "q" ? "text-xl" : "px-3 py-1.5"} ${TILE[t.kind]}`} lang={"xna".includes(t.kind) || ("ow".includes(t.kind) && /^[A-Za-z ]+$/.test(t.text)) ? "en" : undefined}>{t.text}</span>
                      </span>
                    ))}
                  </p>
                  <p className="mt-2"><span lang="en" className="font-semibold text-ngoc-dam">{r.example}</span>{r.note && <span className="block text-sm text-ink-muted"><Mixed text={r.note} /></span>}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-2 text-sm text-ink-muted">S: chủ ngữ. V: động từ nguyên thể.{forms.includes("V(s/es)") && " V(s/es): V hoặc V-s/es tùy chủ ngữ."}{forms.includes("V-ing") && " V-ing: động từ thêm -ing."}{forms.includes("V2") && " V-ed / V2: động từ ở quá khứ đơn."}{forms.includes("V3") && " V3: quá khứ phân từ, tức cột 3 trong bảng động từ (động từ có quy tắc thêm -ed)."}</p>
      </div>

      {v.cases && (
        <div className="card p-4 sm:p-5">
          <h3 className={h3}>{v.cases.title}</h3>
          <p className="mt-1 text-sm text-ink-muted">Xét lần lượt từ trên xuống, gặp trường hợp đúng thì dừng.</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="font-headline text-xl font-bold">{v.cases.left} =</p>
            <ul className="flex-1 divide-y divide-ke rounded-l-2xl border-l-4 border-ngoc pl-4">
              {v.cases.rows.map((c) => (
                <li key={c.result} className="grid grid-cols-1 gap-x-4 py-2 sm:grid-cols-2">
                  <span><strong className="cau-truc">{c.result}</strong><br /><Unbroken text={c.when} /></span>
                  <span lang="en" className="font-semibold text-ngoc-dam sm:self-center">{c.example}</span>
                </li>
              ))}
            </ul>
          </div>
          {v.cases.note && <p className="mt-3"><Mixed text={v.cases.note} /></p>}
        </div>
      )}

      <div className="card p-4 sm:p-5">
        <h3 className={h3}>Bài giải mẫu</h3>
        <p className="mt-1"><strong>Đề:</strong> <span lang={textLang(v.solved.problem)}>{v.solved.problem}</span></p>
        <ol className="mt-3 flex flex-col gap-3">
          {v.solved.steps.map((s, i) => (
            <li key={s.ask} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cham font-bold text-white" aria-hidden>{i + 1}</span>
              <span><strong>{s.ask}</strong><br /><Mixed text={s.do} /></span>
            </li>
          ))}
        </ol>
        <p className="mt-3 rounded-2xl bg-success-container px-4 py-2.5 text-on-success-container"><strong>Đáp án:</strong> <span lang="en" className="font-semibold">{v.solved.answer}</span></p>
      </div>
    </div>
  );
}
