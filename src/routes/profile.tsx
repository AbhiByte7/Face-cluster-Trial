import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Image as ImageIcon, Heart, Users, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { currentUser, myRooms, photos } from "@/lib/photo-data";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile · Frame" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const my = photos.filter((p) => p.uploaderId === currentUser.id);
  const stats = [
    { icon: ImageIcon, label: "Photos uploaded", v: my.length || 12 },
    { icon: Users, label: "Rooms joined", v: myRooms.length },
    { icon: Heart, label: "Reactions received", v: 84 },
  ];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/60 glass-strong">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="grid h-8 w-8 place-items-center rounded-full border border-border/60 hover:bg-muted"><ArrowLeft className="h-4 w-4" /></Link>
            <Logo />
          </div>
          <div className="flex items-center gap-2">
            <Link to="/settings" className="rounded-full border border-border/60 px-3 py-1.5 text-xs font-medium hover:border-primary/50">Settings</Link>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft">
          <div className="absolute inset-x-0 top-0 h-32 bg-blaze-gradient opacity-90" />
          <div className="relative flex flex-col items-start gap-4 pt-16 sm:flex-row sm:items-end sm:gap-6">
            <img src={currentUser.avatar} alt={currentUser.name} className="h-28 w-28 rounded-3xl border-4 border-card bg-card shadow-glow" />
            <div className="flex-1">
              <h1 className="font-display text-3xl font-bold tracking-tight">{currentUser.name}</h1>
              <p className="text-sm text-muted-foreground">@you · Joined 3 rooms this month</p>
            </div>
            <Link to="/settings" className="rounded-full bg-blaze-gradient px-4 py-2 text-xs font-semibold text-white shadow-glow">Edit profile</Link>
          </div>
        </motion.div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border/60 bg-card p-5">
              <s.icon className="h-5 w-5 text-[color:var(--blaze)]" />
              <div className="mt-2 font-display text-2xl font-bold">{s.v}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <h2 className="mt-10 font-display text-lg font-semibold">Your rooms</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {myRooms.map((r) => (
            <Link key={r.id} to="/room/$id" params={{ id: r.id }} className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-3 transition-all hover:-translate-y-0.5 hover:border-primary/40">
              <img src={`https://picsum.photos/seed/${r.coverSeed}/120/120`} alt="" className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{r.name}</div>
                <div className="truncate text-xs text-muted-foreground">{r.photoCount} photos · {r.expiresIn} left</div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}