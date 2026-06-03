import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, Heart, Download, Info, Share2 } from "lucide-react";
import { roomUsers, type Photo } from "@/lib/photo-data";

export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndex: (n: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % photos.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [index, photos.length, onClose, onIndex]);

  const photo = index !== null ? photos[index] : null;
  const uploader = photo ? roomUsers.find((u) => u.id === photo.uploaderId) : null;

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
          onClick={onClose}
        >
          {/* top bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4 text-white" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2">
              {uploader && (
                <>
                  <img src={uploader.avatar} className="h-7 w-7 rounded-full" alt="" />
                  <div className="text-xs">
                    <div className="font-medium">{uploader.name}</div>
                    <div className="text-white/60">{new Date(photo.uploadedAt).toLocaleString()}</div>
                  </div>
                </>
              )}
            </div>
            <div className="flex items-center gap-1">
              {[Heart, Download, Share2, Info].map((I, i) => (
                <button key={i} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                  <I className="h-4 w-4" />
                </button>
              ))}
              <button onClick={onClose} className="ml-2 grid h-9 w-9 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index! - 1 + photos.length) % photos.length);
            }}
            className="absolute left-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index! + 1) % photos.length);
            }}
            className="absolute right-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <motion.img
            key={photo.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            src={photo.url}
            alt={photo.caption ?? ""}
            className="max-h-[88vh] max-w-[88vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {photo.caption && (
            <div className="absolute inset-x-0 bottom-6 z-10 text-center text-sm text-white/80">
              {photo.caption}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}