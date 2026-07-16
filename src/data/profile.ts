import type { SocialLink } from "./types";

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
  tagline:
    "I build machine learning systems that ship — from open-source computer-vision tooling used through CRAN to LLM pipelines for real research and products.",
  // Grounded in her LinkedIn "About" and verified work.
  summary:
    "I'm a dual-degree MSIS + MBA candidate at Iowa State University working across machine learning, data engineering, and applied AI. Through Google Summer of Code 2025 I contributed production computer-vision datasets and model architectures to the R {torchvision} package (mlverse), now shipped on CRAN. I currently build NLP and LLM pipelines for a USDA-funded veterinary curriculum-mapping project, and I design end-to-end AI products — forecasting, anomaly detection, and accessibility tools — that turn complex data into clear, usable decisions.",
  availability: "Open to Data Science / Machine Learning internships & new-grad roles",
  resume: {
    label: "Résumé (PDF)",
    href: "/Akanksha_Koshti_Resume.pdf",
    // Set to true once a real resume PDF is placed in /public.
    available: false,
  },
} as const;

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
