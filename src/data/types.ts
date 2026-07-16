export type Verification = "verified" | "needs-review";

export interface LinkRef {
  label: string;
  href: string;
  /** Optional note shown on hover / for maintainers. */
  note?: string;
}

export type ExperienceKind = "primary" | "consulting" | "teaching";

export interface Experience {
  id: string;
  role: string;
  organization: string;
  org_short?: string;
  location?: string;
  start: string;
  end: string;
  kind: ExperienceKind;
  summary: string;
  highlights: string[];
  skills: string[];
  links?: LinkRef[];
  /** Tags used by the recruiter personalization engine. */
  focus: RoleId[];
  verification: Verification;
  reviewNote?: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  year: string;
  status: "Live" | "Active" | "Research" | "Prototype" | "Shipped";
  category: string;
  /** Short description of the problem being solved. */
  problem: string;
  /** What was actually built / implemented. */
  build: string;
  /** Notable technical decisions or results. */
  detail: string;
  stack: string[];
  links: LinkRef[];
  /** Which recruiter focuses this project is most relevant to. */
  focus: RoleId[];
  featured: boolean;
  /** Accent used for the generated visual preview. */
  accent: "indigo" | "teal" | "amber" | "rose" | "violet" | "emerald";
  /** Optional local screenshot path (real screenshot when available). */
  image?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
  focus: RoleId[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location?: string;
  period: string;
  score?: string;
  detail?: string;
}

export interface Achievement {
  id: string;
  title: string;
  org: string;
  year: string;
  detail: string;
  link?: LinkRef;
  focus: RoleId[];
  verification: Verification;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  link?: LinkRef;
}

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  href: string;
  kind: "medium" | "linkedin";
  tags: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: string;
}

export type RoleId =
  | "data-scientist"
  | "ml-ai-engineer"
  | "nlp-llm-engineer"
  | "ai-product-swe"
  | "data-analytics"
  | "tech-consulting";

export interface RoleView {
  id: RoleId;
  label: string;
  short: string;
  blurb: string;
  /** Ordered list of section ids to prioritize for this role. */
  sectionOrder: string[];
  /** Tagline shown in the hero when this role is active. */
  heroLine: string;
}

export type VisitorMode = "recruiter" | "collaborator" | "everything" | null;
