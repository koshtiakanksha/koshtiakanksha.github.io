import { ExternalLink, PenLine, Linkedin } from "lucide-react";
import { linkedinHighlights } from "../content/writing";
import { social } from "../content/social";
import { useMediumFeed } from "../hooks/useMediumFeed";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./motion";

export function Writing() {
  const { items, live } = useMediumFeed();

  return (
    <section id="writing" className="section-wrap scroll-mt-20 py-24">
      <SectionHeading
        eyebrow="Writing & posts"
        title="I write about what I build."
        description="Articles on Medium and curated highlights from LinkedIn. Medium updates automatically; LinkedIn posts are hand-picked."
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <PenLine size={16} className="text-saffron-500" />
            <h3 className="font-display text-lg font-semibold text-cream-50">
              Medium articles
            </h3>
            {live && (
              <span className="chip !text-[0.6rem] text-teal-400">live feed</span>
            )}
          </div>
          <div className="space-y-3">
            {items.map((a, i) => (
              <Reveal key={a.url} delay={Math.min(i * 0.05, 0.2)}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface group block p-5 transition-all hover:-translate-y-0.5 hover:border-saffron-500/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-base font-semibold leading-snug text-cream-50 group-hover:text-saffron-500">
                      {a.title}
                    </h4>
                    <span className="shrink-0 font-mono text-xs text-cream-200/50">
                      {a.date}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-cream-200/70">
                    {a.blurb}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
          <a
            href={social.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline mt-4 inline-flex text-sm"
          >
            All articles on Medium <ExternalLink size={13} />
          </a>
        </div>

        <div>
          <div className="mb-4 flex items-center gap-2">
            <Linkedin size={16} className="text-saffron-500" />
            <h3 className="font-display text-lg font-semibold text-cream-50">
              LinkedIn highlights
            </h3>
          </div>
          <div className="space-y-3">
            {linkedinHighlights.map((p, i) => (
              <Reveal key={p.url} delay={Math.min(i * 0.05, 0.2)}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface group block p-5 transition-all hover:-translate-y-0.5 hover:border-saffron-500/40"
                >
                  <h4 className="font-display text-base font-semibold leading-snug text-cream-50 group-hover:text-saffron-500">
                    {p.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-cream-200/70">
                    {p.blurb}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline mt-4 inline-flex text-sm"
          >
            More on LinkedIn <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
