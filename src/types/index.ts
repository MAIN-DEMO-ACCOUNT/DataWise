/**
 * Core domain types for DataWise.
 * Keeping these central means the calculator, the reference cards and the
 * SEO pages all read from the same shape of data instead of each page
 * inventing its own numbers.
 */

export type QualityOption = {
  /** stable id used in state, e.g. "hd" */
  id: string;
  /** human label, e.g. "HD (720p)" */
  label: string;
  /** estimated megabytes consumed per hour at this quality */
  mbPerHour: number;
};

export type Activity = {
  /** URL-friendly id, also used for SEO routes like /how-much-data-does-youtube-use */
  slug: string;
  /** display name, e.g. "YouTube" */
  name: string;
  category: "Video" | "Social" | "Messaging" | "Music" | "Browsing" | "Calls" | "Gaming" | "Navigation" | "Downloads" | "Other";
  /** lucide-react icon name */
  icon: string;
  /** one line, plain-language description used on cards */
  description: string;
  /** id of the QualityOption used when the user picks "Recommended estimate" */
  defaultQualityId: string;
  qualityOptions: QualityOption[];
  /** short note shown on the data-usage reference cards */
  referenceNote: string;
  /** whether this activity gets its own dedicated SEO page */
  hasSeoPage?: boolean;
};

export type SelectedActivity = {
  /** unique row id (not the activity slug, since an activity could in theory be added twice) */
  rowId: string;
  activitySlug: string;
  hours: number;
  minutes: number;
  qualityId: string;
};

export type UsageLevel = "light" | "moderate" | "heavy";

export type BundleUsageAssumption = {
  level: UsageLevel;
  label: string;
  mbPerDay: number;
  description: string;
};

export type Country = {
  code: string;
  slug: string;
  name: string;
  networks: string[];
  currency: string | null;
  intro: string;
};
