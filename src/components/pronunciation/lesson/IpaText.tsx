/** Câu tiếng Việt có phiên âm /…/ bên trong: phiên âm dùng đúng phông và không bị ngắt giữa chừng khi xuống dòng. */
export function IpaText({ children }: { children: string }) {
  return <>{children.split(/(\/[^/\s]+\/)/).map((s, i) => (i % 2 ? <span key={i} className="ipa whitespace-nowrap">{s}</span> : s))}</>;
}
