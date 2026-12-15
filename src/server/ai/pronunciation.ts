import "server-only";
import { AssessmentError, parseAzureResult, type AzureResponse, type PronunciationResult } from "@/lib/pronunciation";

/**
 * Dịch vụ chấm phát âm. Chỉ dùng nhà cung cấp thật được cấu hình ở server
 * (AI_SPEECH_PROVIDER=azure, AI_SPEECH_API_KEY, AI_SPEECH_REGION). Khóa chỉ đọc ở server.
 * Không cấu hình → null: hệ thống lưu bản ghi, báo "chưa cấu hình", KHÔNG tạo điểm.
 */
export type Accent = "en-US" | "en-GB";
export type PronunciationAssessor = {
  name: string;
  assess(wav: Buffer, referenceText: string, accent?: Accent): Promise<PronunciationResult>;
};

export function getPronunciationAssessor(): PronunciationAssessor | null {
  const provider = (process.env.AI_SPEECH_PROVIDER ?? "").toLowerCase();
  const key = process.env.AI_SPEECH_API_KEY ?? "";
  const region = process.env.AI_SPEECH_REGION ?? "";
  if (provider === "azure" && key && region) return azureAssessor(key, region);
  return null;
}

export function assessorStatus(): { configured: boolean; message: string } {
  const provider = (process.env.AI_SPEECH_PROVIDER ?? "").toLowerCase();
  if (getPronunciationAssessor()) return { configured: true, message: "Dịch vụ chấm phát âm đã sẵn sàng." };
  if (provider && provider !== "azure") return { configured: false, message: `Nhà cung cấp "${provider}" chưa được hỗ trợ. Hiện hỗ trợ: azure.` };
  if (provider === "azure" && !process.env.AI_SPEECH_REGION) return { configured: false, message: "Thiếu vùng dịch vụ (AI_SPEECH_REGION)." };
  return { configured: false, message: "Dịch vụ chấm phát âm chưa được cấu hình." };
}

/** Chuyển mã lỗi HTTP của nhà cung cấp thành thông báo dễ hiểu. */
export function providerError(status: number): AssessmentError {
  if (status === 401 || status === 403) return new AssessmentError("AUTH", "Khóa dịch vụ chấm phát âm không hợp lệ hoặc đã hết hạn. Bản ghi đã được lưu; vui lòng báo quản trị viên.");
  if (status === 429) return new AssessmentError("PROVIDER_QUOTA", "Dịch vụ chấm phát âm đang quá tải hoặc đã hết hạn mức của nhà cung cấp. Bản ghi đã được lưu, em thử chấm lại sau nhé.");
  if (status === 400 || status === 415) return new AssessmentError("BAD_RESPONSE", "Dịch vụ không đọc được bản ghi. Em ghi âm lại nhé.");
  return new AssessmentError("PROVIDER", `Dịch vụ chấm phát âm báo lỗi (${status}). Bản ghi đã được lưu, có thể chấm lại sau.`);
}

function azureAssessor(key: string, region: string): PronunciationAssessor {
  return {
    name: "azure",
    async assess(wav, referenceText, accent = "en-US") {
      const config = {
        ReferenceText: referenceText,
        GradingSystem: "HundredMark",
        Granularity: "Phoneme",
        Dimension: "Comprehensive",
        PhonemeAlphabet: "IPA",
        EnableMiscue: true,
      };
      const lang = accent === "en-GB" ? "en-GB" : "en-US";
      const url = `https://${encodeURIComponent(region)}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=${lang}&format=detailed`;
      let res: Response;
      try {
        res = await fetch(url, {
          method: "POST",
          headers: {
            "Ocp-Apim-Subscription-Key": key,
            "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000",
            "Pronunciation-Assessment": Buffer.from(JSON.stringify(config)).toString("base64"),
            Accept: "application/json",
          },
          body: new Uint8Array(wav),
          signal: AbortSignal.timeout(20_000),
        });
      } catch (e) {
        const timeout = (e as Error)?.name === "TimeoutError";
        throw new AssessmentError("NETWORK", timeout ? "Dịch vụ chấm phát âm phản hồi quá lâu. Bản ghi đã được lưu, em thử chấm lại nhé." : "Không kết nối được dịch vụ chấm phát âm (lỗi mạng). Bản ghi đã được lưu, em thử chấm lại sau nhé.");
      }
      if (!res.ok) throw providerError(res.status);
      return parseAzureResult((await res.json()) as AzureResponse);
    },
  };
}
