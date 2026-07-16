import { profile } from "../data/profile";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

const facts = [
  { k: "Based in", v: "Ames, Iowa, USA" },
  { k: "Studying", v: "MSIS + MBA, Iowa State University" },
  { k: "Focus", v: "ML · Computer Vision · NLP / LLMs" },
  { k: "Open source", v: "GSoC 2025 · R Project / mlverse" },
];

export function AboutSection() {
  return (
    <section className="section section--sunken" id="about">
      <div className="container about-layout">
        <div className="about-main">
          <SectionHeader eyebrow="About" title="Turning complex data into things people can use" />
          <Reveal className="about-body">
            <p>{profile.summary}</p>
            <p>
              I'm most at home where research rigor meets shipped software: porting model architectures
              weight-by-weight, wiring up forecasting and anomaly-detection pipelines, and designing
              interfaces that make the result legible to the people who need it. My background in
              statistics keeps me honest about uncertainty; my MBA work keeps me focused on the decision
              the data is meant to support.
            </p>
            <p>
              Outside of code, I write about what I build, mentor newcomers to open source, and compete
              in graduate case competitions — the same loop of learning fast, shipping, and explaining
              clearly.
            </p>
          </Reveal>
        </div>
        <Reveal className="about-facts card">
          <h3 className="about-facts-title">At a glance</h3>
          <dl className="about-facts-list">
            {facts.map((f) => (
              <div key={f.k} className="about-fact">
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
