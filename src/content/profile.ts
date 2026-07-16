import type { LinkRef } from "./types";

export const profile = {
  name: "Akanksha Koshti",
  initials: "AK",
  // Rotating roles used by the animated hero.
  roles: [
    "Data Scientist",
    "ML / AI Engineer",
    "NLP & LLM Builder",
    "Open-Source Contributor",
  ],
  location: "Ames, Iowa · Iowa State University",
  tagline:
    "I build applied AI, NLP, and data systems — from open-source deep-learning tooling to research and product prototypes.",
  // Verified from the author's Medium profile.
  microBio: "Coding for impact — turning research into tools people can use.",
  photo: "/assets/img/profile.jpeg",
  about: [
    "I'm a data scientist and machine-learning engineer who likes taking ideas the whole way — from a rough problem to a tested, documented system someone else can rely on.",
    "My path started in mathematics and statistics (a BSc and an MSc in Statistics), then moved toward information systems and applied AI. Today I'm a graduate research assistant at the Iowa State University College of Veterinary Medicine, where I work on curriculum and competency mapping, and I recently completed Google Summer of Code 2025 as a developer with the R Project / mlverse, contributing vision datasets and deep-learning models to the {torchvision} package now on CRAN.",
    "Across those projects the thread is the same: translate research into maintainable code, design for the person on the other end, and pay attention to the details that make a tool trustworthy — tests, documentation, edge cases, and clear communication.",
  ],
  // Résumé: no PDF is currently in the repository. Set this to the file you want
  // served (e.g. "/assets/Akanksha-Koshti-Resume.pdf") and drop the file in /public.
  resume: {
    href: "https://www.linkedin.com/in/koshtiakanksha/",
    needsReview: true,
  } as LinkRef,
};
