import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${SITE.name} — a simple tool to help you understand and manage your mobile data usage.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About", href: "/about" }]} />

      <section className="container-page py-8 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            About {SITE.name}
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
            <p>
              {SITE.name} exists to help people understand and manage their internet data usage. Mobile data is a
              real, ongoing cost for a lot of internet users — especially in markets like Nigeria, where a data
              bundle running out early can mean losing access at an inconvenient moment.
            </p>
            <p>
              Most people don&apos;t know exactly how much data an hour of YouTube, TikTok or video calling actually
              uses. {SITE.name} turns that uncertainty into a simple, honest estimate: pick what you use your data
              for, enter roughly how much time you spend, and see what that adds up to.
            </p>
            <p>
              The calculator is free, works without an account, and doesn&apos;t ask for any personal information.
              It&apos;s built to be a genuinely useful everyday tool rather than a marketing page for any particular
              network or plan.
            </p>
            <p>
              {SITE.name} is a straightforward, independently run project. It&apos;s not affiliated with YouTube,
              Netflix, TikTok, WhatsApp, or any mobile network — the app and activity names used throughout the site
              are simply the ones people search for, so the estimates are easy to find and use.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
