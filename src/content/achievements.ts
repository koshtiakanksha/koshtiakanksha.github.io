import type { Achievement } from "./types";

export const achievements: Achievement[] = [
  {
    id: "creative-vision",
    title: "Creative Vision Award — Applied AI Challenge Winner",
    org: "Iowa State University",
    year: "2025",
    description:
      "Won the Applied AI Challenge for Accessible AI, a real-time speech / text / sign-language communication tool, under the guidance of Prof. Abram Anders.",
    link: {
      label: "Announcement",
      href: "https://www.linkedin.com/posts/koshtiakanksha_we-are-excited-to-share-that-our-team-has-activity-7303672991148630017-T1uj",
    },
    kind: "award",
  },
  {
    id: "rvcc-finalist",
    title: "Finalist — Regnier Venture Creation Challenge",
    org: "UMKC",
    year: "2025",
    description:
      "Selected as one of the top 12 teams out of 80 applicants from 8 universities to pitch Accessible AI to a panel of 20+ founders, professors, and industry judges.",
    link: {
      label: "Recap",
      href: "https://www.linkedin.com/posts/koshtiakanksha_accessibleai-accessibilityforall-rvcc2025-activity-7322342436402278400-w5xb",
    },
    kind: "award",
  },
  {
    id: "gsoc-selected",
    title: "Google Summer of Code 2025 — Selected Contributor",
    org: "The R Project / mlverse",
    year: "2025",
    description:
      "Selected for GSoC 2025 with the R Project; contributed 12 merged pull requests to mlverse/torchvision, released in {torchvision} 0.7.0 on CRAN.",
    link: {
      label: "Project",
      href: "https://summerofcode.withgoogle.com/programs/2025/projects/GVZWEuNf",
    },
    kind: "milestone",
  },
  {
    id: "ivy-bmc",
    title: "Ivy Business Model Canvas Competition — Presenter",
    org: "Iowa State University (Ivy College of Business)",
    year: "2025",
    description:
      "Presented Accessible AI's solution, market, and revenue strategy to a panel of business leaders in the Ivy 'Create Something' competition.",
    link: {
      label: "Recap",
      href: "https://www.linkedin.com/posts/koshtiakanksha_accessibleai-accessibilityforall-ivycollegeofbusinesss-activity-7319973465841631232-cHJ2",
    },
    kind: "award",
  },
];

export const certifications: Achievement[] = [
  {
    id: "cert-fine-tuning-llms",
    title: "Fine-Tuning for LLMs: from Beginner to Advanced",
    org: "LinkedIn Learning",
    year: "",
    description:
      "LLMs, fine-tuning, transfer learning, hyperparameter optimization, NLP, and transformer models.",
    link: {
      label: "Certificate",
      href: "https://www.linkedin.com/learning/certificates/93564668c8ed32686242609cc7848b6ddb96c7d0d557689f121ab0e8ddf5819a",
    },
    kind: "certification",
  },
  {
    id: "cert-pytorch",
    title: "Hands-On PyTorch Machine Learning",
    org: "LinkedIn Learning",
    year: "",
    description:
      "PyTorch, deep learning, neural networks, model optimization, and data preparation.",
    link: {
      label: "Certificate",
      href: "https://www.linkedin.com/learning/hands-on-pytorch-machine-learning/explore-the-capabilities-of-pytorch",
    },
    kind: "certification",
  },
  {
    id: "cert-supervised-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    org: "DeepLearning.AI & Stanford University (Coursera)",
    year: "",
    description:
      "Supervised learning, regression, classification, regularization, gradient descent, and model evaluation.",
    link: {
      label: "Certificate (link needs updating)",
      href: "https://www.coursera.org/account/accomplishments/verify",
      needsReview: true,
    },
    kind: "certification",
  },
];
