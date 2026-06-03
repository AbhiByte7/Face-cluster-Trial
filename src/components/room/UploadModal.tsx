import { useState, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, UploadCloud, Image as ImageIcon, Check, RotateCcw, Loader2 } from "lucide-react";

type Item = { id: string; name: string; size: string; progress: number; status: "uploading" | "done" | "error" };

export function UploadModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFakeItems = (n: number) => {
    const names = ["IMG_2381.HEIC", "DSC_0042.RAW", "rooftop-glow.jpg", "selfie-squad.png", "sunset-final.jpg", "neon-rahul.jpg"];
    const next: Item[] = Array.from({ length: n }, (_, i) => ({
      id: Math.random().toString(36).slice(2),
      name: names[(items.length + i) % names.length],
      size: `${(Math.random() * 4 + 0.5).toFixed(1)} MB`,
      progress: 0,
      status: "uploading",
    }));
    setItems((prev) => [...prev, ...next]);
    next.forEach((it) => fakeUpload(it.id));
  };

  const fakeUpload = (id: string) => {
    const tick = () => {
      setItems((prev) =>
        prev.map((it) => {
          if (it.id !== id) return it;
          if (it.progress >= 100) return it;
          const inc = Math.random() * 18 + 6;
          const next = Math.min(100, it.progress + inc);
          return { ...it, progress: next, status: next >= 100 ? (Math.random() > 0.92 ? "error" : "done") : "uploading" };
        })
      );
    };
    const interval = setInterval(() => {
      tick();
      setItems((prev) => {
        const cur = prev.find((p) => p.id === id);
        if (!cur || cur.progress >= 100) clearInterval(interval);
        return prev;
      });
    }, 320);
  };

  const retry = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, progress: 0, status: "uploading" } : it)));
    fakeUpload(id);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-md sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-t-3xl border border-border bg-card shadow-2xl sm:rounded-3xl"
          >
            <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
              <div>
                <h3 className="font-display text-lg font-semibold">Upload photos</h3>
                <p className="text-xs text-muted-foreground">Drop them in. We'll auto-tag, face-cluster, and sort.</p>
              </div>
              <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full hover:bg-muted">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  addFakeItems(Math.max(1, e.dataTransfer.files.length || 3));
                }}
                onClick={() => inputRef.current?.click()}
                className={`relative grid cursor-pointer place-items-center rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
                  dragging ? "border-blaze bg-(--blaze)/5" : "border-border bg-muted/30 hover:border-primary/60"
                }`}
              >
                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => addFakeItems(e.target.files?.length || 1)}
                />
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blaze-gradient text-white shadow-glow">
                  <UploadCloud className="h-6 w-6" />
                </div>
                <p className="mt-3 text-sm font-medium">Drag & drop or click to browse</p>
                <p className="mt-1 text-xs text-muted-foreground">HEIC, JPG, PNG, RAW · up to 60MB each</p>
              </div>

              {items.length > 0 && (
                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{items.filter((i) => i.status === "done").length} of {items.length} uploaded</span>
                    <button onClick={() => setItems([])} className="hover:text-foreground">Clear</button>
                  </div>
                  <div className="max-h-64 space-y-1.5 overflow-y-auto scrollbar-thin pr-1">
                    {items.map((it) => (
                      <div key={it.id} className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/30 p-2">
                        <div className="grid h-9 w-9 place-items-center rounded-lg bg-card text-muted-foreground">
                          <ImageIcon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="truncate font-medium">{it.name}</span>
                            <span className="text-muted-foreground">{it.size}</span>
                          </div>
                          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-border/60">
                            <div
                              className={`h-full transition-all ${
                                it.status === "error" ? "bg-destructive" : "bg-blaze-gradient"
                              }`}
                              style={{ width: `${it.progress}%` }}
                            />
                          </div>
                        </div>
                        <div className="shrink-0">
                          {it.status === "uploading" && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                          {it.status === "done" && (
                            <div className="grid h-6 w-6 place-items-center rounded-full bg-blaze text-white">
                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            </div>
                          )}
                          {it.status === "error" && (
                            <button onClick={() => retry(it.id)} className="grid h-6 w-6 place-items-center rounded-full bg-destructive text-white" aria-label="Retry">
                              <RotateCcw className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border/60 px-5 py-3">
              <span className="text-xs text-muted-foreground">Your photos stay private to this room.</span>
              <button
                onClick={onClose}
                className="rounded-full bg-blaze-gradient px-4 py-1.5 text-sm font-semibold text-white shadow-glow"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}