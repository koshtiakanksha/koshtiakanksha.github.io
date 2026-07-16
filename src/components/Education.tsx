import { GraduationCap } from "lucide-react";
import { education } from "../content/education";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./motion";

export function Education() {
  return (
    <section id="education" className="section-wrap scroll-mt-20 py-24">
      <SectionHeading eyebrow="Education" title="Academic background." />
      <div className="grid gap-4 md:grid-cols-3">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.06}>
            <div className="surface flex h-full flex-col p-6">
              <GraduationCap size={22} className="text-saffron-500" />
              <h3 className="mt-4 font-display text-base font-semibold leading-snug text-cream-50">
                {e.degree}
              </h3>
              <p className="mt-2 text-sm text-cream-200/80">{e.institution}</p>
              <p className="text-xs text-cream-200/55">{e.location}</p>
              <div className="mt-auto pt-4">
                <p className="font-mono text-xs text-cream-200/60">{e.period}</p>
                {e.detail && (
                  <p className="mt-1 text-xs font-medium text-saffron-500">{e.detail}</p>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
