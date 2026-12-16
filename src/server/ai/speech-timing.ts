import "server-only";
import type { TimedToken } from "@/lib/word-timing";

/**
 * Nguồn mốc thời gian từng từ (v0.8.8). Chỉ dùng dịch vụ THẬT cấu hình ở server:
 *  AI_SPEECH_PROVIDER=azure, AI_SPEECH_API_KEY, AI_SPEECH_REGION (khóa chỉ đọc ở server).
 *  - synthesize(): Azure TTS + sự kiện WordBoundary (thời điểm thật từng từ trong audio tạo ra);
 *  - transcribe(): Azure Fast Transcription – nhận dạng audio giáo viên tải lên, trả về mốc từng từ
 *    (sau đó căn với văn bản truyện = forced alignment, xem src/lib/word-timing.ts).
 * Chưa cấu hình → null: giao diện báo rõ, tô sáng theo câu, KHÔNG giả lập mốc từng từ.
 */
export type SpeechTimingProvider = {
  name: string;
  synthesize(text: string, voice: string): Promise<{ audio: Buffer; mime: string; boundaries: TimedToken[] }>;
  transcribe(audio: Buffer, mime: string, locale?: string): Promise<TimedToken[]>;
};

export const DEFAULT_TTS_VOICE = "en-US-JennyNeural";
export const ttsVoice = () => process.env.AI_TTS_VOICE || DEFAULT_TTS_VOICE;

export function getSpeechTimingProvider(): SpeechTimingProvider | null {
  const provider = (process.env.AI_SPEECH_PROVIDER ?? "").toLowerCase();
  const key = process.env.AI_SPEECH_API_KEY ?? "";
  const region = process.env.AI_SPEECH_REGION ?? "";
  if (provider === "azure" && key && region) return azureTiming(key, region);
  return null;
}

const TICKS_PER_MS = 10_000;

/** Sự kiện WordBoundary → mốc từ (bỏ ranh giới dấu câu/câu). Thuần – có unit test. */
export function boundariesFromEvents(events: { audioOffset: number; duration: number; text: string; boundaryType: string | number }[]): TimedToken[] {
  return events
    .filter((e) => String(e.boundaryType) === "WordBoundary" || e.boundaryType === 0)
    .map((e) => ({ text: e.text, startMs: Math.round(e.audioOffset / TICKS_PER_MS), endMs: Math.round((e.audioOffset + e.duration) / TICKS_PER_MS) }));
}

/** Kết quả Fast Transcription → mốc từ. Thuần – có unit test. */
export function wordsFromFastTranscription(json: unknown): TimedToken[] {
  const phrases = (json as { phrases?: { words?: { text: string; offsetMilliseconds: number; durationMilliseconds: number }[] }[] }).phrases ?? [];
  const out: TimedToken[] = [];
  for (const p of phrases) for (const w of p.words ?? []) out.push({ text: w.text, startMs: w.offsetMilliseconds, endMs: w.offsetMilliseconds + w.durationMilliseconds });
  return out.sort((a, b) => a.startMs - b.startMs);
}

const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function azureTiming(key: string, region: string): SpeechTimingProvider {
  return {
    name: "azure",
    async synthesize(text, voice) {
      const sdk = await import("microsoft-cognitiveservices-speech-sdk");
      const cfg = sdk.SpeechConfig.fromSubscription(key, region);
      cfg.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Audio24Khz96KBitRateMonoMp3;
      // Bật WordBoundary cho cả dấu câu để lọc chính xác; đọc ở tốc độ chuẩn (học sinh tự chỉnh tốc độ khi nghe)
      cfg.setProperty(sdk.PropertyId.SpeechServiceResponse_RequestWordBoundary, "true");
      const synth = new sdk.SpeechSynthesizer(cfg, null as unknown as undefined);
      const events: { audioOffset: number; duration: number; text: string; boundaryType: string | number }[] = [];
      synth.wordBoundary = (_s, e) => events.push({ audioOffset: e.audioOffset, duration: e.duration, text: e.text, boundaryType: String(e.boundaryType) });
      const lang = voice.slice(0, 5);
      const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}"><voice name="${escapeXml(voice)}">${escapeXml(text)}</voice></speak>`;
      const result = await new Promise<import("microsoft-cognitiveservices-speech-sdk").SpeechSynthesisResult>((resolve, reject) =>
        synth.speakSsmlAsync(ssml, resolve, (err) => reject(new Error(String(err)))),
      ).finally(() => synth.close());
      if (result.reason !== sdk.ResultReason.SynthesizingAudioCompleted) {
        const details = sdk.CancellationDetails.fromResult(result as never);
        throw new Error(`Azure TTS không tạo được giọng đọc: ${details?.errorDetails || result.errorDetails || "lỗi không rõ"}`);
      }
      return { audio: Buffer.from(result.audioData), mime: "audio/mpeg", boundaries: boundariesFromEvents(events) };
    },
    async transcribe(audio, mime, locale = "en-US") {
      const form = new FormData();
      form.append("audio", new Blob([new Uint8Array(audio)], { type: mime }), "audio");
      form.append("definition", JSON.stringify({ locales: [locale] }));
      const res = await fetch(`https://${encodeURIComponent(region)}.api.cognitive.microsoft.com/speechtotext/transcriptions:transcribe?api-version=2024-11-15`, {
        method: "POST",
        headers: { "Ocp-Apim-Subscription-Key": key },
        body: form,
        signal: AbortSignal.timeout(55_000),
      });
      if (!res.ok) throw new Error(res.status === 401 || res.status === 403 ? "Khóa dịch vụ giọng nói không hợp lệ hoặc đã hết hạn." : `Dịch vụ nhận dạng giọng nói báo lỗi (${res.status}).`);
      return wordsFromFastTranscription(await res.json());
    },
  };
}
