import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorApp } from "@/components/CalculatorApp";
import { Disclaimer } from "@/components/Disclaimer";
import { QuickBundleTable } from "@/components/QuickBundleTable";
import { getCountry } from "@/data/countries";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Nigeria Data Usage Calculator — Estimate How Long Your Data Will Last",
  description:
    "Free data usage calculator for Nigeria. Estimate your MTN, Airtel, Glo or 9mobile data usage and find out how long your bundle will last.",
  path: "/nigeria",
});

export default function NigeriaPage() {
  const country = getCountry("nigeria");
  if (!country) return notFound();

  return (
    <>
      <Breadcrumbs items={[{ label: "Nigeria", href: "/nigeria" }]} />

      <section className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Nigeria Data Usage Calculator
          </h1>
          <p className="mt-3 text-base text-ink-muted">{country.intro}</p>

          <p className="mt-3 flex flex-wrap gap-2 text-sm text-ink-muted">
            Works with any network, including{" "}
            {country.networks.map((n, i) => (
              <span key={n} className="font-medium text-ink">
                {n}
                {i < country.networks.length - 1 ? "," : "."}
              </span>
            ))}
          </p>

          <div className="mt-8 rounded-2xl border border-canvas-line bg-white p-4 shadow-raised sm:p-6">
            <CalculatorApp defaultMode="duration" />
          </div>
        </div>
      </section>

      <AdSlot position="top" />

      <section className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Bought a bundle? Try it here</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              If you&apos;ve just bought a data bundle — say, &ldquo;I bought a 10GB data bundle&rdquo; — enter the
              size above along with your estimated daily usage to see roughly how many days it should last. Because
              prices and bundle sizes change often across Nigerian networks, {SITE.name} doesn&apos;t guess at
              costs — just enter the size you actually bought.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">How long common bundle sizes last</h2>
            <div className="mt-3">
              <QuickBundleTable />
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Know what's using your data</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Video streaming, social media and video calls are usually the biggest drivers of mobile data use in
              Nigeria, the same as anywhere else. Use the{" "}
              <Link href="/data-usage-calculator" className="font-medium text-signal-600 hover:text-signal-700">
                full data usage calculator
              </Link>{" "}
              to add up exactly what you use, or browse the{" "}
              <Link href="/data-usage" className="font-medium text-signal-600 hover:text-signal-700">
                data usage reference
              </Link>{" "}
              for popular apps.
            </p>
          </div>

          <Disclaimer />
        </div>
      </section>

      <AdSlot position="bottom" />
    </>
  );
}
