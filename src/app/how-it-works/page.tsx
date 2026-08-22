import Link from "next/link";
import { ListChecks, Clock, Gauge, PiggyBank } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "How It Works",
  description: `How ${SITE.name}'s data usage calculator works, in plain language — no technical knowledge required.`,
  path: "/how-it-works",
});

const STEPS = [
  {
    icon: ListChecks,
    title: "Choose your activities",
    body: "Pick what you spend time on — YouTube, WhatsApp, TikTok, browsing and more. Add as many as you like.",
  },
  {
    icon: Clock,
    title: "Enter your time",
    body: "Tell us roughly how many hours and minutes a day you spend on each activity. Set a quality level if you want a more precise estimate.",
  },
  {
    icon: Gauge,
    title: "See your estimate",
    body: "Your daily, weekly and monthly data usage appears immediately, ranked by which activities use the most.",
  },
  {
    icon: PiggyBank,
    title: "Plan your data bundle",
    body: "Switch to “How Long Will My Data Last?” to check how long a bundle should last, or see what size plan might suit you.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "How It Works", href: "/how-it-works" }]} />

      <section className="container-page py-8 sm:py-12">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">How It Works</h1>
        <p className="mt-3 max-w-2xl text-base text-ink-muted">
          {SITE.name} turns the time you spend on your phone into a plain-language data estimate. No account, no
          technical knowledge and no downloads needed.
        </p>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="card p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-signal-50 text-signal-600">
                    <Icon size={18} aria-hidden />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Step {i + 1}</p>
                </div>
                <h2 className="mt-3 font-display text-base font-semibold text-ink">{step.title}</h2>
                <p className="mt-1.5 text-sm text-ink-muted">{step.body}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-8">
          <Link href="/data-usage-calculator" className="btn-primary">
            Try the calculator
          </Link>
        </div>
      </section>

      <AdSlot position="middle" />

      <section className="container-page pb-12 sm:pb-16">
        <div className="card max-w-2xl p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold text-ink">Where the numbers come from</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Every activity has an estimated data rate, stored centrally so it can be reviewed and updated. The
            calculator multiplies that rate by the time you enter — nothing is measured from your actual device, so
            treat the result as a helpful planning estimate rather than a bill.
          </p>
          <Disclaimer className="mt-4" />
        </div>
      </section>
    </>
  );
}
