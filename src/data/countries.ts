import { Country } from "@/types";

/**
 * HOW TO ADD A NEW COUNTRY
 * -------------------------
 * 1. Add a new object below with a unique `slug` — this becomes the route,
 *    e.g. slug "ghana" -> /ghana.
 * 2. Create a matching folder in src/app/[countrySlug] is NOT used on
 *    purpose (each country page is written by hand, since the intro copy
 *    and network list should be genuinely local rather than templated).
 *    Duplicate src/app/nigeria/page.tsx as a starting point.
 * 3. List the major mobile networks so the page can mention them — but
 *    never invent prices. Prices change too often to hard-code responsibly.
 * 4. Add the new page to src/app/sitemap.ts.
 */
export const COUNTRIES: Country[] = [
  {
    code: "NG",
    slug: "nigeria",
    name: "Nigeria",
    networks: ["MTN", "Airtel", "Glo", "9mobile"],
    currency: "NGN",
    intro:
      "Mobile data is one of the biggest recurring costs for internet users in Nigeria. DataWise helps you work out roughly how much data your daily habits use, and how long a bundle from any Nigerian network is likely to last.",
  },
];

export function getCountry(slug: string): Country | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}
