import { crc32, deflateRawSync } from "node:zlib";

/** Tạo file .docx nhỏ gọn để làm đề mẫu và dữ liệu kiểm thử (không dùng khi chạy website). */
export type WRun = string | { t: string; u?: boolean; b?: boolean; h?: boolean; color?: string };
export type WPara = { runs: WRun[]; num?: { id: number; level?: number }; image?: number; center?: boolean };
export type WBlock = WRun | WPara | WRun[] | { table: (string | WRun[] | WPara[])[][] };
export type WNumbering = { id: number; abs: number; fmt: string; text: string; restart?: number; level?: number }[];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function run(r: WRun): string {
  const o = typeof r === "string" ? { t: r } : r;
  const pr = `${o.b ? "<w:b/>" : ""}${o.color ? `<w:color w:val="${o.color}"/>` : ""}${o.h ? '<w:highlight w:val="yellow"/>' : ""}${o.u ? '<w:u w:val="single"/>' : ""}`;
  const body = o.t
    .split(/(\t|\n)/)
    .map((x) => (x === "\t" ? "<w:tab/>" : x === "\n" ? "<w:br/>" : x ? `<w:t xml:space="preserve">${esc(x)}</w:t>` : ""))
    .join("");
  return `<w:r>${pr ? `<w:rPr>${pr}</w:rPr>` : ""}${body}</w:r>`;
}
function para(b: WRun | WRun[] | WPara): string {
  const p: WPara = typeof b === "object" && "runs" in b ? b : { runs: Array.isArray(b) ? b : [b as WRun] };
  const pPr = `${p.num ? `<w:numPr><w:ilvl w:val="${p.num.level ?? 0}"/><w:numId w:val="${p.num.id}"/></w:numPr>` : ""}${p.center ? '<w:jc w:val="center"/>' : ""}`;
  const img = p.image
    ? `<w:r><w:drawing><wp:inline><wp:extent cx="1800000" cy="1200000"/><wp:docPr id="${p.image}" name="Hinh"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${p.image}" name="Hinh"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rImg${p.image}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="1800000" cy="1200000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`
    : "";
  return `<w:p>${pPr ? `<w:pPr>${pPr}</w:pPr>` : ""}${p.runs.map(run).join("")}${img}</w:p>`;
}
function block(b: WBlock): string {
  if (typeof b === "object" && "table" in b) {
    const cols = Math.max(...b.table.map((r) => r.length));
    const w = Math.floor(9300 / cols);
    const border = ["top", "left", "bottom", "right", "insideH", "insideV"].map((s) => `<w:${s} w:val="single" w:sz="4" w:space="0" w:color="auto"/>`).join("");
    return `<w:tbl><w:tblPr><w:tblW w:w="${w * cols}" w:type="dxa"/><w:tblBorders>${border}</w:tblBorders></w:tblPr><w:tblGrid>${`<w:gridCol w:w="${w}"/>`.repeat(cols)}</w:tblGrid>${b.table
      .map((r) => `<w:tr>${r.map((c) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/></w:tcPr>${typeof c === "string" ? c.split("\n").map((x) => para(x)).join("") : Array.isArray(c) && c.length && typeof c[0] === "object" && "runs" in c[0] ? (c as WPara[]).map(para).join("") : para(c as WRun[])}</w:tc>`).join("")}</w:tr>`)
      .join("")}</w:tbl>`;
  }
  return para(b as WRun | WRun[] | WPara);
}

export function makeDocx(blocks: WBlock[], opts: { numbering?: WNumbering; images?: Buffer[]; extra?: Record<string, string> } = {}): Buffer {
  const ns = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  const head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const files: Record<string, string | Buffer> = {
    "[Content_Types].xml": `${head}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>${opts.numbering ? '<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>' : ""}</Types>`,
    "_rels/.rels": `${head}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/_rels/document.xml.rels": `${head}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rSty" Type="${rel}/styles" Target="styles.xml"/>${opts.numbering ? `<Relationship Id="rNum" Type="${rel}/numbering" Target="numbering.xml"/>` : ""}${(opts.images ?? []).map((_, i) => `<Relationship Id="rImg${i + 1}" Type="${rel}/image" Target="media/image${i + 1}.png"/>`).join("")}</Relationships>`,
    "word/styles.xml": `${head}<w:styles ${ns}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="26"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80"/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>`,
    "word/document.xml": `${head}<w:document ${ns}><w:body>${blocks.map(block).join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1418" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`,
    ...(opts.extra ?? {}),
  };
  if (opts.numbering) {
    const abs = new Map<number, WNumbering>();
    for (const n of opts.numbering) abs.set(n.abs, [...(abs.get(n.abs) ?? []).filter((x) => (x.level ?? 0) !== (n.level ?? 0)), n]);
    const ids = new Map(opts.numbering.map((n) => [n.id, n]));
    files["word/numbering.xml"] = `${head}<w:numbering ${ns}>${[...abs].map(([id, ls]) => `<w:abstractNum w:abstractNumId="${id}">${ls.map((l) => `<w:lvl w:ilvl="${l.level ?? 0}"><w:start w:val="1"/><w:numFmt w:val="${l.fmt}"/><w:lvlText w:val="${l.text}"/><w:lvlJc w:val="left"/></w:lvl>`).join("")}</w:abstractNum>`).join("")}${[...ids].map(([id, n]) => `<w:num w:numId="${id}"><w:abstractNumId w:val="${n.abs}"/>${n.restart ? `<w:lvlOverride w:ilvl="0"><w:startOverride w:val="${n.restart}"/></w:lvlOverride>` : ""}</w:num>`).join("")}</w:numbering>`;
  }
  (opts.images ?? []).forEach((b, i) => (files[`word/media/image${i + 1}.png`] = b));
  return zip(files);
}

export function zip(files: Record<string, string | Buffer>): Buffer {
  const local: Buffer[] = [];
  const central: Buffer[] = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const data = Buffer.isBuffer(content) ? content : Buffer.from(content, "utf8");
    const packed = deflateRawSync(data);
    const n = Buffer.from(name, "utf8");
    const h = Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50, 0);
    h.writeUInt16LE(20, 4);
    h.writeUInt16LE(0x0800, 6);
    h.writeUInt16LE(8, 8);
    h.writeUInt16LE(0x21, 12); // 01/01/1980: cùng nội dung thì file tạo ra giống hệt nhau
    h.writeUInt32LE(crc32(data), 14);
    h.writeUInt32LE(packed.length, 18);
    h.writeUInt32LE(data.length, 22);
    h.writeUInt16LE(n.length, 26);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(20, 4);
    h.copy(c, 6, 4, 28);
    c.writeUInt16LE(n.length, 28);
    c.writeUInt32LE(offset, 42);
    local.push(h, n, packed);
    central.push(c, n);
    offset += 30 + n.length + packed.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, dir, end]);
}
