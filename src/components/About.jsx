import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SectionHeading, { Eyebrow } from "./SectionHeading";
import { easeExpo } from "../lib/motion";
import { image } from "../lib/images";
import SmartImage from "./SmartImage";
import { about, experience, profile } from "../data/content";

const profileImage = image("Profile Picture.png");

function Word({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

export default function About() {
  const textRef = useRef(null);
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.55"] });
  const { scrollYProgress: cardProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const cardRotate = useTransform(cardProgress, [0, 1], [-6, 6]);
  const cardY = useTransform(cardProgress, [0, 1], [40, -40]);
  const words = about.join(" ").split(" ");

  return (
    <section id="about" className="mx-auto max-w-7xl border-t border-line px-5 py-24 md:py-36">
      <SectionHeading index="04" label="About" title="Behind the" italic="build." />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* identity card */}
        <div className="lg:col-span-4">
          <motion.div
            ref={cardRef}
            style={{ rotate: cardRotate, y: cardY }}
            className="relative mx-auto aspect-[4/5] max-w-xs overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-br from-raised via-surface to-paper p-7 lg:sticky lg:top-28"
          >
            <SmartImage
              image={profileImage}
              alt={`${profile.name} profile`}
              sizes="(min-width: 1024px) 25vw, 320px"
              className="absolute inset-0"
              imgClassName="object-[center_30%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/25" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">ID — 001</span>
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">{profile.name}</p>
                <p className="mt-1 text-sm text-muted">{profile.role}</p>
                <p className="mt-4 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {profile.company}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* scroll-lit paragraph */}
        <div className="lg:col-span-8">
          <p
            ref={textRef}
            className="font-display text-[clamp(1.6rem,3.4vw,3rem)] font-medium leading-[1.2] tracking-[-0.03em]"
          >
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>

          <div id="experience" className="mt-20 scroll-mt-28 md:mt-28">
            <Eyebrow index="↳" label="Experience" className="mb-6" />
            <ul className="border-t border-line">
              {experience.map((job, i) => (
                <motion.li
                  key={job.role + job.company}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: easeExpo, delay: i * 0.1 }}
                  className="group relative border-b border-line"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-white/[0.025] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100"
                  />
                  <div className="relative grid gap-3 py-8 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3 sm:grid-cols-[8rem_1fr]">
                    <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
                      {job.period}
                    </p>
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{job.role}</h3>
                      <p className="mt-1 font-serif text-xl italic text-muted">{job.company}</p>
                      <p className="mt-4 max-w-lg leading-relaxed text-muted">{job.summary}</p>
                      {job.points.length > 0 && (
                        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
                          {job.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
