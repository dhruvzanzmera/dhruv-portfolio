import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Magnetic from "./Magnetic";
import { easeExpo } from "../lib/motion";
import { profile } from "../data/content";

function HeroIllustration({ ready }) {
  return (
    <motion.div
      animate={ready ? { y: [0, -12, 0] } : undefined}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      className="relative"
    >
      <svg viewBox="0 0 640 580" role="img" aria-labelledby="hero-vector-title" className="relative z-10 h-auto w-full overflow-visible">
        <title id="hero-vector-title">Abstract illustration of a digital interface</title>
        <defs>
          <linearGradient id="hero-panel" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#1c2531" />
            <stop offset="1" stopColor="#0d1117" />
          </linearGradient>
          <linearGradient id="hero-card" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#9cc3e6" stopOpacity="0.95" />
            <stop offset="1" stopColor="#5d8fbd" stopOpacity="0.75" />
          </linearGradient>
          <radialGradient id="hero-orb">
            <stop offset="0" stopColor="#9cc3e6" stopOpacity="0.22" />
            <stop offset="1" stopColor="#5d8fbd" stopOpacity="0" />
          </radialGradient>
          <clipPath id="hero-screen-clip">
            <rect x="316" y="190" width="166" height="224" rx="8" />
          </clipPath>
          <filter id="hero-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="24" stdDeviation="22" floodColor="#000000" floodOpacity="0.42" />
          </filter>
        </defs>

        <circle cx="330" cy="286" r="236" fill="url(#hero-orb)" />
        <ellipse cx="320" cy="290" rx="270" ry="138" transform="rotate(-27 320 290)" fill="none" stroke="#9cc3e6" strokeOpacity="0.2" />
        <ellipse cx="320" cy="290" rx="228" ry="116" transform="rotate(34 320 290)" fill="none" stroke="#eef1f4" strokeOpacity="0.1" strokeDasharray="3 12" />
        <circle cx="82" cy="288" r="5" fill="#9cc3e6" />
        <circle cx="541" cy="145" r="4" fill="#eef1f4" fillOpacity="0.8" />

        <g transform="rotate(-7 320 285)" filter="url(#hero-shadow)">
          <rect x="106" y="115" width="428" height="336" rx="26" fill="url(#hero-panel)" stroke="#eef1f4" strokeOpacity="0.18" />
          <path d="M107 143a27 27 0 0 1 27-27h374a26 26 0 0 1 26 27v25H107z" fill="#ffffff" fillOpacity="0.035" />
          <circle cx="137" cy="143" r="5" fill="#f28b82" />
          <circle cx="155" cy="143" r="5" fill="#fbbc04" />
          <circle cx="173" cy="143" r="5" fill="#81c995" />
          <rect x="224" y="135" width="190" height="16" rx="8" fill="#ffffff" fillOpacity="0.08" />

          <rect x="139" y="196" width="155" height="218" rx="16" fill="#ffffff" fillOpacity="0.035" stroke="#ffffff" strokeOpacity="0.08" />
          <circle cx="216" cy="258" r="38" fill="url(#hero-card)" />
          <path d="M202 258l10 10 20-23" fill="none" stroke="#08090b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="169" y="317" width="96" height="9" rx="4.5" fill="#eef1f4" fillOpacity="0.76" />
          <rect x="181" y="337" width="72" height="7" rx="3.5" fill="#8b94a1" fillOpacity="0.7" />
          <rect x="169" y="365" width="96" height="24" rx="12" fill="#9cc3e6" fillOpacity="0.16" />

          <g clipPath="url(#hero-screen-clip)">
            <motion.g
              animate={ready ? { y: [0, -38, 0] } : undefined}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="319" y="196" width="160" height="66" rx="11" fill="#ffffff" fillOpacity="0.045" stroke="#ffffff" strokeOpacity="0.08" />
              <rect x="330" y="207" width="25" height="25" rx="8" fill="#9cc3e6" fillOpacity="0.2" />
              <path d="M337 219h11m-5.5-5.5v11" stroke="#9cc3e6" strokeWidth="1.5" strokeLinecap="round" />
              <rect x="364" y="209" width="89" height="7" rx="3.5" fill="#eef1f4" fillOpacity="0.72" />
              <rect x="364" y="222" width="61" height="5" rx="2.5" fill="#8b94a1" fillOpacity="0.7" />
              <rect x="330" y="243" width="137" height="7" rx="3.5" fill="#eef1f4" fillOpacity="0.24" />

              <rect x="319" y="274" width="160" height="66" rx="11" fill="#ffffff" fillOpacity="0.045" stroke="#ffffff" strokeOpacity="0.08" />
              <rect x="330" y="286" width="63" height="41" rx="7" fill="#9cc3e6" fillOpacity="0.14" />
              <rect x="339" y="296" width="45" height="5" rx="2.5" fill="#9cc3e6" fillOpacity="0.7" />
              <rect x="339" y="307" width="32" height="5" rx="2.5" fill="#9cc3e6" fillOpacity="0.42" />
              <rect x="402" y="288" width="65" height="7" rx="3.5" fill="#eef1f4" fillOpacity="0.66" />
              <rect x="402" y="302" width="54" height="5" rx="2.5" fill="#8b94a1" fillOpacity="0.66" />
              <rect x="402" y="316" width="65" height="5" rx="2.5" fill="#8b94a1" fillOpacity="0.4" />

              <rect x="319" y="352" width="160" height="66" rx="11" fill="#ffffff" fillOpacity="0.045" stroke="#ffffff" strokeOpacity="0.08" />
              <text x="330" y="372" fill="#9cc3e6" fontFamily="monospace" fontSize="9">const idea = {"{"}</text>
              <rect x="330" y="382" width="112" height="5" rx="2.5" fill="#eef1f4" fillOpacity="0.58" />
              <rect x="342" y="394" width="125" height="5" rx="2.5" fill="#eef1f4" fillOpacity="0.32" />
              <text x="330" y="411" fill="#9cc3e6" fontFamily="monospace" fontSize="9">{"}"}</text>

              <rect x="319" y="430" width="160" height="66" rx="11" fill="#ffffff" fillOpacity="0.045" stroke="#ffffff" strokeOpacity="0.08" />
              <rect x="330" y="443" width="136" height="7" rx="3.5" fill="#eef1f4" fillOpacity="0.64" />
              <rect x="330" y="458" width="94" height="5" rx="2.5" fill="#8b94a1" fillOpacity="0.58" />
              <rect x="330" y="474" width="56" height="12" rx="6" fill="#9cc3e6" fillOpacity="0.28" />
            </motion.g>
          </g>
          <rect x="489" y="195" width="4" height="214" rx="2" fill="#ffffff" fillOpacity="0.08" />
          <motion.rect
            x="489"
            y="197"
            width="4"
            height="54"
            rx="2"
            fill="#9cc3e6"
            animate={ready ? { y: [197, 351, 197] } : undefined}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>

        <g transform="translate(412 390)">
          <rect width="126" height="70" rx="18" fill="#11161d" stroke="#eef1f4" strokeOpacity="0.16" />
          <text x="63" y="44" textAnchor="middle" fill="#9cc3e6" fontFamily="monospace" fontSize="25">&lt;/&gt;</text>
        </g>
      </svg>
      <div aria-hidden="true" className="absolute -right-1 top-[12%] h-3 w-3 rounded-full bg-accent shadow-[0_0_24px_8px_rgb(156_195_230/0.35)]" />
    </motion.div>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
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

  const onPointerMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 120);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 120);
  };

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
        className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pb-12 pt-28 md:gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8"
      >
        <div className="relative z-10 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease: easeExpo, delay: 0.25 }}
            className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted"
          >
            <span className="h-px w-8 bg-accent" />
            Thoughtful work for the web
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: easeExpo, delay: 0.35 }}
            aria-label={profile.name}
            className="mt-7 font-display text-[clamp(3.5rem,8vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.06em]"
          >
            Dhruv
            <br />
            <span className="font-serif font-normal italic text-accent">Zanzmera.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: easeExpo, delay: 0.5 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg"
          >
            I turn ideas into thoughtful digital experiences, blending purposeful design with reliable engineering to build products that feel as good as they work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: easeExpo, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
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

        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 24 }}
          animate={ready ? { opacity: 1, scale: 1, x: 0 } : undefined}
          transition={{ duration: 1.1, ease: easeExpo, delay: 0.4 }}
          className="mx-auto w-full max-w-[35rem] lg:ml-auto"
        >
          <HeroIllustration ready={ready} />
        </motion.div>
      </motion.div>
    </section>
  );
}
