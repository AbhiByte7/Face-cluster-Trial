import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, Sparkles, Upload, Users, Tag, Download, Hash } from "lucide-react";

const suggestions = [
  { icon: Sparkles, label: "photos where everyone is smiling", hint: "natural search" },
  { icon: Sparkles, label: "night photos near the lake", hint: "natural search" },
  { icon: Sparkles, label: "me and Rahul together", hint: "natural search" },
  { icon: Sparkles, label: "photos with the red car", hint: "natural search" },
  { icon: Upload, label: "Upload photos", hint: "U" },
  { icon: Users, label: "Filter by face: Maya", hint: "face" },
  { icon: Tag, label: "Filter by tag: Sunset", hint: "tag" },
  { icon: Download, label: "Download selected as zip", hint: "⌘D" },
  { icon: Hash, label: "Jump to · Group Photo", hint: "tag" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  const items = suggestions.filter((s) => s.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Ask anything: 'sunset photos with Maya'…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-border/60 bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">ESC</kbd>
            </div>
            <div className="max-h-80 overflow-y-auto scrollbar-thin p-2">
              {items.map((it, i) => (
                <button
                  key={i}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-blaze-gradient/10 text-[color:var(--blaze)]">
                    <it.icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex-1 truncate">{it.label}</span>
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{it.hint}</span>
                </button>
              ))}
              {items.length === 0 && (
                <div className="p-6 text-center text-sm text-muted-foreground">No matches. Try a feeling.</div>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-border/60 bg-muted/30 px-4 py-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-[color:var(--blaze)]" /> Powered by Frame AI
              </span>
              <span>↑↓ to navigate · ↵ to run</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}