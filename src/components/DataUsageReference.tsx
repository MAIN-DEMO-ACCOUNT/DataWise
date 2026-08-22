import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ACTIVITIES } from "@/data/activities";
import { ActivityIcon } from "@/components/ActivityIcon";
import { formatRate } from "@/lib/calculations";

const REFERENCE_SLUGS = [
  "youtube",
  "tiktok",
  "netflix",
  "instagram",
  "facebook",
  "whatsapp",
  "spotify",
  "video-calls",
  "online-gaming",
];

export function DataUsageReference() {
  const activities = ACTIVITIES.filter((a) => REFERENCE_SLUGS.includes(a.slug));

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {activities.map((activity) => (
        <div key={activity.slug} className="card flex flex-col p-5">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-50 text-signal-600">
              <ActivityIcon name={activity.icon} size={18} aria-hidden />
            </span>
            <h3 className="font-display text-base font-semibold text-ink">{activity.name}</h3>
          </div>
          <p className="text-sm text-ink-muted">{activity.referenceNote}</p>
          <ul className="mt-3 space-y-1 text-xs text-ink-soft">
            {activity.qualityOptions.map((q) => (
              <li key={q.id} className="data-readout flex justify-between gap-2">
                <span className="font-sans text-ink-muted">{q.label}</span>
                <span>{formatRate(q.mbPerHour)}</span>
              </li>
            ))}
          </ul>
          {activity.hasSeoPage && (
            <Link
              href={`/how-much-data-does-${activity.slug}-use`}
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-signal-600 hover:text-signal-700"
            >
              Full breakdown
              <ArrowRight size={14} aria-hidden />
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}
