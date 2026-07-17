import { useState } from "react";
import { Quote, ArrowUpRight } from "lucide-react";
import { testimonials } from "../data/testimonials";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { asset } from "../lib/asset";
import type { Testimonial } from "../data/types";

export function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section className="section" id="testimonials">
      <div className="container">
        <SectionHeader
          eyebrow="Kind Words"
          title="What people I've worked with say"
          lead="Lines from mentors, professors, and teammates, drawn from letters of recommendation and things said along the way."
        />
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = t.author
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Reveal as="figure" delay={(index % 3) * 0.06} className="testimonial-card card card--hover">
      <Quote className="testimonial-quote-icon" size={26} aria-hidden />
      <blockquote className="testimonial-quote">{t.quote}</blockquote>
      <figcaption className="testimonial-author">
        <span className="testimonial-avatar" aria-hidden>
          {t.avatar && !imgFailed ? (
            <img src={asset(t.avatar)} alt="" loading="lazy" onError={() => setImgFailed(true)} />
          ) : (
            <span className="testimonial-initials">{initials}</span>
          )}
        </span>
        <span className="testimonial-meta">
          <span className="testimonial-name">{t.author}</span>
          <span className="testimonial-role">
            {t.role}
            {t.org ? ` · ${t.org}` : ""}
          </span>
          {t.link && (
            <a
              href={t.link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="testimonial-link"
            >
              {t.link.label} <ArrowUpRight size={13} />
            </a>
          )}
        </span>
      </figcaption>
      {t.verification === "needs-review" && (
        <p className="review-note">⚑ Placeholder: swap in a real quote when you're ready.</p>
      )}
    </Reveal>
  );
}
