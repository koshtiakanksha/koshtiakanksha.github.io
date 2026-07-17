import type { SocialLink, Trait } from "./types";

export const profile = {
  name: "Akanksha Koshti",
  shortName: "Akanksha",
  location: "Ames, Iowa, USA",
  email: "koshtiakanksha@gmail.com",
  // Headline roles used across the hero and metadata.
  roles: [
    "Machine Learning",
    "Computer Vision",
    "NLP / LLMs",
    "Data Science",
  ],
  // Warm, human, no em-dashes. This is the first thing visitors read.
  tagline:
    "I turn messy data and half-formed ideas into machine learning systems people can actually use. Some of it ships to open-source communities, some of it powers real research, and all of it starts with a question worth answering.",
  // Grounded in her LinkedIn "About" and verified work, rewritten to sound like a person.
  summary:
    "I'm Akanksha, a dual-degree MSIS and MBA candidate at Iowa State who lives at the intersection of machine learning, data, and the business decisions they're meant to support. I spent a summer with Google Summer of Code contributing computer-vision datasets and model architectures to the R community, I build NLP and LLM pipelines for a USDA-funded research project, and I design end-to-end AI products for fun and for keeps. My statistics background keeps me honest about uncertainty. My MBA side keeps me focused on why any of it matters.",
  availability: "Open to Data Science and Machine Learning internships & new-grad roles",
  /**
   * Specific, human "what I'm up to" facts for the hero. These replace vague
   * headline numbers with things that actually explain the profile at a glance.
   */
  currently: [
    { label: "Building", value: "Nudge & ClickPath AI" },
    { label: "Researching", value: "NLP for veterinary curriculum mapping at ISU" },
    { label: "Studying", value: "Dual MSIS + MBA at Iowa State" },
    { label: "Recently", value: "Shipped computer-vision code to R through GSoC" },
  ],
  /**
   * Hero portrait. Drop a real photo at public/me/portrait.jpg (see the
   * "Needs your images" note in the PR). Until then the hero shows a tasteful
   * initials monogram, so the site never looks broken.
   */
  portrait: {
    src: "me/portrait.jpg",
    alt: "Portrait of Akanksha Koshti",
    available: false,
  },
  resume: {
    label: "Résumé (PDF)",
    href: "/Akanksha_Koshti_Resume.pdf",
    // Set to true once a real resume PDF is placed in /public.
    available: false,
  },
} as const;

/**
 * Personality traits. These are PLACEHOLDERS drawn from common strengths-finder
 * themes so the section renders end-to-end. Replace `label` + `detail` with the
 * five real results from your personality test and flip `verified` to true.
 */
export const traits: Trait[] = [
  { label: "Strategic", detail: "I look for the fastest honest path from a problem to something that works." },
  { label: "Builder", detail: "I'd rather ship a rough thing and learn than polish a plan forever." },
  { label: "Curious", detail: "New dataset, new domain, new stack? That's my favorite kind of Monday." },
  { label: "Clear", detail: "If I can't explain the model to the person using it, I'm not done yet." },
  { label: "Relentless", detail: "Weight mismatches, flaky tests, edge cases. I keep going until it's right." },
];

/** Set to true once the five traits above are your real personality-test results. */
export const traitsVerified = false;

export const socials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@koshtiakanksha",
    href: "https://github.com/koshtiakanksha",
    icon: "github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/koshtiakanksha",
    href: "https://www.linkedin.com/in/koshtiakanksha/",
    icon: "linkedin",
  },
  {
    id: "medium",
    label: "Medium",
    handle: "@koshtiakanksha12",
    href: "https://medium.com/@koshtiakanksha12",
    icon: "pen",
  },
  {
    id: "twitter",
    label: "X / Twitter",
    handle: "@koshti_akanksha",
    href: "https://twitter.com/koshti_akanksha",
    icon: "twitter",
  },
  {
    id: "email",
    label: "Email",
    handle: "koshtiakanksha@gmail.com",
    href: "mailto:koshtiakanksha@gmail.com",
    icon: "mail",
  },
];
