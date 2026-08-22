import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorApp } from "@/components/CalculatorApp";
import { Disclaimer } from "@/components/Disclaimer";
import { JsonLd } from "@/components/JsonLd";
import { QuickBundleTable } from "@/components/QuickBundleTable";
import { REFERENCE_BUNDLES_GB, USAGE_LEVELS } from "@/data/bundles";
import { bundleDurationDays, formatDays, gbToMb } from "@/lib/calculations";
import { pageMetadata } from "@/lib/seo";

const SUPPORTED_GB = [1, 5, 10, 20];

function parseAmount(amount: string): number | null {
  const match = /^(\d+)gb$/.exec(amount);
  if (!match) return null;
  const gb = parseInt(match[1], 10);
  return SUPPORTED_GB.includes(gb) ? gb : null;
}

export function generateStaticParams() {
  return SUPPORTED_GB.map((gb) => ({ amount: `${gb}gb` }));
}

export function generateMetadata({ params }: { params: { amount: string } }) {
  const gb = parseAmount(params.amount);
  if (!gb) return pageMetadata({ title: "Not found", description: "Page not found.", path: "/", noIndex: true });
  return pageMetadata({
    title: `How Long Does ${gb}GB of Data Last?`,
    description: `See how long a ${gb}GB data bundle lasts for light, moderate and heavy use, and estimate your own with the DataWise calculator.`,
    path: `/how-long-does-${gb}gb-data-last`,
  });
}

export default function BundleDurationPage({ params }: { params: { amount: string } }) {
  const gb = parseAmount(params.amount);
  if (!gb) return notFound();

  const bundleMb = gbToMb(gb);
  const byLevel = USAGE_LEVELS.map((level) => ({
    ...level,
    days: bundleDurationDays(bundleMb, level.mbPerDay),
  }));

  const otherSizes = REFERENCE_BUNDLES_GB.filter((size) => size !== gb);

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: byLevel.map((level) => ({
      "@type": "Question",
      name: `How long does ${gb}GB last for ${level.label.toLowerCase()}?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `For ${level.label.toLowerCase()} (${level.description.toLowerCase()}), a ${gb}GB bundle lasts approximately ${formatDays(level.days)}.`,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqStructuredData} />
      <Breadcrumbs
        items={[
          { label: "Data Usage", href: "/data-usage" },
          { label: `${gb}GB`, href: `/how-long-does-${gb}gb-data-last` },
        ]}
      />

      <section className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            How Long Does {gb}GB of Data Last?
          </h1>

          <p className="mt-4 rounded-xl border border-signal-200 bg-signal-50 p-4 text-base text-ink">
            A {gb}GB data bundle typically lasts{" "}
            <strong>{formatDays(byLevel[0].days)}</strong> for light use, around{" "}
            <strong>{formatDays(byLevel[1].days)}</strong> for moderate use, or about{" "}
            <strong>{formatDays(byLevel[2].days)}</strong> if you use it heavily every day.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {byLevel.map((level) => (
              <div key={level.level} className="card p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{level.label}</p>
                <p className="data-readout mt-1 text-xl font-semibold text-ink">{formatDays(level.days)}</p>
                <p className="mt-1 text-xs text-ink-muted">{level.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-canvas-line bg-white p-4 shadow-raised sm:p-6">
            <CalculatorApp defaultMode="duration" initialBundleGb={gb} />
          </div>
        </div>
      </section>

      <AdSlot position="top" />

      <section className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Why the answer depends on how you use it</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              A {gb}GB bundle isn&apos;t a fixed number of days — it&apos;s a fixed amount of data, and how long it
              lasts depends entirely on what you do with it. Someone who mostly messages and browses text-based
              pages can stretch {gb}GB for weeks. Someone who streams HD video daily might use it up in a matter of
              days. Enter your own habits in the calculator above for a personal estimate, or check the{" "}
              <Link href="/data-usage" className="font-medium text-signal-600 hover:text-signal-700">
                data usage reference
              </Link>{" "}
              to see what your favorite apps use per hour.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">How other bundle sizes compare</h2>
            <div className="mt-3">
              <QuickBundleTable />
            </div>
          </div>

          <Disclaimer />
        </div>
      </section>

      <AdSlot position="middle" />

      <section className="container-page pb-12 sm:pb-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-lg font-semibold text-ink">Check another bundle size</h2>
          <div className="mt-3 grid gap-3 grid-cols-3 sm:grid-cols-5">
            {otherSizes.map((size) => (
              <Link
                key={size}
                href={`/how-long-does-${size}gb-data-last`}
                className="card flex items-center justify-between p-3 text-sm font-medium text-ink hover:border-signal-300"
              >
                {size}GB
                <ArrowRight size={14} className="text-ink-soft" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
