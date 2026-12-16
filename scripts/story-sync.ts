import { loadEnv } from "./load-env";
loadEnv();
import { eq } from "drizzle-orm";
import { closeDb, getDb } from "../src/server/db/client";
import { stories, users } from "../src/server/db/schema";
import { getSpeechTimingProvider, ttsVoice } from "../src/server/ai/speech-timing";
import { alignStoryAudio, createTtsAudio } from "../src/server/services/story-sync.service";

/**
 * Tạo mốc thời gian từng từ cho NHIỀU truyện một lần (v0.8.8). Cần dịch vụ Azure Speech + nơi lưu file đã cấu hình.
 *   npm run story:sync -- --align --all            căn mốc cho mọi truyện ĐÃ có audio
 *   npm run story:sync -- --tts --all              tạo giọng Azure cho truyện CHƯA có audio
 *   npm run story:sync -- --tts --slug <slug> --replace   thay audio của 1 truyện bằng giọng Azure
 * Ghi nhật ký với tài khoản quản trị viên đầu tiên. Không xóa audio cũ.
 */
const arg = (k: string) => process.argv.includes(k);
const slug = process.argv[process.argv.indexOf("--slug") + 1];

async function main() {
  const mode = arg("--tts") ? "tts" : arg("--align") ? "align" : null;
  if (!mode || (!arg("--all") && !arg("--slug"))) throw new Error("Cách dùng: --align|--tts và --all|--slug <slug> [--replace]");
  const provider = getSpeechTimingProvider();
  if (!provider) throw new Error("Chưa cấu hình AI_SPEECH_PROVIDER=azure, AI_SPEECH_API_KEY, AI_SPEECH_REGION.");
  const db = getDb();
  const [admin] = await db.select({ id: users.id }).from(users).where(eq(users.role, "ADMIN")).limit(1);
  if (!admin) throw new Error("Không có tài khoản quản trị viên để ghi nhật ký.");
  const list = (await db.select({ id: stories.id, slug: stories.slug, audioPath: stories.audioPath, body: stories.body }).from(stories)).filter((s) => s.body && (!slug || s.slug === slug));
  for (const s of list) {
    if (mode === "align" && !s.audioPath) continue;
    if (mode === "tts" && s.audioPath && !arg("--replace")) continue;
    try {
      const r = mode === "tts" ? await createTtsAudio(db, { id: admin.id, role: "ADMIN" }, s.id, { provider, voice: ttsVoice(), replace: arg("--replace") }) : await alignStoryAudio(db, { id: admin.id, role: "ADMIN" }, s.id, { provider });
      console.log(`✓ ${s.slug}: khớp ${Math.round(r.coverage * 100)}% số từ → ${r.granularity === "word" ? "tô từng từ" : "tô theo câu"}`);
    } catch (e) {
      console.log(`✗ ${s.slug}: ${e instanceof Error ? e.message : e}`);
    }
  }
}
main()
  .then(closeDb)
  .catch(async (e) => {
    console.error(e instanceof Error ? e.message : e);
    await closeDb();
    process.exit(1);
  });
