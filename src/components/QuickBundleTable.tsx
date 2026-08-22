import { REFERENCE_BUNDLES_GB, USAGE_LEVELS } from "@/data/bundles";
import { formatDays, quickBundleTable } from "@/lib/calculations";

export function QuickBundleTable({ bundlesGb = REFERENCE_BUNDLES_GB }: { bundlesGb?: number[] }) {
  const rows = quickBundleTable(bundlesGb);

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-canvas-line bg-canvas">
              <th className="px-4 py-3 text-left font-semibold text-ink">Data</th>
              {USAGE_LEVELS.map((level) => (
                <th key={level.level} className="px-4 py-3 text-left font-semibold text-ink">
                  {level.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.gb} className="border-b border-canvas-line last:border-0">
                <td className="data-readout px-4 py-3 font-medium text-ink">{row.gb} GB</td>
                {row.byLevel.map((cell) => (
                  <td key={cell.level} className="data-readout px-4 py-3 text-ink-muted">
                    {formatDays(cell.days)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-canvas-line px-4 py-3 text-xs text-ink-soft">
        Approximate examples. Light use ≈ {USAGE_LEVELS[0].mbPerDay} MB/day, Moderate ≈{" "}
        {(USAGE_LEVELS[1].mbPerDay / 1024).toFixed(1)} GB/day, Heavy ≈ {(USAGE_LEVELS[2].mbPerDay / 1024).toFixed(0)}{" "}
        GB/day.
      </p>
    </div>
  );
}
