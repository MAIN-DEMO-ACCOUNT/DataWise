"use client";

import { ACTIVITIES } from "@/data/activities";
import { ActivityIcon } from "@/components/ActivityIcon";
import { cn } from "@/lib/utils";

type ActivityPickerProps = {
  addedSlugs: string[];
  onAdd: (slug: string) => void;
};

export function ActivityPicker({ addedSlugs, onAdd }: ActivityPickerProps) {
  return (
    <div>
      <p className="label-text" id="activity-picker-label">
        What do you use your data for?
      </p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5" role="group" aria-labelledby="activity-picker-label">
        {ACTIVITIES.map((activity) => {
          const added = addedSlugs.includes(activity.slug);
          return (
            <button
              key={activity.slug}
              type="button"
              disabled={added}
              onClick={() => onAdd(activity.slug)}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center text-xs font-medium transition-colors",
                added
                  ? "cursor-default border-canvas-line bg-canvas text-ink-soft"
                  : "border-canvas-line bg-white text-ink hover:border-signal-300 hover:bg-signal-50"
              )}
              aria-pressed={added}
            >
              <ActivityIcon
                name={activity.icon}
                size={20}
                className={added ? "text-ink-soft" : "text-signal-600"}
                aria-hidden
              />
              <span className="leading-tight">{activity.name}</span>
              {added && <span className="text-[10px] text-ink-soft">Added</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
