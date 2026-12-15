import type { LucideIcon } from "lucide-react";
import { Illustration } from "@/components/ui/Illustration";

const THEMES = {
  hsg: "from-aurora-navy via-blue-900 to-blue-700",
  speaking: "from-aurora-navy via-violet-900 to-violet-700",
  stories: "from-aurora-navy via-teal-900 to-teal-700",
  dictionary: "from-aurora-navy via-orange-900 to-accent-orange",
} as const;

export function ModuleHero({
  theme,
  eyebrow,
  title,
  subtitle,
  Icon,
  assetKey,
  stats,
  children,
}: {
  theme: keyof typeof THEMES;
  eyebrow: string;
  title: string;
  subtitle: string;
  Icon: LucideIcon;
  assetKey: string;
  stats?: { label: string; value: string | number }[];
  children?: React.ReactNode;
}) {
  return (
    <section className={`bg-gradient-to-r ${THEMES[theme]} text-white`}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:py-8">
        <div className="flex flex-col gap-3 lg:col-span-8">
          <span className="flex items-center gap-1.5 self-start rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wide">
            <Icon className="h-3.5 w-3.5" aria-hidden /> {eyebrow}
          </span>
          <h1 className="text-balance font-headline text-2xl font-extrabold leading-tight sm:text-3xl">{title}</h1>
          <p className="max-w-2xl text-sm text-white/80">{subtitle}</p>
          {stats && (
            <dl className="flex flex-wrap gap-2 pt-1">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-white/15 bg-white/10 px-3 py-1.5">
                  <dt className="text-[10px] font-semibold uppercase text-white/70">{s.label}</dt>
                  <dd className="font-mono text-sm font-bold tabular">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {children}
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <Illustration assetKey={assetKey} priority className="h-48 w-full rounded-3xl object-cover shadow-2xl ring-2 ring-white/20" />
        </div>
      </div>
    </section>
  );
}
