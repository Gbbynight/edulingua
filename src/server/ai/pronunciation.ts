import "server-only";
import { AssessmentError, parseAzureResult, type AzureResponse, type PronunciationResult } from "@/lib/pronunciation";

/**
 * Dịch vụ chấm phát âm. Chỉ dùng nhà cung cấp thật được cấu hình ở server
 * (AI_SPEECH_PROVIDER=azure, AI_SPEECH_API_KEY, AI_SPEECH_REGION).
 * Không cấu hình → trả về null: hệ thống lưu bản ghi và báo "chưa cấu hình",
 * KHÔNG tạo điểm.
 */
export type PronunciationAssessor = {
  name: string;
  assess(wav: Buffer, referenceText: string): Promise<PronunciationResult>;
};

export function getPronunciationAssessor(): PronunciationAssessor | null {
  const provider = (process.env.AI_SPEECH_PROVIDER ?? "").toLowerCase();
  const key = process.env.AI_SPEECH_API_KEY ?? "";
  const region = process.env.AI_SPEECH_REGION ?? "";
  if (provider === "azure" && key && region) return azureAssessor(key, region);
  return null;
}

/** Lý do chưa chấm được, hiển thị cho người dùng. */
export function assessorStatus(): { configured: boolean; message: string } {
  const provider = (process.env.AI_SPEECH_PROVIDER ?? "").toLowerCase();
  if (getPronunciationAssessor()) return { configured: true, message: "Dịch vụ chấm phát âm đã sẵn sàng." };
  if (provider && provider !== "azure") return { configured: false, message: `Nhà cung cấp "${provider}" chưa được hỗ trợ. Hiện hỗ trợ: azure.` };
  return { configured: false, message: "Dịch vụ chấm phát âm chưa được cấu hình." };
}

function azureAssessor(key: string, region: string): PronunciationAssessor {
  return {
    name: "azure",
    async assess(wav, referenceText) {
      const config = {
        ReferenceText: referenceText,
        GradingSystem: "HundredMark",
        Granularity: "Phoneme",
        Dimension: "Comprehensive",
        PhonemeAlphabet: "IPA",
        EnableMiscue: true,
      };
      const url = `https://${encodeURIComponent(region)}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=en-US&format=detailed`;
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
      } catch {
        throw new AssessmentError("PROVIDER", "Không kết nối được dịch vụ chấm phát âm. Bản ghi đã được lưu, em thử chấm lại sau nhé.");
      }
      if (!res.ok) {
        throw new AssessmentError("PROVIDER", `Dịch vụ chấm phát âm báo lỗi (${res.status}). Bản ghi đã được lưu, có thể chấm lại sau.`);
      }
      return parseAzureResult((await res.json()) as AzureResponse);
    },
  };
}
