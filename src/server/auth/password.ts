import { hash, verify } from "@node-rs/argon2";

// Argon2id – tham số theo khuyến nghị OWASP (m=19 MiB, t=2, p=1)
const OPTIONS = { memoryCost: 19456, timeCost: 2, parallelism: 1 } as const;

export function hashPassword(plain: string): Promise<string> {
  return hash(plain, OPTIONS);
}

export async function verifyPassword(hashed: string, plain: string): Promise<boolean> {
  try {
    return await verify(hashed, plain);
  } catch {
    return false;
  }
}

// Hash giả dùng khi không tìm thấy tài khoản để thời gian phản hồi tương đương
// (giảm rủi ro dò tìm tài khoản qua thời gian xử lý).
let dummyHash: Promise<string> | null = null;
export function getDummyHash(): Promise<string> {
  dummyHash ??= hash("dummy-password-for-timing-1", OPTIONS);
  return dummyHash;
}
