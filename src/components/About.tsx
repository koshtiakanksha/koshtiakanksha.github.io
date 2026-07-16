import { profile } from "../content/profile";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./motion";

const stats = [
  { value: "12", label: "PRs merged to torchvision (GSoC)" },
  { value: "0.7.0", label: "torchvision release on CRAN" },
  { value: "3", label: "degrees across stats, IS & business" },
  { value: "2", label: "national pitch competitions" },
];

export function About() {
  return (
    <section id="about" className="section-wrap scroll-mt-20 py-24">
      <SectionHeading
        eyebrow="About"
        title="Statistics roots, engineering habits, product instincts."
      />
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-cream-200/85">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="surface p-5">
                <p className="font-display text-2xl font-bold text-saffron-500">
                  {s.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-cream-200/70">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
