/**
 * Phát hành một đợt: gom các tệp changes/*.md thành một phiên bản.
 * Chạy: npm run release        (thêm -- --dry-run để chỉ xem, không ghi)
 * Định dạng tệp và quy trình: changes/README.md. Chỉ phiên gộp chạy lệnh này, sau khi đã gộp hết PR của đợt.
 */
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export type Change = { file: string; type: "minor" | "patch"; title: string; changelog: string; progress: string };

export function parseChange(file: string, raw: string): Change {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: thiếu phần đầu --- type, title ---`);
  const field = (k: string) => m[1].match(new RegExp(`^${k}:[ \\t]*(.+)$`, "m"))?.[1].trim() ?? "";
  const type = field("type"), title = field("title");
  if (type !== "minor" && type !== "patch") throw new Error(`${file}: type phải là minor hoặc patch`);
  if (!title) throw new Error(`${file}: thiếu title`);
  const [changelog, progress, ...rest] = m[2].split(/^## PROGRESS[ \t]*$/m).map((s) => s.trim());
  if (!changelog) throw new Error(`${file}: thiếu nội dung CHANGELOG`);
  if (!progress || rest.length) throw new Error(`${file}: cần đúng một mục "## PROGRESS" có nội dung`);
  // Tiêu đề cấp 1, 2 sẽ thành mục phiên bản giả trong nhật ký
  if (/^#{1,2}\s/m.test(`${changelog}\n${progress}`)) throw new Error(`${file}: không dùng tiêu đề # hoặc ## trong nội dung`);
  return { file, type, title, changelog, progress };
}

export function nextVersion(current: string, changes: Pick<Change, "type">[]): string {
  const m = current.match(/^(\d+)\.(\d+)\.(\d+)$/);
  if (!m) throw new Error(`Số phiên bản hiện tại không hợp lệ: ${current}`);
  const [major, minor, patch] = m.slice(1).map(Number);
  return changes.some((c) => c.type === "minor") ? `${major}.${minor + 1}.0` : `${major}.${minor}.${patch + 1}`;
}

/** Tên các tệp thay đổi; có thư mục con hoặc tệp lạ thì dừng để không bỏ sót thay đổi nào. */
export function changeNames(entries: string[]): string[] {
  const odd = entries.filter((f) => !f.endsWith(".md"));
  if (odd.length) throw new Error(`changes/ chỉ chứa tệp .md, không có thư mục con: ${odd.join(", ")}`);
  return entries.filter((f) => f !== "README.md").sort();
}

/** Thay `times` chỗ đầu tiên; thiếu chỗ thì dừng trước khi ghi. Hàm thay giữ nguyên ký tự $ trong nội dung. */
function swap(name: string, text: string, from: string | RegExp, to: string, times = 1): string {
  const found = typeof from === "string" ? text.split(from).length - 1 : (text.match(new RegExp(from, "gm")) ?? []).length;
  if (found < times) throw new Error(`${name}: không tìm thấy chỗ cần sửa (${from})`);
  let out = text;
  for (let i = 0; i < times; i++) out = out.replace(from, () => to);
  return out;
}

export const RELEASE_FILES = ["package.json", "package-lock.json", "public/sw.js", "CHANGELOG.md", "PROGRESS.md"] as const;
export type ReleaseFiles = Record<(typeof RELEASE_FILES)[number], string>;

/** Hàm thuần: nhận nội dung 5 tệp, trả nội dung mới. `date` dạng DD/MM/YYYY. */
export function applyRelease(files: ReleaseFiles, changes: Change[], date: string): { version: string; files: ReleaseFiles } {
  if (changes.length === 0) throw new Error("Không có tệp nào trong changes/ để phát hành.");
  const current = (JSON.parse(files["package.json"]) as { version: string }).version;
  const lock = JSON.parse(files["package-lock.json"]) as { version: string; packages: Record<string, { version: string }> };
  if (lock.version !== current || lock.packages[""].version !== current) throw new Error(`package-lock.json: phiên bản lệch với package.json (${current})`);
  const version = nextVersion(current, changes);
  const from = `"version": "${current}"`, to = `"version": "${version}"`;
  const title = changes.map((c) => c.title).join("; ");
  const log = changes.length === 1 ? changes[0].changelog : changes.map((c) => `### ${c.title}\n${c.changelog}`).join("\n\n");
  const progress = changes.map((c) => `## v${version} – ${c.title} (${date})\n${c.progress}`).join("\n\n");
  return {
    version,
    files: {
      "package.json": swap("package.json", files["package.json"], from, to),
      // Hai chỗ đầu tiên là của chính ứng dụng; các chỗ sau là của thư viện
      "package-lock.json": swap("package-lock.json", files["package-lock.json"], from, to, 2),
      "public/sw.js": swap("public/sw.js", files["public/sw.js"], `const VERSION = "${current}"`, `const VERSION = "${version}"`),
      "CHANGELOG.md": swap("CHANGELOG.md", files["CHANGELOG.md"], /^# CHANGELOG\n/m, `# CHANGELOG\n\n## [${version}] – ${date} – ${title}\n${log}\n`),
      "PROGRESS.md": swap(
        "PROGRESS.md",
        swap("PROGRESS.md", files["PROGRESS.md"], /^Cập nhật: \*\*[\d/]+\*\* • Phiên bản: \*\*[\d.]+\*\*/m, `Cập nhật: **${date}** • Phiên bản: **${version}**`),
        /^(?=## v\d)/m,
        `${progress}\n\n`,
      ),
    },
  };
}

function main() {
  const root = process.cwd(), dir = join(root, "changes"), dry = process.argv.includes("--dry-run");
  const names = changeNames(readdirSync(dir));
  const changes = names.map((f) => parseChange(`changes/${f}`, readFileSync(join(dir, f), "utf8")));
  const read = Object.fromEntries(RELEASE_FILES.map((f) => [f, readFileSync(join(root, f), "utf8").replace(/\r\n/g, "\n")])) as ReleaseFiles;
  const date = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date());
  const out = applyRelease(read, changes, date);
  console.log(`${dry ? "Xem trước" : "Phát hành"} v${out.version}:`);
  for (const c of changes) console.log(`- ${c.title} (${c.type}, ${c.file})`);
  if (dry) return;
  for (const f of RELEASE_FILES) writeFileSync(join(root, f), out.files[f]);
  for (const f of names) rmSync(join(dir, f));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
