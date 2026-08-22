"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Disclaimer } from "@/components/Disclaimer";
import { ShareButton } from "@/components/ShareButton";
import { QUICK_BUNDLES_GB } from "@/data/bundles";
import { bundleDurationDays, formatDays, gbToMb } from "@/lib/calculations";
import { cn } from "@/lib/utils";

type Unit = "MB" | "GB";

type DataBundleCalculatorProps = {
  initialBundleGb?: number;
  initialDailyMb?: number;
};

const DEFAULTS = { bundleGb: 10, dailyMb: 500 };

export function DataBundleCalculator({ initialBundleGb, initialDailyMb }: DataBundleCalculatorProps) {
  const startBundleGb = initialBundleGb ?? DEFAULTS.bundleGb;
  const startDailyMb = initialDailyMb ?? DEFAULTS.dailyMb;

  const [bundleAmount, setBundleAmount] = useState(String(startBundleGb));
  const [bundleUnit, setBundleUnit] = useState<Unit>("GB");
  const [dailyAmount, setDailyAmount] = useState(String(startDailyMb));
  const [dailyUnit, setDailyUnit] = useState<Unit>("MB");

  const bundleMb = useMemo(() => {
    const n = parseFloat(bundleAmount);
    if (Number.isNaN(n) || n < 0) return 0;
    return bundleUnit === "GB" ? gbToMb(n) : n;
  }, [bundleAmount, bundleUnit]);

  const dailyMb = useMemo(() => {
    const n = parseFloat(dailyAmount);
    if (Number.isNaN(n) || n < 0) return 0;
    return dailyUnit === "GB" ? gbToMb(n) : n;
  }, [dailyAmount, dailyUnit]);

  const days = bundleDurationDays(bundleMb, dailyMb);
  const hasInput = bundleMb > 0 && dailyMb > 0;

  function reset() {
    setBundleAmount(String(DEFAULTS.bundleGb));
    setBundleUnit("GB");
    setDailyAmount(String(DEFAULTS.dailyMb));
    setDailyUnit("MB");
  }

  return (
    <div className="space-y-6">
      <div className="card space-y-5 p-5 sm:p-6">
        <div>
          <label className="label-text" htmlFor="bundle-amount">
            My data bundle
          </label>
          <div className="flex gap-2">
            <input
              id="bundle-amount"
              type="number"
              inputMode="decimal"
              min={0}
              value={bundleAmount}
              onChange={(e) => setBundleAmount(e.target.value)}
              className="input-field"
            />
            <select
              aria-label="Bundle unit"
              value={bundleUnit}
              onChange={(e) => setBundleUnit(e.target.value as Unit)}
              className="input-field w-24 shrink-0"
            >
              <option value="MB">MB</option>
              <option value="GB">GB</option>
            </select>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {QUICK_BUNDLES_GB.map((gb) => (
              <button
                key={gb}
                type="button"
                onClick={() => {
                  setBundleAmount(String(gb));
                  setBundleUnit("GB");
                }}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                  bundleUnit === "GB" && bundleAmount === String(gb)
                    ? "border-signal-600 bg-signal-600 text-white"
                    : "border-canvas-line bg-white text-ink-muted hover:border-signal-300"
                )}
              >
                {gb} GB
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label-text" htmlFor="daily-amount">
            Estimated daily usage
          </label>
          <div className="flex gap-2">
            <input
              id="daily-amount"
              type="number"
              inputMode="decimal"
              min={0}
              value={dailyAmount}
              onChange={(e) => setDailyAmount(e.target.value)}
              className="input-field"
            />
            <select
              aria-label="Daily usage unit"
              value={dailyUnit}
              onChange={(e) => setDailyUnit(e.target.value as Unit)}
              className="input-field w-24 shrink-0"
            >
              <option value="MB">MB</option>
              <option value="GB">GB</option>
            </select>
          </div>
          <p className="mt-1.5 text-xs text-ink-soft">
            Not sure? Use the usage calculator above, or try 300MB (light), 1GB (moderate) or 3GB (heavy).
          </p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="bg-signal-fade p-6 text-center sm:p-8">
          <p className="eyebrow">Your data may last approximately</p>
          <p className="data-readout mt-2 text-4xl font-semibold text-ink sm:text-5xl">
            {hasInput ? formatDays(days) : "—"}
          </p>
        </div>
        <div className="grid grid-cols-2 divide-x divide-canvas-line border-t border-canvas-line">
          <div className="p-4 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-soft">Data bundle</p>
            <p className="data-readout mt-1 text-base font-semibold text-ink">
              {bundleAmount || 0} {bundleUnit}
            </p>
          </div>
          <div className="p-4 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-soft">Estimated daily usage</p>
            <p className="data-readout mt-1 text-base font-semibold text-ink">
              {dailyAmount || 0} {dailyUnit}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <ShareButton
          text={
            hasInput
              ? `My ${bundleAmount}${bundleUnit} data bundle should last about ${formatDays(days)} with DataWise.`
              : "I estimated how long my data bundle will last with DataWise."
          }
        />
        <button type="button" onClick={reset} className="btn-secondary">
          <RotateCcw size={16} aria-hidden />
          Reset Calculator
        </button>
      </div>

      <Disclaimer />
    </div>
  );
}
