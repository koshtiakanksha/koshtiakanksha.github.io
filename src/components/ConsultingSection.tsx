import { experiences } from "../data/experiences";
import { usePersonalization } from "../context/PersonalizationContext";
import { prioritize } from "../lib/relevance";
import { SectionHeader } from "./SectionHeader";
import { ExperienceItem } from "./ExperienceSection";

export function ConsultingSection() {
  const { role } = usePersonalization();
  const items = prioritize(
    experiences.filter((e) => e.kind === "consulting"),
    role,
  );

  return (
    <section className="section" id="consulting">
      <div className="container">
        <SectionHeader
          eyebrow="Consulting & Ventures"
          title="Business-side work: strategy, clients, and delivery"
          lead="MBA consulting engagements and startup go-to-market work, kept separate from my technical roles."
        />
        <ol className="timeline timeline--consulting">
          {items.map((exp, i) => (
            <ExperienceItem key={exp.id} exp={exp} role={role} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
