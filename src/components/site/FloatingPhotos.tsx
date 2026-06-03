import { motion } from "motion/react";

const cards = [
  { src: "https://picsum.photos/seed/hero-1/500/620", top: "6%", left: "4%", rotate: -8, delay: 0 },
  { src: "https://picsum.photos/seed/hero-2/420/520", top: "12%", left: "70%", rotate: 7, delay: 0.4 },
  { src: "https://picsum.photos/seed/hero-3/460/580", top: "58%", left: "0%", rotate: 5, delay: 0.8 },
  { src: "https://picsum.photos/seed/hero-4/420/540", top: "62%", left: "75%", rotate: -6, delay: 1.1 },
  { src: "https://picsum.photos/seed/hero-5/380/460", top: "34%", left: "82%", rotate: 12, delay: 0.6 },
  { src: "https://picsum.photos/seed/hero-6/360/460", top: "40%", left: "-6%", rotate: -12, delay: 1.3 },
];

export function FloatingPhotos() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
      {cards.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40, rotate: c.rotate * 1.4 }}
          animate={{ opacity: 1, y: 0, rotate: c.rotate }}
          transition={{ delay: c.delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ top: c.top, left: c.left, ["--r" as string]: `${c.rotate}deg` }}
          className="absolute h-44 w-36 animate-float overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl"
        >
          <img src={c.src} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-black/60 to-transparent" />
        </motion.div>
      ))}
    </div>
  );
}