import ExcelJS from "exceljs";
import { fmtPoints } from "@/lib/teacher-exam/model";
import type { AssignmentReport } from "./teacher-exam-assign.service";

const time = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });
const two = (n: number | null) => (n === null ? "" : Math.round(n * 100) / 100);

/** Bảng điểm và thống kê câu, lấy nguyên số liệu từ báo cáo. Chữ luôn ghi dạng chuỗi nên tên học sinh không thể thành công thức. */
export async function examReportWorkbook(r: AssignmentReport): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "EduLingua 6–9";
  const head = (ws: ExcelJS.Worksheet, title: string, cols: [string, number][]) => {
    ws.addRow([title]).font = { bold: true, size: 14 };
    ws.addRow([`Lớp ${r.assignment.className}. Thang điểm ${fmtPoints(r.release.scale)}.`]);
    ws.addRow([]);
    const h = ws.addRow(cols.map(([c]) => c));
    h.font = { bold: true };
    cols.forEach(([, w], i) => (ws.getColumn(i + 1).width = w));
    ws.views = [{ state: "frozen", ySplit: 4 }];
  };
  const a = wb.addWorksheet("Bảng điểm");
  head(a, r.release.title, [["STT", 6], ["Họ tên", 28], ["Số lượt đã nộp", 14], ["Điểm cao nhất", 14], ["Trạng thái", 24], ["Nộp lúc", 20]]);
  r.rows.forEach((x, i) => {
    const done = x.attempts.filter((t) => t.status === "SUBMITTED").length;
    const state = x.best ? (x.best.gradingStatus === "PENDING_MANUAL" ? "Chờ chấm phần tự luận" : "Đã có điểm") : x.attempts.length ? "Đang làm" : "Chưa làm";
    a.addRow([i + 1, x.left ? `${x.name} (đã rời lớp)` : x.name, done, x.best ? two(x.best.score) : "", state, x.best?.submittedAt ? time.format(x.best.submittedAt) : ""]);
  });
  const b = wb.addWorksheet("Thống kê câu");
  head(b, `${r.release.title}: thống kê từng câu (${r.counted} bài)`, [["Câu", 8], ["Nội dung", 60], ["Số bài đã chấm", 14], ["Được trọn điểm", 14], ["Tỉ lệ", 10], ["Bỏ trống", 10]]);
  for (const q of r.items) {
    const row = b.addRow([q.number, q.prompt.replace(/\*\*/g, "").slice(0, 300), q.graded, q.full, q.graded ? q.full / q.graded : "", q.blank]);
    row.getCell(5).numFmt = "0%";
    row.getCell(2).alignment = { wrapText: true, vertical: "top" };
  }
  return Buffer.from(await wb.xlsx.writeBuffer());
}
