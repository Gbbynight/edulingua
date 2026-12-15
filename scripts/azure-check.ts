/**
 * Kiểm tra kết nối Azure Pronunciation Assessment bằng KHÓA THẬT (đọc từ .env).
 *   npm run azure:check -- <file.wav> "<câu/từ tham chiếu>" [en-US|en-GB]
 * File WAV: ghi âm giọng người đọc đúng câu tham chiếu (PCM 16 kHz mono – có thể tải bản ghi từ web: nút nghe lại → Lưu).
 * In ra kết quả thô của dịch vụ để đối chiếu. Không lưu gì vào CSDL.
 */
import { loadEnv } from "./load-env";
loadEnv();
import { readFileSync } from "node:fs";
import { assessorStatus, getPronunciationAssessor } from "../src/server/ai/pronunciation";
import { parseWavHeader } from "../src/lib/wav";

const [file, text, accent] = process.argv.slice(2);
async function main() {
  const st = assessorStatus();
  console.log(`Trạng thái: ${st.message}`);
  const a = getPronunciationAssessor();
  if (!a) process.exit(2);
  if (!file || !text) {
    console.error('Cách dùng: npm run azure:check -- <file.wav> "<câu tham chiếu>" [en-US|en-GB]');
    process.exit(1);
  }
  const wav = readFileSync(file);
  const info = parseWavHeader(new Uint8Array(wav));
  if (!info || info.sampleRate !== 16000 || info.channels !== 1) {
    console.error("File cần là WAV PCM 16 kHz mono.", info);
    process.exit(1);
  }
  const t0 = Date.now();
  const r = await a.assess(wav, text, accent === "en-GB" ? "en-GB" : "en-US");
  console.log(`✔ Azure trả kết quả sau ${Date.now() - t0} ms – nhận dạng: "${r.recognized}"`);
  console.log(`  Tổng ${r.overall.pron}% • chính xác ${r.overall.accuracy} • trôi chảy ${r.overall.fluency} • đầy đủ ${r.overall.completeness}`);
  for (const w of r.words) console.log(`  - ${w.word}: ${w.accuracy}% ${w.errorType}${w.phonemes.length ? " | " + w.phonemes.map((p) => `/${p.phoneme}/ ${p.accuracy}`).join(", ") : ""}`);
}
main().catch((e) => {
  console.error("✖", e instanceof Error ? e.message : e);
  process.exit(1);
});
