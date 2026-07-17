import { useState } from "react";
import { Trophy, ArrowUpRight, Sparkles } from "lucide-react";
import { achievements } from "../data/achievements";
import { usePersonalization } from "../context/PersonalizationContext";
import { isRelevant, prioritize } from "../lib/relevance";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { asset } from "../lib/asset";
import type { Achievement } from "../data/types";
import type { RoleId } from "../data/types";

export function AchievementsSection() {
  const { role } = usePersonalization();
  const items = prioritize(achievements, role);

  return (
    <section className="section section--sunken" id="achievements">
      <div className="container">
        <SectionHeader
          eyebrow="Achievements & Awards"
          title="Recognition & milestones"
          lead="Verified through official releases, program records, and public announcements."
        />
        <div className="award-grid">
          {items.map((a, i) => (
            <AwardCard key={a.id} a={a} role={role} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AwardCard({ a, role, index }: { a: Achievement; role: RoleId | null; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const relevant = isRelevant(a, role);
  const showImage = Boolean(a.image) && !imgFailed;

  return (
    <Reveal as="div" delay={(index % 3) * 0.05} className={`award-card card card--hover ${relevant ? "award-card--relevant" : ""}`}>
      {showImage ? (
        <div className="award-media">
          <img src={asset(a.image!)} alt={a.imageAlt || a.title} loading="lazy" onError={() => setImgFailed(true)} />
        </div>
      ) : (
        <div className="award-icon"><Trophy size={18} /></div>
      )}
      <div className="award-top">
        <span className="award-year mono">{a.year}</span>
        {relevant && <span className="relevant-flag"><Sparkles size={11} /> Relevant</span>}
      </div>
      <h3 className="award-title">{a.title}</h3>
      <p className="award-org">{a.org}</p>
      <p className="award-detail">{a.detail}</p>
      {a.link && (
        <a href={a.link.href} target="_blank" rel="noreferrer noopener" className="project-link award-link">
          <ArrowUpRight size={15} /> {a.link.label}
        </a>
      )}
    </Reveal>
  );
}
