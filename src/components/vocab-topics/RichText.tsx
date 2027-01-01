/** Từ tiếng Anh nằm giữa câu tiếng Việt đặt trong **…** để in đậm, tránh đọc nhầm thành tiếng Việt. */
export function RichText({ text }: { text: string }) {
  return <>{text.split("**").map((x, i) => (i % 2 ? <strong key={i} lang="en" className="text-ngoc-dam">{x}</strong> : x))}</>;
}
