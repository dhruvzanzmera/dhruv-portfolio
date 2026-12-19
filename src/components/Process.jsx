import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import SectionHeading from "./SectionHeading";
import { easeExpo } from "../lib/motion";
import { processSteps } from "../data/content";

function StepCard({ step, i, className = "" }) {
  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-line bg-surface p-7 transition-colors duration-500 hover:border-accent/40 sm:p-9 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
      />
      <div className="flex items-start justify-between">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
          Step {String(i + 1).padStart(2, "0")} / {String(processSteps.length).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent shadow-[0_0_20px_4px] shadow-accent/40" />
      </div>
      <div className="relative">
        <span
          aria-hidden="true"
          className="block font-serif text-[clamp(5rem,9vw,8.5rem)] italic leading-none text-accent/90 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-2 lg:text-[clamp(4.5rem,8vw,7rem)]"
        >
          0{i + 1}
        </span>
        <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{step.title}</h3>
        <p className="mt-2 max-w-sm leading-relaxed text-muted">{step.text}</p>
      </div>
    </article>
  );
}

export default function Process() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  return (
    <section id="process" className="relative border-t border-line">
      {/* desktop: pinned horizontal scroll */}
      <div ref={sectionRef} className="relative hidden lg:block" style={{ height: `calc(100vh + ${distance}px)` }}>
        <div className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-7xl px-5">
            <SectionHeading index="02" label="Process" title="A considered" italic="process." className="!mb-8" />
          </div>
          <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 pl-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))] pr-[10vw]">
            <div className="flex w-[26rem] shrink-0 flex-col justify-end pb-2 pr-8">
              <p className="text-lg leading-relaxed text-muted">
                Good work starts with clarity. Each step moves the idea closer to a useful, polished product.
              </p>
              <p className="mt-8 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">
                Keep scrolling <span aria-hidden="true" className="motion-safe:animate-pulse">→</span>
              </p>
            </div>
            {processSteps.map((s, i) => (
              <StepCard key={s.title} step={s} i={i} className="min-h-[min(26rem,52vh)] w-[min(30rem,38vw)] shrink-0 lg:p-7" />
            ))}
          </motion.div>
          <div className="mx-auto mt-6 w-full max-w-7xl px-5">
            <div className="h-px w-full bg-line">
              <motion.div style={{ scaleX: smooth }} className="h-px origin-left bg-accent" />
            </div>
          </div>
        </div>
      </div>

      {/* mobile / tablet: stacked */}
      <div className="mx-auto max-w-7xl px-5 py-24 lg:hidden">
        <SectionHeading
          index="02"
          label="Process"
          title="A considered"
          italic="process."
          text="Good work starts with clarity. Each step moves the idea closer to a useful, polished product."
        />
        <ol className="grid gap-5 sm:grid-cols-2">
          {processSteps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: easeExpo, delay: (i % 2) * 0.1 }}
            >
              <StepCard step={s} i={i} className="min-h-[22rem]" />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
