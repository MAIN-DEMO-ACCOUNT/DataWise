import { ACTIVITIES, getActivity } from "@/data/activities";
import { COMMON_PLAN_SIZES_GB, USAGE_LEVELS } from "@/data/bundles";
import { SelectedActivity, UsageLevel } from "@/types";

/** 1 GB = 1024 MB throughout, matching how most phones report data usage. */
export const MB_PER_GB = 1024;
const DAYS_PER_WEEK = 7;
const DAYS_PER_MONTH = 30;

export function mbToGb(mb: number): number {
  return mb / MB_PER_GB;
}

export function gbToMb(gb: number): number {
  return gb * MB_PER_GB;
}

/** Formats a megabyte value as a friendly "X.XX GB" or "X MB" string. */
export function formatData(mb: number): string {
  if (mb <= 0) return "0 GB";
  if (mb < 1) return "< 1 MB";
  if (mb < MB_PER_GB) return `${Math.round(mb)} MB`;
  const gb = mbToGb(mb);
  const decimals = gb < 10 ? 2 : gb < 100 ? 1 : 0;
  return `${gb.toFixed(decimals)} GB`;
}

/** Formats a per-hour rate, e.g. "560 MB/hour" or "7 GB/hour". */
export function formatRate(mbPerHour: number): string {
  return `${formatData(mbPerHour)}/hour`;
}

export function formatDays(days: number): string {
  if (!isFinite(days) || days <= 0) return "0 days";
  if (days < 1) {
    const hours = days * 24;
    return `about ${Math.max(1, Math.round(hours))} hour${hours >= 1.5 ? "s" : ""}`;
  }
  if (days < 2) return "about 1 day";
  if (days > 365) return "over a year";
  const decimals = days < 30 ? 1 : 0;
  return `${days.toFixed(decimals)} days`;
}

/** Estimated MB per day for a single selected-activity row. */
export function activityDailyMb(row: SelectedActivity): number {
  const activity = getActivity(row.activitySlug);
  if (!activity) return 0;
  const quality =
    activity.qualityOptions.find((q) => q.id === row.qualityId) ??
    activity.qualityOptions.find((q) => q.id === activity.defaultQualityId) ??
    activity.qualityOptions[0];
  const hours = Math.max(0, row.hours || 0) + Math.max(0, row.minutes || 0) / 60;
  return hours * quality.mbPerHour;
}

export type UsageTotals = {
  dailyMb: number;
  weeklyMb: number;
  monthlyMb: number;
};

export function totalUsage(rows: SelectedActivity[]): UsageTotals {
  const dailyMb = rows.reduce((sum, row) => sum + activityDailyMb(row), 0);
  return {
    dailyMb,
    weeklyMb: dailyMb * DAYS_PER_WEEK,
    monthlyMb: dailyMb * DAYS_PER_MONTH,
  };
}

export type RankedActivity = {
  rowId: string;
  slug: string;
  name: string;
  icon: string;
  monthlyMb: number;
};

/** Ranks selected activities by estimated monthly usage, highest first. */
export function rankActivities(rows: SelectedActivity[]): RankedActivity[] {
  return rows
    .map((row) => {
      const activity = getActivity(row.activitySlug);
      return {
        rowId: row.rowId,
        slug: row.activitySlug,
        name: activity?.name ?? row.activitySlug,
        icon: activity?.icon ?? "MoreHorizontal",
        monthlyMb: activityDailyMb(row) * DAYS_PER_MONTH,
      };
    })
    .sort((a, b) => b.monthlyMb - a.monthlyMb);
}

/** How many days a bundle lasts, given an estimated daily usage rate. */
export function bundleDurationDays(bundleMb: number, dailyMb: number): number {
  if (dailyMb <= 0) return Infinity;
  return bundleMb / dailyMb;
}

/**
 * Suggests a plan-size range from common bundle sizes that would comfortably
 * cover a given monthly usage estimate. Deliberately network-agnostic.
 */
export function suggestPlanRangeGb(monthlyUsageMb: number): { low: number; high: number } {
  const monthlyGb = mbToGb(monthlyUsageMb);
  const sorted = [...COMMON_PLAN_SIZES_GB].sort((a, b) => a - b);
  const idx = sorted.findIndex((size) => size >= monthlyGb);
  if (idx === -1) {
    const last = sorted[sorted.length - 1];
    return { low: last, high: Math.round(last * 1.5) };
  }
  const low = sorted[idx];
  const high = sorted[Math.min(idx + 1, sorted.length - 1)];
  return { low, high: high === low ? Math.round(low * 1.3) : high };
}

/** Plain-language usage-level label for a monthly usage figure. */
export function describeUsageLevel(monthlyUsageMb: number): UsageLevel {
  const dailyMb = monthlyUsageMb / DAYS_PER_MONTH;
  if (dailyMb <= USAGE_LEVELS[0].mbPerDay * 1.5) return "light";
  if (dailyMb <= USAGE_LEVELS[1].mbPerDay * 1.5) return "moderate";
  return "heavy";
}

/** Builds the "how long will common bundles last" table data. */
export function quickBundleTable(bundlesGb: number[]) {
  return bundlesGb.map((gb) => {
    const bundleMb = gbToMb(gb);
    return {
      gb,
      byLevel: USAGE_LEVELS.map((level) => ({
        level: level.level,
        label: level.label,
        days: bundleDurationDays(bundleMb, level.mbPerDay),
      })),
    };
  });
}

export function newRowId(): string {
  return `row_${Math.random().toString(36).slice(2, 10)}`;
}

export function defaultRowFor(activitySlug: string): SelectedActivity {
  const activity = getActivity(activitySlug) ?? ACTIVITIES[0];
  return {
    rowId: newRowId(),
    activitySlug: activity.slug,
    hours: 1,
    minutes: 0,
    qualityId: activity.defaultQualityId,
  };
}
