export const DIFFICULTY: Record<string, { label: string; cls: string }> = {
  NHAN_BIET: { label: "Nhận biết", cls: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  THONG_HIEU: { label: "Thông hiểu", cls: "bg-sky-50 text-sky-800 border-sky-200" },
  VAN_DUNG: { label: "Vận dụng", cls: "bg-amber-50 text-amber-900 border-amber-200" },
  VAN_DUNG_CAO: { label: "Vận dụng cao • HSG", cls: "bg-rose-50 text-rose-800 border-rose-200" },
};

const LETTERS = ["A", "B", "C", "D", "E", "F"];

/** Hiển thị đáp án/ câu trả lời dạng chữ: "B. since" hoặc chuỗi điền từ. */
export function answerLabel(options: string[] | null, value: string | number | null | undefined): string {
  if (value === null || value === undefined || value === "") return "(bỏ trống)";
  if (options && Number.isInteger(Number(value)) && typeof value !== "string") {
    const opt = options[Number(value)] ?? "?";
    return /^[A-D]\. /.test(opt) ? opt : `${LETTERS[Number(value)]}. ${opt}`;
  }
  if (options && /^\d+$/.test(String(value))) {
    const i = Number(value);
    const opt = options[i] ?? "?";
    return /^[A-D]\. /.test(opt) ? opt : `${LETTERS[i]}. ${opt}`;
  }
  return String(value);
}

/** Các cách trả lời đúng để hiển thị: bỏ bản chỉ khác dấu phẩy, gạch chéo, khoảng trắng ("does, clean" = "does clean"). */
export function acceptedLabels(accepted: string[]): string[] {
  const seen = new Set<string>();
  return accepted.filter((a) => {
    const k = a.toLowerCase().replace(/[\s,./…!?]+/g, "");
    return !seen.has(k) && Boolean(seen.add(k));
  });
}

export function correctLabel(options: string[] | null, answer: { correctIndex?: number; accepted?: string[] }): string {
  if (answer.correctIndex !== undefined) return answerLabel(options, answer.correctIndex);
  const all = acceptedLabels(answer.accepted ?? []);
  // Bài sửa lỗi nhận cả cụm chứa phần đã sửa ("lives", "lives in", cả câu) → chỉ hiện phần ngắn nhất
  const labels = all.filter((a, i) => !all.slice(0, i).some((b) => ` ${a.toLowerCase()} `.includes(` ${b.toLowerCase()} `)));
  const shown = labels.length > 4 ? labels.slice(0, 3) : labels;
  return shown.join(" / ") + (shown.length < labels.length ? " (và các cách viết tương đương)" : "");
}

/** Câu nhắc "đang chờ rà soát" chỉ đúng với bộ đề ở trạng thái Thử nghiệm; bộ đã phát hành thì không hiện. */
export const isTrial = (status: string) => status === "IN_REVIEW";

/** Ghi chú nguồn của bộ đề. Bộ đã phát hành (hoặc lưu trữ sau đó): bỏ cụm "chờ giáo viên duyệt" ghi từ lúc còn là bản nháp. */
export function sourceNoteFor(note: string | null, status: string): string | null {
  if (!note || status === "DRAFT" || isTrial(status)) return note;
  const rest = note.replace(/\s*\(\s*(?:đang )?chờ giáo viên duyệt\s*\)/i, "").replace(/\s*[;,.–-]?\s*(?:đang )?chờ giáo viên duyệt(?=\s*(?:\.|$))/i, "").trim();
  return /\p{L}/u.test(rest) ? rest : null;
}
