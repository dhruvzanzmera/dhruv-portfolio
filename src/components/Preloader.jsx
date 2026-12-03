import { useEffect, useState } from "react";
import { animate, motion } from "motion/react";
import { easeExpo, easeInOut } from "../lib/motion";
import { profile } from "../data/content";

const words = ["Design", "Build", "Refine", "Ship"];

const YEAR = new Date().getFullYear();

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer;
    const controls = animate(0, 100, {
      duration: reduced ? 0.2 : 2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(onDone, reduced ? 0 : 250);
      },
    });
    return () => {
      controls.stop();
      clearTimeout(timer);
    };
  }, [onDone]);

  const wordIndex = Math.min(words.length - 1, Math.floor(count / (100 / words.length)));

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-paper p-6 sm:p-10"
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 1, ease: easeInOut }}
    >
      <div className="flex items-start justify-between font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          {profile.name}
        </motion.span>
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          Portfolio © {YEAR}
        </motion.span>
      </div>

      <div className="overflow-hidden">
        <motion.p
          key={wordIndex}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: easeExpo }}
          className="font-serif text-4xl italic text-accent sm:text-6xl"
        >
          {words[wordIndex]}.
        </motion.p>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="h-px flex-1 overflow-hidden bg-line">
          <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${count / 100})` }} />
        </div>
        <span className="font-display text-[clamp(4rem,14vw,11rem)] font-semibold leading-[0.8] tracking-[-0.05em] tabular-nums">
          {String(count).padStart(3, "0")}
        </span>
      </div>
    </motion.div>
  );
}
