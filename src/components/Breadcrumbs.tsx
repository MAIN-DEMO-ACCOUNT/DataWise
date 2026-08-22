import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE } from "@/lib/utils";
import { JsonLd } from "@/components/JsonLd";

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: `${SITE.url}${crumb.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="container-page pt-4">
      <JsonLd data={structuredData} />
      <ol className="flex flex-wrap items-center gap-1 text-xs text-ink-soft">
        {all.map((crumb, i) => (
          <li key={crumb.href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={12} aria-hidden />}
            {i === all.length - 1 ? (
              <span className="font-medium text-ink-muted" aria-current="page">
                {crumb.label}
              </span>
            ) : (
              <Link href={crumb.href} className="hover:text-signal-600">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
