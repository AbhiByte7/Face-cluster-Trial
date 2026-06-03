import { X } from "lucide-react";
import { ModeBadge } from "./FilterTriToggle";
import type { FilterMode } from "@/lib/photo-data";

export interface ActiveFilter {
  key: string;
  label: string;
  mode: FilterMode;
  onClear: () => void;
}

export function FilterChips({
  filters,
  onClearAll,
}: {
  filters: ActiveFilter[];
  onClearAll: () => void;
}) {
  if (filters.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((f) => (
        <span
          key={f.key}
          className="group inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-2.5 py-1 text-xs font-medium shadow-soft"
        >
          <ModeBadge mode={f.mode} />
          <span>{f.label}</span>
          <button
            onClick={f.onClear}
            className="ml-0.5 rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={`Remove ${f.label}`}
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
      <button
        onClick={onClearAll}
        className="rounded-full px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
      >
        Clear all
      </button>
    </div>
  );
}