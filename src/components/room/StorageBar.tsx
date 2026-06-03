import { HardDrive } from "lucide-react";

export function StorageBar({ usedMb, limitMb }: { usedMb: number; limitMb: number }) {
  const pct = Math.min(100, Math.round((usedMb / limitMb) * 100));
  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 p-3">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <HardDrive className="h-3.5 w-3.5" />
          Room storage
        </span>
        <span className="font-medium tabular-nums">
          {(usedMb / 1024).toFixed(1)} / {(limitMb / 1024).toFixed(0)} GB
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-blaze-gradient transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}