import type { Block, Para, Run } from "./blocks";

/**
 * Đổi nội dung dán từ Word, Google Docs, trang web thành các đoạn và bảng (chạy trên trình duyệt).
 * Chỉ đọc chữ và định dạng; không giữ mã HTML, không tải hình hay liên kết trong phần dán.
 */
type Fmt = { u?: boolean; b?: boolean; h?: boolean; c?: boolean };
type El = HTMLElement;
const SKIP = new Set(["SCRIPT", "STYLE", "META", "LINK", "TITLE", "HEAD", "NOSCRIPT", "TEMPLATE", "OBJECT", "IFRAME", "SVG", "XML"]);
const BLOCKS = new Set(["P", "DIV", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE", "PRE", "SECTION", "ARTICLE", "HEADER", "FOOTER", "MAIN", "DL", "DT", "DD", "HR", "CENTER", "FIGURE", "TR", "TD", "TH"]);

export function domToBlocks(root: Node): { blocks: Block[]; images: number } {
  const w = new Walker();
  w.children(root, {});
  w.end();
  return { blocks: w.out, images: w.images };
}
export function htmlToBlocks(html: string) {
  return domToBlocks(new DOMParser().parseFromString(html, "text/html").body);
}
export function textToBlocks(text: string): Block[] {
  return text.replace(/\r\n?/g, "\n").split("\n").map((t) => ({ k: "p", runs: t ? [{ t }] : [] }));
}

class Walker {
  out: Block[] = [];
  images = 0;
  private runs: Run[] = [];
  private lists: { ordered: boolean; n: number; type: string }[] = [];

  end() {
    if (this.runs.some((r) => r.t.trim())) this.out.push({ k: "p", runs: trimRuns(this.runs) });
    this.runs = [];
  }
  private text(t: string, f: Fmt) {
    if (!t) return;
    const last = this.runs[this.runs.length - 1];
    if (last && !!last.u === !!f.u && !!last.b === !!f.b && !!last.h === !!f.h && !!last.c === !!f.c) last.t += t;
    else this.runs.push({ t, ...(f.u ? { u: true } : {}), ...(f.b ? { b: true } : {}), ...(f.h ? { h: true } : {}), ...(f.c ? { c: true } : {}) });
  }
  children(n: Node, f: Fmt) {
    for (const c of Array.from(n.childNodes)) this.node(c, f);
  }
  private node(n: Node, f: Fmt) {
    if (n.nodeType === 3) {
      const pre = (n.parentElement?.closest("pre, [data-keep]") ?? null) !== null;
      const raw = (n.nodeValue ?? "").replace(/\u00a0/g, " ");
      if (!pre) return this.text(raw.replace(/[\r\n]+[ \t]*/g, " "), f);
      raw.split("\n").forEach((line, i) => {
        if (i) this.end();
        this.text(line, f);
      });
      return;
    }
    if (n.nodeType !== 1) return;
    const el = n as El;
    const tag = el.tagName.toUpperCase();
    if (SKIP.has(tag) || tag.includes(":")) {
      // Thẻ riêng của Word (o:p): chỉ lấy chữ bên trong
      if (tag === "O:P") this.children(el, f);
      return;
    }
    const css = (el.getAttribute("style") ?? "").toLowerCase();
    if (/display:\s*none|mso-hide:\s*all/.test(css)) return;
    if (tag === "BR") return this.end();
    if (tag === "IMG") return void this.images++;
    const tabs = /mso-tab-count:\s*(\d+)/.exec(css);
    if (tabs) return this.text("\t".repeat(Math.min(20, Number(tabs[1]) || 1)), f);
    if (tag === "TABLE") return this.table(el);
    const next = format(el, tag, css, f);
    if (tag === "UL" || tag === "OL") {
      this.end();
      this.lists.push({ ordered: tag === "OL", n: Number(el.getAttribute("start") ?? 1) || 1, type: listType(el, css) });
      this.children(el, next);
      this.end();
      this.lists.pop();
      return;
    }
    if (tag === "LI") {
      this.end();
      const l = this.lists[this.lists.length - 1];
      if (l?.ordered) {
        const own = Number(el.getAttribute("value"));
        if (own) l.n = own;
        this.text(`${label(l.n++, listType(el, css) || l.type)}.\t`, {});
      }
      this.children(el, next);
      return this.end();
    }
    if (BLOCKS.has(tag)) {
      // <li><p>…</p></li> của Google Docs: số thứ tự và chữ phải chung một đoạn
      const label = this.runs.length === 1 && /^[\dA-Za-z]+\.\t$/.test(this.runs[0].t) && el.parentElement?.tagName === "LI";
      if (!label) this.end();
      this.children(el, next);
      return this.end();
    }
    this.children(el, next);
  }
  private table(el: El) {
    this.end();
    const rows: Para[][][] = [];
    for (const tr of Array.from(el.querySelectorAll("tr"))) {
      if (tr.closest("table") !== el) continue;
      const row: Para[][] = [];
      for (const td of Array.from(tr.children)) {
        if (!/^T[DH]$/i.test(td.tagName)) continue;
        const w = new Walker();
        w.children(td, {});
        w.end();
        this.images += w.images;
        row.push(w.out.flatMap((b) => (b.k === "p" ? [b] : b.rows.map((r): Para => ({ k: "p", runs: r.flatMap((c, i) => [...(i ? [{ t: "\t" }] : []), ...c.flatMap((p) => p.runs)]) })))));
      }
      if (row.length) rows.push(row);
    }
    if (rows.length) this.out.push({ k: "t", rows });
  }
}

const trimRuns = (rs: Run[]): Run[] => rs.map((r, i) => ({ ...r, t: i ? r.t : r.t.replace(/^ +/, "") })).filter((r) => r.t);

function format(el: El, tag: string, css: string, f: Fmt): Fmt {
  const o: Fmt = { ...f };
  if (tag === "U" || tag === "INS") o.u = true;
  if (tag === "B" || tag === "STRONG" || /^H[1-6]$/.test(tag)) o.b = true;
  if (tag === "MARK") o.h = true;
  const deco = /text-decoration(?:-line)?:\s*([^;]+)/.exec(css);
  if (deco) o.u = /underline/.test(deco[1]) || (o.u && !/none/.test(deco[1]));
  const weight = /font-weight:\s*(\w+)/.exec(css);
  if (weight) o.b = weight[1] === "bold" || Number(weight[1]) >= 600;
  const bg = /(?:background(?:-color)?|mso-highlight):\s*([^;]+)/.exec(css);
  if (bg) {
    const c = rgb(bg[1]);
    if (c) o.h = Math.min(...c) < 225; // nền trắng / xám rất nhạt của trang web không phải là tô đáp án
  }
  const color = /(?:^|;)\s*color:\s*([^;]+)/.exec(css)?.[1] ?? el.getAttribute("color");
  if (color && tag !== "A") {
    const c = rgb(color);
    if (c) o.c = Math.max(...c) - Math.min(...c) > 90; // xám, đen, trắng: màu chữ thường
  }
  if (tag === "A") o.u = f.u; // gạch chân của liên kết không phải gạch chân trong đề
  return o;
}

const NAMED: Record<string, [number, number, number]> = { red: [255, 0, 0], yellow: [255, 255, 0], lime: [0, 255, 0], green: [0, 128, 0], blue: [0, 0, 255], cyan: [0, 255, 255], aqua: [0, 255, 255], magenta: [255, 0, 255], fuchsia: [255, 0, 255], black: [0, 0, 0], white: [255, 255, 255], orange: [255, 165, 0] };
function rgb(s: string): [number, number, number] | null {
  const t = s.trim();
  const hex = /#([0-9a-f]{6}|[0-9a-f]{3})\b/.exec(t);
  if (hex) {
    const h = hex[1].length === 3 ? [...hex[1]].map((x) => x + x).join("") : hex[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
  }
  const m = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?/.exec(t);
  if (m) return m[4] !== undefined && Number(m[4]) < 0.1 ? null : [Number(m[1]), Number(m[2]), Number(m[3])];
  return NAMED[t.split(/\s/)[0]] ?? null;
}

const listType = (el: El, css: string) => /list-style-type:\s*([\w-]+)/.exec(css)?.[1] ?? { A: "upper-alpha", a: "lower-alpha", I: "upper-roman", i: "lower-roman" }[el.getAttribute("type") ?? ""] ?? "";
function label(n: number, type: string): string {
  if (/upper-(alpha|latin)/.test(type)) return String.fromCharCode(64 + ((n - 1) % 26) + 1);
  if (/lower-(alpha|latin)/.test(type)) return String.fromCharCode(96 + ((n - 1) % 26) + 1);
  if (/roman/.test(type)) {
    let out = "", k = n;
    for (const [v, s] of [[50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]] as const) for (; k >= v; k -= v) out += s;
    return type.startsWith("upper") ? out : out.toLowerCase();
  }
  return String(n);
}

/** Dựng lại phần dán thành các phần tử an toàn (chỉ p, table, u, b, mark) để hiện trong ô soạn. */
export function blocksToDom(blocks: readonly Block[]): DocumentFragment {
  const frag = document.createDocumentFragment();
  const para = (p: Para) => {
    const el = document.createElement("p");
    el.setAttribute("data-keep", "");
    for (const r of p.runs) {
      let node: Node = document.createTextNode(r.t);
      const wrap = (tag: string, cls?: string) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        e.appendChild(node);
        node = e;
      };
      if (r.b) wrap("b");
      if (r.u) wrap("u");
      if (r.c) {
        wrap("font");
        (node as HTMLElement).setAttribute("color", "#c00000");
      }
      if (r.h) wrap("mark");
      el.appendChild(node);
    }
    if (!p.runs.length) el.appendChild(document.createElement("br"));
    return el;
  };
  for (const b of blocks) {
    if (b.k === "p") frag.appendChild(para(b));
    else {
      const t = document.createElement("table");
      const body = t.appendChild(document.createElement("tbody"));
      for (const r of b.rows) {
        const tr = body.appendChild(document.createElement("tr"));
        for (const c of r) {
          const td = tr.appendChild(document.createElement("td"));
          c.forEach((p) => td.appendChild(para(p)));
        }
      }
      frag.appendChild(t);
    }
  }
  return frag;
}
