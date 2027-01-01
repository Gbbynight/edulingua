"use client";
import { encodeWav, WAV_SAMPLE_RATE } from "./wav";

/**
 * Ghi âm ở trình duyệt → WAV 16 kHz mono (định dạng dịch vụ chấm phát âm cần).
 * Thu trực tiếp mẫu PCM bằng Web Audio, không phụ thuộc codec MediaRecorder
 * (khác nhau giữa Chrome/Safari).
 */
export type Recording = { wav: Uint8Array; durationMs: number; url: string };
export type RecorderHandle = { stop(): Promise<Recording>; cancel(): void; level(): number };

export class RecorderError extends Error {
  constructor(public code: "UNSUPPORTED" | "DENIED" | "NO_DEVICE" | "FAILED", message: string) {
    super(message);
  }
}

export async function startRecording(maxMs = 60_000, onAutoStop?: () => void): Promise<RecorderHandle> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof AudioContext === "undefined") {
    throw new RecorderError("UNSUPPORTED", "Trình duyệt này chưa hỗ trợ ghi âm. Em dùng Chrome, Edge hoặc Safari bản mới nhé.");
  }
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
  } catch (e) {
    const name = (e as DOMException)?.name;
    if (name === "NotAllowedError" || name === "SecurityError") throw new RecorderError("DENIED", "Em chưa cho phép dùng micro. Bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép rồi thử lại.");
    if (name === "NotFoundError") throw new RecorderError("NO_DEVICE", "Không tìm thấy micro trên thiết bị.");
    throw new RecorderError("FAILED", "Không bật được micro. Em thử lại nhé.");
  }
  let ctx: AudioContext, source: MediaStreamAudioSourceNode, proc: ScriptProcessorNode;
  try {
    ctx = new AudioContext();
    source = ctx.createMediaStreamSource(stream);
    proc = ctx.createScriptProcessor(4096, 1, 1);
  } catch {
    stream.getTracks().forEach((t) => t.stop()); // không để đèn micro sáng mãi
    throw new RecorderError("FAILED", "Không bật được micro. Em thử lại nhé.");
  }
  const chunks: Float32Array[] = [];
  let peak = 0;
  proc.onaudioprocess = (ev) => {
    const data = ev.inputBuffer.getChannelData(0);
    chunks.push(new Float32Array(data));
    let p = 0;
    for (let i = 0; i < data.length; i += 16) p = Math.max(p, Math.abs(data[i]));
    peak = p;
  };
  source.connect(proc);
  proc.connect(ctx.destination);
  const started = performance.now();
  let done = false;
  const timer = setTimeout(() => onAutoStop?.(), maxMs);

  const cleanup = () => {
    done = true;
    clearTimeout(timer);
    proc.disconnect();
    source.disconnect();
    stream.getTracks().forEach((t) => t.stop());
  };

  return {
    level: () => peak,
    cancel() {
      if (!done) cleanup();
      void ctx.close();
    },
    async stop() {
      if (done) throw new RecorderError("FAILED", "Đã dừng ghi âm.");
      cleanup();
      const total = chunks.reduce((n, c) => n + c.length, 0);
      const all = new Float32Array(total);
      let off = 0;
      for (const c of chunks) {
        all.set(c, off);
        off += c.length;
      }
      const inRate = ctx.sampleRate;
      await ctx.close();
      const samples = await resample(all, inRate, WAV_SAMPLE_RATE);
      const wav = encodeWav(samples);
      const url = URL.createObjectURL(new Blob([wav as BlobPart], { type: "audio/wav" }));
      return { wav, durationMs: Math.round(performance.now() - started), url };
    },
  };
}

async function resample(input: Float32Array, from: number, to: number): Promise<Float32Array> {
  if (!input.length) return input;
  if (from === to) return input;
  const length = Math.max(1, Math.round((input.length * to) / from));
  if (typeof OfflineAudioContext !== "undefined") {
    const off = new OfflineAudioContext(1, length, to);
    const buf = off.createBuffer(1, input.length, from);
    buf.copyToChannel(input as Float32Array<ArrayBuffer>, 0);
    const src = off.createBufferSource();
    src.buffer = buf;
    src.connect(off.destination);
    src.start();
    return (await off.startRendering()).getChannelData(0);
  }
  // Dự phòng: nội suy tuyến tính
  const out = new Float32Array(length);
  const ratio = from / to;
  for (let i = 0; i < length; i++) {
    const x = i * ratio;
    const i0 = Math.floor(x);
    const i1 = Math.min(i0 + 1, input.length - 1);
    out[i] = input[i0] + (input[i1] - input[i0]) * (x - i0);
  }
  return out;
}
