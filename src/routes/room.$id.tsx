import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Search,
  Share2,
  UploadCloud,
  Sparkles,
  Settings,
  Bell,
  Users,
  ScanFace,
  Tags as TagsIcon,
  LayoutGrid,
  Rows3,
  Grid3x3,
  Download,
  Copy,
  Check,
  Trash2,
  Heart,
  ChevronDown,
  X,
  PartyPopper,
  Activity,
} from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { UploadedBySidebar } from "@/components/room/UploadedBySidebar";
import { FacesSidebar } from "@/components/room/FacesSidebar";
import { TagsSidebar } from "@/components/room/TagsSidebar";
import { StorageBar } from "@/components/room/StorageBar";
import { FilterChips, type ActiveFilter } from "@/components/room/FilterChips";
import { PhotoCard } from "@/components/room/PhotoCard";
import { Lightbox } from "@/components/room/Lightbox";
import { UploadModal } from "@/components/room/UploadModal";
import { CommandPalette } from "@/components/room/CommandPalette";
import {
  currentUser,
  faceClusters,
  myRooms,
  photos as allPhotos,
  roomUsers,
  sampleRoom,
  smartTags,
  activityFeed,
  type FilterMode,
} from "@/lib/photo-data";

export const Route = createFileRoute("/room/$id")({
  head: () => ({
    meta: [
      { title: "Room · Frame" },
      { name: "description", content: "Inside your shared photo room." },
    ],
  }),
  component: RoomPage,
});

type Density = "compact" | "cozy" | "comfy";

function RoomPage() {
  const { id } = useParams({ from: "/room/$id" });
  const room = myRooms.find((r) => r.id === id) ?? sampleRoom;

  const [userModes, setUserModes] = useState<Record<string, FilterMode>>({});
  const [faceModes, setFaceModes] = useState<Record<string, FilterMode>>({});
  const [tagModes, setTagModes] = useState<Record<string, FilterMode>>({});
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"uploaders" | "faces" | "tags">("uploaders");

  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [density, setDensity] = useState<Density>("cozy");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Cmd+K
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
      if (e.key === "u" && !e.metaKey && !e.ctrlKey && document.activeElement?.tagName !== "INPUT") {
        setUploadOpen(true);
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const setMode =
    (kind: "u" | "f" | "t") => (idKey: string, m: FilterMode) => {
      const setter = kind === "u" ? setUserModes : kind === "f" ? setFaceModes : setTagModes;
      setter((prev) => {
        const next = { ...prev };
        if (m === "off") delete next[idKey];
        else next[idKey] = m;
        return next;
      });
    };

  // Filtering logic
  const filtered = useMemo(() => {
    const hardUsers = Object.entries(userModes).filter(([, m]) => m === "hard").map(([k]) => k);
    const exUsers = Object.entries(userModes).filter(([, m]) => m === "exclude").map(([k]) => k);
    const softUsers = Object.entries(userModes).filter(([, m]) => m === "soft").map(([k]) => k);
    const hardFaces = Object.entries(faceModes).filter(([, m]) => m === "hard").map(([k]) => k);
    const exFaces = Object.entries(faceModes).filter(([, m]) => m === "exclude").map(([k]) => k);
    const softFaces = Object.entries(faceModes).filter(([, m]) => m === "soft").map(([k]) => k);
    const hardTags = Object.entries(tagModes).filter(([, m]) => m === "hard").map(([k]) => k);
    const exTags = Object.entries(tagModes).filter(([, m]) => m === "exclude").map(([k]) => k);
    const softTags = Object.entries(tagModes).filter(([, m]) => m === "soft").map(([k]) => k);

    const pass = allPhotos.filter((p) => {
      if (exUsers.includes(p.uploaderId)) return false;
      if (p.faces.some((f) => exFaces.includes(f))) return false;
      if (p.tags.some((t) => exTags.includes(t))) return false;
      if (hardUsers.length && !hardUsers.includes(p.uploaderId)) return false;
      if (hardFaces.length && !hardFaces.every((f) => p.faces.includes(f))) return false;
      if (hardTags.length && !hardTags.every((t) => p.tags.includes(t))) return false;
      if (search) {
        const hay = (p.caption ?? "") + " " + p.tags.join(" ") + " " + p.faces.join(" ");
        if (!hay.toLowerCase().includes(search.toLowerCase())) return false;
      }
      return true;
    });

    // sort soft preferences to top
    const score = (p: (typeof allPhotos)[number]) => {
      let s = 0;
      if (softUsers.includes(p.uploaderId)) s += 3;
      s += p.faces.filter((f) => softFaces.includes(f)).length * 2;
      s += p.tags.filter((t) => softTags.includes(t)).length;
      return -s;
    };
    return [...pass].sort((a, b) => score(a) - score(b));
  }, [userModes, faceModes, tagModes, search]);

  const activeFilters: ActiveFilter[] = useMemo(() => {
    const out: ActiveFilter[] = [];
    Object.entries(userModes).forEach(([k, m]) => {
      const u = roomUsers.find((x) => x.id === k);
      if (u) out.push({ key: "u-" + k, label: u.name, mode: m, onClear: () => setMode("u")(k, "off") });
    });
    Object.entries(faceModes).forEach(([k, m]) => {
      const f = faceClusters.find((x) => x.id === k);
      if (f) out.push({ key: "f-" + k, label: "Face · " + f.name, mode: m, onClear: () => setMode("f")(k, "off") });
    });
    Object.entries(tagModes).forEach(([k, m]) => {
      const t = smartTags.find((x) => x.id === k);
      if (t) out.push({ key: "t-" + k, label: t.label, mode: m, onClear: () => setMode("t")(k, "off") });
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userModes, faceModes, tagModes]);

  const toggleSelect = (id: string) =>
    setSelected((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const gridCols = {
    compact: "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7",
    cozy: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
    comfy: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  }[density];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* TOP NAV */}
      <header className="sticky top-0 z-30 border-b border-border/60 glass-strong">
        <div className="flex h-14 items-center gap-2 px-3 sm:px-4">
          <Logo className="hidden sm:inline-flex" />
          <div className="mx-2 hidden h-6 w-px bg-border sm:block" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <Link to="/" className="hidden text-xs text-muted-foreground hover:text-foreground sm:inline">Rooms</Link>
              <span className="hidden text-muted-foreground sm:inline">/</span>
              <h1 className="truncate font-display text-base font-semibold sm:text-lg">{room.name}</h1>
              <span className="hidden rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline">{room.expiresIn} left</span>
            </div>
            <p className="hidden truncate text-xs text-muted-foreground sm:block">{room.eventDate} · {room.location}</p>
          </div>

          {/* search */}
          <button
            onClick={() => setPaletteOpen(true)}
            className="group relative hidden h-9 w-72 items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 text-left text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground md:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--blaze)]" />
            <span className="truncate">Search "smiling near the lake"…</span>
            <kbd className="ml-auto rounded border border-border/60 bg-muted px-1.5 py-0.5 text-[10px]">⌘K</kbd>
          </button>

          {/* participant avatars */}
          <div className="hidden -space-x-2 md:flex">
            {roomUsers.slice(0, 5).map((u) => (
              <img key={u.id} src={u.avatar} alt={u.name} title={u.name} className="h-7 w-7 rounded-full border-2 border-background bg-muted" />
            ))}
            <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-background bg-muted text-[10px] font-semibold">
              +{roomUsers.length - 5}
            </span>
          </div>

          <button onClick={() => setUploadOpen(true)} className="inline-flex items-center gap-1.5 rounded-full bg-blaze-gradient px-3 py-1.5 text-xs font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] sm:px-4 sm:text-sm">
            <UploadCloud className="h-4 w-4" />
            <span className="hidden sm:inline">Upload</span>
          </button>
          <button onClick={() => setShareOpen(true)} className="hidden h-9 items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 text-sm transition-colors hover:border-primary/50 sm:inline-flex">
            <Share2 className="h-4 w-4" />
            Share
          </button>
          <ThemeToggle />
          <button className="hidden h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card/60 hover:border-primary/50 sm:inline-flex" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </button>
          <Link to="/profile" className="ml-1">
            <img src={currentUser.avatar} alt="You" className="h-9 w-9 rounded-full border border-border/60" />
          </Link>
        </div>

        {/* Mobile search */}
        <div className="md:hidden">
          <button
            onClick={() => setPaletteOpen(true)}
            className="mx-3 mb-3 flex h-9 w-[calc(100%-1.5rem)] items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 text-left text-xs text-muted-foreground"
          >
            <Search className="h-3.5 w-3.5" />
            Smart search…
          </button>
        </div>
      </header>

      {/* BODY */}
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 gap-4 px-3 py-4 sm:px-4">
        {/* SIDEBARS (desktop) */}
        <aside className="hidden w-72 shrink-0 flex-col gap-3 lg:flex">
          <SidebarPanel title="Uploaded by" icon={<Users className="h-3.5 w-3.5" />}>
            <UploadedBySidebar modes={userModes} setMode={setMode("u")} />
          </SidebarPanel>
          <SidebarPanel title="People" icon={<ScanFace className="h-3.5 w-3.5" />} subtitle="Face clusters">
            <FacesSidebar modes={faceModes} setMode={setMode("f")} />
          </SidebarPanel>
          <SidebarPanel title="Smart tags" icon={<TagsIcon className="h-3.5 w-3.5" />}>
            <TagsSidebar modes={tagModes} setMode={setMode("t")} />
          </SidebarPanel>
          <StorageBar usedMb={room.storageUsedMb} limitMb={room.storageLimitMb} />
          <AiCallout />
        </aside>

        {/* CENTER */}
        <main className="min-w-0 flex-1">
          {/* Filter bar */}
          <div className="sticky top-[calc(theme(spacing.14)+1px)] z-20 -mx-3 mb-4 border-b border-border/40 bg-background/70 px-3 py-3 backdrop-blur-xl sm:-mx-4 sm:px-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium lg:hidden"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Filters {activeFilters.length > 0 && <span className="ml-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[color:var(--blaze)] px-1 text-[10px] font-bold text-white">{activeFilters.length}</span>}
              </button>
              <div className="min-w-0 flex-1 overflow-x-auto no-scrollbar">
                <FilterChips
                  filters={activeFilters}
                  onClearAll={() => {
                    setUserModes({});
                    setFaceModes({});
                    setTagModes({});
                  }}
                />
              </div>
              <div className="hidden items-center rounded-full border border-border bg-card p-0.5 sm:flex">
                <DensityBtn cur={density} v="compact" onClick={setDensity} icon={<Grid3x3 className="h-3.5 w-3.5" />} />
                <DensityBtn cur={density} v="cozy" onClick={setDensity} icon={<LayoutGrid className="h-3.5 w-3.5" />} />
                <DensityBtn cur={density} v="comfy" onClick={setDensity} icon={<Rows3 className="h-3.5 w-3.5" />} />
              </div>
            </div>

            {/* Selection bar */}
            <AnimatePresence>
              {selected.size > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mt-3 flex items-center justify-between gap-3 rounded-full bg-foreground px-4 py-2 text-background shadow-glow"
                >
                  <span className="text-xs font-semibold">{selected.size} selected</span>
                  <div className="flex items-center gap-1.5">
                    <button className="inline-flex items-center gap-1 rounded-full bg-background/15 px-3 py-1 text-xs font-medium hover:bg-background/25">
                      <Download className="h-3 w-3" /> Download .zip
                    </button>
                    <button className="inline-flex items-center gap-1 rounded-full bg-background/15 px-3 py-1 text-xs font-medium hover:bg-background/25">
                      <Heart className="h-3 w-3" /> Favorite
                    </button>
                    <button className="inline-flex items-center gap-1 rounded-full bg-destructive px-3 py-1 text-xs font-medium text-white">
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                    <button onClick={() => setSelected(new Set())} className="grid h-6 w-6 place-items-center rounded-full hover:bg-background/15" aria-label="Clear selection">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Suggested memories */}
          {activeFilters.length === 0 && (
            <MemoriesStrip />
          )}

          {/* Gallery */}
          {filtered.length === 0 ? (
            <EmptyState />
          ) : (
            <motion.div layout className={`grid gap-1.5 sm:gap-2 ${gridCols}`}>
              <AnimatePresence>
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, delay: Math.min(i * 0.01, 0.3) }}
                  >
                    <PhotoCard
                      photo={p}
                      size={density}
                      selected={selected.has(p.id)}
                      onToggleSelect={() => toggleSelect(p.id)}
                      onOpen={() => setLightboxIdx(filtered.findIndex((x) => x.id === p.id))}
                      canDelete={p.uploaderId === currentUser.id || currentUser.isCreator}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Activity feed */}
          <ActivityCard />
        </main>
      </div>

      {/* Mobile FAB */}
      <button
        onClick={() => setUploadOpen(true)}
        className="fixed bottom-6 right-6 z-30 grid h-14 w-14 place-items-center rounded-full bg-blaze-gradient text-white shadow-glow transition-transform hover:scale-105 sm:hidden"
        aria-label="Upload"
      >
        <UploadCloud className="h-6 w-6" />
      </button>

      {/* Mobile filter sheet */}
      <MobileFilters
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        tab={activeTab}
        setTab={setActiveTab}
        userModes={userModes}
        faceModes={faceModes}
        tagModes={tagModes}
        setUMode={setMode("u")}
        setFMode={setMode("f")}
        setTMode={setMode("t")}
      />

      <Lightbox photos={filtered} index={lightboxIdx} onClose={() => setLightboxIdx(null)} onIndex={setLightboxIdx} />
      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} passkey={room.passkey} roomId={room.id} />
    </div>
  );
}

function SidebarPanel({ title, icon, subtitle, children }: { title: string; icon: React.ReactNode; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 p-3 shadow-soft">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {icon}
          {title}
        </div>
        {subtitle && <span className="text-[10px] text-muted-foreground">{subtitle}</span>}
      </div>
      {children}
    </div>
  );
}

function DensityBtn({ cur, v, onClick, icon }: { cur: Density; v: Density; onClick: (d: Density) => void; icon: React.ReactNode }) {
  const active = cur === v;
  return (
    <button
      onClick={() => onClick(v)}
      aria-label={v}
      className={`grid h-7 w-7 place-items-center rounded-full transition-colors ${active ? "bg-blaze-gradient text-white shadow" : "text-muted-foreground hover:text-foreground"}`}
    >
      {icon}
    </button>
  );
}

function MemoriesStrip() {
  const memories = [
    { title: "Sunsets, all of them", count: 21, seed: "mem-1" },
    { title: "Group photos", count: 22, seed: "mem-2" },
    { title: "You & Rahul", count: 14, seed: "mem-3" },
    { title: "Dance floor", count: 11, seed: "mem-4" },
  ];
  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Sparkles className="h-3 w-3 text-[color:var(--blaze)]" /> Suggested memories
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {memories.map((m) => (
          <div key={m.title} className="group relative h-32 w-56 shrink-0 overflow-hidden rounded-2xl border border-border/60 shadow-soft">
            <img src={`https://picsum.photos/seed/${m.seed}/400/240`} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute inset-x-3 bottom-2 text-white">
              <div className="font-display text-sm font-semibold">{m.title}</div>
              <div className="text-[10px] text-white/70">{m.count} photos</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
      <div className="grid h-16 w-16 place-items-center rounded-3xl bg-blaze-gradient text-white shadow-glow">
        <PartyPopper className="h-8 w-8" />
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold">No photos match these filters</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">Try loosening a Hard filter, or clear them all to see everyone's uploads.</p>
    </div>
  );
}

function ActivityCard() {
  return (
    <div className="mt-10 rounded-2xl border border-border/60 bg-card/50 p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <Activity className="h-4 w-4 text-[color:var(--blaze)]" /> Room activity
      </div>
      <ul className="space-y-2 text-sm">
        {activityFeed.map((a) => (
          <li key={a.id} className="flex items-center justify-between rounded-lg px-2 py-1 hover:bg-muted/50">
            <span><b className="font-medium">{a.user}</b> <span className="text-muted-foreground">{a.action}</span></span>
            <span className="text-xs text-muted-foreground">{a.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AiCallout() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-blaze-gradient p-4 text-white shadow-glow">
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl" />
      <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
        <Sparkles className="h-3.5 w-3.5" /> Powered by Frame AI
      </div>
      <p className="relative mt-1.5 text-sm">
        Smart faces, scenes & natural-language search — all happening privately in your room.
      </p>
    </div>
  );
}

function ShareModal({ open, onClose, passkey, roomId }: { open: boolean; onClose: () => void; passkey: string; roomId: string }) {
  const [copied, setCopied] = useState<"link" | "key" | null>(null);
  const link = typeof window !== "undefined" ? `${window.location.origin}/join-room?room=${roomId}` : `https://frame.app/join-room?room=${roomId}`;

  const copy = (kind: "link" | "key", value: string) => {
    navigator.clipboard?.writeText(value);
    setCopied(kind);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
            <div className="bg-blaze-gradient p-6 text-white">
              <div className="text-xs font-semibold uppercase tracking-wider opacity-90">Invite friends</div>
              <h3 className="mt-1 font-display text-2xl font-bold">Share the room</h3>
              <p className="mt-1 text-sm text-white/85">Send the link <i>and</i> the passkey. Both are needed to join.</p>
            </div>
            <div className="space-y-3 p-6">
              <ShareField label="Room link" value={link} onCopy={() => copy("link", link)} copied={copied === "link"} />
              <ShareField label="Passkey" value={passkey} onCopy={() => copy("key", passkey)} copied={copied === "key"} mono />
              <div className="rounded-xl bg-muted/40 p-3 text-xs text-muted-foreground">
                Tip: Drop both in your group chat. Anyone with the link without the passkey will see a friendly "private room" message.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ShareField({ label, value, onCopy, copied, mono }: { label: string; value: string; onCopy: () => void; copied: boolean; mono?: boolean }) {
  return (
    <div>
      <div className="mb-1 text-xs font-semibold text-muted-foreground">{label}</div>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 p-2">
        <code className={`flex-1 truncate px-1 text-xs ${mono ? "font-mono tracking-wider" : ""}`}>{value}</code>
        <button onClick={onCopy} className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${copied ? "bg-[color:var(--blaze)] text-white" : "bg-card hover:bg-muted"}`}>
          {copied ? <><Check className="h-3 w-3" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
        </button>
      </div>
    </div>
  );
}

function MobileFilters({
  open,
  onClose,
  tab,
  setTab,
  userModes,
  faceModes,
  tagModes,
  setUMode,
  setFMode,
  setTMode,
}: {
  open: boolean;
  onClose: () => void;
  tab: "uploaders" | "faces" | "tags";
  setTab: (t: "uploaders" | "faces" | "tags") => void;
  userModes: Record<string, FilterMode>;
  faceModes: Record<string, FilterMode>;
  tagModes: Record<string, FilterMode>;
  setUMode: (id: string, m: FilterMode) => void;
  setFMode: (id: string, m: FilterMode) => void;
  setTMode: (id: string, m: FilterMode) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={onClose}>
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 30 }} onClick={(e) => e.stopPropagation()} className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-hidden rounded-t-3xl border-t border-border bg-card">
            <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-border" />
            <div className="flex items-center gap-2 p-3">
              {(["uploaders", "faces", "tags"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`flex-1 rounded-full px-3 py-1.5 text-xs font-medium capitalize ${tab === t ? "bg-blaze-gradient text-white" : "bg-muted text-muted-foreground"}`}>
                  {t}
                </button>
              ))}
              <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full hover:bg-muted"><X className="h-4 w-4" /></button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-3 pb-8 scrollbar-thin">
              {tab === "uploaders" && <UploadedBySidebar modes={userModes} setMode={setUMode} />}
              {tab === "faces" && <FacesSidebar modes={faceModes} setMode={setFMode} />}
              {tab === "tags" && <TagsSidebar modes={tagModes} setMode={setTMode} />}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}