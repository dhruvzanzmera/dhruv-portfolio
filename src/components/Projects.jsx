import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import SectionHeading from "./SectionHeading";
import SmartImage from "./SmartImage";
import { preloadImage } from "../lib/images";
import { easeExpo, easeInOut, startScroll, stopScroll } from "../lib/motion";
import { frontendProjects, fullStackProjects, uiProjects } from "../data/content";

const tabs = [
  { id: "full-stack", label: "Full-stack", category: "Full-stack application", projects: fullStackProjects },
  { id: "frontend", label: "Frontend", category: "Frontend project", projects: [...uiProjects, ...frontendProjects] },
];

// must match the grid: 2 columns (~620px) for full-stack, 3 columns (~410px) for frontend on desktop
const cardSizes = (columns) =>
  `(min-width: 1280px) ${columns === 3 ? 410 : 620}px, (min-width: ${columns === 3 ? 1024 : 768}px) ${columns === 3 ? 33 : 50}vw, (min-width: 768px) 50vw, 100vw`;
const DRAWER_SIZES = "(min-width: 672px) 610px, 100vw";

const tagsFor = (project) =>
  (project.tech ? project.tech.flatMap((g) => g.items) : project.highlights ?? []).slice(0, 4);

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function ProjectDrawer({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stopScroll();
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      startScroll();
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const listSection = (label, items) =>
    items?.length > 0 && (
      <section aria-label={label}>
        <h3 className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">{label}</h3>
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {items.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.04, duration: 0.6, ease: easeExpo }}
              className="flex gap-3 text-sm leading-relaxed text-ink/80"
            >
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {item}
            </motion.li>
          ))}
        </ul>
      </section>
    );

  return createPortal(
    <div className="fixed inset-0 z-[100] flex justify-end">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-paper/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        onMouseDown={onClose}
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        data-lenis-prevent
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.8, ease: easeInOut }}
        className="relative h-full w-full max-w-2xl overflow-y-auto overscroll-contain border-l border-line bg-surface shadow-2xl shadow-black/60"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-5 border-b border-line bg-surface/85 px-6 py-4 backdrop-blur-xl sm:px-8">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">{project.category}</p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-ink"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" stroke="currentColor" strokeWidth="2">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="px-6 pt-8 sm:px-8">
          <div className="overflow-hidden">
            <motion.h2
              id="project-details-title"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: easeExpo }}
              className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
            >
              {project.title}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8, ease: easeExpo }}
            className="mt-4 text-base leading-relaxed text-muted sm:text-lg"
          >
            {project.summary}
          </motion.p>
        </div>

        <motion.div
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ delay: 0.4, duration: 1.1, ease: easeExpo }}
          className="mx-6 mt-8 overflow-hidden rounded-2xl border border-line sm:mx-8"
        >
          <motion.div initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ delay: 0.4, duration: 1.4, ease: easeExpo }}>
            <SmartImage
              image={project.image}
              alt={`${project.title} project preview`}
              sizes={DRAWER_SIZES}
              priority
              className="aspect-video w-full"
            />
          </motion.div>
        </motion.div>

        <div className="space-y-10 px-6 py-10 sm:px-8">
          {project.tech?.length > 0 && (
            <section aria-label="Technologies used">
              <h3 className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">Technology</h3>
              <dl className="divide-y divide-line border-y border-line">
                {project.tech.map((group, i) => (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.6, ease: easeExpo }}
                    className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4"
                  >
                    <dt className="text-sm font-medium text-ink">{group.category}</dt>
                    <dd className="text-sm leading-relaxed text-muted">{group.items.join(" · ")}</dd>
                  </motion.div>
                ))}
              </dl>
            </section>
          )}

          {listSection("Highlights", project.highlights)}
          {listSection("Key features", project.features)}

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent px-7 py-4 font-medium text-paper"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0" />
            <span className="relative">Visit live project</span>
            <ArrowIcon className="relative h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}

function ProjectCard({ project, category, index, onOpen, offset, columns }) {
  const ref = useRef(null);
  const onPointerMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerEnter={() => preloadImage(project.image, DRAWER_SIZES)}
      onFocus={() => preloadImage(project.image, DRAWER_SIZES)}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease: easeExpo, delay: (index % 3) * 0.08 }}
      className={`group relative ${offset ? "md:even:mt-32" : ""}`}
    >
      <button
        type="button"
        onClick={() => onOpen(project, category)}
        aria-label={`View details for ${project.title}`}
        data-cursor="View"
        className="relative block w-full overflow-hidden rounded-[1.25rem] border border-line bg-surface text-left"
      >
        <motion.div
          initial={{ clipPath: "inset(12% 12% 12% 12% round 1.25rem)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.25rem)" }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.3, ease: easeExpo }}
          className="relative aspect-video overflow-hidden"
        >
          <SmartImage
            image={project.image}
            sizes={cardSizes(columns)}
            className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-paper/80 via-paper/0 to-paper/0 opacity-60 transition-opacity duration-700 group-hover:opacity-90" />
          <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </motion.div>
        <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-paper/60 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink backdrop-blur-md">
          {category}
        </span>
      </button>

      <div className="mt-5 flex items-start justify-between gap-5">
        <div className="min-w-0">
          <p className="mb-2 font-mono text-[0.65rem] text-muted">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-[1.7rem]">
            <span className="bg-gradient-to-r from-accent to-accent bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-[var(--ease-expo)] group-hover:bg-[length:100%_1px]">
              {project.title}
            </span>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{project.summary}</p>
        </div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title} live project in a new tab`}
          className="group/link flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-500 hover:border-accent hover:bg-accent hover:text-paper"
        >
          <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover/link:rotate-45" />
        </a>
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key technologies">
        {tagsFor(project).map((tag) => (
          <li key={tag} className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted">
            {tag}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState("full-stack");
  const [selectedProject, setSelectedProject] = useState(null);
  const current = tabs.find((t) => t.id === activeTab);
  const openProject = (project, category) => setSelectedProject({ ...project, category });
  const closeProject = useCallback(() => setSelectedProject(null), []);

  const handleTabKeyDown = (event) => {
    const els = Array.from(event.currentTarget.parentElement.querySelectorAll('[role="tab"]'));
    const i = els.indexOf(event.currentTarget);
    const next = { ArrowRight: (i + 1) % els.length, ArrowLeft: (i - 1 + els.length) % els.length, Home: 0, End: els.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    els[next].focus();
    els[next].click();
  };

  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-5 pb-16 pt-24 md:pb-24 md:pt-36">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          index="01"
          label="Selected work"
          title="Things I've"
          italic="built."
          text="Full-stack products built across frontend, backend, database and services, alongside frontend builds shaped around a clear idea."
          className="!mb-0"
        />
        <div role="tablist" aria-label="Project categories" className="relative flex w-fit shrink-0 gap-1 rounded-full border border-line bg-surface/70 p-1.5 backdrop-blur">
          {tabs.map((t) => {
            const selected = t.id === activeTab;
            return (
              <button
                key={t.id}
                id={`${t.id}-tab`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="project-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(t.id)}
                onKeyDown={handleTabKeyDown}
                className={`relative z-0 flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  selected ? "text-paper" : "text-muted hover:text-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="project-tab-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {t.label}
                <span className={`font-mono text-[0.65rem] ${selected ? "text-paper/60" : "text-muted/60"}`}>
                  {String(t.projects.length).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div id="project-tabpanel" role="tabpanel" aria-labelledby={`${activeTab}-tab`} tabIndex={0} className="mt-14 md:mt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: easeExpo }}
            className={`grid gap-x-8 gap-y-16 md:grid-cols-2 ${current.projects.length > 2 ? "lg:grid-cols-3 lg:gap-x-6" : ""}`}
          >
            {current.projects.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                category={current.category}
                index={i}
                onOpen={openProject}
                offset={current.projects.length === 2}
                columns={current.projects.length > 2 ? 3 : 2}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedProject && <ProjectDrawer key={selectedProject.title} project={selectedProject} onClose={closeProject} />}
      </AnimatePresence>
    </section>
  );
}
