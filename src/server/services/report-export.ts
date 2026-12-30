import ExcelJS from "exceljs";
import { isTrial } from "@/lib/exam-labels";
import type { ClassExamReport } from "./report.service";

const HEADER_FILL: ExcelJS.Fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1E1B4B" } };
const HEADER_FONT: Partial<ExcelJS.Font> = { bold: true, color: { argb: "FFFFFFFF" } };
const BORDER: Partial<ExcelJS.Borders> = {
  top: { style: "thin", color: { argb: "FFCBD5E1" } },
  bottom: { style: "thin", color: { argb: "FFCBD5E1" } },
  left: { style: "thin", color: { argb: "FFCBD5E1" } },
  right: { style: "thin", color: { argb: "FFCBD5E1" } },
};

const fmtDateTime = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });
const plain = (t: string) => t.replace(/\*\*/g, "");

function styleTable(ws: ExcelJS.Worksheet, headerRow: number, lastRow: number, cols: number) {
  const h = ws.getRow(headerRow);
  h.eachCell((c) => {
    c.fill = HEADER_FILL;
    c.font = HEADER_FONT;
    c.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
    c.border = BORDER;
  });
  h.height = 30;
  for (let r = headerRow + 1; r <= lastRow; r++) {
    for (let c = 1; c <= cols; c++) {
      const cell = ws.getRow(r).getCell(c);
      cell.border = BORDER;
      cell.alignment = { vertical: "middle", wrapText: true, ...(cell.alignment ?? {}) };
    }
  }
  ws.views = [{ state: "frozen", ySplit: headerRow }];
}

/** Xuất báo cáo kết quả đề của lớp ra Excel (3 trang tính). Số liệu lấy nguyên từ báo cáo, không tính lại. */
export async function buildClassReportWorkbook(report: ClassExamReport, exportedBy: string): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "EduLingua 6–9";
  wb.created = new Date();
  const { cls, exam, rows, summary, questions } = report;

  // 1. Tổng hợp
  const pageSetup: Partial<ExcelJS.PageSetup> = { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 } };
  const ws = wb.addWorksheet("Tổng hợp", { pageSetup });
  ws.mergeCells("A1:J1");
  ws.getCell("A1").value = `BÁO CÁO KẾT QUẢ BÀI THI – LỚP ${cls.name.toUpperCase()}`;
  ws.getCell("A1").font = { bold: true, size: 14, color: { argb: "FF1E1B4B" } };
  const info: [string, string | number][] = [
    ["Đề", `${exam.code} – ${exam.title}`],
    ["Khối / Năm học", `Lớp ${cls.grade} • ${cls.schoolYear}`],
    ["Sĩ số", summary.students],
    ["Đã nộp bài", `${summary.submitted}/${summary.students} (${Math.round(summary.completionRate * 100)}%)`],
    ["Điểm TB (điểm cao nhất, hệ 10)", summary.avgBestTen ?? "–"],
    ["Điểm TB (lần gần nhất, hệ 10)", summary.avgLatestTen ?? "–"],
    ["Xuất lúc / người xuất", `${fmtDateTime.format(new Date())} • ${exportedBy}`],
  ];
  info.forEach(([k, v], i) => {
    const r = i + 2;
    ws.mergeCells(`A${r}:C${r}`);
    ws.getCell(`A${r}`).value = k;
    ws.getCell(`A${r}`).font = { bold: true };
    ws.mergeCells(`D${r}:J${r}`);
    ws.getCell(`D${r}`).value = typeof v === "number" ? v.toLocaleString("vi-VN") : v;
    ws.getCell(`D${r}`).alignment = { horizontal: "left" };
  });
  const startRow = info.length + 3;
  const headers = ["STT", "Họ và tên", "Email", "Số lượt nộp", "Điểm cao nhất (hệ 10)", "Điểm lần gần nhất (hệ 10)", "Đúng / Tổng (gần nhất)", "Thời gian làm (phút)", "Nộp lúc", "Ghi chú"];
  ws.getRow(startRow).values = headers;
  rows.forEach((r, i) => {
    ws.getRow(startRow + 1 + i).values = [
      i + 1,
      r.fullName,
      r.email,
      r.attempts,
      r.bestTen ?? "",
      r.latestTen ?? "",
      r.attempts ? `${r.latestScore}/${r.maxScore}` : "",
      r.latestMinutes ?? "",
      r.latestSubmittedAt ? fmtDateTime.format(r.latestSubmittedAt) : "",
      r.attempts === 0 ? "Chưa làm" : [r.latestPending ? "Chờ chấm bài viết (điểm tạm tính)" : "", r.latestAuto ? "Hệ thống tự nộp khi hết giờ" : ""].filter(Boolean).join("; "),
    ];
  });
  styleTable(ws, startRow, startRow + rows.length, headers.length);
  [6, 26, 30, 10, 14, 14, 14, 12, 18, 26].forEach((w, i) => (ws.getColumn(i + 1).width = w));
  ws.getColumn(5).numFmt = "0.00";
  ws.getColumn(6).numFmt = "0.00";
  const note = startRow + rows.length + 2;
  ws.mergeCells(`A${note}:J${note}`);
  ws.getCell(`A${note}`).value = `Ghi chú: điểm chấm tự động phần trắc nghiệm & điền từ.${isTrial(exam.status) ? " Bộ đề đang ở trạng thái thử nghiệm, đáp án chờ giáo viên rà soát." : ""}`;
  ws.getCell(`A${note}`).font = { italic: true, size: 9, color: { argb: "FF475569" } };

  // 2. Theo câu hỏi
  const wq = wb.addWorksheet("Theo câu hỏi", { pageSetup });
  const qh = ["Câu", "Phần", "Kỹ năng", "Nội dung", "Số HS trả lời", "Số HS đúng", "Tỷ lệ đúng"];
  wq.getRow(1).values = qh;
  questions.forEach((q, i) => {
    const st = summary.questionStats[i];
    wq.getRow(i + 2).values = [q.position, q.section, q.skill, plain(q.prompt) + (q.options ? `\n${q.options.map(plain).join(" | ")}` : ""), st.answered, st.correct, st.rate ?? ""];
  });
  styleTable(wq, 1, questions.length + 1, qh.length);
  [6, 22, 16, 60, 12, 12, 12].forEach((w, i) => (wq.getColumn(i + 1).width = w));
  wq.getColumn(7).numFmt = "0%";

  // 3. Chi tiết Đ/S từng câu (lượt gần nhất)
  const wd = wb.addWorksheet("Chi tiết từng câu", { pageSetup });
  const dh = ["Họ và tên", ...questions.map((q) => `C${q.position}`)];
  wd.getRow(1).values = dh;
  rows.forEach((r, i) => {
    wd.getRow(i + 2).values = [
      r.fullName,
      ...questions.map((q) => {
        const res = r.latestResults?.find((x) => x.questionId === q.id);
        return res ? (res.correct ? "Đ" : "S") : "";
      }),
    ];
  });
  styleTable(wd, 1, rows.length + 1, dh.length);
  wd.getColumn(1).width = 26;
  for (let c = 2; c <= dh.length; c++) {
    wd.getColumn(c).width = 5;
    wd.getColumn(c).alignment = { horizontal: "center" };
  }
  for (let r = 2; r <= rows.length + 1; r++) {
    wd.getRow(r).eachCell((cell, col) => {
      if (col === 1) return;
      if (cell.value === "Đ") cell.font = { color: { argb: "FF15803D" }, bold: true };
      if (cell.value === "S") cell.font = { color: { argb: "FFBA1A1A" }, bold: true };
    });
  }

  return Buffer.from(await wb.xlsx.writeBuffer());
}

/** Tên file an toàn (ASCII) cho Content-Disposition. */
export function reportFileName(className: string, examCode: string) {
  const ascii = `${className}-${examCode}`
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^A-Za-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return `Ket-qua-${ascii || "lop"}.xlsx`;
}
