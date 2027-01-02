import { createServer, type Server } from "node:http";

/**
 * Máy chủ AI GIẢ cho kiểm thử: nói đúng giao thức của Anthropic (SSE) để chạy nguyên SDK thật, không tốn tiền, không ra mạng.
 * Câu trả lời dựng từ chính dữ liệu gửi lên: luôn chọn phương án thứ hai (B), riêng câu có chữ "[ai:X]" trong đề thì chọn X; "[ai:lỗi]" thì báo máy chủ quá tải.
 */
type Q = { ref: string; number: string; type: string; prompt: string; options?: string[]; teacherAnswer?: string[] };
type Body = { model: string; system: string; max_tokens: number; messages: { content: string }[]; output_config: { effort: string; format: { type: string; schema: unknown } } };
export type Reply = { data?: unknown; text?: string; stop?: string; status?: number; error?: string; cut?: boolean; delay?: number; usage?: { input: number; output: number } };

export function defaultReply(b: Body): Reply {
  if (b.messages[0].content.includes("[ai:lỗi]")) return { status: 529 };
  const d = JSON.parse(b.messages[0].content) as { text?: string; passage?: string; transcript?: string; part: string; instructions: string; questions: Q[] };
  const pick = (q: Q) => /\[ai:([A-L])\]/.exec(q.prompt)?.[1] ?? "B";
  const ans = (q: Q) => ({ letters: q.options ? [pick(q)] : [], texts: q.options ? [] : ["right answer"] });
  if (b.system.includes("solve each question yourself"))
    return { data: { items: d.questions.map((q) => ({ ref: q.ref, ...ans(q), confident: true, issue: q.prompt.includes("[ai:mơ hồ]") ? "AMBIGUOUS" : "NONE", issueNote: q.prompt.includes("[ai:mơ hồ]") ? "Hai phương án đều hợp nghĩa." : "", reason: `Vì câu ${q.number} cần phương án này.`, level: "TH", topic: "Thì hiện tại đơn" })) } };
  if (b.system.includes("worked explanation"))
    return {
      data: {
        items: d.questions.map((q) => {
          const a = ans(q);
          const agree = !q.teacherAnswer || !q.options || q.teacherAnswer[0].startsWith(a.letters[0]);
          return { ref: q.ref, agree, confident: true, issue: "NONE", issueNote: "", reason: agree ? "" : "Chủ ngữ số ít nên động từ phải chia.", ...a, translation: "Bản dịch câu hỏi.", knowledge: "Thì hiện tại đơn.", formula: "S + V(s/es)", clue: "every day", why: "Chủ ngữ số ít.", wrong: (q.options ?? []).filter((o) => !o.startsWith(a.letters[0])).map((option) => ({ option, why: "Sai dạng động từ." })), evidence: "", mistake: "Quên thêm s.", example: "She walks to school. (Cô ấy đi bộ tới trường.)" };
        }),
      },
    };
  if (b.system.includes("writing or speaking task"))
    return { data: { items: d.questions.map((q) => ({ ref: q.ref, ideas: "Nêu ý chính.", language: "because: vì", outline: "Mở, thân, kết.", alternatives: "", sample: "My best friend is Lan.", rubric: "Nội dung: 50%: đủ ý\nNgôn ngữ: 50%: đúng ngữ pháp" })) } };
  if (b.system.includes("raw text"))
    return { data: { groups: [{ continues: false, part: "LANGUAGE", section: "", title: "Part 1", instructions: "", passage: "", questions: d.text!.split("\n").filter((l) => /^\*\s/.test(l)).map((l, i) => ({ number: String(i + 1), type: "TEXT", prompt: l.slice(2), options: [], letters: [], texts: [] })) }] } };
  return {
    data: {
      instructions: "Choose the best answer.",
      passage: d.passage ? "A brand new passage about robots that clean the quiet river near our town." : "",
      transcript: d.part === "LISTENING" ? "Mai: Where is the new museum?\nNam: It opened beside the old market." : "",
      questions: d.questions.map((q) => ({ ref: q.ref, prompt: q.options ? `Fresh sentence ${q.number}: my uncle ______ two small boats every winter.` : `Fresh gap ${q.number}: they ______ here yesterday evening.`, options: (q.options ?? []).map((_, i) => `choice ${q.number}${"abcdefgh"[i]}`), letters: q.options ? ["C"] : [], texts: q.options ? [] : ["came"], sample: "", rubric: "", explanation: "“choice” hợp nghĩa nhất." })),
    },
  };
}

export async function startFakeAnthropic(port = 0, reply: (b: Body) => Reply | Promise<Reply> = defaultReply) {
  const calls: Body[] = [];
  const state = { reply };
  const server: Server = createServer(async (req, res) => {
    const json = (code: number, v: unknown) => res.writeHead(code, { "content-type": "application/json" }).end(JSON.stringify(v));
    if (req.method === "GET" && req.url?.startsWith("/v1/models/")) return json(200, { type: "model", id: req.url.split("/").pop(), display_name: "Fake", created_at: "2026-01-01T00:00:00Z" });
    if (req.method === "GET") return json(200, { ok: true, calls: calls.length });
    let raw = "";
    for await (const c of req) raw += c;
    const body = JSON.parse(raw) as Body;
    calls.push(body);
    const r = await state.reply(body);
    if (r.delay) await new Promise((ok) => setTimeout(ok, r.delay));
    if (r.status) return json(r.status, { type: "error", error: { type: "api_error", message: r.error ?? "fake error" } });
    const text = r.text ?? JSON.stringify(r.data);
    const u = r.usage ?? { input: Math.ceil(raw.length / 3), output: Math.ceil(text.length / 3) };
    res.writeHead(200, { "content-type": "text/event-stream" });
    const send = (type: string, v: object) => res.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...v })}\n\n`);
    send("message_start", { message: { id: "msg_fake", type: "message", role: "assistant", model: body.model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: u.input, output_tokens: 1 } } });
    send("content_block_start", { index: 0, content_block: { type: "text", text: "" } });
    send("content_block_delta", { index: 0, delta: { type: "text_delta", text: r.cut ? text.slice(0, 20) : text } });
    if (r.cut) return void setTimeout(() => res.destroy(), 50);
    send("content_block_stop", { index: 0 });
    send("message_delta", { delta: { stop_reason: r.stop ?? "end_turn", stop_sequence: null }, usage: { output_tokens: u.output } });
    send("message_stop", {});
    res.end();
  });
  await new Promise<void>((ok) => server.listen(port, "127.0.0.1", ok));
  const at = server.address() as { port: number };
  return { url: `http://127.0.0.1:${at.port}`, calls, state, close: () => new Promise<void>((ok) => { server.closeAllConnections(); server.close(() => ok()); }) };
}
