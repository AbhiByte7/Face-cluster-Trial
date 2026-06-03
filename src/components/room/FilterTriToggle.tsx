import { Check, Lock, X } from "lucide-react";
import type { FilterMode } from "@/lib/photo-data";

const order: FilterMode[] = ["off", "soft", "hard", "exclude"];

const styles: Record<
  FilterMode,
  { ring: string; chip: string; icon: React.ReactNode; label: string }
> = {
  off: {
    ring: "border-border/60 bg-transparent text-muted-foreground",
    chip: "",
    icon: null,
    label: "",
  },
  soft: {
    ring: "border-[color:var(--blaze)]/60 bg-[color:var(--blaze)]/10 text-foreground",
    chip: "bg-[color:var(--blaze)] text-white",
    icon: <Check className="h-3 w-3" strokeWidth={3} />,
    label: "Prefer",
  },
  hard: {
    ring: "border-[color:var(--violet)]/70 bg-[color:var(--violet)]/15 text-foreground",
    chip: "bg-[color:var(--violet)] text-white",
    icon: <Lock className="h-3 w-3" strokeWidth={3} />,
    label: "Must",
  },
  exclude: {
    ring: "border-destructive/60 bg-destructive/10 text-foreground line-through decoration-destructive/60",
    chip: "bg-destructive text-destructive-foreground",
    icon: <X className="h-3 w-3" strokeWidth={3} />,
    label: "Hide",
  },
};

export function getModeStyles(m: FilterMode) {
  return styles[m];
}

export function cycleMode(m: FilterMode): FilterMode {
  return order[(order.indexOf(m) + 1) % order.length];
}

export function ModeBadge({ mode }: { mode: FilterMode }) {
  if (mode === "off") return null;
  const s = styles[mode];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${s.chip}`}
    >
      {s.icon}
      {s.label}
    </span>
  );
}