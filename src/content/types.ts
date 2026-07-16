// Shared content types. All site copy lives in the /content modules so that
// text, links, and structure stay separate from presentation.

export type RoleId =
  | "data-scientist"
  | "ml-ai-engineer"
  | "nlp-llm-engineer"
  | "ai-product-engineer"
  | "data-analytics"
  | "tech-consulting";

export type PersonaId = "recruiter" | "technical" | "everything";

export interface LinkRef {
  label: string;
  href: string;
  /** Marks a link that still needs the owner to verify/replace it. */
  needsReview?: boolean;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  /** Short blurb used on the card. */
  summary: string;
  /** Longer, structured detail shown when a card is expanded. */
  problem: string;
  approach: string;
  results: string;
  tech: string[];
  tags: string[];
  links: LinkRef[];
  /** Optional local screenshot path (served from /public). */
  image?: string;
  /** Accent used for the generative preview when no screenshot exists. */
  accent: "saffron" | "teal" | "violet" | "rose" | "sky";
  featured: boolean;
  year: string;
  /** Which recruiter roles this project is most relevant to. */
  roles: RoleId[];
}

export interface Experience {
  id: string;
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  location?: string;
  logo?: string;
  summary: string;
  highlights: string[];
  tech?: string[];
  links?: LinkRef[];
  needsReview?: boolean;
  reviewNote?: string;
  roles: RoleId[];
}

export interface SkillGroup {
  category: string;
  items: string[];
  roles: RoleId[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  detail?: string;
}

export interface Achievement {
  id: string;
  title: string;
  org: string;
  year: string;
  description: string;
  link?: LinkRef;
  kind: "award" | "milestone" | "certification";
}

export interface WritingItem {
  title: string;
  outlet: "Medium" | "LinkedIn";
  date: string;
  url: string;
  blurb: string;
}

export interface RoleView {
  id: RoleId;
  label: string;
  shortLabel: string;
  headline: string;
  /** Ordered list of project ids to surface first for this role. */
  priorityProjects: string[];
  /** Ordered list of skill categories to surface first. */
  prioritySkills: string[];
}
