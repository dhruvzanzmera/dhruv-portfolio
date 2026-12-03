import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Magnetic from "./Magnetic";
import { easeExpo } from "../lib/motion";
import { profile } from "../data/content";

const roles = ["products", "interfaces", "APIs", "experiences"];

function SplitLine({ text, ready, delay = 0, className = "" }) {
  return (
    <span aria-hidden="true" className={`block overflow-hidden whitespace-nowrap pb-[0.06em] ${className}`}>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block will-change-transform"
          initial={{ y: "105%", rotate: 8 }}
          animate={ready ? { y: "0%", rotate: 0 } : undefined}
          transition={{ delay: delay + i * 0.045, duration: 1.1, ease: easeExpo }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

function RotatingBadge() {
  const text = "scroll to explore • scroll to explore • ";
  return (
    <a
      href="#projects"
      data-cursor="Work"
      aria-label="Scroll to projects"
      className="group relative flex h-32 w-32 items-center justify-center lg:h-36 lg:w-36"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full motion-safe:animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-muted font-mono text-[8.2px] uppercase tracking-[0.2em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-paper transition-transform duration-500 group-hover:scale-125">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      </span>
    </a>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // scroll-linked exit
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -160]);

  // pointer-driven glow
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const glowX = useSpring(px, { stiffness: 50, damping: 20 });
  const glowY = useSpring(py, { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (!ready) return undefined;
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, [ready]);

  const onPointerMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 120);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 120);
  };

  const fade = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1.1, ease: easeExpo, delay },
  });

  return (
    <section
      ref={ref}
      id="home"
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* atmosphere */}
      <motion.div style={{ y: blobY }} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <motion.div style={{ x: glowX, y: glowY }} className="absolute inset-0">
          <div className="absolute right-[-10%] top-[5%] h-[55vmax] w-[55vmax] rounded-full bg-accent-deep/25 blur-[120px] will-change-transform motion-safe:animate-drift" />
          <div className="absolute bottom-[-20%] left-[-15%] h-[45vmax] w-[45vmax] rounded-full bg-accent/10 blur-[120px] will-change-transform motion-safe:animate-drift-slow" />
        </motion.div>
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-paper to-transparent" />

      <motion.div
        style={{ y, scale, opacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-10 pt-28 md:pb-12"
      >
        {/* meta row */}
        <motion.div
          {...fade(0.6)}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted md:mb-10"
        >
          <span className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            {profile.role}
          </span>
          <span>
            <span className="text-accent">@</span> {profile.company}
          </span>
        </motion.div>

        {/* name */}
        <h1
          aria-label={`${profile.name}, ${profile.role}`}
          className="font-display font-bold leading-[0.82] tracking-[-0.055em]"
        >
          <span className="flex items-end justify-between gap-6">
            <SplitLine text="Dhruv" ready={ready} delay={0.1} className="text-[clamp(4rem,14.5vw,14rem)]" />
            <motion.span {...fade(1.2)} className="mb-4 hidden md:block">
              <RotatingBadge />
            </motion.span>
          </span>
          <span className="flex flex-col items-start md:flex-row md:items-end md:justify-end md:gap-10">
            <motion.span
              aria-hidden="true"
              {...fade(1)}
              className="order-2 mb-3 mt-4 max-w-[15rem] font-sans text-sm font-normal leading-relaxed tracking-normal text-muted md:order-1 md:mt-0 md:mb-6"
            >
              <span className="font-serif text-2xl italic leading-none text-ink">Full-stack</span> developer turning ideas into
              considered, dependable web products.
            </motion.span>
            <SplitLine
              text="Zanzmera"
              ready={ready}
              delay={0.3}
              className="order-1 text-[clamp(4rem,14.5vw,14rem)] md:order-2"
            />
          </span>
        </h1>

        {/* bottom row */}
        <div className="mt-8 grid gap-8 border-t border-line pt-8 md:mt-10 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p {...fade(1.1)} className="max-w-xl text-lg leading-snug text-ink/90 sm:text-2xl">
            I build thoughtful{" "}
            <span className="relative inline-flex overflow-hidden align-bottom">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.7, ease: easeExpo }}
                  className="inline-block font-serif text-[1.2em] italic leading-none text-accent"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />
            from the first idea to the final detail.
          </motion.p>

          <motion.div {...fade(1.25)} className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-accent px-7 py-4 font-medium text-paper"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0" />
                <span className="relative">Explore my work</span>
                <span aria-hidden="true" className="relative transition-transform duration-500 group-hover:rotate-45">
                  ↗
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="block rounded-full border border-white/15 px-7 py-4 font-medium transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Let&apos;s talk
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
