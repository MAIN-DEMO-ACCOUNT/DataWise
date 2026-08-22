import { BundleUsageAssumption } from "@/types";

/** Quick-select bundle sizes shown as buttons, in GB. */
export const QUICK_BUNDLES_GB = [1, 2, 5, 10, 20, 50, 100];

/** Bundle sizes shown in the "how long will common bundles last" table, in GB. */
export const REFERENCE_BUNDLES_GB = [1, 5, 10, 20, 50, 100];

/**
 * General usage-level assumptions used for the quick bundle table and for
 * turning a monthly-usage figure into a plain-language "light / moderate /
 * heavy" description. These are broad averages, not tied to any single app.
 */
export const USAGE_LEVELS: BundleUsageAssumption[] = [
  {
    level: "light",
    label: "Light use",
    mbPerDay: 300,
    description: "Mostly messaging, browsing and occasional social media.",
  },
  {
    level: "moderate",
    label: "Moderate use",
    mbPerDay: 1024,
    description: "Regular social media, some music and standard-quality video.",
  },
  {
    level: "heavy",
    label: "Heavy use",
    mbPerDay: 3072,
    description: "Frequent HD video, streaming and video calls.",
  },
];

/**
 * Common recharge/bundle sizes used to turn a monthly-usage estimate into a
 * plain "you might want a plan around this size" suggestion. Not tied to any
 * specific network or price.
 */
export const COMMON_PLAN_SIZES_GB = [1, 2, 3, 5, 7.5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200];
