import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ExternalLink, Star } from "lucide-react";
import type { Project } from "../content/types";
import { ProjectPreview } from "./ProjectPreview";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function ProjectCard({
  project,
  priority,
}: {
  project: Project;
  priority?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  const detailId = `detail-${project.id}`;

  return (
    <article
      className={`surface group flex flex-col overflow-hidden transition-colors ${
        priority ? "ring-1 ring-saffron-500/40" : ""
      }`}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-ink-800">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
            <ProjectPreview project={project} />
          </div>
        )}
        {priority && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-saffron-500 px-2.5 py-1 text-[0.65rem] font-semibold text-ink-950">
            <Star size={11} /> Best match
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold leading-tight text-cream-50">
              {project.name}
            </h3>
            <p className="mt-1 text-sm text-cream-200/70">{project.tagline}</p>
          </div>
          <span className="shrink-0 font-mono text-xs text-cream-200/50">
            {project.year}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-cream-200/80">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="chip">+{project.tech.length - 5}</span>
          )}
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={detailId}
              initial={reduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduced ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <dl className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
                <Detail term="Problem" value={project.problem} />
                <Detail term="Approach" value={project.approach} />
                <Detail term="Results" value={project.results} />
              </dl>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/5 pt-4">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={detailId}
            className="inline-flex items-center gap-1 text-sm font-medium text-cream-100 hover:text-saffron-500"
          >
            {open ? "Less" : "Details"}
            <ChevronDown
              size={15}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
          <div className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-1">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-sm"
              >
                {l.label}
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function Detail({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[0.65rem] uppercase tracking-widest text-saffron-500">
        {term}
      </dt>
      <dd className="mt-1 leading-relaxed text-cream-200/80">{value}</dd>
    </div>
  );
}
