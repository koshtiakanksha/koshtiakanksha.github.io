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
              weight by weight, wiring up forecasting and anomaly-detection pipelines, and designing
              interfaces that make the result make sense to the people who actually need it. My
              statistics background keeps me honest about uncertainty. My MBA side keeps me focused on
              the decision the data is supposed to support.
            </p>
            <p>
              Away from the keyboard, I write about what I build, help newcomers find their footing in
              open source, and compete in graduate case competitions. It's all the same loop, really:
              learn fast, ship, and explain it clearly.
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
