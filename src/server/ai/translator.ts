import "server-only";

/**
 * Dịch máy Anh → Việt để tạo BẢN NHÁP bản dịch câu truyện (giáo viên sửa & duyệt trước khi coi là chuẩn).
 * Chỉ dùng dịch vụ thật cấu hình ở server: AI_TRANSLATOR_PROVIDER=azure, AI_TRANSLATOR_API_KEY, AI_TRANSLATOR_REGION.
 * Kết quả được lưu CSDL – không gọi dịch mỗi lần học sinh bấm “Dịch”.
 */
export type Translator = { name: string; translate(sentences: string[]): Promise<string[]> };

export function getTranslator(): Translator | null {
  const provider = (process.env.AI_TRANSLATOR_PROVIDER ?? "").toLowerCase();
  const key = process.env.AI_TRANSLATOR_API_KEY ?? "";
  const region = process.env.AI_TRANSLATOR_REGION ?? "";
  if (provider === "azure" && key) return azureTranslator(key, region);
  return null;
}

function azureTranslator(key: string, region: string): Translator {
  return {
    name: "azure",
    async translate(sentences) {
      const out: string[] = [];
      // Giới hạn mỗi yêu cầu: 100 câu / 10.000 ký tự
      for (let i = 0; i < sentences.length; i += 50) {
        const chunk = sentences.slice(i, i + 50);
        const res = await fetch("https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=en&to=vi", {
          method: "POST",
          headers: { "Ocp-Apim-Subscription-Key": key, ...(region ? { "Ocp-Apim-Subscription-Region": region } : {}), "Content-Type": "application/json" },
          body: JSON.stringify(chunk.map((Text) => ({ Text }))),
          signal: AbortSignal.timeout(30_000),
        });
        if (!res.ok) throw new Error(res.status === 401 || res.status === 403 ? "Khóa dịch vụ dịch không hợp lệ hoặc đã hết hạn." : `Dịch vụ dịch báo lỗi (${res.status}).`);
        const json = (await res.json()) as { translations: { text: string }[] }[];
        out.push(...json.map((r) => r.translations[0]?.text ?? ""));
      }
      return out;
    },
  };
}
