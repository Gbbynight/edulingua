import type { Block, Para, Run, Table } from "@/lib/teacher-exam/blocks";
import { openZip, ZipError, type Zip } from "./zip";
import { child, children, descendants, parseXml, type XmlNode } from "./xml";

/**
 * Đọc nội dung file Word (.docx) thành các đoạn và bảng, giữ những thứ đề tiếng Anh cần:
 * số thứ tự tự động của Word, gạch chân, tô nền, màu chữ, bảng, hộp chữ và hình ảnh.
 * Chỉ đọc chữ và hình: không chạy macro, không mở liên kết hay đối tượng nhúng.
 */
export type DocxImage = { id: string; mime: string; ext: string; data: Buffer };
export type DocxResult = { blocks: Block[]; images: DocxImage[]; warnings: string[] };

/** Lỗi file có lời hướng dẫn cho giáo viên. */
export class DocxError extends Error {
  constructor(
    public code: "OLD_DOC" | "MACRO" | "BROKEN" | "TOO_LARGE",
    message: string,
  ) {
    super(message);
  }
}

const IMAGE_EXT: Record<string, string> = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif" };
const MAX_IMAGES = 60;
const MAX_BLOCKS = 6000;

type Props = { u?: boolean; b?: boolean; h?: boolean; c?: boolean; hidden?: boolean };
type Level = { fmt: string; text: string; start: number; restart?: number };
type Numbering = Map<string, { abs: string; levels: Map<number, Level>; starts: Map<number, number> }>;

export function readDocx(buf: Buffer): DocxResult {
  if (buf.length >= 8 && buf.readUInt32BE(0) === 0xd0cf11e0) {
    throw new DocxError("OLD_DOC", "Đây là file Word đời cũ (.doc) hoặc file Word có đặt mật khẩu nên hệ thống chưa đọc được. Cách làm: mở file bằng Word, chọn Tệp (File) → Lưu thành (Save As) → Word Document (*.docx) rồi tải lại. Hoặc bôi đen toàn bộ nội dung, sao chép và dùng cách “Sao chép và dán”.");
  }
  let zip: Zip;
  let doc: XmlNode;
  try {
    zip = openZip(buf);
    if (zip.names().some((n) => /vbaProject|\.bin$/i.test(n) && /vba/i.test(n))) throw new DocxError("MACRO", "File này có chứa macro (mã chạy trong Word). Để an toàn, hãy lưu lại thành Word Document (*.docx) rồi tải lên.");
    const raw = zip.read("word/document.xml");
    if (!raw) throw new DocxError("BROKEN", "File này không phải là file Word (.docx) hoặc đã bị hỏng. Hãy mở thử bằng Word, lưu lại rồi tải lên.");
    doc = parseXml(raw.toString("utf8"));
  } catch (e) {
    if (e instanceof DocxError) throw e;
    if (e instanceof Error && /too (?:large|many)/.test(e.message)) throw new DocxError("TOO_LARGE", "File Word quá lớn sau khi mở ra. Hãy bớt hình ảnh hoặc chia đề thành nhiều file.");
    throw new DocxError("BROKEN", "Không mở được file Word này, có thể file đã hỏng hoặc không đúng định dạng .docx. Hãy mở thử bằng Word, lưu lại rồi tải lên.");
  }
  const body = child(child(doc, "w:document"), "w:body");
  if (!body) throw new DocxError("BROKEN", "File Word này không có nội dung đọc được.");
  try {
    return new Reader(zip).run(body);
  } catch (e) {
    if (e instanceof DocxError) throw e;
    throw new DocxError("BROKEN", "File Word này có cấu trúc lạ nên hệ thống không đọc được. Hãy chép nội dung sang một file Word mới, lưu lại rồi tải lên.");
  }
}

function optionalXml(zip: Zip, name: string): XmlNode | undefined {
  try {
    const raw = zip.read(name);
    return raw ? parseXml(raw.toString("utf8")) : undefined;
  } catch {
    return undefined;
  }
}

const on = (n: XmlNode | undefined) => n !== undefined && !/^(0|false|none|off)$/.test(n.attrs["w:val"] ?? "1");
const WHITE = /^(auto|ffffff|none|clear)$/i;

/** Tìm phần tử nhưng không vào trong hộp chữ: nội dung hộp chữ được đọc riêng, đi vào đây nữa là đọc trùng. */
function* outermost(n: XmlNode, name: string): Generator<XmlNode> {
  for (const c of n.children) {
    if (c.name === name) yield c;
    else if (c.name !== "w:txbxContent") yield* outermost(c, name);
  }
}

class Reader {
  private rels = new Map<string, string>();
  private numbering: Numbering = new Map();
  private counters = new Map<string, number[]>();
  private usedNums = new Set<string>();
  private paraStyles = new Map<string, { props: Props; numId?: string; ilvl?: number; basedOn?: string }>();
  private images = new Map<string, DocxImage>();
  private bad = { images: 0, objects: 0, math: 0, deleted: 0 };

  constructor(private zip: Zip) {
    for (const r of children(child(optionalXml(zip, "word/_rels/document.xml.rels"), "Relationships"), "Relationship")) {
      if (r.attrs.TargetMode !== "External") this.rels.set(r.attrs.Id, r.attrs.Target);
    }
    for (const s of children(child(optionalXml(zip, "word/styles.xml"), "w:styles"), "w:style")) {
      const num = child(child(s, "w:pPr"), "w:numPr");
      this.paraStyles.set(s.attrs["w:styleId"], {
        props: runProps(child(s, "w:rPr")),
        numId: child(num, "w:numId")?.attrs["w:val"],
        ilvl: num ? Number(child(num, "w:ilvl")?.attrs["w:val"] ?? 0) : undefined,
        basedOn: child(s, "w:basedOn")?.attrs["w:val"],
      });
    }
    this.readNumbering(child(optionalXml(zip, "word/numbering.xml"), "w:numbering"));
  }

  private readNumbering(root: XmlNode | undefined) {
    const abs = new Map<string, Map<number, Level>>();
    const level = (l: XmlNode): Level => ({
      fmt: child(l, "w:numFmt")?.attrs["w:val"] ?? "decimal",
      text: child(l, "w:lvlText")?.attrs["w:val"] ?? "",
      start: Number(child(l, "w:start")?.attrs["w:val"] ?? 1),
      restart: child(l, "w:lvlRestart") ? Number(child(l, "w:lvlRestart")!.attrs["w:val"]) : undefined,
    });
    for (const a of children(root, "w:abstractNum")) {
      const levels = new Map<number, Level>();
      for (const l of children(a, "w:lvl")) levels.set(Number(l.attrs["w:ilvl"]), level(l));
      abs.set(a.attrs["w:abstractNumId"], levels);
    }
    for (const n of children(root, "w:num")) {
      const id = child(n, "w:abstractNumId")?.attrs["w:val"] ?? "";
      const levels = new Map(abs.get(id) ?? []);
      const starts = new Map<number, number>();
      for (const o of children(n, "w:lvlOverride")) {
        const i = Number(o.attrs["w:ilvl"]);
        const s = child(o, "w:startOverride");
        if (s) starts.set(i, Number(s.attrs["w:val"]));
        const l = child(o, "w:lvl");
        if (l) levels.set(i, level(l));
      }
      this.numbering.set(n.attrs["w:numId"], { abs: id, levels, starts });
    }
  }

  run(body: XmlNode): DocxResult {
    const all = this.container(body);
    const blocks = all.slice(0, MAX_BLOCKS);
    const warnings: string[] = [];
    if (all.length > MAX_BLOCKS) warnings.push(`File quá dài: chỉ đọc ${MAX_BLOCKS} đoạn đầu, còn ${all.length - MAX_BLOCKS} đoạn chưa đọc. Hãy chia file thành nhiều đề.`);
    if (this.bad.images) warnings.push(`Có ${this.bad.images} hình không hiển thị được trên web (kiểu hình cũ của Word hoặc hình liên kết). Hãy chụp lại hình đó và thêm vào câu hỏi.`);
    if (this.bad.objects) warnings.push(`Có ${this.bad.objects} đối tượng nhúng (biểu đồ, hình vẽ bằng Word…) hệ thống không đọc được. Hãy chụp lại và thêm vào đề dưới dạng hình ảnh.`);
    if (this.bad.math) warnings.push(`Có ${this.bad.math} công thức chỉ đọc được phần chữ. Hãy kiểm tra lại.`);
    return { blocks, images: [...this.images.values()], warnings };
  }

  private container(node: XmlNode): Block[] {
    const out: Block[] = [];
    for (const c of node.children) {
      if (c.name === "w:p") out.push(...this.paragraph(c));
      else if (c.name === "w:tbl") out.push(this.table(c));
      else if (c.name === "w:sdt") out.push(...this.container(child(c, "w:sdtContent") ?? { ...c, children: [] }));
      else if (c.name === "w:customXml" || c.name === "w:ins" || c.name === "w:moveTo" || c.name === "w:smartTag") out.push(...this.container(c));
    }
    return out;
  }

  private table(t: XmlNode): Table {
    const rows: Para[][][] = [];
    const rowNodes = (n: XmlNode): XmlNode[] => n.children.flatMap((c) => (c.name === "w:tr" ? [c] : c.name === "w:sdt" ? rowNodes(child(c, "w:sdtContent") ?? { ...c, children: [] }) : []));
    const cellNodes = (n: XmlNode): XmlNode[] => n.children.flatMap((c) => (c.name === "w:tc" ? [c] : c.name === "w:sdt" ? cellNodes(child(c, "w:sdtContent") ?? { ...c, children: [] }) : []));
    for (const r of rowNodes(t)) {
      rows.push(
        cellNodes(r).map((tc) =>
          // Bảng lồng trong bảng: trải phẳng thành các đoạn để không mất chữ
          this.container(tc).flatMap((b) => (b.k === "p" ? [b] : b.rows.flatMap((row) => [joinParas(row.flat())]))),
        ),
      );
    }
    return { k: "t", rows };
  }

  /** Một đoạn Word; hộp chữ nằm trong đoạn được tách thành đoạn riêng ngay sau đó. */
  private paragraph(p: XmlNode): Block[] {
    const pPr = child(p, "w:pPr");
    const style = this.style(child(pPr, "w:pStyle")?.attrs["w:val"]);
    const runs: Run[] = [];
    const img: string[] = [];
    const extra: Block[] = [];
    const label = this.label(pPr, style);
    if (label) runs.push({ t: label + " " });
    this.inline(p, style.props, runs, img, extra);
    const para: Para = { k: "p", runs, ...(img.length ? { img } : {}) };
    return [para, ...extra];
  }

  private style(id: string | undefined, depth = 0): { props: Props; numId?: string; ilvl?: number } {
    const s = id ? this.paraStyles.get(id) : undefined;
    if (!s || depth > 10) return { props: {} };
    const base = this.style(s.basedOn, depth + 1);
    return { props: { ...base.props, ...s.props }, numId: s.numId ?? base.numId, ilvl: s.ilvl ?? base.ilvl };
  }

  /** Số thứ tự tự động ("12.", "A.", "a)") – Word không ghi số này vào chữ của đoạn. */
  private label(pPr: XmlNode | undefined, style: { numId?: string; ilvl?: number }): string | null {
    const num = child(pPr, "w:numPr");
    const numId = child(num, "w:numId")?.attrs["w:val"] ?? style.numId;
    if (!numId || numId === "0") return null;
    const ilvl = Number(child(num, "w:ilvl")?.attrs["w:val"] ?? style.ilvl ?? 0);
    const def = this.numbering.get(numId);
    const lvl = def?.levels.get(ilvl);
    if (!def || !lvl) return null;
    // Các danh sách cùng mẫu đếm nối tiếp nhau; danh sách có "bắt đầu lại từ" thì đếm lại ở lần dùng đầu
    const counter = this.counters.get(def.abs) ?? [];
    this.counters.set(def.abs, counter);
    if (!this.usedNums.has(numId)) {
      this.usedNums.add(numId);
      for (const [i, s] of def.starts) counter[i] = s - 1;
    }
    counter[ilvl] = (counter[ilvl] ?? lvl.start - 1) + 1;
    for (let i = ilvl + 1; i < 9; i++) if (def.levels.get(i)?.restart !== 0) delete counter[i];
    if (lvl.fmt === "bullet") return /^[-–•*+]$/.test(lvl.text) ? lvl.text : "•";
    if (lvl.fmt === "none") return lvl.text.replace(/%\d/g, "").trim() || null;
    return (
      lvl.text
        .replace(/%(\d)/g, (_m, d: string) => {
          const i = Number(d) - 1;
          const l = def.levels.get(i);
          return formatNumber(counter[i] ?? l?.start ?? 1, l?.fmt ?? "decimal");
        })
        .trim() || null
    );
  }

  private inline(node: XmlNode, base: Props, runs: Run[], img: string[], extra: Block[]) {
    for (const c of node.children) {
      switch (c.name) {
        case "w:r": {
          const own = runProps(child(c, "w:rPr"));
          const p: Props = { ...base, ...own };
          if (!p.hidden) this.runContent(c, p, runs, img, extra);
          break;
        }
        case "w:hyperlink":
        case "w:ins":
        case "w:moveTo":
        case "w:smartTag":
        case "w:fldSimple":
        case "w:customXml":
          this.inline(c, base, runs, img, extra);
          break;
        case "w:sdt":
          this.inline(child(c, "w:sdtContent") ?? { ...c, children: [] }, base, runs, img, extra);
          break;
        case "m:oMath":
        case "m:oMathPara":
          this.bad.math++;
          runs.push({ t: [...descendants(c, "m:t")].map((t) => t.text).join("") });
          break;
      }
    }
  }

  private runContent(r: XmlNode, p: Props, runs: Run[], img: string[], extra: Block[]) {
    const push = (t: string) => t && runs.push({ t, ...(p.u ? { u: true } : {}), ...(p.b ? { b: true } : {}), ...(p.h ? { h: true } : {}), ...(p.c ? { c: true } : {}) });
    for (const c of r.children) {
      switch (c.name) {
        case "w:t":
          push(c.text);
          break;
        case "w:tab":
        case "w:ptab":
          push("\t");
          break;
        case "w:br":
        case "w:cr":
          push("\n");
          break;
        case "w:noBreakHyphen":
          push("-");
          break;
        case "w:sym": {
          // Ký hiệu Wingdings hay gặp trong đề: mũi tên "→"; ký hiệu khác thay bằng dấu chấm tròn
          const code = (c.attrs["w:char"] ?? "").toUpperCase();
          push(/E0|F0|E8/.test(code.slice(-2)) ? "→" : /^(F0)?(FC|FE|52)$/.test(code) ? "✓" : "•");
          break;
        }
        case "w:drawing":
        case "w:pict":
        case "w:object":
          this.graphic(c, img, extra);
          break;
        case "mc:AlternateContent":
          this.runContent({ ...r, children: (child(c, "mc:Choice") ?? child(c, "mc:Fallback"))?.children ?? [] }, p, runs, img, extra);
          break;
      }
    }
  }

  private graphic(node: XmlNode, img: string[], extra: Block[]) {
    let found = false;
    for (const box of outermost(node, "w:txbxContent")) {
      found = true;
      extra.push(...this.container(box));
    }
    for (const b of [...outermost(node, "a:blip"), ...outermost(node, "v:imagedata")]) {
      found = true;
      const id = this.image(b.attrs["r:embed"] ?? b.attrs["r:id"]);
      if (id) img.push(id);
      else this.bad.images++;
    }
    // Đường kẻ trang trí không tính là nội dung bị mất
    const shapes = [...descendants(node, "wps:wsp")].map((s) => [...descendants(s, "a:prstGeom")][0]?.attrs.prst ?? "custom");
    const old = [...descendants(node, "v:shape")].map((s) => (/_t(?:20|32|34|38|202)$/.test(s.attrs.type ?? "") ? "line" : "custom"));
    const plain = [...descendants(node, "v:line"), ...descendants(node, "v:rect"), ...descendants(node, "v:roundrect")].length;
    const all = [...shapes, ...old];
    const decorative = all.length + plain > 0 && all.every((s) => /^(?:line|straightConnector1|rect|roundRect|bentConnector\d|textBox)$/.test(s));
    if (!found && !decorative) this.bad.objects++;
  }

  private image(rel: string | undefined): string | null {
    const target = rel ? this.rels.get(rel) : undefined;
    if (!target) return null;
    const path = target.startsWith("/") ? target.slice(1) : `word/${target.replace(/^\.\//, "")}`;
    const ext = path.split(".").pop()!.toLowerCase();
    const mime = IMAGE_EXT[ext];
    if (!mime) return null;
    const known = this.images.get(path);
    if (known) return known.id;
    if (this.images.size >= MAX_IMAGES) return null;
    let data: Buffer | null;
    try {
      data = this.zip.read(path);
    } catch (e) {
      // Hình hỏng hoặc quá lớn: báo thiếu hình, vẫn đọc phần chữ
      if (e instanceof ZipError) return null;
      throw e;
    }
    if (!data) return null;
    const id = `img${this.images.size + 1}`;
    this.images.set(path, { id, mime, ext: ext === "jpeg" ? "jpg" : ext, data });
    return id;
  }
}

function joinParas(ps: Para[]): Para {
  const img = ps.flatMap((p) => p.img ?? []);
  return { k: "p", runs: ps.flatMap((p, i) => (i ? [{ t: "\t" }, ...p.runs] : p.runs)), ...(img.length ? { img } : {}) };
}

function runProps(rPr: XmlNode | undefined): Props {
  const p: Props = {};
  if (!rPr) return p;
  const u = child(rPr, "w:u");
  if (u) p.u = on(u);
  const b = child(rPr, "w:b");
  if (b) p.b = on(b);
  const h = child(rPr, "w:highlight");
  const shd = child(rPr, "w:shd");
  if (h) p.h = !/^(none|white)$/i.test(h.attrs["w:val"] ?? "");
  else if (shd) p.h = !WHITE.test(shd.attrs["w:fill"] ?? "auto");
  const c = child(rPr, "w:color");
  if (c) p.c = !/^(auto|000000|0d0d0d|0[0-9a-f]0[0-9a-f]0[0-9a-f]|1[0-9a-f]1[0-9a-f]1[0-9a-f]|2[0-9a-f]2[0-9a-f]2[0-9a-f])$/i.test(c.attrs["w:val"] ?? "auto");
  const v = child(rPr, "w:vanish");
  if (v) p.hidden = on(v);
  return p;
}

function formatNumber(n: number, fmt: string): string {
  if (!(n >= 1 && n <= 5000)) return String(n); // số lạ trong file hỏng: không dựng chuỗi dài
  switch (fmt) {
    case "upperLetter":
    case "lowerLetter": {
      const s = String.fromCharCode(65 + ((n - 1) % 26)).repeat(Math.floor((n - 1) / 26) + 1);
      return fmt === "upperLetter" ? s : s.toLowerCase();
    }
    case "upperRoman":
    case "lowerRoman": {
      let s = "";
      for (const [v, r] of [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]] as const)
        while (n >= v) {
          s += r;
          n -= v;
        }
      return fmt === "upperRoman" ? s : s.toLowerCase();
    }
    case "decimalZero":
      return String(n).padStart(2, "0");
    default:
      return String(n);
  }
}
