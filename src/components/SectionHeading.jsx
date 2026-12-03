import { motion } from "motion/react";
import { easeExpo } from "../lib/motion";

export function RevealWord({ children, delay = 0, className = "" }) {
  return (
    <span className="-mb-[0.12em] mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-top last:mr-0">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "110%", rotate: 4 }}
        whileInView={{ y: "0%", rotate: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1, ease: easeExpo, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Eyebrow({ index, label, className = "" }) {
  return (
    <motion.p
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: easeExpo }}
      className={`flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted ${className}`}
    >
      <span className="text-accent">({index})</span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: easeExpo, delay: 0.2 }}
        className="h-px w-10 origin-left bg-muted/50"
      />
      {label}
    </motion.p>
  );
}

export default function SectionHeading({ index, label, title, italic, text, className = "" }) {
  const words = title.split(" ");
  return (
    <div className={`mb-14 md:mb-20 ${className}`}>
      <Eyebrow index={index} label={label} className="mb-7" />
      <h2 className="font-display text-[clamp(2.6rem,7.2vw,6.75rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
        {words.map((w, i) => (
          <RevealWord key={w + i} delay={i * 0.07}>
            {w}
          </RevealWord>
        ))}
        {italic && (
          <RevealWord delay={words.length * 0.07} className="font-serif font-normal italic tracking-[-0.02em] text-accent">
            {italic}
          </RevealWord>
        )}
      </h2>
      {text && (
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: easeExpo, delay: 0.3 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}
