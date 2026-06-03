import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/40 glass-strong">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="/#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="/#smart" className="transition-colors hover:text-foreground">Smart organizing</a>
            <a href="/#testimonials" className="transition-colors hover:text-foreground">Loved by</a>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/login" className="hidden rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex">
            Log in
          </Link>
          <Link
            to="/create-room"
            className="inline-flex items-center gap-1 rounded-full bg-blaze-gradient px-4 py-1.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
          >
            Create room
          </Link>
        </div>
      </div>
    </header>
  );
}