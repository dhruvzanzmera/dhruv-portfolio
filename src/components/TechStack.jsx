import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { easeExpo } from "../lib/motion";
import { stack } from "../data/content";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

function onPointerMove(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function TechStack() {
  const total = stack.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="skills" className="mx-auto max-w-7xl border-t border-line px-5 py-24 md:py-36">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading
          index="03"
          label="Skills"
          title="The"
          italic="toolkit."
          text="Tools and technologies I use to build thoughtful frontend experiences and dependable full-stack applications."
        />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-14 hidden text-right md:mb-20 lg:block"
        >
          <span className="block font-display text-7xl font-semibold tracking-[-0.05em]">{total}</span>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">tools in rotation</span>
        </motion.p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {stack.map((g, gi) => (
          <motion.div
            key={g.group}
            onPointerMove={onPointerMove}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: easeExpo, delay: (gi % 2) * 0.1 }}
            className={`group relative overflow-hidden rounded-[1.5rem] border border-line bg-surface p-7 transition-colors duration-500 hover:border-accent/30 sm:p-9 ${spans[gi % spans.length]}`}
          >
            <div aria-hidden="true" className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span
              aria-hidden="true"
              className="text-outline pointer-events-none absolute -bottom-6 right-4 font-display text-[7rem] font-bold leading-none tracking-[-0.06em] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-3"
            >
              {String(g.items.length).padStart(2, "0")}
            </span>

            <div className="relative">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                {String(gi + 1).padStart(2, "0")} / {String(stack.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{g.group}</h3>
              <ul className="mt-8 flex max-w-[85%] flex-wrap gap-2">
                {g.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.7, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.25 + i * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-ink/90 transition-colors duration-300 hover:border-accent/60 hover:bg-accent hover:text-paper"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
