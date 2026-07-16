import type { Experience } from "./types";

// Core professional experience. Framed around role, collaboration, and impact —
// technical build details live in the Projects section to avoid duplication.
export const experiences: Experience[] = [
  {
    id: "isu-cvm",
    role: "Graduate Research Assistant",
    org: "Iowa State University — College of Veterinary Medicine",
    orgUrl:
      "https://www.linkedin.com/company/iowa-state-university-college-of-veterinary-medicine",
    period: "2025 — Present",
    location: "Ames, Iowa",
    logo: "/assets/img/vetmed.jpeg",
    summary:
      "Research assistant on curriculum and competency mapping for the veterinary (DVM) program, building data tooling that helps faculty see how courses align to the program's competency framework.",
    highlights: [
      "Work with faculty and program stakeholders to map course content against the program's competency objectives, translating an accreditation-driven need into a concrete analytics tool.",
      "Prototype interactive dashboards that let staff filter by term and course type and read course-to-competency coverage through heatmaps and visual summaries.",
      "Apply text-processing and NLP techniques to course materials to support consistent, repeatable mapping instead of manual review.",
    ],
    tech: ["Python", "pandas", "NLP", "Streamlit", "Data visualization"],
    roles: ["data-scientist", "data-analytics", "nlp-llm-engineer", "tech-consulting"],
    reviewNote:
      "Some specifics from the previous site (e.g. USDA funding and specific Azure AI services) could not be independently verified, so they are described here in general terms. Please confirm the exact scope, funding, and tools you want stated.",
    needsReview: true,
  },
  {
    id: "gsoc-2025",
    role: "Google Summer of Code 2025 Developer",
    org: "The R Project / mlverse",
    orgUrl: "https://summerofcode.withgoogle.com/programs/2025/projects/GVZWEuNf",
    period: "May — Aug 2025",
    location: "Remote",
    logo: "/assets/img/gsoc.png",
    summary:
      "Selected contributor for the R Project, working within the mlverse community to bring PyTorch's computer-vision capabilities into R's {torch} ecosystem. Collaborated with maintainers through proposal, iterative review, and release.",
    highlights: [
      "Contributed 12 merged pull requests to mlverse/torchvision, working directly with project maintainers through design discussion and multi-round code review.",
      "Delivered image datasets and deep-learning model families with tests and CRAN-standard documentation, then supported the work through to release in {torchvision} 0.7.0 on CRAN.",
      "Documented the journey publicly in a blog series and final report to help future contributors onboard to open source.",
    ],
    tech: ["R", "{torch}", "Deep learning", "testthat", "Roxygen", "Open source"],
    links: [
      {
        label: "GSoC project page",
        href: "https://summerofcode.withgoogle.com/programs/2025/projects/GVZWEuNf",
      },
      { label: "Merged PRs on mlverse/torchvision", href: "https://github.com/mlverse/torchvision/pulls?q=is%3Apr+author%3Akoshtiakanksha+is%3Amerged" },
      {
        label: "Final report (Medium)",
        href: "https://medium.com/@koshtiakanksha12/gsoc-2025-final-reflections-and-contributions-to-the-r-project-e1b4e319e4ee",
      },
    ],
    roles: ["ml-ai-engineer", "data-scientist", "nlp-llm-engineer", "ai-product-engineer"],
  },
];
