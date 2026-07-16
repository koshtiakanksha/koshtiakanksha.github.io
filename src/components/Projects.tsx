import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { additionalProjects, featuredProjects } from "../content/projects";
import { social } from "../content/social";
import { useView } from "../context/ViewContext";
import { orderProjectsByRole, isRolePriorityProject } from "../lib/ordering";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./motion";

export function Projects() {
  const { role } = useView();
  const [tag, setTag] = useState<string>("All");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    featuredProjects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const ordered = useMemo(() => {
    const base = orderProjectsByRole(featuredProjects, role);
    return tag === "All" ? base : base.filter((p) => p.tags.includes(tag));
  }, [role, tag]);

  return (
    <section id="projects" className="scroll-mt-20 border-y border-white/5 bg-white/[0.015] py-24">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've actually built and shipped."
          description={
            role
              ? "Reordered for the role you selected — your best matches come first. Nothing is hidden; use the filters to explore."
              : "A curated set — open-source contributions, applied-AI products, and research tools. Expand any card for the problem, approach, and results."
          }
        />

        <Reveal className="mb-8 flex flex-wrap gap-2">
          {allTags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tag === t
                  ? "border-saffron-500 bg-saffron-500 text-ink-950"
                  : "border-white/10 text-cream-200/70 hover:border-saffron-500/40 hover:text-cream-50"
              }`}
            >
              {t}
            </button>
          ))}
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {ordered.map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i * 0.05, 0.25)}>
              <ProjectCard project={p} priority={isRolePriorityProject(p.id, role)} />
            </Reveal>
          ))}
        </div>

        {/* Additional work */}
        <div className="mt-16">
          <h3 className="mb-6 font-display text-xl font-semibold text-cream-50">
            Selected additional work
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {additionalProjects.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i * 0.05, 0.2)}>
                <a
                  href={p.links[0]?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface group flex h-full flex-col p-5 transition-all hover:-translate-y-0.5 hover:border-saffron-500/40"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-base font-semibold text-cream-50">
                      {p.name}
                    </h4>
                    <ExternalLink
                      size={15}
                      className="text-cream-200/40 transition-colors group-hover:text-saffron-500"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-cream-200/70">
                    {p.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 3).map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-sm"
          >
            See all repositories on GitHub
            <ExternalLink size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
