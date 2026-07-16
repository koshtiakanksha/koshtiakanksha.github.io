import { ExternalLink, AlertCircle } from "lucide-react";
import type { Experience as Exp } from "../content/types";
import { experiences } from "../content/experiences";
import { consulting } from "../content/consulting";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./motion";

export function Experience() {
  return (
    <section id="experience" className="section-wrap scroll-mt-20 py-24">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've done the work."
        description="Roles focused on research, open source, and building tools with real users — described by responsibility, collaboration, and impact."
      />

      <div className="relative space-y-6">
        {/* timeline rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-saffron-500/60 via-white/10 to-transparent sm:left-[9px]"
        />
        {experiences.map((exp, i) => (
          <Reveal key={exp.id} delay={i * 0.05}>
            <ExperienceItem exp={exp} />
          </Reveal>
        ))}
      </div>

      {/* Consulting */}
      <div className="mt-16">
        <Reveal className="mb-6">
          <h3 className="font-display text-xl font-semibold text-cream-50">
            Consulting experience
          </h3>
          <p className="mt-2 text-sm text-cream-200/70">
            Independent consulting engagements.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {consulting.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 0.05}>
              <ConsultingCard exp={exp} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ exp }: { exp: Exp }) {
  return (
    <div className="relative pl-8 sm:pl-10">
      <span className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-saffron-500 bg-ink-950 sm:h-5 sm:w-5">
        <span className="h-1.5 w-1.5 rounded-full bg-saffron-500" />
      </span>
      <div className="surface p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            {exp.logo && (
              <img
                src={exp.logo}
                alt=""
                className="h-11 w-11 shrink-0 rounded-lg object-cover"
                loading="lazy"
              />
            )}
            <div>
              <h4 className="font-display text-lg font-semibold text-cream-50">
                {exp.role}
              </h4>
              <p className="text-sm text-saffron-500">
                {exp.orgUrl ? (
                  <a
                    href={exp.orgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {exp.org}
                  </a>
                ) : (
                  exp.org
                )}
              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-cream-200/50">{exp.period}</span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-cream-200/85">{exp.summary}</p>

        {exp.highlights.length > 0 && (
          <ul className="mt-3 space-y-2">
            {exp.highlights.map((h, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-cream-200/75">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500/70" />
                {h}
              </li>
            ))}
          </ul>
        )}

        {exp.tech && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {exp.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        )}

        {(exp.links?.length ?? 0) > 0 && (
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {exp.links!.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-sm"
              >
                {l.label}
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
        )}

        {exp.needsReview && exp.reviewNote && (
          <ReviewNote note={exp.reviewNote} />
        )}
      </div>
    </div>
  );
}

function ConsultingCard({ exp }: { exp: Exp }) {
  return (
    <div className="surface flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-display text-base font-semibold text-cream-50">
            {exp.org}
          </h4>
          <p className="text-sm text-saffron-500">{exp.role}</p>
        </div>
        {exp.period && (
          <span className="font-mono text-xs text-cream-200/50">{exp.period}</span>
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-cream-200/75">{exp.summary}</p>
      {exp.needsReview && exp.reviewNote && <ReviewNote note={exp.reviewNote} />}
    </div>
  );
}

function ReviewNote({ note }: { note: string }) {
  return (
    <div className="mt-4 flex gap-2 rounded-lg border border-saffron-500/25 bg-saffron-500/10 p-3">
      <AlertCircle size={15} className="mt-0.5 shrink-0 text-saffron-500" />
      <p className="text-xs leading-relaxed text-cream-200/80">
        <span className="font-semibold text-saffron-500">Needs your review: </span>
        {note}
      </p>
    </div>
  );
}
