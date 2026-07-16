import { GraduationCap, ExternalLink, Award } from "lucide-react";
import { certifications, education } from "../data/education";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export function EducationSection() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeader eyebrow="Education & Credentials" title="Academic foundation" />
        <div className="edu-layout">
          <div className="edu-list">
            {education.map((e, i) => (
              <Reveal as="div" key={e.id} delay={i * 0.05} className="edu-card card">
                <div className="edu-icon"><GraduationCap size={20} /></div>
                <div className="edu-main">
                  <div className="edu-head">
                    <h3 className="edu-degree">{e.degree}</h3>
                    <span className="edu-period mono">{e.period}</span>
                  </div>
                  <p className="edu-field">{e.field}</p>
                  <p className="edu-inst">{e.institution}{e.location ? ` · ${e.location}` : ""}</p>
                  {e.score && <span className="edu-score">{e.score}</span>}
                  {e.detail && <p className="edu-detail">{e.detail}</p>}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="cert-panel card">
            <h3 className="cert-title"><Award size={18} /> Certifications</h3>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c.id} className="cert-item">
                  <div>
                    <p className="cert-name">{c.title}</p>
                    <p className="cert-meta">{c.issuer} · {c.year}</p>
                  </div>
                  {c.link && (
                    <a href={c.link.href} target="_blank" rel="noreferrer noopener" aria-label={`${c.title} certificate`} className="cert-link">
                      <ExternalLink size={15} />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
