import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { navLinks, profile } from "../data/content";
import { scrollToTop } from "../lib/motion";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["60%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 pt-14 md:pt-20">
        <div className="grid gap-12 border-b border-line pb-12 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
          <div className="max-w-xl">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">Dhruv Zanzmera · Portfolio</p>
            <p className="mt-5 font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
              Thoughtful digital experiences, built with care.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted transition-colors hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 py-5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {YEAR} {profile.name}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                LinkedIn ↗
              </a>
            )}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                GitHub ↗
              </a>
            )}
            <a
              href="#home"
              onClick={(event) => {
                if (scrollToTop()) event.preventDefault();
              }}
              className="group flex items-center gap-2 text-ink transition-colors hover:text-accent"
            >
              Back to top
              <span aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-1">
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>

      <motion.p
        aria-hidden="true"
        style={{ y, opacity }}
        className="pointer-events-none select-none whitespace-nowrap px-2 pt-6 text-center font-display text-[14.5vw] font-bold leading-[0.78] tracking-[-0.06em]"
      >
        <span className="bg-gradient-to-b from-ink/90 to-ink/0 bg-clip-text text-transparent">Dhruv Zanzmera</span>
      </motion.p>
    </footer>
  );
}
