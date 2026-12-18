import { resolveAsset } from "@/lib/assets";
import { SmartImage } from "./SmartImage";

export function Illustration({ assetKey, className, priority, alt, afterLoad }: { assetKey: string; className?: string; priority?: boolean; alt?: string; afterLoad?: boolean }) {
  const a = resolveAsset(assetKey);
  return <SmartImage src={a.src} alt={alt ?? a.alt} fallback={a.fallback} className={className} priority={priority} afterLoad={afterLoad} />;
}
