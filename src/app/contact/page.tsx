import { Mail } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with the ${SITE.name} team.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />

      <section className="container-page py-8 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Contact</h1>
          <p className="mt-3 text-base text-ink-muted">
            Spotted an inaccurate estimate, have a suggestion, or found a bug? We&apos;d like to hear from you.
          </p>

          <a
            href={`mailto:${SITE.contactEmail}`}
            className="card mt-6 flex items-center gap-3 p-5 text-ink transition-colors hover:border-signal-300"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-signal-50 text-signal-600">
              <Mail size={18} aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-semibold">Email us</span>
              <span className="block text-sm text-signal-600">{SITE.contactEmail}</span>
            </span>
          </a>

          <p className="mt-4 text-xs text-ink-soft">
            This address is a placeholder — the site owner should replace{" "}
            <code className="rounded bg-canvas px-1 py-0.5">SITE.contactEmail</code> in{" "}
            <code className="rounded bg-canvas px-1 py-0.5">src/lib/utils.ts</code> with a real, monitored inbox
            before launch.
          </p>
        </div>
      </section>
    </>
  );
}
