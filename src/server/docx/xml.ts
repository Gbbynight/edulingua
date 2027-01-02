/**
 * Bộ đọc XML nhỏ cho file Word (XML do Word sinh ra luôn đúng chuẩn).
 * Không hỗ trợ DTD hay thực thể tự định nghĩa nên không bị tấn công kiểu XXE / "billion laughs".
 */
export type XmlNode = { name: string; attrs: Record<string, string>; children: XmlNode[]; text: string };

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function decode(s: string) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1));
      return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "";
    }
    return ENT[e] ?? m;
  });
}

const MAX_DEPTH = 400;

export function parseXml(src: string): XmlNode {
  const root: XmlNode = { name: "#root", attrs: {}, children: [], text: "" };
  const stack = [root];
  let i = 0;
  while (i < src.length) {
    const lt = src.indexOf("<", i);
    const top = stack[stack.length - 1];
    if (lt < 0) break;
    if (lt > i) top.text += decode(src.slice(i, lt));
    if (src.startsWith("<!--", lt)) {
      i = after(src, "-->", lt);
    } else if (src.startsWith("<![CDATA[", lt)) {
      const e = after(src, "]]>", lt);
      top.text += src.slice(lt + 9, e - 3);
      i = e;
    } else if (src[lt + 1] === "?") {
      i = after(src, "?>", lt);
    } else if (src[lt + 1] === "!") {
      throw new Error("DTD is not allowed");
    } else {
      const gt = tagEnd(src, lt);
      if (src[lt + 1] === "/") {
        if (stack.length < 2 || stack.pop()!.name !== src.slice(lt + 2, gt).trim()) throw new Error("malformed xml");
      } else {
        const self = src[gt - 1] === "/";
        const body = src.slice(lt + 1, self ? gt - 1 : gt);
        const name = /^[^\s/>]+/.exec(body)?.[0];
        if (!name) throw new Error("malformed xml");
        const attrs: Record<string, string> = {};
        for (const m of body.slice(name.length).matchAll(/([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) attrs[m[1]] = decode(m[2] ?? m[3] ?? "");
        const node: XmlNode = { name, attrs, children: [], text: "" };
        top.children.push(node);
        if (!self) {
          stack.push(node);
          if (stack.length > MAX_DEPTH) throw new Error("xml too deep");
        }
      }
      i = gt + 1;
    }
  }
  if (stack.length !== 1) throw new Error("malformed xml");
  return root;
}

function after(src: string, end: string, from: number) {
  const e = src.indexOf(end, from);
  if (e < 0) throw new Error("malformed xml");
  return e + end.length;
}
/** Dấu ">" kết thúc thẻ – bỏ qua ">" nằm trong giá trị thuộc tính. */
function tagEnd(src: string, from: number) {
  let quote = "";
  for (let i = from + 1; i < src.length; i++) {
    const ch = src[i];
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === ">") return i;
  }
  throw new Error("malformed xml");
}

export const child = (n: XmlNode | undefined, name: string) => n?.children.find((c) => c.name === name);
export const children = (n: XmlNode | undefined, name: string) => n?.children.filter((c) => c.name === name) ?? [];
export function* descendants(n: XmlNode, name: string): Generator<XmlNode> {
  for (const c of n.children) {
    if (c.name === name) yield c;
    yield* descendants(c, name);
  }
}
