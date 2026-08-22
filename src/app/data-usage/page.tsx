import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DataUsageReference } from "@/components/DataUsageReference";
import { Disclaimer } from "@/components/Disclaimer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How Much Data Do Popular Apps Use?",
  description:
    "See approximate data usage per hour for YouTube, TikTok, Netflix, Instagram, Facebook, WhatsApp, Spotify, video calls and gaming.",
  path: "/data-usage",
});

export default function DataUsagePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Data Usage", href: "/data-usage" }]} />

      <section className="container-page py-8 sm:py-12">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          How Much Data Do Popular Apps Use?
        </h1>
        <p className="mt-3 max-w-2xl text-base text-ink-muted">
          Every app uses a different amount of data depending on what you&apos;re doing and what quality it&apos;s
          set to. These are approximate ranges to help you plan — for a personal estimate based on your own habits,
          use the{" "}
          <Link href="/data-usage-calculator" className="font-medium text-signal-600 hover:text-signal-700">
            data usage calculator
          </Link>
          .
        </p>

        <div className="mt-8">
          <DataUsageReference />
        </div>
      </section>

      <AdSlot position="middle" />

      <section className="container-page py-8 sm:py-12">
        <div className="card max-w-2xl p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold text-ink">How we estimate data usage</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Each activity has an estimated data rate per hour, based on typical usage at common quality settings.
            The calculator multiplies that rate by the time you enter. These figures are general planning
            assumptions rather than official measurements from any app or network, and we keep them in one place so
            they can be reviewed and updated over time.
          </p>
          <Disclaimer className="mt-4" />
        </div>
      </section>
    </>
  );
}
