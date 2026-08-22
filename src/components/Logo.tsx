import Link from "next/link";
import { SignalBars } from "@/components/SignalBars";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 rounded-lg ${className ?? ""}`}
      aria-label="DataWise home"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-600">
        <SignalBars active={4} activeColor="#FFFFFF" trackColor="#FFFFFF" aria-hidden />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-ink">DataWise</span>
    </Link>
  );
}
