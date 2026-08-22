import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SITE } from "@/lib/utils";

const LINKS = [
  { label: "Data Calculator", href: "/data-usage-calculator" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-canvas-line bg-white">
      <div className="container-page grid gap-8 py-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-ink-muted">{SITE.tagline}</p>
          <p className="mt-4 max-w-sm text-xs text-ink-soft">
            Estimates only. Actual data usage varies by device, app settings and network conditions.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-muted hover:text-signal-600">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-canvas-line py-5">
        <p className="container-page text-xs text-ink-soft">© 2026 {SITE.name}. All estimates are approximate.</p>
      </div>
    </footer>
  );
}
