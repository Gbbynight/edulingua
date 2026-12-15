#!/usr/bin/env node
// Tạo file .env từ .env.example (không ghi đè nếu đã có).
import { existsSync, readFileSync, writeFileSync } from "node:fs";

if (existsSync(".env")) {
  console.log("✔ Đã có file .env – giữ nguyên.");
} else {
  const password = process.argv[2] || "edulingua_dev";
  const content = readFileSync(".env.example", "utf8").replaceAll("CHANGE_ME", password);
  writeFileSync(".env", content);
  console.log(`✔ Đã tạo file .env (mật khẩu CSDL: ${password}).`);
}
