import { cn } from "@/lib/utils";

type SignalBarsProps = {
  /** how many of the 4 bars are "active", 0-4 */
  active: number;
  className?: string;
  activeColor?: string;
  trackColor?: string;
  "aria-hidden"?: boolean;
};

const HEIGHTS = [6, 11, 16, 21];

/**
 * DataWise's signature mark: four ascending bars, like a phone signal
 * indicator. Used in the logo (all 4 active) and reused as a compact gauge
 * for usage intensity (light / moderate / heavy) throughout the calculator.
 */
export function SignalBars({
  active,
  className,
  activeColor = "#1849D6",
  trackColor = "#E4E7EC",
  ...rest
}: SignalBarsProps) {
  return (
    <span className={cn("inline-flex items-end gap-[3px]", className)} {...rest}>
      {HEIGHTS.map((h, i) => (
        <span
          key={i}
          style={{
            height: h,
            width: 5,
            backgroundColor: i < active ? activeColor : trackColor,
            borderRadius: 2,
          }}
        />
      ))}
    </span>
  );
}
