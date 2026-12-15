import { motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import { easeExpo } from "../lib/motion";
import { stack } from "../data/content";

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

      <div className="border-b border-line">
        {stack.map((g, gi) => (
          <motion.div
            key={g.group}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: easeExpo, delay: (gi % 3) * 0.06 }}
            className="group grid gap-5 border-t border-line py-7 md:grid-cols-[minmax(12rem,0.34fr)_1fr] md:items-center md:gap-10"
          >
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                {String(gi + 1).padStart(2, "0")} / {String(stack.length).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
                {g.group}
              </h3>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {g.items.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-ink/75 transition-colors duration-300 hover:text-ink sm:text-base">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent/70" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
