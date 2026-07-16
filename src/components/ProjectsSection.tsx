import { useState } from "react";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { projects } from "../data/projects";
import { usePersonalization } from "../context/PersonalizationContext";
import { isRelevant, prioritize } from "../lib/relevance";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { ProjectVisual } from "./ProjectVisual";
import type { Project } from "../data/types";

export function ProjectsSection() {
  const { role } = usePersonalization();
  const [showAll, setShowAll] = useState(false);

  const featured = prioritize(projects.filter((p) => p.featured), role);
  const secondary = prioritize(projects.filter((p) => !p.featured), role);
  const visible = showAll ? [...featured, ...secondary] : featured;

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeader
          eyebrow="Selected Work"
          title="Projects I've built, shipped, and researched"
          lead="A curated set — described from what's actually implemented in each repository, not from marketing copy. Live demos and source are linked where available."
        />

        <div className="project-grid">
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} role={role} index={i} />
          ))}
        </div>

        {!showAll && secondary.length > 0 && (
          <Reveal className="projects-more">
            <button className="btn btn-ghost" onClick={() => setShowAll(true)}>
              Show {secondary.length} more projects
            </button>
            <a className="projects-more-link" href="https://github.com/koshtiakanksha" target="_blank" rel="noreferrer noopener">
              <Github size={16} /> Full GitHub profile
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  role,
  index,
}: {
  project: Project;
  role: Parameters<typeof isRelevant>[1];
  index: number;
}) {
  const relevant = isRelevant(project, role);
  return (
    <Reveal as="article" delay={(index % 3) * 0.06} className={`project-card card card--hover ${relevant ? "project-card--relevant" : ""}`}>
      <div className="project-visual">
        <ProjectVisual project={project} />
        <div className="project-badges">
          <span className={`project-status project-status--${project.status.toLowerCase()}`}>{project.status}</span>
          {relevant && (
            <span className="relevant-flag"><Sparkles size={11} /> Relevant</span>
          )}
        </div>
      </div>

      <div className="project-body">
        <div className="project-head">
          <h3 className="project-name">{project.name}</h3>
          <span className="project-year mono">{project.year}</span>
        </div>
        <p className="project-category mono">{project.category}</p>
        <p className="project-tagline">{project.tagline}</p>

        <div className="project-detail">
          <p><span className="project-label">Problem.</span> {project.problem}</p>
          <p><span className="project-label">Built.</span> {project.build}</p>
          <p className="project-detail-extra"><span className="project-label">Details.</span> {project.detail}</p>
        </div>

        <div className="project-stack">
          {project.stack.map((s) => (
            <span key={s} className="chip chip--mono">{s}</span>
          ))}
        </div>

        <div className="project-links">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer noopener" className="project-link">
              {l.label.toLowerCase().includes("github") ? <Github size={15} /> : <ArrowUpRight size={15} />}
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
