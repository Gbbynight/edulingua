import ExcelJS from "exceljs";
import type { classStoryReport } from "./story-exercise.service";
import { RUBRIC } from "@/lib/story-exercises";

type Report = Awaited<ReturnType<typeof classStoryReport>>;
type Comment = { studentId: string; storyId: string; comment: string | null; rubric: Record<string, number> | null };

const fmtTime = (s: number) => (s ? `${Math.floor(s / 60)} phút ${s % 60} giây` : "");

/** Xuất kết quả đọc truyện của lớp ra Excel – 1 dòng / học sinh / truyện, chỉ số liệu thật. */
export async function storyReportWorkbook(r: Report, comments: Comment[], teacherName: string): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "EduLingua 6–9";
  const ws = wb.addWorksheet("Kết quả đọc truyện", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } });
  ws.mergeCells("A1:V1");
  ws.getCell("A1").value = `KẾT QUẢ ĐỌC TRUYỆN – LỚP ${r.cls.name}`;
  ws.getCell("A1").font = { bold: true, size: 14 };
  ws.mergeCells("A2:V2");
  ws.getCell("A2").value = `Giáo viên: ${teacherName} • Xuất lúc ${new Date().toLocaleString("vi-VN")} • Số liệu thực tế từ hệ thống; ô trống = chưa có dữ liệu`;
  ws.getCell("A2").font = { italic: true, size: 10 };
  const header = [
    "Học sinh", "Truyện", "Trạng thái", "Đã xem nội dung (câu)", "Đã nghe đọc mẫu (câu)", "Luyện đọc thành tiếng (câu)", "Bài tập", "Hoàn thành",
    "Thời gian đọc", "Số lần làm bài",
    "Đọc hiểu (gần nhất)", "Từ vựng (gần nhất)", "Điểm gần nhất", "Điểm tốt nhất", "Tiến bộ (điểm %)",
    "Số bản ghi đọc", "Điểm phát âm TB", ...RUBRIC.map((c) => c.label), "Nhận xét",
  ];
  ws.addRow([]);
  const h = ws.addRow(header);
  h.font = { bold: true, color: { argb: "FFFFFFFF" } };
  h.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F766E" } };
  h.alignment = { wrapText: true, vertical: "middle" };
  const commentMap = new Map(comments.map((x) => [`${x.studentId}|${x.storyId}`, x]));
  for (const st of r.students) {
    for (const s of r.stories) {
      const c = st.stories[s.id];
      const g = c.stages;
      const cm = commentMap.get(`${st.id}|${s.id}`);
      ws.addRow([
        st.fullName, s.title, c.statusVi,
        g.viewed.total ? `${g.viewed.count}/${g.viewed.total}` : "",
        g.listened.total ? `${g.listened.count}/${g.listened.total}` : "",
        g.practiced.sentences || "",
        !g.exercises.available ? "Chưa có bài tập" : g.exercises.done ? "Đã nộp" : "Chưa nộp",
        c.completed ? "Có" : "Chưa",
        fmtTime(c.secondsSpent), c.attempts || "",
        c.latest?.comprehension ? `${c.latest.comprehension.correct}/${c.latest.comprehension.total}` : "",
        c.latest?.vocabulary ? `${c.latest.vocabulary.correct}/${c.latest.vocabulary.total}` : "",
        c.latest ? `${c.latest.score}/${c.latest.maxScore}` : "", c.best ? `${c.best.score}/${c.best.maxScore}` : "",
        c.improvement ?? "", c.recordings || "", c.pronunciation ? `${c.pronunciation.avg}% (${c.pronunciation.assessed} bản ghi)` : c.recordings ? "Chưa chấm" : "",
        ...RUBRIC.map((k) => (cm?.rubric ? `${cm.rubric[k.key]}/4` : "")), cm?.comment ?? "",
      ]);
    }
  }
  const widths = [22, 26, 13, 12, 12, 12, 14, 10, 15, 9, 11, 11, 11, 11, 10, 9, 16, 14, 10, 10, 14, 40];
  widths.forEach((w, i) => (ws.getColumn(i + 1).width = w));
  ws.getColumn(header.length).alignment = { wrapText: true, vertical: "top" };
  ws.views = [{ state: "frozen", ySplit: 4, xSplit: 2 }];
  ws.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4, column: header.length } };

  const sum = wb.addWorksheet("Theo truyện");
  sum.addRow(["Truyện", "Level", "Tỷ lệ hoàn thành (đã tiếp nhận nội dung + bài tập nếu có)", "Điểm TB lần gần nhất"]).font = { bold: true };
  for (const s of r.stories) sum.addRow([s.title, s.readingLevel, s.completionRate / 100, s.avgLatestPct === null ? "" : s.avgLatestPct / 100]);
  sum.getColumn(1).width = 32;
  sum.getColumn(3).width = 22;
  sum.getColumn(4).width = 18;
  sum.getColumn(3).numFmt = "0%";
  sum.getColumn(4).numFmt = "0%";
  return Buffer.from(await wb.xlsx.writeBuffer());
}
