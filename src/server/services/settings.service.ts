import { eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { appSettings } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { can, type Role } from "@/lib/rbac";

/**
 * Cài đặt hệ thống (v0.8.9). Danh sách khóa cố định – không cho đặt khóa tùy ý.
 * Bảng chưa có (production chưa chạy migration 0010) → dùng giá trị mặc định, không lỗi trang.
 */
export const SETTINGS = {
  /** Cho học sinh xem bản dịch THAM KHẢO chưa được giáo viên duyệt (kèm nhãn). Mặc định: KHÔNG. */
  "translations.showDrafts": { default: false, label: "Cho học sinh xem bản dịch tham khảo (chưa duyệt)" },
} as const;
export type SettingKey = keyof typeof SETTINGS;

export async function getSetting(db: DB, key: SettingKey): Promise<boolean> {
  try {
    const [r] = await db.select({ value: appSettings.value }).from(appSettings).where(eq(appSettings.key, key)).limit(1);
    return r ? r.value === true : SETTINGS[key].default;
  } catch (e) {
    if ((e as { code?: string; cause?: { code?: string } }).code === "42P01" || (e as { cause?: { code?: string } }).cause?.code === "42P01") return SETTINGS[key].default;
    throw e;
  }
}

export async function setSetting(db: DB, actor: { id: string; role: Role }, key: SettingKey, value: boolean) {
  if (!can(actor.role, "system.monitor")) throw new ApiError(403, "FORBIDDEN", "Chỉ quản trị viên được đổi cài đặt hệ thống.");
  if (!(key in SETTINGS)) throw new ApiError(422, "VALIDATION", "Cài đặt không tồn tại.");
  const now = new Date();
  await db
    .insert(appSettings)
    .values({ key, value, updatedBy: actor.id, updatedAt: now })
    .onConflictDoUpdate({ target: appSettings.key, set: { value, updatedBy: actor.id, updatedAt: now } })
    .catch((e) => {
      if ((e as { code?: string; cause?: { code?: string } }).cause?.code === "42P01" || (e as { code?: string }).code === "42P01")
        throw new ApiError(503, "MIGRATION_PENDING", "Cơ sở dữ liệu chưa được cập nhật (cần chạy db:migrate).");
      throw e;
    });
  await audit(db, { actorId: actor.id, action: "settings.update", subject: key, meta: { value } });
  return { key, value };
}
