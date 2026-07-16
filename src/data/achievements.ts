import type { Achievement } from "./types";

export const achievements: Achievement[] = [
  {
    id: "gsoc-selected",
    title: "Google Summer of Code 2025 — Developer, The R Project",
    org: "Google Summer of Code / mlverse",
    year: "2025",
    detail:
      "Selected to contribute to the R Project, extending {torchvision} with computer-vision datasets and models under mentors Toby Dylan Hocking and Christophe Regouby.",
    link: {
      label: "Announcement",
      href: "https://www.linkedin.com/posts/koshtiakanksha_gsoc-opensource-rstats-activity-7332633691535441923-sAp-",
    },
    focus: ["ml-ai-engineer", "data-scientist", "ai-product-swe"],
    verification: "verified",
  },
  {
    id: "cran-release",
    title: "Contributions shipped in {torchvision} v0.7.0 on CRAN",
    org: "CRAN / mlverse",
    year: "2025",
    detail:
      "Datasets (Fashion-MNIST, COCO detection & captions) and models (EfficientNet B0–B7, EfficientNetV2) contributed during GSoC released to the R community via CRAN.",
    link: {
      label: "CRAN release",
      href: "https://cran.r-project.org/package=torchvision",
    },
    focus: ["ml-ai-engineer", "ai-product-swe", "data-scientist"],
    verification: "verified",
  },
  {
    id: "supply-chain-1st",
    title: "1st Place — Internal Supply Chain Case Competition",
    org: "Iowa State University (Executive Analysis & Presentation)",
    year: "2025",
    detail:
      "Won first place with a three-person team in the internal supply-chain case competition capping the Executive Analysis & Presentation course.",
    focus: ["tech-consulting", "data-analytics"],
    verification: "verified",
  },
  {
    id: "actors-2nd",
    title: "2nd Place — MBA Nonprofit Consulting Showcase",
    org: "Ivy College of Business × Ames Community Theater",
    year: "2025",
    detail:
      "Placed second overall for a consulting engagement automating and improving a community theater's volunteer-management system.",
    focus: ["tech-consulting", "data-analytics"],
    verification: "verified",
  },
  {
    id: "case-competitions",
    title: "Graduate Case Competitions — TCU & Carlson (Minnesota)",
    org: "Iowa State University — Ivy MBA",
    year: "2025–26",
    detail:
      "Represented Iowa State in the TCU Graduate Supply Chain Case Competition (Operation Smile) and a 24-hour case scrimmage at the Carlson School of Management (Saudia).",
    focus: ["tech-consulting", "data-analytics"],
    verification: "verified",
  },
];
