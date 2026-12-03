import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Magnetic from "./Magnetic";
import { Eyebrow, RevealWord } from "./SectionHeading";
import { easeExpo } from "../lib/motion";
import { profile } from "../data/content";

const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

export default function Contact() {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.4, 1.2]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden border-t border-line">
      <motion.div
        aria-hidden="true"
        style={{ scale: glowScale, opacity: glowOpacity }}
        className="pointer-events-none absolute bottom-[-40%] left-1/2 h-[90vmax] w-[90vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(93_143_189/0.35),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-40">
        <Eyebrow index="05" label="Contact" className="mb-10" />

        <h2 className="font-display text-[clamp(3.2rem,11vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
          <span className="block">
            <RevealWord>Let&apos;s</RevealWord>
            <RevealWord delay={0.08}>build</RevealWord>
          </span>
          <span className="block md:pl-[12vw]">
            <RevealWord delay={0.16} className="text-shine pr-[0.08em] font-serif font-normal italic tracking-[-0.02em]">
              what&apos;s
            </RevealWord>
            <RevealWord delay={0.24}>next.</RevealWord>
          </span>
        </h2>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[1fr_auto] md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: easeExpo, delay: 0.2 }}
          >
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Have an idea taking shape? Send me an email and let&apos;s start a conversation.
            </p>

            {profile.email && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={emailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative font-display text-xl font-medium tracking-tight sm:text-3xl"
                >
                  {profile.email}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-line" />
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="relative rounded-full border border-line px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted transition-colors hover:border-accent hover:text-ink"
                >
                  <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
                </button>
              </div>
            )}

            {(profile.linkedin || profile.github) && (
              <ul className="mt-8 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {profile.linkedin && (
                  <li>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                      LinkedIn ↗
                    </a>
                  </li>
                )}
                {profile.github && (
                  <li>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                      GitHub ↗
                    </a>
                  </li>
                )}
              </ul>
            )}
          </motion.div>

          {profile.email && (
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.3 }}
              className="justify-self-start md:justify-self-end"
            >
              <Magnetic strength={0.4}>
                <a
                  href={emailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Email ${profile.name} at ${profile.email}`}
                  data-cursor="Say hi"
                  className="group relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-accent text-paper sm:h-48 sm:w-48"
                >
                  <span className="absolute inset-0 scale-0 rounded-full bg-ink transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-100" />
                  <span className="relative flex flex-col items-center gap-1 font-display text-lg font-semibold">
                    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="transition-transform duration-500 group-hover:rotate-45">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                    Email me
                  </span>
                </a>
              </Magnetic>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
