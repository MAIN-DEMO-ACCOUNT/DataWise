"use client";

import { useState } from "react";
import { Calculator, Hourglass } from "lucide-react";
import { UsageCalculator } from "@/components/UsageCalculator";
import { DataBundleCalculator } from "@/components/DataBundleCalculator";
import { cn } from "@/lib/utils";

type Mode = "usage" | "duration";

type CalculatorAppProps = {
  defaultMode?: Mode;
  initialBundleGb?: number;
  id?: string;
  /** optional controlled mode, e.g. so the homepage hero CTAs can pick a tab */
  mode?: Mode;
  onModeChange?: (mode: Mode) => void;
  initialActivitySlug?: string;
};

export type { Mode as CalculatorMode };

const TABS: { id: Mode; label: string; icon: typeof Calculator }[] = [
  { id: "usage", label: "Calculate My Data Usage", icon: Calculator },
  { id: "duration", label: "How Long Will My Data Last?", icon: Hourglass },
];

export function CalculatorApp({
  defaultMode = "usage",
  initialBundleGb,
  id,
  mode: controlledMode,
  onModeChange,
  initialActivitySlug,
}: CalculatorAppProps) {
  const [internalMode, setInternalMode] = useState<Mode>(defaultMode);
  const mode = controlledMode ?? internalMode;
  const setMode = onModeChange ?? setInternalMode;

  return (
    <div id={id} className="scroll-mt-20">
      <div
        role="tablist"
        aria-label="Calculator mode"
        className="mb-6 grid grid-cols-1 gap-1.5 rounded-2xl border border-canvas-line bg-canvas p-1.5 sm:grid-cols-2"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === mode;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(tab.id)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                active ? "bg-white text-signal-600 shadow-card" : "text-ink-muted hover:text-ink"
              )}
            >
              <Icon size={17} aria-hidden />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel">
        {mode === "usage" ? (
          <UsageCalculator initialActivitySlug={initialActivitySlug} />
        ) : (
          <DataBundleCalculator initialBundleGb={initialBundleGb} />
        )}
      </div>
    </div>
  );
}
