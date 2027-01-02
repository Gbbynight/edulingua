import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { Fox } from "@/components/brand/Fox";

export type HubItem = { href: string; title: string; note: string; Icon: LucideIcon };

/** Mỗi thẻ một màu riêng để em nhớ chỗ theo màu. Chữ trên nền đạt tương phản AA. */
const BOLD = {
  orange: { card: "bg-[#c94a12] text-white", tile: "bg-white text-[#b4400c]", arrow: "text-[#b4400c]" },
  gold: { card: "bg-[#ffce54] text-cham", tile: "bg-cham text-[#ffce54]", arrow: "text-cham" },
  blue: { card: "bg-[#1f5cc0] text-white", tile: "bg-white text-[#1f5cc0]", arrow: "text-[#1f5cc0]" },
} as const;

const SOFT = {
  green: { card: "bg-[#d3f3e6]", tile: "bg-[#0a7a63]", arrow: "text-[#0a7a63]" },
  orange: { card: "bg-[#ffe2c7]", tile: "bg-[#b4500f]", arrow: "text-[#b4500f]" },
  violet: { card: "bg-[#eaddff]", tile: "bg-[#7a3fb8]", arrow: "text-[#7a3fb8]" },
  blue: { card: "bg-[#d6e7ff]", tile: "bg-[#1f5cc0]", arrow: "text-[#1f5cc0]" },
  cyan: { card: "bg-[#cdf1f6]", tile: "bg-[#00728a]", arrow: "text-[#00728a]" },
  rose: { card: "bg-[#ffdce2]", tile: "bg-[#b5265a]", arrow: "text-[#b5265a]" },
  indigo: { card: "bg-[#dde3ff]", tile: "bg-[#4153a8]", arrow: "text-[#4153a8]" },
} as const;

const PRESS = "group relative flex items-center overflow-hidden rounded-3xl outline-offset-3 outline-cham transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-3 motion-reduce:transition-none";

function Arrow({ className }: { className: string }) {
  return (
    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white ${className}`}>
      <ChevronRight className="h-5 w-5 transition-transform motion-safe:group-hover:translate-x-0.5" strokeWidth={3} aria-hidden />
    </span>
  );
}

/** Tranh đầu trang (ảnh do chủ dự án cung cấp, chỉ để trang trí). `bg` khớp màu mép trái của tranh. */
const ART = {
  luyen: { bg: "bg-[linear-gradient(90deg,#e3faf6,#b9f9fc_45%)]", small: 400, large: 664, w: 664, h: 328 },
  "thu-vien": { bg: "bg-[linear-gradient(90deg,#e6f5ff,#c6e7fb_45%)]", small: 450, large: 751, w: 751, h: 361 },
} as const;

/** Đầu trang của hai mục Luyện và Thư viện. */
export function HubHero({ title, intro, art }: { title: string; intro: string; art: keyof typeof ART }) {
  const a = ART[art];
  return (
    <section
      className={`grid grid-cols-[1fr_62%] overflow-hidden rounded-3xl text-cham min-[560px]:grid-cols-[46%_1fr] min-[560px]:grid-rows-[1fr_1fr] lg:h-60 xl:h-66 ${a.bg}`}
      aria-labelledby="hub-h"
      data-testid="hub-hero"
    >
      <h1 id="hub-h" className="self-center pl-4 font-headline text-3xl font-bold min-[560px]:self-end min-[560px]:pl-6 min-[560px]:text-4xl lg:pl-12 lg:text-6xl">{title}</h1>
      {/* eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh đã nén sẵn hai cỡ */}
      <img
        src={`/images/student/${art}.webp`}
        srcSet={`/images/student/${art}-phone.webp ${a.small}w, /images/student/${art}.webp ${a.large}w`}
        sizes="(max-width: 559px) 60vw, 560px"
        width={a.w}
        height={a.h}
        alt=""
        className="h-full w-full object-cover min-[560px]:row-span-2 lg:min-h-0 lg:object-contain lg:object-right"
      />
      <p className="col-span-2 bg-white/70 px-4 py-2.5 text-pretty text-base font-medium min-[560px]:col-span-1 min-[560px]:bg-transparent min-[560px]:pl-6 min-[560px]:pr-2 min-[560px]:pt-2 lg:pl-12 lg:pt-3 lg:text-xl">{intro}</p>
    </section>
  );
}

/** Thẻ màu đậm: các lối vào chính của trang. */
export function BoldCard({ item, tone }: { item: HubItem; tone: keyof typeof BOLD }) {
  const t = BOLD[tone];
  return (
    <Link href={item.href} className={`${PRESS} min-h-24 gap-4 p-4 md:min-h-48 md:flex-col md:items-start md:justify-between md:p-5 ${t.card}`} data-testid="hub-item">
      <item.Icon className="absolute -bottom-6 -right-4 hidden h-36 w-36 text-black opacity-[0.12] md:block" strokeWidth={1.6} aria-hidden />
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${t.tile}`}><item.Icon className="h-8 w-8" aria-hidden /></span>
      <span className="relative flex min-w-0 flex-1 items-center gap-3 md:w-full md:flex-none md:items-end">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="font-headline text-lg font-semibold leading-snug lg:text-xl">{item.title}</span>
          <span className="text-pretty text-[15px] leading-snug [overflow-wrap:anywhere]">{item.note}</span>
        </span>
        <Arrow className={t.arrow} />
      </span>
    </Link>
  );
}

/** Thẻ màu nhạt: các lối vào còn lại. `fox`: chú cáo cầm la bàn đứng bên phải (thẻ chiếm cả hàng). */
export function SoftCard({ item, tone, fox = false }: { item: HubItem; tone: keyof typeof SOFT; fox?: boolean }) {
  const t = SOFT[tone];
  return (
    <Link href={item.href} className={`${PRESS} min-h-24 gap-4 p-4 text-cham lg:min-h-28 lg:px-5 ${t.card}`} data-testid="hub-item">
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white ${t.tile}`}><item.Icon className="h-8 w-8" aria-hidden /></span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-headline text-lg font-semibold leading-snug lg:text-xl">{item.title}</span>
        <span className="text-pretty text-[15px] leading-snug text-[#33405c]">{item.note}</span>
      </span>
      {fox && <Fox lazy sizes="100px" className="-my-3 hidden h-26 md:block lg:mr-6" />}
      <Arrow className={t.arrow} />
    </Link>
  );
}

const PICTURE = {
  green: { card: "bg-[linear-gradient(120deg,#a9efd2,#d9f8ea)]", arrow: "text-[#0a7a63]" },
  orange: { card: "bg-[linear-gradient(120deg,#ffcf9b,#ffe9cf)]", arrow: "text-[#b4500f]" },
  violet: { card: "bg-[linear-gradient(120deg,#d9c2ff,#eee3ff)]", arrow: "text-[#7a3fb8]" },
  blue: { card: "bg-[linear-gradient(120deg,#b3d4ff,#dcebff)]", arrow: "text-[#1f5cc0]" },
  rose: { card: "bg-[linear-gradient(120deg,#ffbfd0,#ffe2e9)]", arrow: "text-[#b5265a]" },
} as const;

/**
 * Thẻ có hình nổi (Thư viện). `picture`: tên tệp trong public/images/student, hoặc "fox" là chú cáo.
 * `tall`: từ 768 px hình ở trên, chữ ở dưới (hàng ba thẻ); không thì hình luôn nằm bên trái.
 */
export function PictureCard({ item, tone, picture, tall = false }: { item: Omit<HubItem, "Icon">; tone: keyof typeof PICTURE; picture: "hinh-truyen" | "hinh-tu-dien" | "hinh-so-tay" | "hinh-tai-ve" | "fox"; tall?: boolean }) {
  const t = PICTURE[tone];
  const size = `h-20 w-20 shrink-0 object-contain min-[400px]:h-24 min-[400px]:w-24 lg:h-32 lg:w-32 ${tall ? "md:h-32 md:w-32" : ""}`;
  return (
    <Link href={item.href} className={`${PRESS} min-h-28 gap-3 p-3 pr-4 text-cham sm:gap-4 ${tall ? "md:flex-col md:items-start md:justify-between md:p-5" : "lg:min-h-40 lg:px-5"} ${t.card}`} data-testid="hub-item">
      {picture === "fox" ? (
        <span className={`grid place-items-center ${size}`}><Fox sizes="130px" className="h-[74px] min-[400px]:h-[88px] lg:h-[118px]" /></span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh đã nén sẵn, dưới 11 KB
        <img src={`/images/student/${picture}.webp`} width={190} height={190} alt="" className={size} />
      )}
      <span className={`flex min-w-0 flex-1 flex-col gap-0.5 ${tall ? "md:w-full md:flex-none" : ""}`}>
        <span className="font-headline text-lg font-semibold leading-snug lg:text-xl">{item.title}</span>
        <span className="text-pretty text-[15px] leading-snug text-[#33405c] [overflow-wrap:anywhere]">{item.note}</span>
      </span>
      <span className={tall ? "md:absolute md:right-5 md:top-5" : undefined}><Arrow className={t.arrow} /></span>
    </Link>
  );
}
