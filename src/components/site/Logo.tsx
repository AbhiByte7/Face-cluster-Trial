import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2 ${className}`}>
      <span className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl bg-blaze-gradient shadow-glow transition-transform group-hover:scale-105">
        <span className="absolute inset-px rounded-[10px] bg-background/10 backdrop-blur" />
        <span className="relative font-display text-base font-black text-white">f</span>
      </span>
      <span className="font-display text-lg font-bold tracking-tight">frame</span>
    </Link>
  );
}