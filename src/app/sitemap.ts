import { MetadataRoute } from "next";
import { getSeoActivities } from "@/data/activities";
import { COUNTRIES } from "@/data/countries";
import { SITE } from "@/lib/utils";

const BUNDLE_SIZES_GB = [1, 5, 10, 20];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/data-usage-calculator",
    "/data-usage",
    "/how-it-works",
    "/faq",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-use",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const activityRoutes = getSeoActivities().map((activity) => ({
    url: `${SITE.url}/how-much-data-does-${activity.slug}-use`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const bundleRoutes = BUNDLE_SIZES_GB.map((gb) => ({
    url: `${SITE.url}/how-long-does-${gb}gb-data-last`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const countryRoutes = COUNTRIES.map((country) => ({
    url: `${SITE.url}/${country.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...activityRoutes, ...bundleRoutes, ...countryRoutes];
}
