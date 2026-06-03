import { Heart, Download, Trash2, Eye, Check } from "lucide-react";
import { roomUsers, type Photo } from "@/lib/photo-data";

export function PhotoCard({
  photo,
  selected,
  onToggleSelect,
  onOpen,
  size = "cozy",
  canDelete,
}: {
  photo: Photo;
  selected: boolean;
  onToggleSelect: () => void;
  onOpen: () => void;
  size?: "compact" | "cozy" | "comfy";
  canDelete?: boolean;
}) {
  const uploader = roomUsers.find((u) => u.id === photo.uploaderId);
  const aspect = `${photo.width} / ${photo.height}`;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-muted shadow-soft transition-all ${
  selected ? "ring-2 ring-blaze" : "ring-0"
}`}

      style={{ aspectRatio: aspect }}
      onClick={onOpen}
    >
      <img
        src={photo.thumb}
        alt={photo.caption ?? "Photo"}
        loading="lazy"
        className="absolute inset-0 h-full w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* gradient veils */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      {/* select */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleSelect();
        }}
        aria-label={selected ? "Deselect" : "Select"}
        className={`absolute left-2 top-2 z-10 grid h-6 w-6 place-items-center rounded-full border-2 transition-all ${
          selected
            ? "border-white bg-blaze text-white opacity-100"
            : "border-white/80 bg-black/30 text-transparent opacity-0 group-hover:opacity-100"
        }`}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
      </button>

      {photo.favorite && (
        <Heart className="absolute right-2 top-2 h-4 w-4 fill-magenta text-magenta drop-shadow" />
      )}

      {/* hover actions */}
      <div className="pointer-events-none absolute inset-x-2 bottom-2 z-10 flex items-end justify-between opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100">
        <div className="flex items-center gap-1.5">
          {uploader && (
            <span className="flex items-center gap-1.5 rounded-full bg-black/40 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
              <img src={uploader.avatar} alt="" className="h-4 w-4 rounded-full" />
              {uploader.name}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <IconBtn label="Preview" onClick={onOpen}>
            <Eye className="h-3.5 w-3.5" />
          </IconBtn>
          <IconBtn label="Download">
            <Download className="h-3.5 w-3.5" />
          </IconBtn>
          {canDelete && (
            <IconBtn label="Delete" danger>
              <Trash2 className="h-3.5 w-3.5" />
            </IconBtn>
          )}
        </div>
      </div>

      {/* reactions */}
      {photo.reactions.length > 0 && (
        <div className="absolute bottom-2 left-2 z-0 flex items-center gap-1 opacity-100 transition-opacity group-hover:opacity-0">
          {photo.reactions.map((r) => (
            <span
              key={r.emoji}
              className="inline-flex items-center gap-0.5 rounded-full bg-black/40 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur"
            >
              <span>{r.emoji}</span>
              <span>{r.count}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function IconBtn({
  children,
  label,
  danger,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  danger?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      aria-label={label}
      className={`grid h-7 w-7 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition-all hover:scale-110 ${
        danger ? "hover:bg-destructive" : "hover:bg-blaze"
      }`}
    >
      {children}
    </button>
  );
}