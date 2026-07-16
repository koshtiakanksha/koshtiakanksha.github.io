import { useMemo } from "react";
import { skillGroups } from "../content/skills";
import { useView } from "../context/ViewContext";
import { orderSkillsByRole } from "../lib/ordering";
import { roleViewMap } from "../content/roles";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./motion";

export function Skills() {
  const { role } = useView();
  const ordered = useMemo(() => orderSkillsByRole(skillGroups, role), [role]);
  const topCategory = role ? roleViewMap[role]?.prioritySkills?.[0] : null;

  return (
    <section id="skills" className="scroll-mt-20 border-y border-white/5 bg-white/[0.015] py-24">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit built from real projects."
          description="Grouped by area, and drawn from the technologies that actually appear across my work — not a wish list."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ordered.map((g, i) => {
            const highlight = g.category === topCategory;
            return (
              <Reveal key={g.category} delay={Math.min(i * 0.05, 0.25)}>
                <div
                  className={`surface h-full p-5 ${
                    highlight ? "ring-1 ring-saffron-500/40" : ""
                  }`}
                >
                  <h3 className="font-display text-sm font-semibold text-saffron-500">
                    {g.category}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
