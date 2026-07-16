import type { Article } from "./types";

/**
 * Medium articles use verified permalinks from the author's Medium profile.
 * LinkedIn entries are curated, verified post links (no runtime scraping).
 */
export const articles: Article[] = [
  {
    id: "gsoc-final",
    title: "GSoC 2025: Final Reflections and Contributions to the R Project",
    subtitle: "The full story of a summer spent extending torchvision for R.",
    date: "Aug 2025",
    href: "https://medium.com/@koshtiakanksha12/gsoc-2025-final-reflections-and-contributions-to-the-r-project-e1b4e319e4ee",
    kind: "medium",
    tags: ["GSoC", "R", "Open Source", "Computer Vision"],
  },
  {
    id: "gsoc-rf100",
    title: "From Proposal to Production — Part 9: RF100 in R",
    subtitle: "Diverse real-world datasets for vision research.",
    date: "Aug 2025",
    href: "https://medium.com/@koshtiakanksha12/from-proposal-to-production-my-gsoc-journey-with-torchvision-r-d4301a825e15",
    kind: "medium",
    tags: ["torchvision", "Datasets", "R"],
  },
  {
    id: "gsoc-efficientnet",
    title: "From Proposal to Production — Part 6: Building EfficientNet in R",
    subtitle: "Challenges, weight conversions, and confidence.",
    date: "Jul 2025",
    href: "https://medium.com/@koshtiakanksha12/from-proposal-to-production-my-gsoc-journey-with-torchvision-r-36e4ac031794",
    kind: "medium",
    tags: ["EfficientNet", "Deep Learning", "R"],
  },
  {
    id: "gsoc-coco",
    title: "From Proposal to Production — Part 4: Adding COCO to torchvision R",
    subtitle: "Parsing, structuring, and debugging a complex dataset.",
    date: "Jul 2025",
    href: "https://medium.com/@koshtiakanksha12/from-proposal-to-production-my-gsoc-journey-with-torchvision-r-e9dbb3fdd98e",
    kind: "medium",
    tags: ["MS COCO", "Datasets", "R"],
  },
  {
    id: "dataviz",
    title: "Why Data Visualization Matters More Than Ever",
    subtitle: "Reflections after Hans Rosling's TED Talk, Tableau, and Python.",
    date: "Apr 2025",
    href: "https://medium.com/@koshtiakanksha12/why-data-visualization-matters-more-than-ever-096fb7b7831d",
    kind: "medium",
    tags: ["Data Visualization", "Tableau", "Python"],
  },
];

export const linkedInPosts: Article[] = [
  {
    id: "li-cran",
    title: "{torchvision} v0.7.0 is on CRAN",
    subtitle: "The datasets and models I contributed, now released to R users.",
    date: "Jul 2025",
    href: "https://www.linkedin.com/posts/koshtiakanksha_contributions-to-torchvision-v070-cran-activity-7353148753769381888-fo6Q",
    kind: "linkedin",
    tags: ["CRAN", "Open Source", "GSoC"],
  },
  {
    id: "li-gsoc-recap",
    title: "Completed Google Summer of Code 2025 with mlverse",
    subtitle: "A summer of shipping code and closing the R/Python gap.",
    date: "Sep 2025",
    href: "https://www.linkedin.com/posts/koshtiakanksha_over-the-summer-i-completed-google-summer-activity-7371689538550837248-t56r",
    kind: "linkedin",
    tags: ["GSoC", "Computer Vision"],
  },
  {
    id: "li-gsoc-selected",
    title: "Selected for Google Summer of Code 2025",
    subtitle: "Joining the R Project to bring vision capabilities into R.",
    date: "May 2025",
    href: "https://www.linkedin.com/posts/koshtiakanksha_gsoc-opensource-rstats-activity-7332633691535441923-sAp-",
    kind: "linkedin",
    tags: ["GSoC", "R", "Open Source"],
  },
  {
    id: "li-carlson",
    title: "24-hour case scrimmage at the Carlson School of Management",
    subtitle: "A three-phase strategy for Saudia under time pressure.",
    date: "Feb 2026",
    href: "https://www.linkedin.com/posts/koshtiakanksha_last-week-i-participated-in-a-24-hour-case-activity-7426700665252614145-rRhG",
    kind: "linkedin",
    tags: ["Case Competition", "Strategy"],
  },
];
