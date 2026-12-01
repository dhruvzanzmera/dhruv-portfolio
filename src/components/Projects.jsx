import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import SectionHeading from "./SectionHeading";
import { frontendProjects, fullStackProjects, uiProjects } from "../data/content";

const allFrontendProjects = [...uiProjects, ...frontendProjects];

function EyeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
      <path d="M13 5h6v6M19 5l-9 9" />
      <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

function ProjectDetailsModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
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
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose, project]);

  if (!project) return null;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        data-lenis-prevent
        onMouseDown={(event) => event.stopPropagation()}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-surface shadow-2xl shadow-black/40"
      >
        <div className="flex items-start justify-between gap-5 p-5 sm:p-7">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-hot">{project.category}</p>
            <h2 id="project-details-title" className="font-display text-2xl font-bold tracking-tight text-bone sm:text-3xl">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-dim transition-colors hover:border-hot/40 hover:text-bone"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <img
          src={project.image}
          alt={`${project.title} project preview`}
          className="aspect-video w-full border-y border-white/10 bg-void object-cover"
        />

        <div className="space-y-6 p-5 sm:p-7">
          <p className="leading-relaxed text-dim">{project.summary}</p>

          {project.tech?.length > 0 && (
            <section aria-label="Technologies used">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-bone">Technology</h3>
              <dl className="grid gap-3 sm:grid-cols-2">
                {project.tech.map((group) => (
                  <div key={group.category} className="rounded-xl border border-white/10 bg-white/[0.025] p-3">
                    <dt className="mb-1 text-sm font-semibold text-bone">{group.category}</dt>
                    <dd className="text-sm leading-relaxed text-dim">{group.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {project.highlights?.length > 0 && (
            <section aria-label="Project highlights">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-bone">Highlights</h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2 text-sm leading-relaxed text-dim">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hot" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.features?.length > 0 && (
            <section aria-label="Key features">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-bone">Key features</h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm leading-relaxed text-dim">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hot" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-hot px-5 py-2.5 text-sm font-semibold text-void transition-transform hover:scale-[1.03]"
          >
            Visit live project <ExternalLinkIcon />
          </a>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function ProjectCard({ project, category, i, onOpenDetails }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px);
    my.set(py);
    ref.current.style.setProperty("--mx", `${px * 100}%`);
    ref.current.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: i * 0.1 }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-haze p-3 transition-colors duration-300 hover:border-hot/30 sm:p-4"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(138,180,214,.10), transparent 45%)",
        }}
      />

      <div className="relative">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-surface">
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-void/75 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-bone backdrop-blur-md">
            {category}
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <h3 className="font-display text-[clamp(1rem,1.15vw,1.25rem)] font-bold leading-tight tracking-tight">{project.title}</h3>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenDetails(project, category)}
              aria-label={`View details for ${project.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-hot transition-colors hover:border-hot/40 hover:bg-hot/10"
            >
              <EyeIcon />
            </button>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} project in a new tab`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-hot transition-colors hover:border-hot/40 hover:bg-hot/10"
          >
            <ExternalLinkIcon />
          </a>
          </div>
        </div>
        <p className="mt-2 line-clamp-3 text-[clamp(0.85rem,0.85vw,0.95rem)] leading-relaxed text-dim">{project.summary}</p>
      </div>
    </motion.article>
  );
}

function ProjectGrid({ projects, category, onOpenDetails }) {
  return (
    <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <ProjectCard key={project.title} project={project} category={category} i={i} onOpenDetails={onOpenDetails} />
      ))}
    </div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState("full-stack");
  const [selectedProject, setSelectedProject] = useState(null);
  const isFullStack = activeTab === "full-stack";
  const openProjectDetails = (project, category) => setSelectedProject({ ...project, category });
  const closeProjectDetails = useCallback(() => setSelectedProject(null), []);

  const handleTabKeyDown = (event) => {
    const tabs = Array.from(event.currentTarget.parentElement.querySelectorAll('[role="tab"]'));
    const currentIndex = tabs.indexOf(event.currentTarget);
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  };

  return (
    <section id="projects" className="mx-auto max-w-7xl border-t border-line px-5 pb-12 pt-20 md:pb-16 md:pt-32">
      <SectionHeading
        title={isFullStack ? "Full-stack projects" : "Frontend projects"}
        text={isFullStack
          ? "Products built across the frontend, backend, database, and integrated services."
          : "A mix of React applications and HTML, CSS, and JavaScript builds, each shaped around a clear idea and a considered experience."}
      />
      <div
        role="tablist"
        aria-label="Project categories"
        className="mb-8 flex w-fit gap-2 rounded-full border border-line bg-surface p-1.5"
      >
        <button
          id="full-stack-tab"
          type="button"
          role="tab"
          aria-selected={isFullStack}
          aria-controls="project-tabpanel"
          tabIndex={isFullStack ? 0 : -1}
          onClick={() => setActiveTab("full-stack")}
          onKeyDown={handleTabKeyDown}
          className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
            isFullStack ? "bg-hot text-void" : "text-muted hover:text-ink"
          }`}
        >
          Full-stack
        </button>
        <button
          id="frontend-tab"
          type="button"
          role="tab"
          aria-selected={!isFullStack}
          aria-controls="project-tabpanel"
          tabIndex={isFullStack ? -1 : 0}
          onClick={() => setActiveTab("frontend")}
          onKeyDown={handleTabKeyDown}
          className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
            !isFullStack ? "bg-hot text-void" : "text-muted hover:text-ink"
          }`}
        >
          Frontend
        </button>
      </div>
      <div
        id="project-tabpanel"
        role="tabpanel"
        aria-labelledby={isFullStack ? "full-stack-tab" : "frontend-tab"}
        tabIndex={0}
      >
        {isFullStack
          ? <ProjectGrid projects={fullStackProjects} category="Full-stack application" onOpenDetails={openProjectDetails} />
          : <ProjectGrid projects={allFrontendProjects} category="Frontend project" onOpenDetails={openProjectDetails} />}
      </div>
      <ProjectDetailsModal project={selectedProject} onClose={closeProjectDetails} />
    </section>
  );
}
