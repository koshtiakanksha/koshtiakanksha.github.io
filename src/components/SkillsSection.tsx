import { skillGroups } from "../data/skills";
import { usePersonalization } from "../context/PersonalizationContext";
import { isRelevant, prioritize } from "../lib/relevance";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export function SkillsSection() {
  const { role } = usePersonalization();
  const groups = prioritize(skillGroups, role);

  return (
    <section className="section section--sunken" id="skills">
      <div className="container">
        <SectionHeader
          eyebrow="Skills & Tooling"
          title="What I work with"
          lead="Grouped by discipline. When you pick a role, the most relevant groups move up and are highlighted."
        />
        <div className="skills-grid">
          {groups.map((g, i) => {
            const relevant = isRelevant(g, role);
            return (
              <Reveal
                as="div"
                key={g.id}
                delay={(i % 3) * 0.05}
                className={`skill-card card card--hover ${relevant ? "skill-card--relevant" : ""}`}
              >
                <h3 className="skill-label">{g.label}</h3>
                <div className="skill-chips">
                  {g.skills.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
