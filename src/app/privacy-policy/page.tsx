import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${SITE.name} handles data, cookies and advertising.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />

      <section className="container-page py-8 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-ink-soft">Last updated: 2026</p>

          <div className="prose-basic mt-6 space-y-6 text-sm leading-relaxed text-ink-muted">
            <div>
              <h2 className="font-display text-base font-semibold text-ink">The calculator itself</h2>
              <p className="mt-2">
                The data usage and bundle calculators run entirely in your browser. The activities, hours, minutes
                and bundle sizes you enter are not sent to, or stored on, any {SITE.name} server. If you close the
                tab, that information is gone.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Cookies and similar technologies</h2>
              <p className="mt-2">
                {SITE.name} itself does not set tracking cookies. However, third-party services used on this site —
                such as Google AdSense, once enabled — may set cookies or use similar technologies in your browser
                to serve and measure advertising. You can manage or block these through your browser&apos;s cookie
                and privacy settings.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Advertising and Google AdSense</h2>
              <p className="mt-2">
                {SITE.name} intends to display advertising through Google AdSense. When active, Google and its
                advertising partners may use cookies and device identifiers to show ads based on your visits to
                this and other websites. You can learn more about how Google uses this information, and opt out of
                personalized advertising, at{" "}
                <a
                  href="https://policies.google.com/technologies/ads"
                  className="font-medium text-signal-600 hover:text-signal-700"
                  rel="noopener noreferrer"
                >
                  Google&apos;s advertising policy page
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Analytics</h2>
              <p className="mt-2">
                As of this version, {SITE.name} does not run analytics software. If analytics are added in future
                to understand which pages are useful, this policy will be updated first to describe what&apos;s
                collected and why.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Information you provide</h2>
              <p className="mt-2">
                {SITE.name} does not require an account, login or personal details to use the calculator. If you
                email us through the Contact page, we&apos;ll use your email address only to reply to you.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Changes to this policy</h2>
              <p className="mt-2">
                We may update this policy as the site changes — for example, when AdSense is enabled or if
                analytics are introduced. Material changes will be reflected on this page with an updated date.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-ink">Contact</h2>
              <p className="mt-2">
                Questions about this policy can be sent to{" "}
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
