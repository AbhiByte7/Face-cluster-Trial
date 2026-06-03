import { useState } from "react";
import { Pencil, Check } from "lucide-react";
import { faceClusters, type FaceCluster, type FilterMode } from "@/lib/photo-data";
import { cycleMode, getModeStyles } from "./FilterTriToggle";

export function FacesSidebar({
  modes,
  setMode,
}: {
  modes: Record<string, FilterMode>;
  setMode: (id: string, m: FilterMode) => void;
}) {
  const [names, setNames] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-3 gap-2">
      {faceClusters.map((f: FaceCluster) => {
        const m = modes[f.id] ?? "off";
        const s = getModeStyles(m);
        const displayName = names[f.id] ?? f.name;
        return (
          <div key={f.id} className="group relative">
            <button
              onClick={() => setMode(f.id, cycleMode(m))}
              className={`relative block w-full overflow-hidden rounded-2xl border p-1.5 text-center transition-all hover:border-primary/50 ${s.ring}`}
            >
              <span className="relative mx-auto block h-14 w-14 overflow-hidden rounded-full">
                <img src={f.avatar} alt={displayName} className="h-full w-full object-cover" />
                {m !== "off" && (
                  <span className={`absolute inset-0 flex items-center justify-center ${getModeStyles(m).chip}/60`}>
                    <span className={`grid h-6 w-6 place-items-center rounded-full ${getModeStyles(m).chip} ring-2 ring-background`}>
                      {getModeStyles(m).icon}
                    </span>
                  </span>
                )}
              </span>
              <span className="mt-1.5 block truncate text-[11px] font-medium">{displayName}</span>
              <span className="block text-[10px] text-muted-foreground">{f.appearances} pics</span>
            </button>
            {editing === f.id ? (
              <div className="absolute inset-x-1 bottom-1 flex items-center gap-1 rounded-lg border border-border bg-card p-1 shadow-md">
                <input
                  autoFocus
                  defaultValue={displayName}
                  onBlur={(e) => {
                    setNames((n) => ({ ...n, [f.id]: e.target.value || f.name }));
                    setEditing(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") (e.currentTarget as HTMLInputElement).blur();
                    if (e.key === "Escape") setEditing(null);
                  }}
                  className="w-full bg-transparent text-[11px] outline-none"
                />
                <Check className="h-3 w-3 text-primary" />
              </div>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditing(f.id);
                }}
                className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-card/90 opacity-0 shadow-md transition-opacity group-hover:opacity-100"
                aria-label="Rename"
              >
                <Pencil className="h-2.5 w-2.5" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}