import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Log in · Frame" }] }),
  component: LoginPage,
});

function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [show, setShow] = useState(false);
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="absolute inset-0 bg-blaze-radial opacity-60" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <ThemeToggle />
      </header>
      <main className="relative z-10 mx-auto grid max-w-md px-6 pb-16 pt-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-3xl p-8 shadow-glow">
          <h1 className="font-display text-3xl font-bold tracking-tight">{mode === "login" ? "Welcome back" : "Make an account"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{mode === "login" ? "Log in to enter your photo rooms." : "It only takes a minute. Required for creating or joining rooms."}</p>

          <div className="mt-6 grid grid-cols-2 gap-2">
            {["Google", "Apple"].map((p) => (
              <button key={p} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/60 px-3 py-2.5 text-sm font-medium transition-colors hover:border-primary/50">
                <span className="h-4 w-4 rounded-full bg-blaze-gradient" /> {p}
              </button>
            ))}
          </div>
          <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>

          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <Field icon={<Mail className="h-4 w-4" />} label="Email" type="email" placeholder="you@frame.app" />
            <Field
              icon={<Lock className="h-4 w-4" />}
              label="Password"
              type={show ? "text" : "password"}
              placeholder="••••••••"
              right={
                <button type="button" onClick={() => setShow((s) => !s)} className="text-muted-foreground hover:text-foreground" aria-label="Toggle password">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />
            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 text-muted-foreground"><input type="checkbox" className="accent-blaze" /> Remember me</label>
              <a href="#" className="text-muted-foreground hover:text-foreground">Forgot?</a>
            </div>
            <button className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blaze-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.01]">
              {mode === "login" ? "Log in" : "Create account"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            {mode === "login" ? "New here?" : "Already have an account?"}{" "}
            <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="font-semibold text-foreground hover:text-blaze">
              {mode === "login" ? "Sign up" : "Log in"}
            </button>
          </p>
        </motion.div>
        <Link to="/" className="mt-6 text-center text-xs text-muted-foreground hover:text-foreground">← Back home</Link>
      </main>
    </div>
  );
}

function Field({ icon, label, right, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { icon: React.ReactNode; label: string; right?: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-muted-foreground">{label}</span>
      <span className="group flex items-center gap-2 rounded-xl border border-border bg-card/50 px-3 py-2.5 text-sm transition-colors focus-within:border-blaze focus-within:ring-2 focus-within:ring-(--blaze)/20">
        <span className="text-muted-foreground">{icon}</span>
        <input {...rest} className="w-full bg-transparent outline-none placeholder:text-muted-foreground/70" />
        {right}
      </span>
    </label>
  );
}