import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, MapPin, Lock, Sparkles, ArrowRight, Copy, Check, Clock } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export const Route = createFileRoute("/create-room")({
  head: () => ({ meta: [{ title: "Create a room · Frame" }] }),
  component: CreateRoomPage,
});

const expiries = [
  { v: "24h", label: "24 hours", sub: "After-party" },
  { v: "7d", label: "7 days", sub: "Weekends" },
  { v: "15d", label: "15 days", sub: "Trips" },
  { v: "20d", label: "20 days", sub: "Weddings · max" },
];

function genKey() {
  const words = ["SUNSET", "AURORA", "NEON", "CONFETTI", "MANGO", "VELVET", "CINDER", "OASIS"];
  return `${words[Math.floor(Math.random() * words.length)]}-${Math.floor(Math.random() * 90) + 10}`;
}

function CreateRoomPage() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [loc, setLoc] = useState("");
  const [exp, setExp] = useState("15d");
  const [passkey] = useState(genKey());
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="absolute inset-0 bg-blaze-radial opacity-50" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <ThemeToggle />
      </header>
      <main className="relative z-10 mx-auto max-w-2xl px-6 pb-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
          <div className="text-xs font-semibold uppercase tracking-widest text-[color:var(--blaze)]">New room</div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">Create a photo room</h1>
          <p className="mt-1 text-sm text-muted-foreground">Set the vibe — invite once, photos forever (well, until the room expires).</p>

          <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setSuccess(true); }}>
            <Input label="Room name" placeholder="e.g. Goa Trip · April Squad" value={name} onChange={(e) => setName(e.target.value)} required />
            <div>
              <span className="mb-1 block text-xs font-semibold text-muted-foreground">Description</span>
              <textarea
                value={desc} onChange={(e) => setDesc(e.target.value)}
                rows={2} placeholder="A line your friends will smile at when they join."
                className="w-full resize-none rounded-xl border border-border bg-card/50 px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-[color:var(--blaze)] focus:ring-2 focus:ring-[var(--blaze)]/20"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input icon={<Calendar className="h-4 w-4" />} label="Event date" type="text" placeholder="Apr 12 – 17" value={date} onChange={(e) => setDate(e.target.value)} />
              <Input icon={<MapPin className="h-4 w-4" />} label="Location" placeholder="Goa, India" value={loc} onChange={(e) => setLoc(e.target.value)} />
            </div>

            <div>
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Clock className="h-3 w-3" /> Auto-delete after</span>
              <div className="grid grid-cols-4 gap-2">
                {expiries.map((o) => (
                  <button key={o.v} type="button" onClick={() => setExp(o.v)} className={`rounded-xl border p-2.5 text-center transition-all ${exp === o.v ? "border-transparent bg-blaze-gradient text-white shadow-glow" : "border-border bg-card hover:border-primary/40"}`}>
                    <div className="font-display text-sm font-bold">{o.label}</div>
                    <div className={`text-[10px] ${exp === o.v ? "text-white/80" : "text-muted-foreground"}`}>{o.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Lock className="h-3.5 w-3.5" /> Generated passkey</div>
              <div className="mt-2 flex items-center gap-2">
                <code className="flex-1 rounded-lg bg-card px-3 py-2 font-mono text-sm font-bold tracking-wider">{passkey}</code>
                <button type="button" onClick={() => { navigator.clipboard?.writeText(passkey); setCopied(true); toast.success("Passkey copied"); setTimeout(() => setCopied(false), 1500); }} className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold ${copied ? "bg-[color:var(--blaze)] text-white" : "border border-border bg-card hover:bg-muted"}`}>
                  {copied ? <><Check className="h-3 w-3" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Share the room link <i>and</i> this passkey with anyone you want to invite. Both are needed to join.</p>
            </div>

            <button type="submit" disabled={!name} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blaze-gradient px-4 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-50">
              <Sparkles className="h-4 w-4" /> Create room
            </button>
          </form>
        </motion.div>
        <Link to="/" className="mt-6 block text-center text-xs text-muted-foreground hover:text-foreground">← Back home</Link>
      </main>

      <AnimatePresence>
        {success && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-card text-center shadow-2xl">
              <div className="bg-blaze-gradient p-8 text-white">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/20 backdrop-blur"><Check className="h-7 w-7" strokeWidth={3} /></div>
                <h3 className="mt-4 font-display text-2xl font-bold">Room created</h3>
                <p className="mt-1 text-sm text-white/85">Your friends can hop in now.</p>
              </div>
              <div className="space-y-3 p-6">
                <div className="rounded-xl bg-muted/40 p-3 text-left text-xs">
                  <div className="text-muted-foreground">Passkey</div>
                  <div className="font-mono text-base font-bold tracking-wider">{passkey}</div>
                </div>
                <button onClick={() => nav({ to: "/room/$id", params: { id: "goa-2026" } })} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-semibold text-background">
                  Open room <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Input({ icon, label, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode; label: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-muted-foreground">{label}</span>
      <span className="flex items-center gap-2 rounded-xl border border-border bg-card/50 px-3 py-2.5 text-sm transition-colors focus-within:border-[color:var(--blaze)] focus-within:ring-2 focus-within:ring-[var(--blaze)]/20">
        {icon && <span className="text-muted-foreground">{icon}</span>}
        <input {...rest} className="w-full bg-transparent outline-none placeholder:text-muted-foreground/70" />
      </span>
    </label>
  );
}