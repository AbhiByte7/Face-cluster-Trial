import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  Users,
  Sparkles,
  Clock,
  ScanFace,
  Tags,
  Wand2,
  Lock,
  Image as ImageIcon,
} from "lucide-react";
import { SiteNav } from "@/components/site/SiteNav";
import { Footer } from "@/components/site/Footer";
import { FloatingPhotos } from "@/components/site/FloatingPhotos";
import { myRooms, testimonials } from "@/lib/photo-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Frame — Shared photo rooms for every moment" },
      {
        name: "description",
        content:
          "Create a private photo room, share a passkey, and let everyone drop their photos in one smart, organized gallery.",
      },
    ],
  }),
  component: Landing,
});

const expiryColors: Record<string, string> = {
  "24h": "bg-destructive/15 text-destructive",
  "7d": "bg-[color:var(--magenta)]/15 text-[color:var(--magenta)]",
  "15d": "bg-[color:var(--ember)]/15 text-[color:var(--ember)]",
  "20d": "bg-[color:var(--violet)]/15 text-[color:var(--violet)]",
};

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <Hero />
      <YourRooms />
      <Features />
      <SmartOrganizing />
      <Expiry />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-blaze-radial opacity-60" />
      <FloatingPhotos />
      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-20 text-center sm:pt-28 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs font-medium backdrop-blur"
        >
          <Sparkles className="h-3 w-3 text-[color:var(--blaze)]" />
          AI-organized. Privately yours.
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Every photo from the night,
          <br />
          <span className="text-blaze-gradient">in one shared room.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mx-auto mt-6 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg"
        >
          Stop chasing photos across group chats. Spin up a private room, share a passkey, and let everyone drop their memories into one smart, beautifully organized gallery.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/create-room"
            className="group inline-flex items-center gap-2 rounded-full bg-blaze-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
          >
            Create a room
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/join-room"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold backdrop-blur transition-colors hover:border-primary/50"
          >
            Join with a passkey
          </Link>
        </motion.div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Lock className="h-3 w-3" /> Passkey-protected</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3 w-3" /> Auto-expiring rooms</span>
          <span className="inline-flex items-center gap-1.5"><ScanFace className="h-3 w-3" /> Face clustering</span>
          <span className="inline-flex items-center gap-1.5"><Wand2 className="h-3 w-3" /> Natural-language search</span>
        </div>
      </div>
    </section>
  );
}

function YourRooms() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--blaze)]">Your rooms</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">Recently shared with you</h2>
        </div>
        <Link to="/create-room" className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex">
          + New room
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {myRooms.map((r, i) => (
          <Link
            key={r.id}
            to="/room/$id"
            params={{ id: r.id }}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={`https://picsum.photos/seed/${r.coverSeed}/600/450`}
                alt={r.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className={`absolute right-3 top-3 rounded-full px-2 py-0.5 text-[10px] font-semibold backdrop-blur ${expiryColors[r.expiresIn]}`}>
                {r.expiresIn} left
              </span>
              <div className="absolute inset-x-3 bottom-3 text-white">
                <h3 className="font-display text-base font-semibold leading-tight">{r.name}</h3>
                <p className="text-[11px] text-white/80">{r.eventDate}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 p-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Users className="h-3 w-3" /> {r.participants}</span>
              <span className="inline-flex items-center gap-1.5"><ImageIcon className="h-3 w-3" /> {r.photoCount}</span>
              <span className="ml-auto opacity-0 transition-opacity group-hover:opacity-100">Open →</span>
            </div>
            {i === 0 && (
              <span className="absolute left-3 top-3 rounded-full bg-blaze-gradient px-2 py-0.5 text-[10px] font-semibold text-white shadow">Newest</span>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}

const features = [
  { icon: ScanFace, title: "Face clusters", text: "Detected faces grouped into people. Rename them once, filter forever." },
  { icon: Tags, title: "Smart tags", text: "Auto-tagged scenes, objects and moments — beach, dance, food, sunset." },
  { icon: Users, title: "Filter by uploader", text: "Prefer, require, or exclude photos from anyone in the room." },
  { icon: Wand2, title: "Natural search", text: "'me and Rahul at night near the lake' actually works." },
  { icon: Clock, title: "Expiring rooms", text: "Choose 24h, 7d, 15d or 20d. No lingering data, no clutter." },
  { icon: Lock, title: "Passkey privacy", text: "Only people with the link and code see the photos." },
];

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--blaze)]">Why frame</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Built for the photos you actually want to keep.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Six small superpowers that turn a messy shared dump into a gallery you'll scroll through years later.
        </p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40"
          >
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blaze-gradient opacity-0 blur-3xl transition-opacity group-hover:opacity-20" />
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-blaze-gradient text-white shadow-glow">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function SmartOrganizing() {
  return (
    <section id="smart" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--blaze)]">Smart organizing</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Three filters. One gallery that finally <span className="text-blaze-gradient">gets you.</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Every uploader, face and tag has three modes — <b>Prefer</b>, <b>Must</b>, and <b>Hide</b>. Stack them however your story needs to be told.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              ["Prefer", "Push these to the top — soft signal.", "bg-[color:var(--blaze)]"],
              ["Must", "Hard requirement — photo has to contain this.", "bg-[color:var(--violet)]"],
              ["Hide", "Remove from view entirely.", "bg-destructive"],
            ].map(([t, d, c]) => (
              <li key={t} className="flex items-start gap-3">
                <span className={`mt-1 inline-block h-2.5 w-2.5 rounded-full ${c}`} />
                <span><b className="font-semibold">{t}.</b> <span className="text-muted-foreground">{d}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute inset-0 -z-10 bg-blaze-radial opacity-50 blur-2xl" />
          <div className="glass-strong rounded-3xl p-4 shadow-soft">
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-xl">
                  <img src={`https://picsum.photos/seed/smart-${i}/200/200`} alt="" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                ["Maya", "bg-[color:var(--blaze)]"],
                ["Sunset", "bg-[color:var(--blaze)]"],
                ["Group Photo", "bg-[color:var(--violet)]"],
                ["Rahul", "bg-destructive line-through decoration-white"],
              ].map(([l, c]) => (
                <span key={l} className={`rounded-full px-2 py-0.5 text-[11px] font-semibold text-white ${c}`}>
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Expiry() {
  const options: { label: string; sub: string; tone: string }[] = [
    { label: "24 hours", sub: "After-party energy", tone: "from-[color:var(--blaze)] to-[color:var(--ember)]" },
    { label: "7 days", sub: "Birthday weekends", tone: "from-[color:var(--ember)] to-[color:var(--magenta)]" },
    { label: "15 days", sub: "Trips & roadtrips", tone: "from-[color:var(--magenta)] to-[color:var(--violet)]" },
    { label: "20 days", sub: "Weddings · the max", tone: "from-[color:var(--violet)] to-[color:var(--blaze)]" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="overflow-hidden rounded-3xl border border-border/60 bg-card p-8 sm:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <div>
            <Clock className="h-7 w-7 text-[color:var(--blaze)]" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">Temporary rooms, on purpose.</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Photos should belong to the moment. Pick a window — the room (and all its photos) gracefully disappears when time's up.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {options.map((o) => (
              <div key={o.label} className={`group rounded-2xl bg-gradient-to-br ${o.tone} p-px`}>
                <div className="rounded-2xl bg-card p-4">
                  <div className="font-display text-2xl font-bold tracking-tight">{o.label}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{o.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--blaze)]">Loved by</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          The people who run the group chat.
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
            <p className="text-sm leading-relaxed">"{t.text}"</p>
            <div className="mt-5 flex items-center gap-3">
              <img src={t.avatar} alt={t.name} className="h-9 w-9 rounded-full" />
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-blaze-gradient p-12 text-center text-white shadow-glow sm:p-16">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl animate-blob" />
        <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[color:var(--violet)]/40 blur-3xl animate-blob" />
        <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-5xl">
          Your next moment is one room away.
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-white/85">
          Spin one up in seconds. Share the link. Let the photos pour in.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/create-room" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[color:var(--blaze)] shadow-soft transition-transform hover:scale-105">
            Create a room
          </Link>
          <Link to="/join-room" className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
            Join with passkey
          </Link>
        </div>
      </div>
    </section>
  );
}
