import "server-only";

function read(name: string, fallback?: string): string {
  const v = process.env[name];
  if (v === undefined || v === "") {
    if (fallback !== undefined) return fallback;
    throw new Error(`Thiếu biến môi trường bắt buộc: ${name}`);
  }
  return v;
}

export const env = {
  get databaseUrl() {
    return read("DATABASE_URL");
  },
  get appUrl() {
    return read("APP_URL", "http://localhost:3000");
  },
  get sessionTtlHours() {
    return Number(read("SESSION_TTL_HOURS", "168"));
  },
  get cookieSecure() {
    return read("COOKIE_SECURE", "false") === "true";
  },
  /** AI is only "configured" when a provider AND key exist server-side. */
  get aiConfigured() {
    return Boolean(process.env.AI_LLM_PROVIDER && process.env.AI_LLM_API_KEY);
  },
  get speechConfigured() {
    return Boolean(process.env.AI_SPEECH_PROVIDER && process.env.AI_SPEECH_API_KEY);
  },
};
