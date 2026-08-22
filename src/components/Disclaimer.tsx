export function Disclaimer({ className }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-ink-soft ${className ?? ""}`}>
      Estimates only. Actual data usage can vary depending on video quality, app settings, downloads,
      background activity, ads, device settings and network conditions.
    </p>
  );
}
