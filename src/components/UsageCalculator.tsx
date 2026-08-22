"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { ActivityPicker } from "@/components/ActivityPicker";
import { ActivityRow } from "@/components/ActivityRow";
import { ResultCard, monthlyGbFromRows } from "@/components/ResultCard";
import { ShareButton } from "@/components/ShareButton";
import { defaultRowFor } from "@/lib/calculations";
import { SelectedActivity } from "@/types";

export function UsageCalculator({ initialActivitySlug }: { initialActivitySlug?: string }) {
  const [rows, setRows] = useState<SelectedActivity[]>(() =>
    initialActivitySlug ? [defaultRowFor(initialActivitySlug)] : []
  );

  function addActivity(slug: string) {
    setRows((prev) => (prev.some((r) => r.activitySlug === slug) ? prev : [...prev, defaultRowFor(slug)]));
  }

  function updateRow(updated: SelectedActivity) {
    setRows((prev) => prev.map((r) => (r.rowId === updated.rowId ? updated : r)));
  }

  function removeRow(rowId: string) {
    setRows((prev) => prev.filter((r) => r.rowId !== rowId));
  }

  function reset() {
    setRows([]);
  }

  const monthlyGb = monthlyGbFromRows(rows);

  return (
    <div className="space-y-6">
      <ActivityPicker addedSlugs={rows.map((r) => r.activitySlug)} onAdd={addActivity} />

      {rows.length > 0 && (
        <div className="space-y-3">
          {rows.map((row) => (
            <ActivityRow key={row.rowId} row={row} onChange={updateRow} onRemove={() => removeRow(row.rowId)} />
          ))}
        </div>
      )}

      <ResultCard rows={rows} />

      {rows.length > 0 && (
        <div className="flex flex-wrap gap-3">
          <ShareButton
            text={`I estimate that I use about ${monthlyGb.toFixed(1)} GB of mobile data per month with DataWise.`}
          />
          <button type="button" onClick={reset} className="btn-secondary">
            <RotateCcw size={16} aria-hidden />
            Reset Calculator
          </button>
        </div>
      )}
    </div>
  );
}
