import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applyRelease, changeNames, nextVersion, parseChange, RELEASE_FILES, type ReleaseFiles } from "../../scripts/release";

const sample = (type: string, title: string) => `---\ntype: ${type}\ntitle: ${title}\n---\n- Dòng nhật ký $& của ${title}.\n\n## PROGRESS\n- **Đã làm:** việc của ${title}.\n`;
const real = () => Object.fromEntries(RELEASE_FILES.map((f) => [f, readFileSync(f, "utf8").replace(/\r\n/g, "\n")])) as ReleaseFiles;

describe("phát hành theo đợt", () => {
  it("mọi tệp trong changes/ đúng định dạng", () => {
    for (const f of changeNames(readdirSync("changes"))) expect(() => parseChange(f, readFileSync(`changes/${f}`, "utf8"))).not.toThrow();
  });
  it("thư mục con trong changes/ không bị bỏ sót âm thầm", () => {
    expect(changeNames(["b.md", "README.md", "a.md"])).toEqual(["a.md", "b.md"]);
    expect(() => changeNames(["a.md", "claude"])).toThrow("claude");
  });
  it("đọc tệp thay đổi, kể cả xuống dòng kiểu Windows; báo lỗi khi thiếu phần", () => {
    const c = parseChange("a.md", sample("minor", "Bài A").replace(/\n/g, "\r\n"));
    expect(c).toMatchObject({ type: "minor", title: "Bài A", changelog: "- Dòng nhật ký $& của Bài A.", progress: "- **Đã làm:** việc của Bài A." });
    expect(() => parseChange("b.md", sample("big", "B"))).toThrow("minor hoặc patch");
    expect(() => parseChange("b.md", sample("patch", ""))).toThrow("thiếu title");
    expect(() => parseChange("b.md", "- không có phần đầu")).toThrow("phần đầu");
    expect(() => parseChange("b.md", sample("patch", "B").split("## PROGRESS")[0])).toThrow("## PROGRESS");
    expect(() => parseChange("b.md", sample("patch", "B").replace("- Dòng", "## [9.9.9] giả\n- Dòng"))).toThrow("tiêu đề");
  });
  it("tính số phiên bản: có một minor thì tăng minor, còn lại tăng patch", () => {
    expect(nextVersion("0.21.9", [{ type: "patch" }, { type: "patch" }])).toBe("0.21.10");
    expect(nextVersion("0.21.9", [{ type: "patch" }, { type: "minor" }])).toBe("0.22.0");
    expect(() => nextVersion("0.21", [{ type: "patch" }])).toThrow();
  });
  it("áp vào nội dung thật: đổi đúng chỗ, nội dung cũ giữ nguyên", () => {
    const before = real(), old = JSON.parse(before["package.json"]).version as string;
    const changes = [parseChange("a.md", sample("patch", "Bài A")), parseChange("b.md", sample("patch", "Bài B"))];
    const { version, files } = applyRelease(before, changes, "02/01/2027");
    expect(version).toBe(nextVersion(old, changes));
    expect(JSON.parse(files["package.json"])).toEqual({ ...JSON.parse(before["package.json"]), version });
    const lock = JSON.parse(before["package-lock.json"]);
    lock.version = version;
    lock.packages[""].version = version;
    expect(JSON.parse(files["package-lock.json"])).toEqual(lock);
    expect(files["public/sw.js"]).toBe(before["public/sw.js"].replace(`VERSION = "${old}"`, `VERSION = "${version}"`));
    expect(files["CHANGELOG.md"]).toContain(`# CHANGELOG\n\n## [${version}] – 02/01/2027 – Bài A; Bài B\n### Bài A\n- Dòng nhật ký $& của Bài A.\n\n### Bài B\n`);
    expect(files["CHANGELOG.md"].endsWith(before["CHANGELOG.md"].replace("# CHANGELOG\n", ""))).toBe(true);
    expect(files["PROGRESS.md"]).toContain(`Cập nhật: **02/01/2027** • Phiên bản: **${version}**`);
    const firstOld = before["PROGRESS.md"].search(/^## v\d/m);
    expect(files["PROGRESS.md"].endsWith(before["PROGRESS.md"].slice(firstOld))).toBe(true);
    expect(files["PROGRESS.md"]).toContain(`## v${version} – Bài A (02/01/2027)\n- **Đã làm:** việc của Bài A.\n\n## v${version} – Bài B (02/01/2027)`);
  });
  it("không có thay đổi hoặc tệp lệch phiên bản thì dừng", () => {
    expect(() => applyRelease(real(), [], "02/01/2027")).toThrow("Không có tệp");
    const c = [parseChange("a.md", sample("patch", "Bài A"))];
    expect(() => applyRelease({ ...real(), "public/sw.js": 'const VERSION = "0.0.1";' }, c, "02/01/2027")).toThrow("sw.js");
    const lock = JSON.parse(real()["package-lock.json"]);
    lock.version = "0.0.1";
    expect(() => applyRelease({ ...real(), "package-lock.json": JSON.stringify(lock, null, 2) }, c, "02/01/2027")).toThrow("lệch");
  });
});
