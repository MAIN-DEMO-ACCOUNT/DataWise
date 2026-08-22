import Link from "next/link";
import { SignalBars } from "@/components/SignalBars";

export default function NotFound() {
  return (
    <section className="container-page flex flex-col items-center py-24 text-center">
      <SignalBars active={1} className="mb-4" aria-hidden />
      <h1 className="font-display text-2xl font-semibold text-ink">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-muted">
        We couldn&apos;t find that page. It may have moved, or the link may be out of date.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Back to the calculator
      </Link>
    </section>
  );
}
