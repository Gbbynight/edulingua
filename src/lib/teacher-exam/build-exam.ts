import { BLANK, fold, MARK, Rich, tidy, type Block } from "./blocks";
import { answersFromCopy, inlineMarks, type CopyAnswer } from "./answers-copy";
import { acceptedFrom, choiceOf, CODE_LINE, examCode, inlineAnswer, key, labelOf, numberOf, parseAnswers, pickCode, type AnswerEntry } from "./parse-answers";
import { ERROR_RE, parseExam, type RawExam, type RawGroup, type RawQuestion } from "./parse-exam";
import { examContentSchema, MAX_QUESTIONS, round, type ExamContent, type ExamMeta, type FileRole, type Group, type OriginalDoc, type Passage, type Question } from "./model";
import { roleByName } from "./uploads";

/** Ghép mọi nguồn (đề, đáp án, lời bài nghe, file nghe, hình) thành nội dung đề hoàn chỉnh. */
export type SourceDoc = { name: string; role: FileRole; blocks: Block[]; warnings?: string[]; /** nội dung dán, không có file để đọc lại */ pasted?: boolean; /** mã hình trong file → mã file đã lưu */ images?: Record<string, string> };
export type AudioRef = { id: string; name: string };
export type BuildResult = { content: ExamContent; meta: Partial<ExamMeta>; original: OriginalDoc[]; tests: string[] };

export function buildExam(docs: readonly SourceDoc[], audios: readonly AudioRef[] = [], opts: { test?: number } = {}): BuildResult {
  const notes: string[] = [];
  const examDocs = docs.filter((d) => d.role === "EXAM");
  const keyDocs = docs.filter((d) => d.role === "ANSWER" || d.role === "GUIDE");
  const scriptDocs = docs.filter((d) => d.role === "SCRIPT");
  const groups: Group[] = [];
  const header: string[] = [];
  let tests: string[] = [];
  const scripts: Block[] = scriptDocs.flatMap((d) => d.blocks);
  let base = 0;

  for (const d of examDocs) {
    const raw = parseExam(d.blocks, opts);
    header.push(...raw.header);
    if (raw.tests.length) {
      tests = raw.tests;
      notes.push(d.pasted ? `Phần đã dán chứa ${raw.tests.length} đề. Hệ thống chỉ đọc “${raw.tests[0]}”. Muốn đăng đề khác, hãy dán riêng đề đó.` : `File “${d.name}” chứa ${raw.tests.length} đề. Hệ thống đang đọc “${raw.tests[Math.min(opts.test ?? 0, raw.tests.length - 1)]}”; mỗi lần đăng một đề.`);
    }
    notes.push(...raw.notes, ...(d.warnings ?? []));
    scripts.push(...raw.scriptBlocks);
    const resolved = resolveAnswers(raw, raw.answerBlocks, keyDocs, notes, codeOf(raw, d.name, opts.test ?? 0));
    for (const g of raw.groups) groups.push(toGroup(g, resolved, d.images ?? {}, base));
    base += d.blocks.length;
  }
  for (const d of [...keyDocs, ...scriptDocs]) notes.push(...(d.warnings ?? []).map((w) => `${d.name}: ${w}`));

  markNumbering(groups, notes);
  attachAudio(groups, audios, notes);
  attachScript(groups, scripts, notes);
  const n = groups.reduce((s, g) => s + g.questions.length, 0);
  if (n > MAX_QUESTIONS) {
    notes.unshift(`File có ${n} câu, vượt mức ${MAX_QUESTIONS} câu của một đề. Chỉ giữ ${MAX_QUESTIONS} câu đầu; hãy chia phần còn lại thành đề khác.`);
    let left = MAX_QUESTIONS;
    for (const g of groups) {
      g.questions = g.questions.slice(0, left);
      left -= g.questions.length;
    }
  }
  if (groups.length > MAX_GROUPS) {
    const rest = groups.slice(MAX_GROUPS).reduce((s, g) => s + g.questions.length, 0);
    notes.unshift(`File có ${groups.length} phần, vượt mức ${MAX_GROUPS} phần của một đề. ${rest} câu ở các phần cuối chưa được đưa vào; hãy chia thành nhiều đề.`);
  }
  const meta = detectMeta(header, examDocs[0]?.name ?? "");
  meta.scale ??= guessScale(groups) ?? (meta.kind === "HSG" ? 20 : undefined);
  if (meta.scale === undefined) delete meta.scale;
  const content = examContentSchema.parse({ groups: groups.slice(0, MAX_GROUPS), notes: [...new Set(notes)].slice(0, 40).map((x) => x.slice(0, 600)) });
  return { content, meta, original: docs.map((d) => ({ ...toOriginal(d), ...(tests.length && d.role === "EXAM" ? { tests: tests.slice(0, 200).map((t) => t.slice(0, 120)), test: Math.min(opts.test ?? 0, tests.length - 1) } : {}) })), tests };
}

const MAX_GROUPS = 80;

/** Đề đang đăng là đề số mấy / mã đề nào (để lấy đúng cột đáp án). */
function codeOf(raw: RawExam, fileName: string, test: number): string | null {
  if (raw.tests.length) return examCode(raw.tests[Math.min(test, raw.tests.length - 1)]);
  // Ưu tiên dòng ghi rõ mã đề, rồi dòng chỉ có tên đề; cùng mức mà ghi hai số khác nhau thì coi như không biết
  const tiers = [raw.header.filter((h) => /\bma\s*de\b/.test(fold(h))), raw.header.filter((h) => CODE_LINE.test(h)), raw.header, [fileName.replace(/\.\w+$/, "").replace(/[_-]+/g, " ")]];
  for (const t of tiers) {
    const codes = [...new Set(t.flatMap((h) => examCode(h) ?? []))];
    if (codes.length) return codes.length === 1 ? codes[0] : null;
  }
  return null;
}

/** Đề không ghi thang điểm nhưng cộng điểm các câu ra 10, 20 hay 100. */
function guessScale(groups: Group[]): number | undefined {
  const qs = groups.flatMap((g) => g.questions);
  if (!qs.length || qs.some((q) => q.points === null)) return undefined;
  const sum = qs.reduce((s, q) => s + q.points!, 0);
  return [10, 20, 100].find((n) => Math.abs(n - sum) < 0.02);
}

// ---------- Đáp án ----------

type Resolved = Map<string, { correct?: number[]; accepted?: string[]; explanation?: string; notes: string[] }>;

function resolveAnswers(exam: RawExam, own: Block[], keyDocs: readonly SourceDoc[], notes: string[], code: string | null): Resolved {
  const out: Resolved = new Map();
  // Chỉ bài sửa lỗi sai mới hiểu "sai - đúng"; ở bài khác "well - known" là một từ
  const fixing = new Set(exam.groups.filter((g) => ERROR_RE.test([g.title, ...g.instructions].join(" "))).flatMap((g) => g.questions.map((q) => q.id)));
  const get = (id: string) => out.get(id) ?? out.set(id, { notes: [] }).get(id)!;

  // a) Đánh dấu ngay trong đề
  const marks = inlineMarks(exam);
  for (const [id, correct] of marks) get(id).correct = correct;
  for (const g of exam.groups) {
    const withHl = g.questions.filter((q) => q.type === "TEXT" && q.lines.some((l) => l.segments(MARK.highlight).length));
    if (withHl.length >= 2 && withHl.length >= g.questions.length * 0.5)
      for (const q of withHl) {
        const segs = q.lines.flatMap((l) => l.segments(MARK.highlight).map((s) => s.text));
        get(q.id).accepted = [segs.join(" … ")];
        q.lines = q.lines.map(blankOutHighlights);
      }
  }
  // b) "Đáp án: B" ngay dưới câu
  for (const q of exam.groups.flatMap((g) => g.questions)) if (q.inlineAnswer) apply(q, { value: q.inlineAnswer, explanation: "" }, get(q.id), fixing.has(q.id));

  // c) Bản chép của đề đã đánh dấu đáp án, hoặc d) danh sách / bảng đáp án
  const lists: Block[][] = own.length ? [pickCode(own, code, notes).blocks] : [];
  let copies = 0;
  for (const d of keyDocs) {
    const mine = pickCode(d.blocks, code, notes).blocks;
    const copy = parseExam(mine);
    const found = answersFromCopy(exam, copy);
    if (found) {
      copies++;
      for (const q of exam.groups.flatMap((g) => g.questions)) {
        const a = found.get(q.id);
        if (a) applyCopy(q, a, get(q.id), fixing.has(q.id));
      }
      if (copy.answerBlocks.length) lists.push(copy.answerBlocks);
    } else lists.push(mine);
  }
  let found = 0;
  const before = notes.length;
  for (const blocks of lists) {
    const entries = parseAnswers(blocks, code, notes);
    found += entries.length;
    if (entries.length) matchEntries(exam, entries, (q, e) => apply(q, e, get(q.id), fixing.has(q.id)), (q, n) => get(q.id).notes.push(n), notes);
  }
  if (keyDocs.length && !copies && !found && notes.length === before && lists.every((b) => b.length)) notes.push("Chưa tìm thấy đáp án nào trong file đáp án. Hãy kiểm tra file, hoặc chọn đáp án trực tiếp ở từng câu.");
  return out;
}

function blankOutHighlights(l: Rich): Rich {
  const segs = l.segments(MARK.highlight);
  if (!segs.length) return l;
  const parts: Rich[] = [];
  let at = 0;
  for (const s of segs) {
    parts.push(l.slice(at, s.from), Rich.of(BLANK));
    at = s.to;
  }
  return Rich.join([...parts, l.slice(at)], "").normalizeBlanks();
}

type Found = { correct?: number[]; accepted?: string[]; explanation?: string; notes: string[] };

/** Hai nguồn đáp án nói khác nhau thì luôn báo, không lặng lẽ lấy nguồn sau. */
function setCorrect(to: Found, c: number[]) {
  if (to.correct && to.correct.join() !== c.join()) to.notes.push(`Đáp án ghi ở hai chỗ khác nhau: (${name(to.correct)}) và (${name(c)}). Hệ thống đang lấy (${name(c)}), hãy kiểm tra.`);
  to.correct = c;
}
function setAccepted(to: Found, list: string[]) {
  const old = to.accepted;
  if (old?.length && !list.some((x) => old.some((y) => key(x) === key(y)))) to.notes.push(`Đáp án ghi ở hai chỗ khác nhau: “${old[0].slice(0, 60)}” và “${(list[0] ?? "").slice(0, 60)}”. Hệ thống đang lấy “${(list[0] ?? "").slice(0, 60)}”, hãy kiểm tra.`);
  to.accepted = [...new Set(list)];
}

function applyCopy(q: RawQuestion, a: CopyAnswer, to: Found, fixing: boolean) {
  if (a.value) return apply(q, { value: a.value, explanation: a.explanation ?? "" }, to, fixing);
  if (a.correct) setCorrect(to, a.correct);
  if (a.accepted) setAccepted(to, fixing ? a.accepted.flatMap(corrections) : a.accepted);
  if (a.explanation) to.explanation = tidy(`${to.explanation ?? ""}\n${a.explanation}`);
}

/** Bài sửa lỗi: "surprising - surprised": nhận cả từ đã sửa lẫn cách viết "sai → đúng". */
function corrections(v: string): string[] {
  const m = /^(.{1,60}?)\s+(?:[-–—]+>?|→|⇒|=>)\s+(.{1,60})$/.exec(tidy(v));
  return m ? [tidy(m[2]), `${tidy(m[1])} → ${tidy(m[2])}`, tidy(v)] : [v];
}

function apply(q: RawQuestion, e: { value: string; explanation: string }, to: Found, fixing: boolean) {
  if (e.explanation) to.explanation = tidy(`${to.explanation ?? ""}\n${e.explanation}`);
  const value = e.value.trim();
  if (!value) return;
  const stem = key(q.lines.map((l) => l.plain()).join(" "));
  if (value.includes(BLANK) || (stem.length >= 12 && q.type !== "ESSAY" && q.type !== "SPEAKING" && key(value) === stem)) return void to.notes.push("File đáp án chép lại câu hỏi nhưng không thấy đáp án của câu này. Hãy chọn đáp án.");
  if (q.type === "MCQ" || q.type === "MULTI") {
    const opts = q.options.map((o) => o.text.plain());
    const either = /^\(?([A-H])\)?\s*(?:or|hoặc|hay|\/)\s*\(?([A-H])\)?(?![\p{L}])/iu.exec(value);
    if (either && q.type === "MCQ") return void to.notes.push(`File đáp án ghi “${value.slice(0, 40)}” (hai phương án). Hãy chọn đáp án đúng cho câu này.`);
    const c = choiceOf(value, opts);
    if (!c) return void to.notes.push(`Đáp án trong file ghi “${value.slice(0, 80)}”, không khớp phương án nào.`);
    if (c.correct.some((i) => i >= opts.length)) return void to.notes.push(`Đáp án trong file ghi “${value.slice(0, 40)}” nhưng câu này chỉ có ${opts.length} phương án.`);
    setCorrect(to, c.correct);
    if (c.correct.length > 1 && q.type === "MCQ") {
      q.type = "MULTI";
      to.notes.push(`File đáp án ghi nhiều phương án đúng (${name(c.correct)}) nên câu này được đổi thành “Chọn nhiều đáp án”. Hãy kiểm tra.`);
    }
    if (c.rest && c.rest.length > 1) to.explanation = tidy(`${to.explanation ?? ""}\n${c.rest}`);
    return;
  }
  if (q.type === "ESSAY" || q.type === "SPEAKING") {
    to.accepted = [value];
    return;
  }
  if (/^[A-H]\.?$/.test(value) && !/^[AI]$/.test(value)) to.notes.push(`Đáp án trong file là chữ “${value}” nhưng câu này không có phương án. Có thể các phương án chưa được nhận diện.`);
  const list = acceptedFrom(value);
  setAccepted(to, fixing ? list.flatMap(corrections) : list);
}
const name = (c: number[]) => c.map((i) => String.fromCharCode(65 + i)).join(", ");

/** Chuỗi câu đánh số liên tục; đề đánh số lại từ 1 ở mỗi phần thì có nhiều chuỗi. `paths`: các tiêu đề bao ngoài. */
type Run<T> = { items: T[]; paths: string[][] };
function examRuns(exam: RawExam): Run<RawQuestion>[] {
  const runs: Run<RawQuestion>[] = [];
  for (const g of exam.groups) {
    g.questions.forEach((q, i) => {
      const r = runs[runs.length - 1];
      const top = r ? Math.max(...r.items.map((x) => x.number)) : 0;
      const path = [g.section, g.title];
      if (!r || (i === 0 && q.number <= top) || (q.number === 1 && r.items.some((x) => x.number === 1))) runs.push({ items: [q], paths: [path] });
      else {
        r.items.push(q);
        if (!i) r.paths.push(path);
      }
    });
  }
  return runs;
}
function entryRuns(entries: readonly AnswerEntry[], byHeading: boolean): Run<AnswerEntry>[] {
  const runs: Run<AnswerEntry>[] = [];
  for (const e of entries) {
    const r = runs[runs.length - 1];
    const last = r?.items[r.items.length - 1];
    if (!last || e.number < last.number || (byHeading && e.headingIndex !== last.headingIndex)) runs.push({ items: [e], paths: [e.path] });
    else r.items.push(e);
  }
  return runs;
}

/** Tiêu đề trong đáp án có chỉ đúng phần này của đề không? So mục với mục, phần với phần; null = không đủ thông tin. */
function samePlace(exam: readonly string[], answer: readonly string[]): boolean | null {
  const E = exam.flatMap((h) => labelOf(h) ?? []), A = answer.flatMap((h) => labelOf(h) ?? []);
  if (!E.length || !A.length) return null;
  let compared = 0;
  for (const [i, a] of A.entries()) {
    let at = E.findIndex((e) => e.word === a.word);
    if (at < 0) at = A.length === E.length ? i : A.length === 1 && E.length > 1 ? (/^(?:section|phan|roman)$/.test(a.word) ? 0 : E.length - 1) : -1;
    if (at < 0) continue;
    compared++;
    if (E[at].n !== a.n) return false;
  }
  return compared ? true : null;
}
const fits = (r: Run<RawQuestion>, a: Run<AnswerEntry>) => {
  const all = r.paths.map((p) => samePlace(p, a.paths[0]));
  return all.includes(true) ? true : all.every((x) => x === null) ? null : false;
};

/** Ghép theo tên phần: chỉ nhận khi hai bên chỉ đúng vào nhau, không thì bỏ trống. */
function pairByLabel(eRuns: Run<RawQuestion>[], aRuns: Run<AnswerEntry>[]): [Run<RawQuestion>, AnswerEntry[]][] {
  const hits = eRuns.map((r) => aRuns.flatMap((a, i) => (fits(r, a) ? [i] : [])));
  return eRuns.flatMap((r, k): [Run<RawQuestion>, AnswerEntry[]][] => {
    const mine = hits[k];
    const rivals = hits.flatMap((h, i) => (h.some((x) => mine.includes(x)) ? [i] : []));
    if (!mine.length || rivals.some((i) => hits[i].join() !== mine.join())) return [];
    if (rivals.length === 1) {
      const items = mine.flatMap((i) => aRuns[i].items);
      return new Set(items.map((e) => e.number)).size === items.length ? [[r, items]] : [];
    }
    return rivals.length === mine.length ? [[r, aRuns[mine[rivals.indexOf(k)]].items]] : [];
  });
}

function matchEntries(exam: RawExam, entries: AnswerEntry[], give: (q: RawQuestion, e: AnswerEntry) => void, tell: (q: RawQuestion, note: string) => void, notes: string[]) {
  const eRuns = examRuns(exam);
  const pairs: [Run<RawQuestion>, AnswerEntry[]][] = [];
  if (eRuns.length === 1) pairs.push([eRuns[0], entries]);
  else {
    const byReset = entryRuns(entries, false);
    const byHead = entryRuns(entries, true);
    const aRuns = byReset.length === eRuns.length ? byReset : byHead.length === eRuns.length ? byHead : null;
    // Cùng số phần vẫn phải xem tên phần: đáp án có thể ghi Part B trước Part A, hoặc thiếu hẳn một phần
    if (aRuns?.every((a, i) => fits(eRuns[i], a) !== false)) eRuns.forEach((r, i) => pairs.push([r, aRuns[i].items]));
    else {
      // Không đoán theo thứ tự: chỉ ghép phần có tên trùng nhau
      pairs.push(...pairByLabel(eRuns, byHead));
      if (pairs.length < eRuns.length) notes.push(`Đề đánh số lại từ đầu ở mỗi phần (${eRuns.length} phần) nhưng tên hoặc số phần trong đáp án không khớp. Hệ thống chỉ ghép những phần chắc chắn; các câu còn lại để trống đáp án cho thầy cô chọn.`);
    }
  }
  const unused: number[] = [];
  for (const [run, items] of pairs) {
    const byNumber = new Map<number, AnswerEntry[]>();
    for (const e of items) byNumber.set(e.number, [...(byNumber.get(e.number) ?? []), e]);
    for (const [n, es] of byNumber) {
      const qs = run.items.filter((q) => q.number === n);
      if (!qs.length) {
        unused.push(n);
        continue;
      }
      if (qs.length === 1) {
        give(qs[0], es[0]);
        const other = es.find((e) => e.value && e.value !== es[0].value);
        if (other) tell(qs[0], `File đáp án ghi câu ${n} hai lần với đáp án khác nhau: “${es[0].value.slice(0, 40)}” và “${other.value.slice(0, 40)}”.`);
      } else if (es.length === qs.length) qs.forEach((q, i) => give(q, es[i]));
      // Đề có hai câu cùng số mà chỉ có một đáp án: không đoán đáp án thuộc câu nào
      else qs.forEach((q) => tell(q, `Có ${qs.length} câu cùng số ${n} nhưng chỉ có ${es.length} đáp án (“${es[0].value.slice(0, 40)}”). Hãy chọn đáp án cho từng câu.`));
    }
  }
  if (unused.length) notes.push(`Đáp án có câu ${[...new Set(unused)].slice(0, 15).join(", ")}${unused.length > 15 ? "…" : ""} nhưng không thấy các câu này trong đề.`);
}

// ---------- Nhóm và câu ----------

function toGroup(g: RawGroup, answers: Resolved, images: Record<string, string>, base: number): Group {
  const passage: Passage[] = [];
  for (const b of g.body) {
    if (b.kind === "text") {
      const text = b.rich.toMarked();
      if (!text) continue;
      const last = passage[passage.length - 1];
      if (last?.kind === "text" && last.text.length + text.length < 29_000) last.text += `\n${text}`;
      else passage.push(...pieces(text));
    } else if (b.kind === "table") {
      const rows = b.rows.map((r) => r.map((c) => c.toMarked()));
      // Bảng chỉ để dàn trang (ô chứa cả bài đọc) hoặc quá lớn: chuyển thành chữ, không cắt bỏ
      if (rows.length > 100 || rows.some((r) => r.length > 20 || r.some((c) => c.length > 4000))) passage.push(...pieces(rows.map((r) => r.filter(Boolean).join("\n")).filter(Boolean).join("\n\n")));
      else passage.push({ kind: "table", rows });
    }
    else if (images[b.id]) passage.push({ kind: "image", fileId: images[b.id] });
  }
  const at = (s: [number, number]): [number, number] => [s[0] + base, s[1] + base];
  const howAll = g.instructions.join("\n");
  const range = /(\d{2,4})\s*(?:-|–|to|đến)\s*(\d{2,4})\s*(?:words|từ|chữ)/i.exec(howAll);
  const about = /(?:about|around|at least|khoảng|ít nhất)\s*(\d{2,4})\s*(?:words|từ|chữ)/i.exec(howAll);
  return {
    id: g.id,
    part: g.part,
    section: g.section.slice(0, 200),
    title: g.title.slice(0, 200),
    instructions: tidy(howAll).slice(0, 4000),
    passage: passage.slice(0, 60),
    audioId: null,
    audioUrl: null,
    maxPlays: 2,
    transcript: "",
    transcriptWhen: "AFTER_SUBMIT",
    src: at(g.src),
    questions: g.questions.map((q): Question => {
      const a = answers.get(q.id);
      const essay = q.type === "ESSAY" || q.type === "SPEAKING";
      const lines = q.lines.map((l) => l.toMarked()).filter(Boolean);
      return {
        id: q.id,
        number: q.number ? String(q.number) : "",
        type: q.type,
        prompt: lines.map((l, i) => (i ? l.replace(/^[•➢]\s*/, "→ ") : l)).join("\n").replace(/→\s*$/, `→ ${BLANK}`).slice(0, 6000),
        options: q.options.map((o) => o.text.toMarked().slice(0, 1000)),
        correct: a?.correct ?? [],
        accepted: essay ? [] : (a?.accepted ?? []).map((x) => x.slice(0, 1000)).slice(0, 40),
        explanation: tidy(`${q.explanation}\n${a?.explanation ?? ""}`).slice(0, 6000),
        translation: "",
        points: g.pointsEach === null ? null : round(g.pointsEach),
        imageIds: q.images.flatMap((i) => (images[i] ? [images[i]] : [])).slice(0, 6),
        audioId: null,
        sample: essay ? (a?.accepted ?? []).join("\n").slice(0, 8000) : "",
        rubric: "",
        minWords: essay ? Number(range?.[1] ?? about?.[1] ?? 0) || null : null,
        maxWords: essay && range ? Number(range[2]) : null,
        prepSeconds: null,
        speakSeconds: null,
        notes: [...new Set([...q.notes, ...(a?.notes ?? [])])].slice(0, 10).map((x) => x.slice(0, 400)),
        src: at(q.src),
      };
    }),
  };
}

/** Chia chữ quá dài thành nhiều khối, cắt ở chỗ xuống dòng hoặc khoảng trắng. */
function pieces(text: string, max = 29_000): Passage[] {
  const out: Passage[] = [];
  let rest = text;
  while (rest.length > max) {
    const at = Math.max(rest.lastIndexOf("\n", max), rest.lastIndexOf(" ", max));
    const cut = at > max / 2 ? at : max;
    out.push({ kind: "text", text: rest.slice(0, cut).trim() });
    rest = rest.slice(cut).trim();
  }
  if (rest) out.push({ kind: "text", text: rest });
  return out;
}

/** Báo số câu bị thiếu trong dãy số (ví dụ có 11, 13 mà không có 12). */
function markNumbering(groups: Group[], notes: string[]) {
  let prev = 0;
  const gaps: number[] = [];
  for (const q of groups.flatMap((g) => g.questions)) {
    const n = Number(q.number);
    if (!Number.isInteger(n) || !n) continue;
    if (n > prev + 1 && prev > 0 && n - prev <= 30) for (let k = prev + 1; k < n; k++) gaps.push(k);
    prev = n;
  }
  if (gaps.length) notes.push(`Không thấy câu ${gaps.slice(0, 20).join(", ")}${gaps.length > 20 ? "…" : ""} trong đề. Hãy xem lại bản gốc: có thể câu bị thiếu hoặc đánh số nhầm.`);
}

/** Một file nghe dùng cho mọi phần nghe; số file bằng số phần nghe thì ghép lần lượt theo tên file. */
function attachAudio(groups: Group[], audios: readonly AudioRef[], notes: string[]) {
  if (!audios.length) return;
  const sorted = [...audios].sort((a, b) => a.name.localeCompare(b.name, "vi", { numeric: true }));
  let listening = groups.filter((g) => g.part === "LISTENING");
  if (!listening.length && groups.length) {
    listening = [groups[0]];
    notes.push("Có file nghe nhưng không thấy phần nào là bài nghe. File nghe tạm đặt ở phần đầu tiên, hãy kiểm tra lại.");
  }
  if (sorted.length === 1) listening.forEach((g) => (g.audioId = sorted[0].id));
  else if (sorted.length === listening.length) listening.forEach((g, i) => (g.audioId = sorted[i].id));
  else {
    listening.forEach((g, i) => (g.audioId = sorted[Math.min(i, sorted.length - 1)].id));
    notes.push(`Có ${sorted.length} file nghe và ${listening.length} phần nghe. Hệ thống đã ghép theo thứ tự tên file, hãy nghe thử và chọn lại nếu cần.`);
  }
}

/** Lời bài nghe: tách theo "Part 1, Part 2" nếu có, không thì gắn vào phần nghe đầu tiên. */
function attachScript(groups: Group[], blocks: readonly Block[], notes: string[]) {
  const listening = groups.filter((g) => g.part === "LISTENING");
  if (!blocks.length) return;
  if (!listening.length) return void notes.push("Có lời bài nghe nhưng không thấy phần nào là bài nghe nên chưa gắn vào đề. Hãy chép lời bài nghe vào đúng phần.");
  let lines = blocks.flatMap((b) => (b.k === "p" ? Rich.fromRuns(b.runs).text.split("\n") : b.rows.map((r) => r.map((c) => c.map((p) => Rich.fromRuns(p.runs).text).join(" ")).join(" | ")))).map(tidy);
  const from = lines.findIndex((l) => /^\W*(?:audio\s*scrip|tape\s*scrip|transcrip|listening\s*scrip|lời\s*(?:bài\s*)?nghe)/i.test(l) && l.length < 60);
  if (from >= 0) lines = lines.slice(from + 1);
  const parts: { n: number; lines: string[] }[] = [];
  const head: string[] = [];
  for (const l of lines) {
    const m = /^(?:part|section|bài|track|phần)\s*\.?\s*(\d+|[IVX]+)\b\s*[.:\-–]?\s*(.*)$/i.exec(l);
    if (m && l.length < 120) parts.push({ n: Number(numberOf(m[1].toLowerCase())), lines: m[2] ? [m[2]] : [] });
    else (parts[parts.length - 1]?.lines ?? head).push(l);
  }
  const join = (ls: string[]) => tidy(ls.join("\n")).slice(0, 30_000);
  const intro = head.filter(Boolean);
  const byNumber = parts.length >= 2 && parts.every((p) => p.n >= 1 && p.n <= listening.length);
  if (byNumber || (parts.length >= 2 && parts.length === listening.length)) {
    listening.forEach((g, i) => (g.transcript = join([...(i ? [] : intro), ...parts.filter((p, k) => (byNumber ? p.n === i + 1 : k === i)).flatMap((p) => p.lines)])));
    if (!byNumber) notes.push("Số phần trong lời bài nghe không trùng với đề nên được gắn theo thứ tự. Hãy kiểm tra lại.");
  } else if (parts.length >= 2) {
    listening[0].transcript = join([...intro, ...parts.flatMap((p) => [`Part ${p.n}`, ...p.lines])]);
    notes.push(`Lời bài nghe có ${parts.length} phần nhưng đề có ${listening.length} phần nghe. Toàn bộ lời đang đặt ở phần nghe đầu tiên, hãy chuyển về đúng phần.`);
  } else listening[0].transcript = join([...head, ...parts.flatMap((p) => p.lines)]);
}

// ---------- Thông tin chung ----------

export function detectMeta(header: readonly string[], fileName: string): Partial<ExamMeta> {
  const all = header.join("\n");
  const f = fold(all);
  const fAll = `${f}\n${fold(fileName)}`;
  const meta: Partial<ExamMeta> = {};
  const g = /(?:lop|khoi|grade|class)\s*:?\s*([6-9])(?!\d)/.exec(fAll) ?? /(?:anh|hsg|de|english)\s*([6-9])(?!\d)/.exec(fold(fileName));
  if (g) meta.grade = Number(g[1]);
  const d = /(?:thoi gian|time(?: allowed| allotted)?|duration)[^\d\n]{0,40}(\d{2,3})\s*(?:phut|minutes|mins?|')/.exec(f) ?? /(\d{2,3})\s*(?:phut|minutes)\b/.exec(f);
  if (d && Number(d[1]) >= 5 && Number(d[1]) <= 300) meta.durationMinutes = Number(d[1]);
  const y = /(20\d{2})\s*[-–/]\s*(20\d{2})/.exec(all);
  if (y && Number(y[2]) === Number(y[1]) + 1) meta.schoolYear = `${y[1]}-${y[2]}`;
  const s = /thang diem\s*:?\s*(\d{1,3})/.exec(f);
  if (s) meta.scale = Number(s[1]);
  if (/hoc sinh gioi|\bhsg\b|gifted/.test(fAll)) Object.assign(meta, { kind: "HSG", level: "HSG" });
  else if (/vao (?:lop )?10|tuyen sinh|vao lop 10/.test(fAll)) Object.assign(meta, { kind: "ENTRANCE", grade: 9 });
  else if (/giua (?:hoc )?k[yi]|midterm|mid-term|giua hk/.test(fAll)) meta.kind = "MIDTERM";
  else if (/cuoi (?:hoc )?k[yi]|hoc k[yi]|final test|cuoi hk|end-of-term/.test(fAll)) meta.kind = "FINAL";
  else if (/15 phut|45 phut|mot tiet|1 tiet|thuong xuyen|quiz/.test(fAll)) meta.kind = "REGULAR";
  else if (/chuyen de|chu de/.test(fAll)) meta.kind = "TOPIC";
  const title = header.map(tidy).filter((h) => /^(?:đề|kỳ thi|kì thi|bài kiểm tra|test|english test|practice|unit|ôn tập|kiểm tra)/i.test(h) && h.length >= 6);
  const base = tidy(fileName.replace(/\.\w+$/, "").replace(/_+/g, " "));
  meta.title = (title.length ? title.slice(0, 2).join(" – ") : base).slice(0, 160);
  return meta;
}

// ---------- Bản gốc để đối chiếu ----------

export function toOriginal(d: SourceDoc): OriginalDoc {
  return {
    name: d.name.slice(0, 255),
    role: d.role,
    lines: d.blocks.map((b) => {
      if (b.k === "t") return { rows: b.rows.map((r) => r.map((c) => c.map((p) => Rich.fromRuns(p.runs).toMarked()).join("\n"))) };
      const t = Rich.fromRuns(b.runs).toMarked();
      const img = (b.img ?? []).flatMap((i) => d.images?.[i] ?? []);
      return img.length ? { t, imgs: img } : { t };
    }),
  };
}

// ---------- Nhận vai trò file ----------
export { roleByName };

/** Tên file không nói rõ: nhìn nội dung. Nhiều dòng "1. B" và không có phương án → đáp án. */
export function roleByContent(fileName: string, blocks: readonly Block[]): FileRole {
  const byName = roleByName(fileName);
  if (byName !== "EXAM") return byName;
  const raw = parseExam(blocks);
  const qs = raw.groups.flatMap((g) => g.questions);
  const text = tidy(blocks.slice(0, 12).map((b) => (b.k === "p" ? Rich.fromRuns(b.runs).text : "")).join("\n"));
  if (qs.some((q) => q.options.length >= 2 || q.lines.some((l) => l.text.includes(BLANK)))) return "EXAM";
  const entries = parseAnswers(blocks);
  const letters = entries.filter((e) => /^[A-H]\b/.test(e.value)).length;
  if (/^\W*(?:đáp án|answer key|key)\b/i.test(text) || (letters >= 3 && letters >= entries.length * 0.4) || blocks.filter((b) => b.k === "p" && inlineAnswer(Rich.fromRuns(b.runs).text)).length >= Math.max(3, entries.length * 0.6)) return /hướng dẫn chấm/i.test(text) ? "GUIDE" : "ANSWER";
  if (/^\W*(?:audio\s*scrip|tape\s*scrip|transcrip)/i.test(text)) return "SCRIPT";
  return "EXAM";
}
