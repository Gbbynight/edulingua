import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const FILE = "docs/sql/nang-cap-0016-0017.sql";
const TOOL = "scripts/windows/edulingua-backup.ps1";

function generate(): string {
  return execFileSync(process.execPath, ["--import", "tsx", "scripts/migration-sql.ts", "0016_smart_review", "edulingua_app", "--to=0017_review_legacy"], { encoding: "utf8" });
}

describe("File nâng cấp production 0016 + 0017", () => {
  const file = readFileSync(FILE, "utf8");

  it("trùng khớp với công cụ sinh (không sửa tay)", () => {
    expect(file).toBe(generate());
  });

  it("một giao dịch, chờ khóa tối đa 5 giây ngay sau BEGIN, chặn chạy lặp, không xóa dữ liệu", () => {
    const lines = file.split("\n");
    const begin = lines.indexOf("BEGIN;");
    expect(begin).toBeGreaterThan(-1);
    expect(lines.slice(begin + 1, begin + 3).join("\n")).toContain("SET LOCAL lock_timeout = '5s';");
    expect(lines.filter((l) => l === "COMMIT;")).toHaveLength(1);
    expect(file).toContain("IF last_ms IS DISTINCT FROM 1797948810638 THEN");
    expect(file.indexOf("-- ===== 0016_smart_review =====")).toBeLessThan(file.indexOf("-- ===== 0017_review_legacy ====="));
    expect(file).not.toMatch(/\b(DELETE\s+FROM|DROP\s+(TABLE|COLUMN|SCHEMA|TYPE|INDEX|CONSTRAINT)|TRUNCATE)\b/i);
  });

  it("ghi sổ migration đúng mã băm của hai file migration", () => {
    for (const [tag, when] of [["0016_smart_review", 1798370162408], ["0017_review_legacy", 1798381195204]] as const) {
      const hash = createHash("sha256").update(readFileSync(`drizzle/${tag}.sql`, "utf8")).digest("hex");
      expect(file).toContain(`VALUES ('${hash}', ${when});`);
    }
  });
});

describe("Công cụ diễn tập (edulingua-backup.ps1) dùng đúng file đã kiểm duyệt", () => {
  const tool = readFileSync(TOOL, "utf8");
  it("mã SHA-256 nhúng trong công cụ = file nâng cấp hiện tại", () => {
    const sha = createHash("sha256").update(readFileSync(FILE)).digest("hex");
    expect(tool).toContain(`$UpgradeSqlSha256 = "${sha}"`);
  });
  it("câu lệnh kiểm tra nhúng trong công cụ trùng hai file SQL kiểm tra", () => {
    const body = (f: string, start: string) => {
      const t = readFileSync(f, "utf8");
      return t.slice(t.indexOf(start)).trimEnd();
    };
    expect(tool).toContain(body("docs/sql/kiem-tra-du-lieu-0016-0017.sql", "set timezone"));
    expect(tool).toContain(body("docs/sql/kiem-tra-sau-0016-0017.sql", "with me as"));
  });
});
