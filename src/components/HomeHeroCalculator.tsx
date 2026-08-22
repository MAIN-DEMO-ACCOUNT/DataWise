"use client";

import { useRef, useState } from "react";
import { Calculator, Hourglass } from "lucide-react";
import { CalculatorApp, type CalculatorMode } from "@/components/CalculatorApp";
import { SITE } from "@/lib/utils";

export function HomeHeroCalculator() {
  const [mode, setMode] = useState<CalculatorMode>("usage");
  const calculatorRef = useRef<HTMLDivElement>(null);

  function goTo(target: CalculatorMode) {
    setMode(target);
    calculatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      <section className="bg-signal-fade">
        <div className="container-page py-12 text-center sm:py-16">
          <h1 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            How Much Data Do You Really Use?
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink-muted sm:text-lg">
            Estimate your mobile data usage and find out how long your data bundle could last.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button type="button" onClick={() => goTo("usage")} className="btn-primary w-full sm:w-auto">
              <Calculator size={17} aria-hidden />
              Calculate My Data Usage
            </button>
            <button type="button" onClick={() => goTo("duration")} className="btn-secondary w-full sm:w-auto">
              <Hourglass size={17} aria-hidden />
              How Long Will My Data Last?
            </button>
          </div>
          <p className="mt-4 text-xs text-ink-soft">No sign-up. No account. {SITE.name} works right in your browser.</p>
        </div>
      </section>

      <section className="container-page -mt-6 pb-4 sm:-mt-8">
        <div
          ref={calculatorRef}
          id="calculator"
          className="mx-auto max-w-3xl scroll-mt-20 rounded-2xl border border-canvas-line bg-white p-4 shadow-raised sm:p-6"
        >
          <CalculatorApp mode={mode} onModeChange={setMode} />
        </div>
      </section>
    </div>
  );
}
