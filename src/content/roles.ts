import type { RoleView } from "./types";

// Recruiter role lenses. Choosing one re-orders (never hides) projects and skills
// so the most relevant work surfaces first. Content stays single-sourced.
export const roleViews: RoleView[] = [
  {
    id: "data-scientist",
    label: "Data Scientist",
    shortLabel: "Data Science",
    headline:
      "Statistics-first data scientist — forecasting, modeling, and turning messy data into decisions.",
    priorityProjects: [
      "nudge",
      "fire-gap-tracker",
      "qtl-nlp",
      "demandsync",
      "torchvision-r",
    ],
    prioritySkills: [
      "Machine Learning & Deep Learning",
      "Data & Analytics",
      "NLP & LLMs",
      "Programming Languages",
    ],
  },
  {
    id: "ml-ai-engineer",
    label: "Machine Learning / Applied AI Engineer",
    shortLabel: "ML / AI Eng",
    headline:
      "Applied ML engineer — I implement models from the paper up and ship them as tested, reusable code.",
    priorityProjects: [
      "torchvision-r",
      "nudge",
      "accessible-ai",
      "qtl-nlp",
      "clickpath-ai",
    ],
    prioritySkills: [
      "Machine Learning & Deep Learning",
      "NLP & LLMs",
      "MLOps & Infrastructure",
      "Programming Languages",
    ],
  },
  {
    id: "nlp-llm-engineer",
    label: "NLP / LLM Engineer",
    shortLabel: "NLP / LLM",
    headline:
      "NLP & LLM engineer — text pipelines, transformer models, and grounded LLM applications.",
    priorityProjects: [
      "qtl-nlp",
      "clickpath-ai",
      "nudge",
      "vet-curriculum-mapping",
      "accessible-ai",
    ],
    prioritySkills: [
      "NLP & LLMs",
      "Machine Learning & Deep Learning",
      "Backend & APIs",
      "Programming Languages",
    ],
  },
  {
    id: "ai-product-engineer",
    label: "AI Product / Software Engineer",
    shortLabel: "AI Product",
    headline:
      "AI product engineer — full-stack apps where the AI is the feature, built to actually run.",
    priorityProjects: [
      "clickpath-ai",
      "nudge",
      "fire-gap-tracker",
      "accessible-ai",
      "demandsync",
    ],
    prioritySkills: [
      "Backend & APIs",
      "Frontend & Product",
      "NLP & LLMs",
      "MLOps & Infrastructure",
    ],
  },
  {
    id: "data-analytics",
    label: "Data / Business Analytics",
    shortLabel: "Analytics",
    headline:
      "Analytics that lands — clear metrics, honest ranges, and dashboards people trust and use.",
    priorityProjects: [
      "vet-curriculum-mapping",
      "fire-gap-tracker",
      "demandsync",
      "qtl-nlp",
      "nudge",
    ],
    prioritySkills: [
      "Data & Analytics",
      "Machine Learning & Deep Learning",
      "Programming Languages",
      "Frontend & Product",
    ],
  },
  {
    id: "tech-consulting",
    label: "Technology Consulting",
    shortLabel: "Consulting",
    headline:
      "Consulting mindset — scope the real problem, ship a working prototype, and communicate it to any audience.",
    priorityProjects: [
      "vet-curriculum-mapping",
      "clickpath-ai",
      "nudge",
      "accessible-ai",
      "fire-gap-tracker",
    ],
    prioritySkills: [
      "Data & Analytics",
      "Backend & APIs",
      "Frontend & Product",
      "Practices",
    ],
  },
];

export const roleViewMap = Object.fromEntries(
  roleViews.map((r) => [r.id, r]),
) as Record<RoleView["id"], RoleView>;
