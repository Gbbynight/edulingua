import Link from "next/link";
import { Compass } from "lucide-react";

export function Logo({ href = "/", compact = false }: { href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2.5" aria-label="EduLingua 6–9 – về trang chủ">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-teal to-aurora-blue shadow-md">
        <Compass className="h-5 w-5 text-white" aria-hidden strokeWidth={2.4} />
      </span>
      {!compact && <span className="font-headline text-base font-extrabold tracking-tight text-white">EduLingua 6–9</span>}
    </Link>
  );
}
