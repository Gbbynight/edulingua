/**
 * Hình minh họa VẼ RIÊNG cho Khám phá Xứ Lạng (SVG, không phải ảnh chụp địa danh):
 * núi đá xanh, ruộng lúa vàng, dải hoa văn chàm gợi thổ cẩm Tày – Nùng. Nhẹ, không tải ảnh ngoài.
 */
export const LS_COLORS = { forest: "#1f5f4a", jade: "#2a9d8f", gold: "#e9b949", rice: "#f4d58d", indigo: "#2b3a67", mist: "#e8f3ef" } as const;

export function BrocadeBand({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 16" preserveAspectRatio="none" aria-hidden>
      <defs>
        <pattern id="ls-brocade" width="24" height="16" patternUnits="userSpaceOnUse">
          <rect width="24" height="16" fill={LS_COLORS.indigo} />
          <path d="M12 2 L20 8 L12 14 L4 8 Z" fill="none" stroke={LS_COLORS.gold} strokeWidth="1.6" />
          <path d="M12 6 L15 8 L12 10 L9 8 Z" fill="#d1495b" />
          <path d="M0 8 L4 8 M20 8 L24 8" stroke={LS_COLORS.jade} strokeWidth="1.6" />
        </pattern>
      </defs>
      <rect width="240" height="16" fill="url(#ls-brocade)" />
    </svg>
  );
}

export function LangSonScene({ className = "", variant = "nature" }: { className?: string; variant?: string }) {
  const sun = variant === "festival" ? "#f28f3b" : LS_COLORS.gold;
  return (
    <svg className={className} viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Hình minh họa phong cảnh núi đồi và ruộng lúa (vẽ minh họa)">
      <defs>
        <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe9e1" />
          <stop offset="1" stopColor="#f6f1dc" />
        </linearGradient>
      </defs>
      <rect width="800" height="320" fill="url(#ls-sky)" />
      <circle cx="640" cy="80" r="34" fill={sun} opacity="0.85" />
      {/* núi đá xa */}
      <path d="M0 210 Q60 120 110 190 Q150 90 210 180 Q260 110 320 190 Q380 70 450 180 Q510 120 560 185 Q620 100 690 190 Q740 140 800 175 L800 320 L0 320 Z" fill="#7fb7a4" opacity="0.7" />
      {/* núi gần */}
      <path d="M0 240 Q70 160 140 230 Q200 150 270 228 Q340 170 410 232 Q470 160 540 230 Q610 175 680 236 Q740 190 800 226 L800 320 L0 320 Z" fill={LS_COLORS.forest} />
      {/* ruộng bậc thang */}
      <path d="M0 262 Q200 240 400 258 Q600 276 800 252 L800 320 L0 320 Z" fill={LS_COLORS.rice} />
      <path d="M0 282 Q220 262 420 280 Q610 296 800 274 L800 320 L0 320 Z" fill={LS_COLORS.gold} />
      <path d="M0 302 Q240 286 430 300 Q620 312 800 296 L800 320 L0 320 Z" fill="#8fbf5a" />
      {/* nhà sàn nhỏ */}
      <g transform="translate(150 236)">
        <rect x="0" y="10" width="34" height="14" fill="#8a5a3b" />
        <path d="M-4 12 L17 0 L38 12 Z" fill={LS_COLORS.indigo} />
        <path d="M4 24 V32 M30 24 V32" stroke="#5b3a26" strokeWidth="2" />
      </g>
      {variant === "festival" && (
        <g fill="#d1495b">
          <circle cx="520" cy="140" r="9" />
          <circle cx="560" cy="128" r="9" />
          <circle cx="600" cy="140" r="9" />
          <path d="M500 132 H620" stroke="#7a2a33" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}
