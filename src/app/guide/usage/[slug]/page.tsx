import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CalculatorApp } from "@/components/CalculatorApp";
import { Disclaimer } from "@/components/Disclaimer";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { getActivity, getSeoActivities } from "@/data/activities";
import { ACTIVITY_SEO_CONTENT } from "@/data/seoContent";
import { formatRate } from "@/lib/calculations";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export function generateStaticParams() {
  return getSeoActivities().map((activity) => ({ slug: activity.slug }));
}

function getContent(slug: string) {
  const activity = getActivity(slug);
  const extra = ACTIVITY_SEO_CONTENT[slug];
  if (!activity || !activity.hasSeoPage || !extra) return null;
  return { activity, extra };
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const content = getContent(params.slug);
  if (!content) return pageMetadata({ title: "Not found", description: "Page not found.", path: "/", noIndex: true });
  const { activity } = content;
  return pageMetadata({
    title: `How Much Data Does ${activity.name} Use?`,
    description: `See how much mobile data ${activity.name} uses per hour at different quality settings, plus tips to use less.`,
    path: `/how-much-data-does-${activity.slug}-use`,
  });
}

export default function ActivityDataUsagePage({ params }: { params: { slug: string } }) {
  const content = getContent(params.slug);
  if (!content) return notFound();
  const { activity, extra } = content;

  const rates = activity.qualityOptions.map((q) => q.mbPerHour);
  const low = Math.min(...rates);
  const high = Math.max(...rates);
  const defaultQuality =
    activity.qualityOptions.find((q) => q.id === activity.defaultQualityId) ?? activity.qualityOptions[0];

  const related = getSeoActivities().filter((a) => a.slug !== activity.slug).slice(0, 3);

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: extra.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqStructuredData} />
      <Breadcrumbs
        items={[
          { label: "Data Usage", href: "/data-usage" },
          { label: activity.name, href: `/how-much-data-does-${activity.slug}-use` },
        ]}
      />

      <section className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            How Much Data Does {activity.name} Use?
          </h1>

          <p className="mt-4 rounded-xl border border-signal-200 bg-signal-50 p-4 text-base text-ink">
            On average, {activity.name} uses approximately{" "}
            <strong>
              {formatRate(low)} to {formatRate(high)}
            </strong>{" "}
            of data, depending on quality. At the recommended setting ({defaultQuality.label}), that&apos;s roughly{" "}
            <strong>{formatRate(defaultQuality.mbPerHour)}</strong>.
          </p>

          <div className="mt-8 rounded-2xl border border-canvas-line bg-white p-4 shadow-raised sm:p-6">
            <CalculatorApp defaultMode="usage" initialActivitySlug={activity.slug} />
          </div>
        </div>
      </section>

      <AdSlot position="top" />

      <section className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">{activity.name} data usage explained</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{extra.intro}</p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Data use by quality setting</h2>
            <div className="card mt-3 overflow-hidden">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-canvas-line bg-canvas">
                    <th className="px-4 py-3 text-left font-semibold text-ink">Quality</th>
                    <th className="px-4 py-3 text-left font-semibold text-ink">Approx. data per hour</th>
                  </tr>
                </thead>
                <tbody>
                  {activity.qualityOptions.map((q) => (
                    <tr key={q.id} className="border-b border-canvas-line last:border-0">
                      <td className="px-4 py-3 text-ink-muted">
                        {q.label}
                        {q.id === activity.defaultQualityId && (
                          <span className="ml-2 rounded-full bg-signal-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-signal-600">
                            Recommended
                          </span>
                        )}
                      </td>
                      <td className="data-readout px-4 py-3 font-medium text-ink">{formatRate(q.mbPerHour)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">What affects {activity.name}&apos;s data use</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              {extra.factors.map((factor) => (
                <li key={factor} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-600" aria-hidden />
                  {factor}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Tips to use less data on {activity.name}</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              {extra.tips.map((tip) => (
                <li key={tip} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {extra.faq.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">{activity.name} FAQ</h2>
              <div className="mt-3">
                <FAQAccordion
                  items={extra.faq.map((f) => ({ question: f.question, answer: f.answer }))}
                />
              </div>
            </div>
          )}

          <Disclaimer />
        </div>
      </section>

      <AdSlot position="middle" />

      <section className="container-page pb-12 sm:pb-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-lg font-semibold text-ink">Related data usage guides</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {related.map((a) => (
              <Link
                key={a.slug}
                href={`/how-much-data-does-${a.slug}-use`}
                className="card flex items-center justify-between p-4 text-sm font-medium text-ink hover:border-signal-300"
              >
                {a.name}
                <ArrowRight size={14} className="text-ink-soft" aria-hidden />
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-muted">
            Want to combine {activity.name} with everything else you use?{" "}
            <Link href="/data-usage-calculator" className="font-medium text-signal-600 hover:text-signal-700">
              Try the full {SITE.name} calculator
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
