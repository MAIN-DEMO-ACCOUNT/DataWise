export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/** Site-wide constants. Update these when deploying to a real domain. */
export const SITE = {
  name: "DataWise",
  tagline: "Know Your Data. Make It Last.",
  // TODO: replace with the production domain before deploying.
  url: "https://www.datawise.example",
  contactEmail: "hello@datawise.example",
  description:
    "Estimate how much mobile data your daily activities use, and find out how long your data bundle will last — free, fast and no sign-up required.",
};
