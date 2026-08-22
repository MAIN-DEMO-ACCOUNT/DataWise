"use client";

import { ActivityIcon } from "@/components/ActivityIcon";
import { Disclaimer } from "@/components/Disclaimer";
import { getActivity } from "@/data/activities";
import {
  formatData,
  mbToGb,
  rankActivities,
  suggestPlanRangeGb,
  totalUsage,
} from "@/lib/calculations";
import { SelectedActivity } from "@/types";

export function ResultCard({ rows }: { rows: SelectedActivity[] }) {
  if (rows.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-2 p-8 text-center">
        <p className="text-sm font-medium text-ink-muted">Add an activity to start calculating.</p>
        <p className="text-xs text-ink-soft">Pick anything above — you can add as many as you like.</p>
      </div>
    );
  }

  const totals = totalUsage(rows);
  const ranked = rankActivities(rows);
  const plan = suggestPlanRangeGb(totals.monthlyMb);

  return (
    <div className="space-y-6">
      {/* Dominant hero result */}
      <div className="card overflow-hidden">
        <div className="bg-signal-fade p-6 text-center sm:p-8">
          <p className="eyebrow">Estimated monthly usage</p>
          <p className="data-readout mt-2 text-4xl font-semibold text-ink sm:text-5xl">
            {formatData(totals.monthlyMb)}
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted">
            Based on the activities and daily usage you entered, you may use approximately{" "}
            <strong className="text-ink">{formatData(totals.monthlyMb)}</strong> of data in 30 days.
          </p>
        </div>

        <div className="grid grid-cols-3 divide-x divide-canvas-line border-t border-canvas-line">
          {[
            { label: "Daily", value: totals.dailyMb },
            { label: "Weekly", value: totals.weeklyMb },
            { label: "Monthly", value: totals.monthlyMb },
          ].map((item) => (
            <div key={item.label} className="p-4 text-center">
              <p className="text-xs font-medium uppercase tracking-wide text-ink-soft">{item.label}</p>
              <p className="data-readout mt-1 text-base font-semibold text-ink sm:text-lg">
                {formatData(item.value)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Biggest data users */}
      <div className="card p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-ink">Your biggest data users</h3>
        <ul className="mt-3 space-y-2.5">
          {ranked.map((item, i) => (
            <li key={item.rowId} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="w-4 shrink-0 text-xs font-semibold text-ink-soft">{i + 1}</span>
                <ActivityIcon name={item.icon} size={16} className="shrink-0 text-signal-600" aria-hidden />
                <span className="truncate text-ink-muted">{item.name}</span>
              </span>
              <span className="data-readout shrink-0 font-medium text-ink">
                {formatData(item.monthlyMb)}/mo
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Plan suggestion */}
      <div className="card bg-amber-50/60 p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-ink">How much data might you need?</h3>
        <p className="mt-2 text-sm text-ink-muted">
          If your estimated monthly usage is{" "}
          <strong className="text-ink">{formatData(totals.monthlyMb)}</strong>, a{" "}
          <strong className="text-ink">
            {plan.low}–{plan.high} GB
          </strong>{" "}
          monthly plan may give you more room. This is only an estimate — actual needs vary month to month.
        </p>
      </div>

      <Disclaimer />
    </div>
  );
}

/** Exported so pages can reuse the "monthly GB" number without recomputing. */
export function monthlyGbFromRows(rows: SelectedActivity[]): number {
  return mbToGb(totalUsage(rows).monthlyMb);
}

export function ensureActivityExists(slug: string) {
  return Boolean(getActivity(slug));
}
