import { Award, BadgeCheck, ExternalLink, Trophy } from "lucide-react";
import { achievements, certifications } from "../content/achievements";
import type { Achievement } from "../content/types";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./motion";

const iconFor = (kind: Achievement["kind"]) =>
  kind === "award" ? Trophy : kind === "milestone" ? Award : BadgeCheck;

export function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-20 border-y border-white/5 bg-white/[0.015] py-24">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Achievements & awards"
          title="Recognition and milestones."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {achievements.map((a, i) => {
            const Icon = iconFor(a.kind);
            return (
              <Reveal key={a.id} delay={Math.min(i * 0.05, 0.2)}>
                <div className="surface flex h-full gap-4 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-saffron-500/15 text-saffron-500">
                    <Icon size={18} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="font-display text-base font-semibold text-cream-50">
                        {a.title}
                      </h3>
                      <span className="font-mono text-xs text-cream-200/50">{a.year}</span>
                    </div>
                    <p className="text-sm text-saffron-500">{a.org}</p>
                    <p className="mt-2 text-sm leading-relaxed text-cream-200/75">
                      {a.description}
                    </p>
                    {a.link && (
                      <a
                        href={a.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline mt-2 text-sm"
                      >
                        {a.link.label}
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12">
          <Reveal>
            <h3 className="mb-5 font-display text-lg font-semibold text-cream-50">
              Certifications
            </h3>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {certifications.map((c, i) => (
              <Reveal key={c.id} delay={Math.min(i * 0.05, 0.2)}>
                <div className="surface flex h-full flex-col p-5">
                  <BadgeCheck size={18} className="text-teal-400" />
                  <h4 className="mt-3 font-display text-sm font-semibold leading-snug text-cream-50">
                    {c.title}
                  </h4>
                  <p className="mt-1 text-xs text-cream-200/60">{c.org}</p>
                  <p className="mt-2 text-xs leading-relaxed text-cream-200/70">
                    {c.description}
                  </p>
                  {c.link && (
                    <a
                      href={c.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`link-underline mt-3 text-xs ${
                        c.link.needsReview ? "text-saffron-400" : ""
                      }`}
                    >
                      {c.link.label}
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
