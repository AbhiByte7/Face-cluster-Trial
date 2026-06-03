import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Check } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { currentUser } from "@/lib/photo-data";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · Frame" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const [name, setName] = useState(currentUser.name);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/60 glass-strong">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link to="/profile" className="grid h-8 w-8 place-items-center rounded-full border border-border/60 hover:bg-muted"><ArrowLeft className="h-4 w-4" /></Link>
            <Logo />
          </div>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Small tweaks. Big calm.</p>

        <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold">Profile</h2>
          <div className="mt-5 flex items-center gap-4">
            <img src={currentUser.avatar} alt="" className="h-16 w-16 rounded-2xl border border-border/60" />
            <div className="flex-1">
              <label className="block text-xs font-semibold text-muted-foreground">Display name</label>
              <input
                value={name} onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border bg-card/50 px-3 py-2.5 text-sm outline-none focus:border-[color:var(--blaze)] focus:ring-2 focus:ring-[var(--blaze)]/20"
              />
            </div>
          </div>
          <div className="mt-5 flex justify-end">
            <button onClick={() => toast.success("Profile saved")} className="inline-flex items-center gap-1.5 rounded-full bg-blaze-gradient px-4 py-2 text-xs font-semibold text-white shadow-glow">
              <Check className="h-3.5 w-3.5" /> Save changes
            </button>
          </div>
        </motion.section>
      </main>
    </div>
  );
}