export type ApiErrorBody = { error: { code: string; message: string; details?: Record<string, string> } };

export class ClientApiError extends Error {
  constructor(public status: number, public code: string, message: string, public details?: Record<string, string>) {
    super(message);
  }
}

/** Mất kết nối hoặc lỗi máy chủ: thao tác ghi có thể đã hoàn tất dù không nhận được phản hồi. */
export const isOutcomeUnknown = (e: unknown) => e instanceof ClientApiError && (e.status === 0 || e.status >= 500);

/** Gọi API nội bộ, chuẩn hóa lỗi (kể cả mất mạng) thành thông điệp tiếng Việt. */
export async function apiFetch<T>(url: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const { json, ...rest } = init;
  let res: Response;
  try {
    res = await fetch(url, {
      ...rest,
      headers: { ...(json !== undefined ? { "Content-Type": "application/json" } : {}), ...rest.headers },
      body: json !== undefined ? JSON.stringify(json) : rest.body,
    });
  } catch {
    throw new ClientApiError(0, "NETWORK", "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.");
  }
  const data = (await res.json().catch(() => null)) as T | ApiErrorBody | null;
  if (!res.ok) {
    const err = (data as ApiErrorBody | null)?.error;
    throw new ClientApiError(res.status, err?.code ?? "HTTP_" + res.status, err?.message ?? "Có lỗi xảy ra, vui lòng thử lại.", err?.details);
  }
  return data as T;
}
