import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { easeExpo, easeInOut, startScroll, stopScroll } from "../lib/motion";
import { navLinks, profile } from "../data/content";

function RollText({ children }) {
  // text that rolls up to a duplicate of itself on hover
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">{children}</span>
      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0">
        {children}
      </span>
    </span>
  );
}

export default function Navbar({ ready }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 240 && !open);
    setScrolled(latest > 30);

    const line = window.innerHeight * 0.4;
    // the section whose top most recently crossed the line wins
    let current = "";
    let best = -Infinity;
    for (const l of navLinks) {
      const top = document.querySelector(l.href)?.getBoundingClientRect().top;
      if (top !== undefined && top < line && top > best) {
        best = top;
        current = l.href;
      }
    }
    setActive(current);
  });

  useEffect(() => {
    if (!open) return undefined;
    stopScroll();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      startScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden ? -110 : 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.8, ease: easeExpo, delay: ready && !scrolled ? 0.9 : 0 }}
        className="fixed inset-x-0 top-0 z-[80] px-4 pt-4"
      >
        <nav
          aria-label="Main"
          className={`mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto] items-center rounded-full border px-2 pl-5 transition-[background-color,border-color,box-shadow] duration-500 lg:h-16 lg:grid-cols-[1fr_auto_1fr] ${
            scrolled || open
              ? "border-line bg-paper/70 shadow-2xl shadow-black/30 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#home" data-cursor="Home" className="group flex min-w-0 items-center gap-3 justify-self-start">
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent font-serif text-lg italic text-paper transition-transform duration-500 group-hover:rotate-[360deg]">
              d
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">
              {profile.name}
              <span className="text-accent">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 justify-self-center xl:flex">
            {navLinks.map((l) => (
              <li key={l.href} className="relative">
                <a
                  href={l.href}
                  aria-current={active === l.href ? "true" : undefined}
                  className={`group relative z-10 block px-4 py-2 text-sm transition-colors ${active === l.href ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  <RollText>{l.label}</RollText>
                </a>
                {active === l.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full border border-line bg-white/[0.04]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 justify-self-end">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent xl:flex"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <RollText>Let&apos;s talk</RollText>
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] transition-colors hover:bg-white/10 xl:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-ink transition-transform duration-500 ease-[var(--ease-expo)] ${open ? "rotate-45" : "-translate-y-[3px]"}`}
              />
              <span
                className={`absolute h-px w-4 bg-ink transition-transform duration-500 ease-[var(--ease-expo)] ${open ? "-rotate-45" : "translate-y-[3px]"}`}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.75rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.75rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.75rem)" }}
            transition={{ duration: 0.8, ease: easeInOut }}
            className="fixed inset-0 z-[75] flex flex-col justify-between overflow-y-auto bg-surface px-6 pb-10 pt-28 xl:hidden"
          >
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.7, ease: easeExpo, delay: 0.15 + i * 0.06 }}
                    className="flex items-baseline gap-4 py-1 font-display text-[clamp(2.5rem,11vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-xs font-normal tracking-normal text-muted">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-10 border-t border-line pt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted"
            >
              <p>{profile.role}</p>
              <p className="mt-2 normal-case tracking-normal text-ink">{profile.email}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
