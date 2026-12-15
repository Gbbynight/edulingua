#!/usr/bin/env node
// Tạo file .env từ .env.example (không ghi đè nếu đã có).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

if (existsSync(".env")) {
  console.log("✔ Đã có file .env – giữ nguyên.");
} else {
  const password = process.argv[2] || "edulingua_dev";
  const content = readFileSync(".env.example", "utf8")
    .replaceAll("CHANGE_ME", password)
    .replace(/^RECORDING_ENCRYPTION_KEY=$/m, `RECORDING_ENCRYPTION_KEY=${randomBytes(32).toString("hex")}`);
  writeFileSync(".env", content);
  console.log(`✔ Đã tạo file .env (mật khẩu CSDL: ${password}).`);
}

// Bổ sung khóa mã hóa bản ghi âm cho file .env cũ (tạo trước v0.7.0)
const cur = readFileSync(".env", "utf8");
if (!/^RECORDING_ENCRYPTION_KEY=[0-9a-fA-F]{64}$/m.test(cur)) {
  const key = randomBytes(32).toString("hex");
  const next = /^RECORDING_ENCRYPTION_KEY=.*$/m.test(cur) ? cur.replace(/^RECORDING_ENCRYPTION_KEY=.*$/m, `RECORDING_ENCRYPTION_KEY=${key}`) : `${cur.trimEnd()}\nRECORDING_ENCRYPTION_KEY=${key}\n`;
  writeFileSync(".env", next);
  console.log("✔ Đã tạo khóa mã hóa bản ghi âm (RECORDING_ENCRYPTION_KEY) trong .env.");
}
