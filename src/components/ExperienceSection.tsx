import { ArrowUpRight, Sparkles } from "lucide-react";
import { experiences } from "../data/experiences";
import { usePersonalization } from "../context/PersonalizationContext";
import { isRelevant, prioritize } from "../lib/relevance";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import type { Experience } from "../data/types";

export function ExperienceSection() {
  const { role } = usePersonalization();
  const items = prioritize(
    experiences.filter((e) => e.kind === "primary" || e.kind === "teaching"),
    role,
  );

  return (
    <section className="section section--sunken" id="experience">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've done the work"
          lead="Roles, organizations, responsibilities, collaboration, and impact — research, open source, and teaching."
        />
        <ol className="timeline">
          {items.map((exp, i) => (
            <ExperienceItem key={exp.id} exp={exp} role={role} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ExperienceItem({
  exp,
  role,
  index,
}: {
  exp: Experience;
  role: Parameters<typeof isRelevant>[1];
  index: number;
}) {
  const relevant = isRelevant(exp, role);
  return (
    <Reveal as="li" delay={index * 0.05} className={`timeline-item ${relevant ? "timeline-item--relevant" : ""}`}>
      <div className="timeline-marker" aria-hidden>
        <span className="timeline-dot" />
      </div>
      <div className="timeline-content card">
        <div className="timeline-top">
          <div>
            <h3 className="timeline-role">{exp.role}</h3>
            <p className="timeline-org">{exp.organization}</p>
          </div>
          <div className="timeline-meta">
            <span className="timeline-period mono">{exp.start} — {exp.end}</span>
            {exp.location && <span className="timeline-loc">{exp.location}</span>}
          </div>
        </div>

        {relevant && <span className="relevant-flag"><Sparkles size={11} /> Relevant to your search</span>}

        <p className="timeline-summary">{exp.summary}</p>
        <ul className="timeline-highlights">
          {exp.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="timeline-skills">
          {exp.skills.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>

        {exp.links && exp.links.length > 0 && (
          <div className="timeline-links">
            {exp.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer noopener" className="project-link">
                <ArrowUpRight size={15} /> {l.label}
              </a>
            ))}
          </div>
        )}

        {exp.verification === "needs-review" && exp.reviewNote && (
          <p className="review-note">⚑ Needs your confirmation: {exp.reviewNote}</p>
        )}
      </div>
    </Reveal>
  );
}
