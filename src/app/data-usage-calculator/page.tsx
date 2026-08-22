import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorApp } from "@/components/CalculatorApp";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Data Usage Calculator — Estimate Your Mobile Data Use",
  description:
    "Free data usage calculator. Pick your activities — YouTube, TikTok, WhatsApp, Netflix and more — and see your estimated daily, weekly and monthly mobile data usage.",
  path: "/data-usage-calculator",
});

export default function DataUsageCalculatorPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Data Calculator", href: "/data-usage-calculator" }]} />

      <section className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Data Usage Calculator
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            Choose the activities you spend time on, enter how long you use each one, and {SITE.name} will estimate
            your daily, weekly and monthly mobile data usage — no sign-up required.
          </p>

          <div className="mt-8 rounded-2xl border border-canvas-line bg-white p-4 shadow-raised sm:p-6">
            <CalculatorApp defaultMode="usage" />
          </div>
        </div>
      </section>

      <AdSlot position="bottom" />
    </>
  );
}
