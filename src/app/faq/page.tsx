import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_ITEMS } from "@/data/faq";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: `Answers to common questions about how ${SITE.name}'s data usage calculator works and how accurate the estimates are.`,
  path: "/faq",
});

export default function FaqPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <Breadcrumbs items={[{ label: "FAQ", href: "/faq" }]} />

      <section className="container-page py-8 sm:py-16">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 max-w-2xl text-base text-ink-muted">
          Straightforward answers about how the calculator works and how far to trust its numbers.
        </p>
        <div className="mt-8 max-w-2xl">
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </>
  );
}
