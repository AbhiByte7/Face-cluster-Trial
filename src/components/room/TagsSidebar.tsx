import { useMemo, useState } from "react";
import { Search, TrendingUp } from "lucide-react";
import * as Lucide from "lucide-react";
import { smartTags, type FilterMode } from "@/lib/photo-data";
import { cycleMode, getModeStyles } from "./FilterTriToggle";

const categories: { key: string; label: string }[] = [
  { key: "scene", label: "Scenes" },
  { key: "object", label: "Objects" },
  { key: "activity", label: "Activities" },
  { key: "moment", label: "Moments" },
];

export function TagsSidebar({
  modes,
  setMode,
}: {
  modes: Record<string, FilterMode>;
  setMode: (id: string, m: FilterMode) => void;
}) {
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () => smartTags.filter((t) => t.label.toLowerCase().includes(q.toLowerCase())),
    [q]
  );
  const trending = filtered.filter((t) => t.trending);

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tags"
          className="w-full rounded-xl border border-border/60 bg-muted/40 py-1.5 pl-8 pr-2 text-xs outline-none placeholder:text-muted-foreground focus:border-primary/60"
        />
      </div>
      {trending.length > 0 && (
        <div>
          <div className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            <TrendingUp className="h-3 w-3" /> Trending
          </div>
          <div className="flex flex-wrap gap-1.5">
            {trending.map((t) => (
              <TagChip key={t.id} t={t} mode={modes[t.id] ?? "off"} setMode={setMode} small />
            ))}
          </div>
        </div>
      )}
      {categories.map((c) => {
        const items = filtered.filter((t) => t.category === c.key);
        if (!items.length) return null;
        return (
          <details key={c.key} open className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {c.label}
              <span className="text-muted-foreground/60">{items.length}</span>
            </summary>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {items.map((t) => (
                <TagChip key={t.id} t={t} mode={modes[t.id] ?? "off"} setMode={setMode} />
              ))}
            </div>
          </details>
        );
      })}
    </div>
  );
}

function TagChip({
  t,
  mode,
  setMode,
  small,
}: {
  t: (typeof smartTags)[number];
  mode: FilterMode;
  setMode: (id: string, m: FilterMode) => void;
  small?: boolean;
}) {
  const Icon = (Lucide as any)[t.icon] ?? Lucide.Tag;
  const s = getModeStyles(mode);
  return (
    <button
      onClick={() => setMode(t.id, cycleMode(mode))}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-medium transition-all hover:border-primary/50 ${s.ring} ${small ? "text-[11px]" : ""}`}
    >
      <Icon className="h-3 w-3" />
      <span>{t.label}</span>
      <span className="text-[10px] text-muted-foreground">{t.count}</span>
    </button>
  );
}