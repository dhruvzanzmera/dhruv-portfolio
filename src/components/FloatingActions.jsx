import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { profile } from "../data/content";
import { scrollToTop } from "../lib/motion";

export default function FloatingActions() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 700));

  return (
    <aside aria-label="Quick actions" className="fixed bottom-5 right-5 z-[85] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {show && (
          <motion.a
            href="#home"
            onClick={(event) => {
              if (scrollToTop()) event.preventDefault();
            }}
            aria-label="Go to top"
            title="Go to top"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface/80 text-ink shadow-lg shadow-black/30 backdrop-blur-md"
          >
            {/* progress ring */}
            <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
              <motion.circle cx="24" cy="24" r="22.5" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" style={{ pathLength: scrollYProgress }} />
            </svg>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 group-hover:-translate-y-0.5">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </motion.a>
        )}
      </AnimatePresence>
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Email me"
        title={`Email ${profile.email}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-paper shadow-lg shadow-black/30 transition-transform duration-500 hover:-translate-y-1 hover:scale-105"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      </a>
    </aside>
  );
}
