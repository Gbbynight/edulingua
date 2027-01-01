/** Câu tiếng Việt có phiên âm /…/ bên trong: phiên âm dùng đúng phông; phiên âm và đuôi từ (-tion, -ed) không bị ngắt giữa chừng khi xuống dòng. */
export function IpaText({ children }: { children: string }) {
  return <>{children.split(/(\/[^/\s]+\/|(?<!\p{L})-[a-z]+)/u).map((s, i) => (i % 2 ? <span key={i} className={s.startsWith("/") ? "ipa whitespace-nowrap" : "whitespace-nowrap"}>{s}</span> : s))}</>;
}
