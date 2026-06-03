import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Lock, ArrowRight, Link as LinkIcon } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export const Route = createFileRoute("/join-room")({
  head: () => ({ meta: [{ title: "Join a room · Frame" }] }),
  component: JoinRoom,
});

function JoinRoom() {
  const nav = useNavigate();
  const [link, setLink] = useState("");
  const [key, setKey] = useState("");
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="absolute inset-0 bg-blaze-radial opacity-50" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <ThemeToggle />
      </header>
      <main className="relative z-10 mx-auto max-w-md px-6 pb-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
          <div className="text-xs font-semibold uppercase tracking-widest text-[color:var(--blaze)]">Join a room</div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">Got the passkey?</h1>
          <p className="mt-1 text-sm text-muted-foreground">Drop in the link and the secret. We'll do the rest.</p>
          <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); nav({ to: "/room/$id", params: { id: "goa-2026" } }); }}>
            <Field icon={<LinkIcon className="h-4 w-4" />} label="Room link" value={link} onChange={(e) => setLink(e.target.value)} placeholder="frame.app/join-room?room=…" />
            <Field icon={<Lock className="h-4 w-4" />} label="Passkey" value={key} onChange={(e) => setKey(e.target.value.toUpperCase())} placeholder="SUNSET-42" mono />
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blaze-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-glow">
              Enter room <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </motion.div>
        <Link to="/" className="mt-6 block text-center text-xs text-muted-foreground hover:text-foreground">← Back home</Link>
      </main>
    </div>
  );
}

function Field({ icon, label, mono, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { icon: React.ReactNode; label: string; mono?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-muted-foreground">{label}</span>
      <span className="flex items-center gap-2 rounded-xl border border-border bg-card/50 px-3 py-2.5 text-sm transition-colors focus-within:border-[color:var(--blaze)] focus-within:ring-2 focus-within:ring-[var(--blaze)]/20">
        <span className="text-muted-foreground">{icon}</span>
        <input {...rest} className={`w-full bg-transparent outline-none placeholder:text-muted-foreground/70 ${mono ? "font-mono tracking-wider" : ""}`} />
      </span>
    </label>
  );
}