import { roomUsers, type FilterMode } from "@/lib/photo-data";
import { cycleMode, getModeStyles } from "./FilterTriToggle";

export function UploadedBySidebar({
  modes,
  setMode,
}: {
  modes: Record<string, FilterMode>;
  setMode: (id: string, m: FilterMode) => void;
}) {
  return (
    <div className="space-y-1.5">
      {roomUsers.map((u) => {
        const m = modes[u.id] ?? "off";
        const s = getModeStyles(m);
        return (
          <button
            key={u.id}
            onClick={() => setMode(u.id, cycleMode(m))}
            className={`group flex w-full items-center gap-2.5 rounded-xl border px-2 py-1.5 text-left transition-all hover:border-primary/50 ${s.ring}`}
          >
            <span className="relative shrink-0">
              <img
                src={u.avatar}
                alt={u.name}
                className="h-8 w-8 rounded-full border border-border/60 bg-muted"
              />
              {m !== "off" && (
                <span className={`absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full ring-2 ring-background ${getModeStyles(m).chip}`}>
                  {getModeStyles(m).icon}
                </span>
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {u.name}
                {u.isCreator && (
                  <span className="ml-1.5 rounded-full bg-(--blaze)/15 px-1.5 py-0.5 text-[10px] font-semibold text-blaze">
                    HOST
                  </span>
                )}
              </span>
              <span className="block text-[11px] text-muted-foreground">{u.uploads} uploads</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}