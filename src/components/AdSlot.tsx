import { cn } from "@/lib/utils";

type AdSlotProps = {
  position: "top" | "middle" | "bottom";
  className?: string;
};

/**
 * Reserved space for a Google AdSense unit.
 *
 * This renders a neutral, clearly-labelled placeholder in development so the
 * layout looks right before AdSense is approved. It never fakes an ad or
 * pulls in another ad network.
 *
 * TO CONNECT ADSENSE:
 * 1. Add your AdSense script (from adsense.google.com) to
 *    src/app/layout.tsx inside the <head>.
 * 2. Replace the placeholder <div> below with your <ins class="adsbygoogle">
 *    unit for this position, and call (adsbygoogle = window.adsbygoogle ||
 *    []).push({}) after mount.
 * 3. Do this once per position ("top" / "middle" / "bottom") — every AdSlot
 *    with the same `position` will then show that ad unit.
 */
export function AdSlot({ position, className }: AdSlotProps) {
  return (
    <div
      className={cn(
        "container-page my-2",
        className
      )}
      data-ad-position={position}
    >
      <div className="flex min-h-[90px] w-full items-center justify-center rounded-xl border border-dashed border-canvas-line bg-white/60 text-xs font-medium uppercase tracking-wide text-ink-soft">
        Advertisement
      </div>
    </div>
  );
}
