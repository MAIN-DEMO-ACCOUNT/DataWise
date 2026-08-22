import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: `The terms for using ${SITE.name}'s data usage calculator.`,
  path: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Terms of Use", href: "/terms-of-use" }]} />

      <section className="container-page py-8 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Terms of Use</h1>
          <p className="mt-2 text-sm text-ink-soft">Last updated: 2026</p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-ink-muted">
            <div>
              <h2 className="font-display text-base font-semibold text-ink">Estimates, not measurements</h2>
              <p className="mt-2">
                Every figure {SITE.name} produces — daily, weekly or monthly usage, or how long a bundle will last —
                is an estimate based on general assumptions about typical data consumption. It is not a measurement
                of your actual device or account, and it is not provided or verified by any app, network or
                telecom operator.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Actual usage varies</h2>
              <p className="mt-2">
                Real data consumption depends on many factors outside this calculator&apos;s knowledge, including
                your device, app settings, video and audio quality, background activity, advertisements, operating
                system updates and network conditions. Your actual usage may be higher or lower than the estimate
                shown.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Informational purpose</h2>
              <p className="mt-2">
                {SITE.name} is provided for general informational purposes to help you plan. It is not financial,
                legal or professional advice, and it should not be relied on as the sole basis for a purchase
                decision.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">No guarantee</h2>
              <p className="mt-2">
                We do not guarantee that any bundle, plan or estimate shown will exactly match your real-world
                usage or costs. For decisions about a specific plan, bundle size or price, verify details directly
                with your mobile network or internet provider.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Acceptable use</h2>
              <p className="mt-2">
                You&apos;re welcome to use {SITE.name} for personal, non-commercial planning purposes. Please
                don&apos;t attempt to disrupt the service, scrape it at scale, or misrepresent its estimates as
                official measurements from any third party.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Changes</h2>
              <p className="mt-2">
                We may update these terms as {SITE.name} evolves. Continued use of the site after a change means
                you accept the updated terms.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Contact</h2>
              <p className="mt-2">
                Questions about these terms can be sent to{" "}
                <a href={`mailto:${SITE.contactEmail}`} className="font-medium text-signal-600 hover:text-signal-700">
                  {SITE.contactEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
