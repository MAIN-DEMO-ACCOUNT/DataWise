"use client";

import { X } from "lucide-react";
import { getActivity } from "@/data/activities";
import { ActivityIcon } from "@/components/ActivityIcon";
import { activityDailyMb, formatData } from "@/lib/calculations";
import { clamp } from "@/lib/utils";
import { SelectedActivity } from "@/types";

type ActivityRowProps = {
  row: SelectedActivity;
  onChange: (row: SelectedActivity) => void;
  onRemove: () => void;
};

export function ActivityRow({ row, onChange, onRemove }: ActivityRowProps) {
  const activity = getActivity(row.activitySlug);
  if (!activity) return null;

  const dailyMb = activityDailyMb(row);

  return (
    <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:gap-4">
      <div className="flex items-center gap-3 sm:w-40 sm:shrink-0">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-50 text-signal-600">
          <ActivityIcon name={activity.icon} size={18} aria-hidden />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">{activity.name}</p>
          <p className="data-readout text-xs text-ink-soft">{formatData(dailyMb)}/day</p>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <div>
          <label className="label-text" htmlFor={`${row.rowId}-hours`}>
            Hours
          </label>
          <input
            id={`${row.rowId}-hours`}
            type="number"
            inputMode="numeric"
            min={0}
            max={24}
            value={row.hours}
            onChange={(e) =>
              onChange({ ...row, hours: clamp(parseInt(e.target.value || "0", 10), 0, 24) })
            }
            className="input-field"
          />
        </div>
        <div>
          <label className="label-text" htmlFor={`${row.rowId}-minutes`}>
            Minutes
          </label>
          <input
            id={`${row.rowId}-minutes`}
            type="number"
            inputMode="numeric"
            min={0}
            max={59}
            value={row.minutes}
            onChange={(e) =>
              onChange({ ...row, minutes: clamp(parseInt(e.target.value || "0", 10), 0, 59) })
            }
            className="input-field"
          />
        </div>

        {activity.qualityOptions.length > 1 ? (
          <div className="col-span-2 sm:col-span-1">
            <label className="label-text" htmlFor={`${row.rowId}-quality`}>
              Quality
            </label>
            <select
              id={`${row.rowId}-quality`}
              value={row.qualityId}
              onChange={(e) => onChange({ ...row, qualityId: e.target.value })}
              className="input-field"
            >
              {activity.qualityOptions.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.id === activity.defaultQualityId ? `${q.label} (recommended)` : q.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="col-span-2 hidden sm:col-span-1 sm:block" aria-hidden />
        )}
      </div>

      <button
        type="button"
        onClick={onRemove}
        className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg px-2 py-2 text-xs font-medium text-ink-soft hover:bg-canvas hover:text-red-600 sm:self-end"
        aria-label={`Remove ${activity.name}`}
      >
        <X size={16} aria-hidden />
        <span className="sm:hidden">Remove</span>
      </button>
    </div>
  );
}
