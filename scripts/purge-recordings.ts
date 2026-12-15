/** Xóa bản ghi âm quá thời hạn lưu trữ (RECORDING_RETENTION_DAYS, mặc định 180 ngày). Chạy hằng ngày bằng cron. */
import { loadEnv } from "./load-env";
loadEnv();
import { closeDb, getDb } from "../src/server/db/client";
import { purgeExpiredRecordings } from "../src/server/services/pronunciation-core";

purgeExpiredRecordings(getDb())
  .then((r) => console.log(r.days ? `✔ Đã xóa ${r.story} bản ghi đọc truyện, ${r.word} bản ghi luyện từ, ${r.retell} bản ghi kể lại cũ hơn ${r.days} ngày.` : "ℹ RECORDING_RETENTION_DAYS=0 → không tự xóa."))
  .then(closeDb)
  .catch(async (e) => {
    console.error(e);
    await closeDb();
    process.exit(1);
  });
