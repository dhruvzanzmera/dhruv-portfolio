import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { navLinks, profile } from "../data/content";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["60%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 pt-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="font-serif text-3xl italic text-ink">Thoughtfully designed &amp; developed.</p>
            <p className="mt-2 text-sm text-muted">
              {profile.role} — {profile.company}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted transition-colors hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted sm:flex-row sm:items-center">
          <p>
            © {YEAR} {profile.name}
          </p>
          <a href="#home" className="group flex items-center gap-2 text-ink transition-colors hover:text-accent">
            Back to top
            <span aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-1">
              ↑
            </span>
          </a>
        </div>
      </div>

      <motion.p
        aria-hidden="true"
        style={{ y, opacity }}
        className="select-none whitespace-nowrap px-2 pt-6 text-center font-display text-[14.5vw] font-bold leading-[0.78] tracking-[-0.06em]"
      >
        <span className="bg-gradient-to-b from-ink/90 to-ink/0 bg-clip-text text-transparent">Dhruv Zanzmera</span>
      </motion.p>
    </footer>
  );
}
