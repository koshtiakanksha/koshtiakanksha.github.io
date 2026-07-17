import { useMemo } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { EntryExperience } from "./components/EntryExperience";
import { PersonalizationBar } from "./components/PersonalizationBar";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ConsultingSection } from "./components/ConsultingSection";
import { SkillsSection } from "./components/SkillsSection";
import { EducationSection } from "./components/EducationSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { WritingSection } from "./components/WritingSection";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { usePersonalization } from "./context/PersonalizationContext";
import { roleViewMap } from "./data/roleViews";

const sectionComponents: Record<string, () => JSX.Element | null> = {
  experience: ExperienceSection,
  projects: ProjectsSection,
  skills: SkillsSection,
  achievements: AchievementsSection,
  testimonials: TestimonialsSection,
  writing: WritingSection,
  education: EducationSection,
};

// Experience leads by default, then the projects she's built.
const NATURAL_ORDER = [
  "experience",
  "projects",
  "skills",
  "achievements",
  "testimonials",
  "writing",
  "education",
] as const;

/**
 * Computes the order of the reorderable sections from a single content source.
 * Consulting always follows Experience; About + Contact stay anchored at the end.
 */
function useSectionOrder(): string[] {
  const { mode, role } = usePersonalization();

  return useMemo(() => {
    let order: string[];
    if (mode === "recruiter" && role && roleViewMap[role]) {
      const priority = roleViewMap[role].sectionOrder.filter((s) => s in sectionComponents);
      order = [...priority, ...NATURAL_ORDER.filter((s) => !priority.includes(s))];
    } else if (mode === "collaborator") {
      order = ["experience", "projects", "skills", "achievements", "testimonials", "writing", "education"];
    } else {
      order = [...NATURAL_ORDER];
    }
    return order;
  }, [mode, role]);
}

export function App() {
  const order = useSectionOrder();

  return (
    <>
      <a href="#experience" className="skip-link">Skip to content</a>
      <EntryExperience />
      <Nav />
      <main id="main">
        <Hero />
        {order.map((id) => {
          const Section = sectionComponents[id];
          const el = <Section key={id} />;
          // Keep consulting adjacent to experience regardless of ordering.
          if (id === "experience") {
            return (
              <div key="exp-group">
                {el}
                <ConsultingSection />
              </div>
            );
          }
          return el;
        })}
        <AboutSection />
        <ContactSection />
      </main>
      <PersonalizationBar />
    </>
  );
}
