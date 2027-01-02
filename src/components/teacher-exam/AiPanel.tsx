"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles } from "lucide-react";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { MarkedText } from "@/components/ui/MarkedText";
import { newUploadId } from "@/lib/chunked-upload";
import { apiFetch } from "@/lib/client-api";
import { answerText, hasAnswer, locate, matrixOf, teacherAnswer } from "@/lib/teacher-exam/ai/apply";
import { DIFFICULTY_VI, ISSUE_VI, isCopied, TASK_VI, type AiOptions, type AiTask, type Scope } from "@/lib/teacher-exam/ai/model";
import { fmtUsd } from "@/lib/teacher-exam/ai/plan";
import { allQuestions, isChoice, LETTERS, type ExamContent } from "@/lib/teacher-exam/model";
import { errorText } from "@/lib/teacher-exam/upload-client";
import type { Ai, Item } from "./useAi";

const TOOLS: { task: AiTask; note: string }[] = [
  { task: "CHECK", note: "Tìm đáp án có thể sai, câu mơ hồ, câu có nhiều đáp án đúng; phân loại độ khó, chủ điểm." },
  { task: "ANSWER", note: "Gợi ý đáp án cho những câu chưa có." },
  { task: "EXPLAIN", note: "Viết lời giải cho những câu đã có đáp án mà chưa có lời giải." },
  { task: "FILL", note: "Làm cả đáp án, lời giải, bài mẫu, tiêu chí chấm cho mọi câu còn thiếu." },
];

export function AiPanel({ ai, examId, content, canRead, onOpen }: { ai: Ai; examId: string; content: ExamContent; /** có bản gốc để AI đọc */ canRead: boolean; onOpen: (id: string) => void }) {
  const box = useRef<HTMLElement>(null);
  const qs = allQuestions(content);
  const copied = qs.filter(isCopied).length;
  const working = ai.busy || Boolean(ai.run?.working);
  const watch = ai.ask || ai.note || ai.err;
  useEffect(() => {
    if (watch) box.current?.scrollIntoView({ block: "nearest" });
  }, [watch]);
  if (!ai.info && !ai.down) return null;
  return (
    <section ref={box} className="card flex scroll-mt-4 flex-col gap-4 p-4 sm:p-5" aria-labelledby="ai-h" data-testid="ai-panel">
      <div>
        <h2 id="ai-h" className="flex items-center gap-2 font-headline text-xl font-bold"><Sparkles className="h-5 w-5 text-hoi-press" aria-hidden /> AI hỗ trợ soạn đề</h2>
        {ai.info?.ready ? (
          <p className="mt-1 text-sm text-ink-muted">AI chỉ đưa ra gợi ý và có thể sai. Đề chỉ thay đổi khi thầy cô bấm dùng gợi ý. Tháng này thầy cô đã dùng {fmtUsd(ai.info.budget.mine)} trên {fmtUsd(ai.info.budget.myLimit)}.</p>
        ) : (
          <p className="mt-1" data-testid="ai-off">{ai.down ? "Chưa tải được phần AI." : "AI chưa được bật trên website này."} Thầy cô vẫn soạn, sửa và giao đề như thường.</p>
        )}
      </div>
      {ai.info?.ready && !ai.ask && !ai.run?.working && (
        // Đã có gợi ý chờ duyệt thì thu gọn các nút, để thấy gợi ý ngay
        <details key={String(ai.view.items.length > 0)} open={!ai.view.items.length}>
          <summary className="min-h-11 cursor-pointer py-2 font-bold text-aurora-blue" data-testid="ai-tools">Việc thầy cô có thể nhờ AI</summary>
          <ul className="grid gap-2 sm:grid-cols-2">
            {copied > 0 && <Tool main label="AI soạn câu mới" note={`Còn ${copied} câu nguyên văn đề tham khảo.`} disabled={working} onClick={() => void ai.start("SIMILAR")} testId="ai-SIMILAR" />}
            {qs.length > 0 && TOOLS.map((t) => <Tool key={t.task} label={TASK_VI[t.task]} note={t.note} disabled={working} onClick={() => void ai.start(t.task)} testId={`ai-${t.task}`} />)}
            {canRead && <Tool main={!qs.length} label={TASK_VI.STRUCT} note="Dùng khi hệ thống tách câu sai hoặc thiếu nhiều. AI đọc lại bản gốc." disabled={working} onClick={() => void ai.start("STRUCT")} testId="ai-STRUCT" />}
            {qs.length > 0 && !copied && <li><SimilarButton examId={examId} disabled={working} /></li>}
          </ul>
        </details>
      )}
      {ai.busy && <p role="status" className="flex items-center gap-2 font-bold"><Loader2 className="h-5 w-5 motion-safe:animate-spin" aria-hidden /> Đang tính số câu và chi phí…</p>}
      {ai.err && <p role="alert" className="rounded-2xl bg-error-container p-3 font-bold text-on-error-container">{ai.err}</p>}
      {ai.note && <p role="status" className="rounded-2xl bg-info-container p-3 text-on-info-container" data-testid="ai-note">{ai.note}</p>}
      {ai.ask && <PlanBox key={`${ai.ask.task}${JSON.stringify(ai.ask.scope)}`} ai={ai} />}
      {ai.run && <Progress ai={ai} />}
      {ai.struct && (
        <div className="flex flex-col gap-3 rounded-2xl bg-info-container p-4 text-on-info-container" data-testid="ai-struct">
          <p><strong>AI nhận diện được {ai.struct.questions} câu trong {ai.struct.groups} phần.</strong> Nếu dùng, kết quả này thay toàn bộ câu hỏi đang có; hình và bài nghe đã gắn cần gắn lại. Thầy cô bấm “Hoàn tác” để quay lại.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={ai.acceptStruct} data-testid="ai-struct-use">Dùng kết quả này</button>
            <button type="button" className="btn-ghost" onClick={ai.rejectStruct}>Bỏ qua</button>
          </div>
        </div>
      )}
      <Results ai={ai} content={content} onOpen={onOpen} />
    </section>
  );
}

function Tool({ label, note, disabled, onClick, testId, main }: { label: string; note: string; disabled: boolean; onClick: () => void; testId: string; main?: boolean }) {
  return (
    <li>
      <button type="button" disabled={disabled} onClick={onClick} data-testid={testId} className={`flex h-full min-h-16 w-full flex-col items-start rounded-2xl border px-4 py-3 text-left disabled:opacity-60 ${main ? "border-cham bg-cham text-white" : "border-slate-300 bg-white hover:bg-nen"}`}>
        <span className="font-bold">{label}</span>
        <span className={`text-sm ${main ? "text-white" : "text-ink-muted"}`}>{note}</span>
      </button>
    </li>
  );
}

function SimilarButton({ examId, disabled }: { examId: string; disabled: boolean }) {
  const router = useRouter();
  const key = useRef<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setErr(null);
    setBusy(true);
    try {
      key.current ??= newUploadId();
      const r = await apiFetch<{ id: string }>(`/api/v1/teacher/exams/${examId}/ai/similar`, { method: "POST", json: { clientKey: key.current } });
      router.push(`/teacher/exams/${r.id}?buoc=2`);
    } catch (e) {
      setErr(errorText(e));
      setBusy(false);
    }
  };
  if (!asking) return <ul className="h-full"><Tool label="AI tạo đề tương tự" note="Lập đề mới cùng số câu, dạng câu, điểm; AI soạn nội dung mới." disabled={disabled} onClick={() => setAsking(true)} testId="ai-similar" /></ul>;
  return (
    <div className="flex h-full flex-col gap-2 rounded-2xl border border-slate-300 bg-nen p-4">
      <p>Hệ thống lập một bản nháp mới, giữ khung của đề này, không mang theo hình và bài nghe. Ở bản nháp đó, AI soạn từng phần để thầy cô duyệt. Đề này không thay đổi.</p>
      {err && <p role="alert" className="font-bold text-error">{err}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-primary" disabled={busy} onClick={() => void go()} data-testid="ai-similar-go">{busy ? "Đang lập bản nháp…" : "Lập bản nháp"}</button>
        <button type="button" className="btn-ghost" disabled={busy} onClick={() => setAsking(false)}>Hủy</button>
      </div>
    </div>
  );
}

function PlanBox({ ai }: { ai: Ai }) {
  const { task, scope, plan } = ai.ask!;
  const [level, setLevel] = useState<AiOptions["level"]>("SAME");
  const [topic, setTopic] = useState("");
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => head.current?.focus({ preventScroll: true }), []);
  const paid = plan.chunks.length > 0;
  const tooMuch = paid && plan.cost > plan.budget.left;
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-300 bg-nen p-4" data-testid="ai-plan">
      <h3 ref={head} tabIndex={-1} className="font-headline text-lg font-bold outline-none">{TASK_VI[task]}</h3>
      <ul className="list-disc space-y-1 pl-5">
        {paid && <li data-testid="ai-cost">{task === "STRUCT" ? "AI đọc toàn bộ bản gốc" : `AI sẽ xử lý ${plan.questions} câu`}, chia {plan.chunks.length} lượt. Chi phí dự kiến khoảng <strong>{fmtUsd(plan.cost)}</strong>.</li>}
        {plan.cached.length > 0 && <li>{task === "STRUCT" ? `${plan.cached.length} đoạn` : task === "SIMILAR" ? `${plan.cached.length} cụm câu` : `${plan.cached.length} câu`} đã có kết quả từ trước, mở lại không tốn tiền.</li>}
        {scope && plan.cached.length > 0 && <li>Muốn AI làm lại thì bấm “Bỏ qua” ở gợi ý cũ rồi nhờ lại.</li>}
        {plan.unable.length > 0 && <li>AI không đọc được câu {plan.unable.slice(0, 15).join(", ")}{plan.unable.length > 15 ? "…" : ""} (có hình, bài nghe chưa có lời, câu trống hoặc phần quá dài).</li>}
        {paid && <li>Nội dung câu hỏi được gửi tới dịch vụ AI Anthropic. Tên đề, file gốc, tên và bài làm của học sinh không gửi. Nếu trong câu hỏi có tên thật hay thông tin riêng của học sinh, thầy cô hãy xóa trước.</li>}
      </ul>
      {task === "SIMILAR" && paid && (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1"><span className="label">Độ khó so với đề tham khảo</span>
            <select className="field" value={level} onChange={(e) => setLevel(e.target.value as AiOptions["level"])}><option value="SAME">Giữ nguyên</option><option value="EASIER">Dễ hơn một chút</option><option value="HARDER">Khó hơn một chút</option></select>
          </label>
          <label className="flex flex-col gap-1"><span className="label">Chủ đề mong muốn (không bắt buộc)</span>
            <input className="field" maxLength={200} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Ví dụ: du lịch, môi trường" />
          </label>
        </div>
      )}
      {scope && task === "SIMILAR" && <p className="text-sm">Câu mới chỉ thay câu cũ khi thầy cô bấm dùng.</p>}
      {tooMuch && <p className="rounded-xl bg-warning-container p-3 text-on-warning-container">Phần AI còn lại của tháng này là {fmtUsd(plan.budget.left)}, có thể không đủ làm hết. AI sẽ dừng khi hết mức, phần đã làm vẫn giữ.</p>}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-quest" onClick={() => ai.confirm({ level, topic })} data-testid="ai-go">{paid ? "Bắt đầu" : "Xem kết quả"}</button>
        <button type="button" className="btn-ghost" onClick={ai.cancel}>Hủy</button>
      </div>
    </div>
  );
}

function Progress({ ai }: { ai: Ai }) {
  const r = ai.run!;
  const left = r.failed.length;
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-slate-300 bg-nen p-4" data-testid="ai-run" data-working={r.working}>
      <p role="status" className="font-bold">
        {r.working ? `${TASK_VI[r.ask.task]}: xong ${r.done} trên ${r.total} lượt${r.stopping ? ", đang dừng…" : "…"}` : left ? `${TASK_VI[r.ask.task]}: xong ${r.done} trên ${r.total} lượt, còn ${left} lượt chưa làm được.` : r.skipped ? `${TASK_VI[r.ask.task]}: xong ${r.done} trên ${r.total} lượt.` : `${TASK_VI[r.ask.task]}: đã xong.`}
      </p>
      <progress className="h-3 w-full" value={r.done} max={r.total} aria-label="Tiến độ AI" />
      {r.working && <p className="text-sm">Mỗi lượt có thể mất một đến vài phút. Thầy cô vẫn sửa đề được trong lúc chờ. Nếu đóng trang, phần đã xong vẫn được giữ.</p>}
      {r.error && <p role="alert" className="rounded-xl bg-warning-container p-3 text-on-warning-container" data-testid="ai-error">{r.error}</p>}
      {!r.working && r.skipped > 0 && <p className="text-sm">{r.skipped} lượt quá dài nên AI không làm được{r.ask.task === "STRUCT" ? ", vì vậy chưa nhận diện được cả đề. Hãy tách đề thành file nhỏ hơn." : ". Hãy tách phần đó thành các phần ngắn hơn rồi nhờ lại."}</p>}
      {!r.working && r.missed > 0 && <p className="text-sm">AI chưa trả lời {r.missed} câu. Bấm lại nút AI để hỏi riêng các câu đó.</p>}
      <div className="flex flex-wrap gap-2">
        {r.working ? <button type="button" className="btn-ghost" disabled={r.stopping} onClick={ai.halt}>Dừng lại</button> : (
          <>
            {left > 0 && <button type="button" className="btn-primary" onClick={ai.retry} data-testid="ai-retry">Làm tiếp phần còn lại</button>}
            <button type="button" className="btn-ghost" onClick={ai.closeRun}>Đóng</button>
          </>
        )}
      </div>
    </div>
  );
}

const PAGE = 8;
function Results({ ai, content, onOpen }: { ai: Ai; content: ExamContent; onOpen: (id: string) => void }) {
  const [max, setMax] = useState(PAGE);
  const { items, safe, agreed, stale } = ai.view;
  const matrix = matrixOf(content, ai.list);
  const conflicts = items.filter((i) => i.v === "CONFLICT").length;
  return (
    <>
      {matrix.total > 0 && (
        <div className="flex flex-col gap-1 text-sm">
          <p className="text-base font-bold" data-testid="ai-check-sum">AI đã soát {matrix.total} câu: {agreed} câu khớp đáp án của thầy cô{conflicts ? `, ${conflicts} câu khác đáp án` : ""}.</p>
          <details>
            <summary className="min-h-11 cursor-pointer py-2 font-bold text-aurora-blue">Độ khó và chủ điểm</summary>
            <p>{matrix.levels.map(([d, n]) => `${DIFFICULTY_VI[d]}: ${n} câu`).join(" • ")}</p>
            <ul className="mt-1 columns-1 gap-6 sm:columns-2">{matrix.topics.map(([t, n]) => <li key={t}>{t}: {n} câu</li>)}</ul>
          </details>
        </div>
      )}
      {stale > 0 && <p className="text-sm text-ink-muted">{stale} gợi ý không còn hiện vì câu đã được sửa sau khi AI trả lời.</p>}
      {items.length > 0 && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-headline text-lg font-bold" data-testid="ai-count">{items.length} gợi ý chờ thầy cô quyết định</h3>
            {safe.length > 1 && <ConfirmAction question={`Dùng ${safe.length} gợi ý bổ sung phần còn thiếu? Các câu AI nghĩ khác thầy cô không nằm trong số này.`} confirmLabel="Dùng tất cả" className="btn-ghost" onConfirm={() => ai.acceptAll()} testId="ai-accept-all">Dùng {safe.length} gợi ý bổ sung</ConfirmAction>}
          </div>
          <ol className="flex flex-col gap-3">{items.slice(0, max).map((i) => <SuggestionCard key={`${i.s.kind}${i.s.id}`} item={i} ai={ai} content={content} onOpen={onOpen} />)}</ol>
          {items.length > max && <button type="button" className="btn-ghost self-start" onClick={() => setMax(max + 20)}>Xem thêm {Math.min(20, items.length - max)} gợi ý</button>}
        </div>
      )}
    </>
  );
}

function SuggestionCard({ item: { s, v }, ai, content, onOpen }: { item: Item; ai: Ai; content: ExamContent; onOpen: (id: string) => void }) {
  const at = locate(content, s.target);
  if (!at || s.kind === "STRUCT") return null;
  const { q } = at;
  const wrap = `rounded-2xl border p-4 ${v === "OFFER" ? "border-slate-300 bg-white" : "border-warning bg-warning-container/40"}`;
  const buttons = (use: string | null, skip: string) => (
    <div className="mt-3 flex flex-wrap gap-2">
      {use && <button type="button" className="btn-primary" onClick={() => ai.accept(s)} data-testid="ai-use">{use}</button>}
      <button type="button" className="btn-ghost" onClick={() => ai.reject(s)} data-testid="ai-skip">{skip}</button>
      <button type="button" className="btn-ghost" onClick={() => onOpen(q.id)} aria-label={`Mở câu ${q.number} để sửa`}>Mở câu để sửa</button>
    </div>
  );
  const head = (title: string) => (
    <>
      <p className="font-bold">{title}</p>
      {(q.prompt || q.options.length > 0) && s.kind !== "NEW" && <p className="de-thi mt-1 line-clamp-4 whitespace-pre-line break-words text-sm"><MarkedText text={q.prompt || q.options.map((o, i) => `${LETTERS[i]}. ${o}`).join("   ")} /></p>}
    </>
  );
  const no = q.number || "chưa đánh số";

  if (s.kind === "NEW") {
    const p = s.payload;
    const old = new Map(at.g.questions.map((x) => [x.id, x]));
    return (
      <li className={wrap} data-testid="ai-item" data-verdict={v}>
        {head(p.questions.length > 1 ? `Nội dung mới cho ${at.g.title || "phần này"}, ${p.questions.length} câu` : `Câu mới thay câu ${no}`)}
        {p.similar.length > 0 && (
          <div className="mt-2 rounded-xl bg-warning-container p-3 text-on-warning-container" data-testid="ai-similar-warn">
            <p className="font-bold">Có chỗ giống nội dung đã có, nên sửa hoặc soạn lại:</p>
            <ul className="list-disc pl-5">{p.similar.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        )}
        <div className="de-thi mt-2 flex max-h-[32rem] flex-col gap-3 overflow-auto rounded-xl bg-surface-low p-3 text-sm" tabIndex={0} role="region" aria-label="Nội dung AI soạn">
          {p.instructions && <p className="whitespace-pre-line italic">{p.instructions}</p>}
          {p.passage && <p className="whitespace-pre-line break-words"><MarkedText text={p.passage} /></p>}
          {p.transcript && <div><p className="font-bold">Lời bài nghe mới</p><p className="whitespace-pre-line break-words">{p.transcript}</p></div>}
          {p.questions.map((n) => {
            const o = old.get(n.id);
            return (
              <div key={n.id}>
                <p className="whitespace-pre-line break-words"><strong>{o?.number || "?"}.</strong> <MarkedText text={n.prompt} /></p>
                {n.options.length > 0 && <ul className="grid gap-x-4 sm:grid-cols-2">{n.options.map((x, i) => <li key={i} className={`break-words ${n.correct.includes(i) ? "font-bold text-on-success-container" : ""}`}>{LETTERS[i]}. <MarkedText text={x} />{n.correct.includes(i) && <span className="sr-only"> (đáp án đúng)</span>}</li>)}</ul>}
                {n.accepted.length > 0 && <p><strong>Đáp án:</strong> {n.accepted.join(" / ")}</p>}
                {n.notes.map((x) => <p key={x} className="text-error">{x}</p>)}
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-sm text-ink-muted">Hệ thống so chữ của câu hỏi với đề tham khảo, các đề của thầy cô và kho EduLingua; bài đọc, lời bài nghe chỉ so với đề tham khảo. AI không bảo đảm nội dung này không giống tài liệu khác, thầy cô hãy đọc lại trước khi dùng.{p.transcript ? " Phần nghe mới chưa có file nghe, thầy cô cần thu hoặc thêm file." : ""}</p>
        {buttons("Dùng nội dung này", "Bỏ qua")}
      </li>
    );
  }
  if (s.kind === "OPEN")
    return (
      <li className={wrap} data-testid="ai-item" data-verdict={v}>
        {head(`Câu ${no}: gợi ý dạy và chấm`)}
        <More label="Bài mẫu" text={s.payload.sample} /><More label="Tiêu chí chấm" text={s.payload.rubric} /><More label="Gợi ý làm bài" text={s.payload.guide} />
        {(q.sample || q.rubric || q.explanation) && <p className="mt-2 text-sm text-on-warning-container">Câu này đã có bài mẫu, tiêu chí chấm hoặc lời giải. Nếu dùng, nội dung mới sẽ thay nội dung đang có.</p>}
        {buttons("Dùng nội dung này", "Bỏ qua")}
      </li>
    );
  const own = teacherAnswer(q);
  const his = hasAnswer(q, s.payload) ? answerText(q, s.payload) : null;
  const letter = (t: string | null, c: readonly number[]) => (isChoice(q.type) && c.length ? c.map((i) => LETTERS[i]).join(", ") : t);
  if (v === "CONFLICT")
    return (
      <li className={wrap} data-testid="ai-item" data-verdict={v}>
        {head(`Cần kiểm tra lại câu ${no}.`)}
        <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
          <dt>Đáp án giáo viên:</dt><dd className="break-words font-bold">{letter(own, q.correct)}</dd>
          <dt>Đáp án AI đề xuất:</dt><dd className="break-words font-bold">{letter(his, s.payload.correct) ?? "chưa chọn được"}{his && !s.payload.confident ? " (AI không chắc)" : ""}</dd>
          <dt>Lý do:</dt><dd className="break-words">{s.payload.reason || "AI không nêu lý do."}</dd>
        </dl>
        {s.payload.issue !== "NONE" && <p className="mt-1">{ISSUE_VI[s.payload.issue]} {s.payload.issueNote}</p>}
        {!isChoice(q.type) && <p className="mt-1 text-sm">Câu điền chữ có thể có nhiều cách viết đúng. Muốn nhận cả hai cách, thầy cô mở câu và thêm đáp án.</p>}
        {s.kind === "EXPLAIN" && <More label="Lời giải theo đáp án AI" text={s.payload.text} />}
        {s.kind === "EXPLAIN" && his && q.explanation && <p className="mt-2 text-sm text-on-warning-container">Câu này đã có lời giải. Nếu đổi, lời giải mới sẽ thay lời giải đang có.</p>}
        {buttons(his ? (s.kind === "EXPLAIN" ? "Đổi sang đáp án và lời giải của AI" : "Đổi sang đáp án AI") : null, "Giữ đáp án của tôi")}
      </li>
    );
  if (s.kind === "SOLVE")
    return (
      <li className={wrap} data-testid="ai-item" data-verdict={v}>
        {head(v === "DOUBT" ? `Câu ${no} có thể có vấn đề.` : `Câu ${no}: gợi ý đáp án`)}
        {s.payload.issue !== "NONE" && <p className="mt-1">{ISSUE_VI[s.payload.issue]} {s.payload.issueNote}</p>}
        {his && q.correct.length === 0 && !q.accepted.some(Boolean) && <p className="mt-1 break-words">Đáp án AI đề xuất: <strong>{his}</strong>{s.payload.confident ? "" : " (AI không chắc)"}</p>}
        {s.payload.reason && <p className="mt-1 break-words text-sm">Lý do: {s.payload.reason}</p>}
        {buttons(his && !q.correct.length && !q.accepted.some(Boolean) ? "Dùng đáp án này" : null, v === "DOUBT" ? "Đã xem, câu này được" : "Bỏ qua")}
      </li>
    );
  return (
    <li className={wrap} data-testid="ai-item" data-verdict={v}>
      {head(v === "DOUBT" ? `Câu ${no} có thể có vấn đề.` : `Câu ${no}: lời giải${own || !his ? "" : " và đáp án"}`)}
      {s.payload.issue !== "NONE" && <p className="mt-1">{ISSUE_VI[s.payload.issue]} {s.payload.issueNote}</p>}
      {!own && <p className="mt-1 break-words">{his ? <>Đáp án AI đề xuất: <strong>{his}</strong>{s.payload.confident ? "" : " (AI không chắc)"}</> : "AI chưa chọn được đáp án cho câu này."}</p>}
      <More label="Lời giải" text={s.payload.text} open />
      {s.payload.translation && <p className="mt-1 text-sm"><strong>Dịch nghĩa:</strong> {s.payload.translation}</p>}
      {q.explanation && <p className="mt-2 text-sm text-on-warning-container">Câu này đã có lời giải. Nếu dùng, lời giải mới sẽ thay lời giải đang có.</p>}
      {buttons(own || !his ? "Dùng lời giải này" : "Dùng đáp án và lời giải", "Bỏ qua")}
    </li>
  );
}
function More({ label, text, open }: { label: string; text: string; open?: boolean }) {
  if (!text) return null;
  return (
    <details open={open} className="mt-1">
      <summary className="min-h-11 cursor-pointer py-2 font-bold">{label}</summary>
      <p className="whitespace-pre-line break-words text-sm"><MarkedText text={text} /></p>
    </details>
  );
}
export type AskAi = (task: AiTask, scope: Scope) => void;
