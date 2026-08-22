import {
  Gauge,
  Wifi,
  Coins,
  Upload,
  DownloadCloud,
  Timer,
  BarChart3,
} from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { DataUsageReference } from "@/components/DataUsageReference";
import { FAQAccordion } from "@/components/FAQAccordion";
import { HomeHeroCalculator } from "@/components/HomeHeroCalculator";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_ITEMS } from "@/data/faq";
import { DATA_SAVING_TIPS } from "@/data/tips";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  path: "/",
});

const homepageFaq = FAQ_ITEMS.filter((item) => item.homepage);

const FUTURE_TOOLS = [
  { name: "Internet Speed Test", icon: Gauge },
  { name: "Wi-Fi Data Calculator", icon: Wifi },
  { name: "Mobile Data Cost Calculator", icon: Coins },
  { name: "Upload Time Calculator", icon: Upload },
  { name: "Download Time Calculator", icon: DownloadCloud },
  { name: "Hotspot Data Calculator", icon: Timer },
];

export default function HomePage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homepageFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqStructuredData} />
      <HomeHeroCalculator />

      <AdSlot position="top" />

      <section className="container-page py-12 sm:py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Reference</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
              How Much Data Do Popular Apps Use?
            </h2>
          </div>
          <BarChart3 className="hidden shrink-0 text-signal-200 sm:block" size={40} aria-hidden />
        </div>
        <DataUsageReference />
      </section>

      <AdSlot position="middle" />

      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <p className="eyebrow">Bundle planning</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
              How Long Will Your Data Last?
            </h2>
            <p className="mt-3 text-sm text-ink-muted">
              Tell us your data bundle size and roughly how much you use per day, and we&apos;ll estimate how many
              days it should last — useful before you buy your next bundle, or to check whether you&apos;re on track
              to run out early.
            </p>
            <a href="#calculator" className="btn-primary mt-5 inline-flex">
              Try the bundle calculator
            </a>
          </div>

          <div className="card p-6 sm:p-8">
            <p className="eyebrow">Save data</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
              How to Make Your Data Last Longer
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {DATA_SAVING_TIPS.slice(0, 5).map((tip) => (
                <li key={tip} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-600" aria-hidden />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <p className="eyebrow">Questions</p>
        <h2 className="mt-1 mb-6 font-display text-2xl font-semibold text-ink sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <FAQAccordion items={homepageFaq} />
      </section>

      <section className="container-page py-12 sm:py-16">
        <p className="eyebrow">Coming soon</p>
        <h2 className="mt-1 mb-6 font-display text-2xl font-semibold text-ink sm:text-3xl">More Data Tools</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {FUTURE_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-canvas-line bg-white p-4 text-center"
              >
                <Icon size={20} className="text-ink-soft" aria-hidden />
                <span className="text-xs font-medium text-ink-soft">{tool.name}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-ink-soft">
          More tools are on the way. {SITE.name} will keep helping you understand and manage your internet data.
        </p>
      </section>

      <AdSlot position="bottom" />
    </>
  );
}
