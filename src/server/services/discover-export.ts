import ExcelJS from "exceljs";
import { RUBRIC_KEYS, RUBRIC_VI } from "@/lib/discover";
import type { listTalksForStaff } from "./discover.service";

type Talks = Awaited<ReturnType<typeof listTalksForStaff>>;

/** Xuất bài nói “Em là hướng dẫn viên” ra Excel – chỉ số liệu thật; ô trống = chưa chấm. */
export async function talksWorkbook(talks: Talks, staffName: string): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "EduLingua 6–9";
  const ws = wb.addWorksheet("Em là hướng dẫn viên", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } });
  ws.mergeCells("A1:N1");
  ws.getCell("A1").value = "KHÁM PHÁ XỨ LẠNG – BÀI NÓI “EM LÀ HƯỚNG DẪN VIÊN”";
  ws.getCell("A1").font = { bold: true, size: 14 };
  ws.mergeCells("A2:N2");
  ws.getCell("A2").value = `Người xuất: ${staffName} • ${new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })} • Rubric 1–5 mỗi tiêu chí, tổng 25 • Không có điểm phát âm tự động`;
  ws.getCell("A2").font = { italic: true, size: 10 };
  ws.addRow([]);
  const h = ws.addRow(["Học sinh", "Bài / địa danh", "Trình độ chọn", "Thời lượng (giây)", "Nộp lúc", "Trạng thái", ...RUBRIC_KEYS.map((k) => RUBRIC_VI[k]), "Tổng /25", "Nhận xét", "Chấm lúc"]);
  h.font = { bold: true, color: { argb: "FFFFFFFF" } };
  h.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F766E" } };
  h.alignment = { wrapText: true, vertical: "middle" };
  const fmt = (d: Date | null) => (d ? d.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }) : "");
  for (const t of talks) {
    ws.addRow([
      t.studentName, `${t.title}${t.placeName ? ` – ${t.placeName}` : ""}`, t.level, t.durationMs ? Math.round(t.durationMs / 1000) : "", fmt(t.createdAt),
      t.status === "REVIEWED" ? "Đã chấm" : "Chờ chấm", ...RUBRIC_KEYS.map((k) => t.rubric?.[k] ?? ""), t.total ?? "", t.commentVi ?? "", fmt(t.reviewedAt),
    ]);
  }
  ws.columns.forEach((c, i) => (c.width = [24, 36, 10, 12, 18, 12, 10, 10, 10, 10, 10, 10, 40, 18][i] ?? 12));
  return Buffer.from(await wb.xlsx.writeBuffer());
}
