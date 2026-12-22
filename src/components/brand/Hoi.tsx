import { MASCOT_BODY, MASCOT_FACE, MASCOT_INNER, MASCOT_LABEL, type MascotState } from "@/lib/mascot";

/**
 * Linh vật Hồi. Mặc định là hình trang trí (aria-hidden).
 * Truyền `announce` khi trạng thái của linh vật mang thông tin (ví dụ đúng/sai) – nhưng thông tin đó
 * luôn phải có cả chữ bên cạnh, không chỉ dựa vào hình.
 */
export function Hoi({ state = "welcome", size = 64, announce = false, className }: { state?: MascotState; size?: number; announce?: boolean; className?: string }) {
  const f = MASCOT_FACE[state];
  const a11y = announce ? { role: "img" as const, "aria-label": MASCOT_LABEL[state] } : { "aria-hidden": true as const };
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} data-mascot={state} {...a11y}>
      <path d={MASCOT_BODY} fill="#C8651B" />
      <path d={MASCOT_INNER} fill="#E0823A" />
      <circle cx="60" cy="62" r="22" fill="#FFE9C7" />
      {f.eyesFill && <path d={f.eyesFill} fill="#1B2A4A" />}
      {f.eyesLine && <path d={f.eyesLine} stroke="#1B2A4A" strokeWidth="3.2" strokeLinecap="round" fill="none" />}
      <path d={f.mouth} stroke="#1B2A4A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill={f.mouthFill ? "#1B2A4A" : "none"} />
      <path d="M40 86 Q60 96 80 86 L78 93 Q60 103 42 93Z" fill="#8E3F9E" />
    </svg>
  );
}
