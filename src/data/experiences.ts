import type { Experience } from "./types";

/**
 * Experience is grounded in verified sources: Akanksha's LinkedIn profile,
 * merged pull requests on mlverse/torchvision, the {torchvision} CRAN release,
 * her Medium write-ups, and the Ivy College of Business MBA program record.
 * Descriptions here focus on role, organization, responsibilities,
 * collaboration, and impact (project systems live in projects.ts).
 */
export const experiences: Experience[] = [
  {
    id: "isu-vetmed",
    role: "Graduate Research Assistant",
    organization: "Iowa State University — College of Veterinary Medicine",
    org_short: "Iowa State University",
    location: "Ames, Iowa",
    start: "Nov 2025",
    end: "Present",
    kind: "primary",
    summary:
      "Applied-NLP researcher on a USDA-funded effort to build an AI-driven curriculum-mapping system for veterinary medical education, working with veterinary educators to make a large teaching curriculum searchable and comparable.",
    highlights: [
      "Develop NLP and LLM pipelines that analyze veterinary lecture transcripts to map what is taught across the curriculum.",
      "Design automated text-summarization and semantic-similarity scoring workflows on Azure-based AI services.",
      "Collaborate with faculty and researchers in the College of Veterinary Medicine to translate curriculum-mapping needs into reproducible data pipelines.",
    ],
    skills: ["NLP", "LLMs", "Text Summarization", "Semantic Similarity", "Azure AI", "Python"],
    focus: ["nlp-llm-engineer", "data-scientist", "ml-ai-engineer"],
    verification: "verified",
  },
  {
    id: "gsoc-2025",
    role: "Google Summer of Code 2025 Developer",
    organization: "The R Project for Statistical Computing / mlverse",
    org_short: "GSoC · R Project / mlverse",
    location: "Remote",
    start: "May 2025",
    end: "Aug 2025",
    kind: "primary",
    summary:
      "Selected GSoC 2025 developer with the R Project, working within the mlverse team to close the gap between Python and R for deep learning by extending the {torchvision} package. Mentored by Toby Dylan Hocking and Christophe Regouby.",
    highlights: [
      "Contributed native dataset loaders (Fashion-MNIST, MS COCO detection & captions, Places365, RF100 domains) and model families (EfficientNet, MaxViT, Faster R-CNN, FCN, DeepLabV3) to R {torchvision}.",
      "Aligned pretrained PyTorch weights to R by matching state-dict keys and validating tensor shapes, and hosted converted weights for seamless loading.",
      "Focused on consistent APIs, GPU-friendly paths, tests, and documentation; iterated through open code review with maintainers across 12+ merged pull requests.",
      "Contributions shipped in {torchvision} v0.7.0, released on CRAN.",
    ],
    skills: ["R", "PyTorch", "Computer Vision", "Open Source", "Deep Learning", "Testing", "Documentation"],
    links: [
      { label: "Merged PRs", href: "https://github.com/mlverse/torchvision/pulls?q=is%3Apr+author%3Akoshtiakanksha+is%3Amerged" },
      { label: "{torchvision} on CRAN", href: "https://cran.r-project.org/package=torchvision" },
      { label: "GSoC recap (Medium)", href: "https://medium.com/@koshtiakanksha12/gsoc-2025-final-reflections-and-contributions-to-the-r-project-e1b4e319e4ee" },
    ],
    focus: ["ml-ai-engineer", "ai-product-swe", "data-scientist"],
    verification: "verified",
  },
  {
    id: "isu-ta",
    role: "Graduate Teaching Assistant",
    organization: "Iowa State University — Ivy College of Business",
    org_short: "Iowa State University",
    location: "Ames, Iowa",
    start: "Aug 2025",
    end: "Present",
    kind: "teaching",
    summary:
      "Teaching assistant for management information systems courses, supporting instruction, grading, and student feedback across graduate and undergraduate sections.",
    highlights: [
      "Support instruction for MIS 5010 (graduate) and assist MIS 3200 and MIS 4350.",
      "Provide detailed, consistent feedback on assignments connecting theory to practical application.",
    ],
    skills: ["Teaching", "MIS", "Communication", "Mentoring"],
    focus: ["data-analytics", "tech-consulting"],
    verification: "verified",
  },
  {
    id: "fluxient",
    role: "Business Lead",
    organization: "Fluxient",
    org_short: "Fluxient (ISU venture)",
    location: "Ames, Iowa",
    start: "May 2026",
    end: "Present",
    kind: "consulting",
    summary:
      "Business lead for Fluxient, an Iowa State University venture developing a magnetic, non-RFID access-control credential designed to eliminate card-cloning vulnerabilities. Own go-to-market strategy for a hardware-security startup.",
    highlights: [
      "Lead go-to-market strategy: market sizing, competitive positioning, pricing, and channel-partner approach.",
      "Synthesized customer-discovery interviews across 7+ stakeholders in security, facilities, and defense-adjacent industries to define priority verticals and buyer personas.",
      "Built outreach infrastructure — stakeholder communication templates, a discovery-call playbook, and a CRM-style tracking system.",
      "Drive partner and customer outreach across the Midwest, targeting healthcare, data-center, and government verticals.",
    ],
    skills: ["Go-to-Market", "Customer Discovery", "Market Analysis", "Stakeholder Management", "Hardware Security"],
    focus: ["tech-consulting", "data-analytics"],
    verification: "verified",
  },
  {
    id: "actors",
    role: "MBA Consulting Project Lead",
    organization: "Ames Community Theater (ACTORS, Inc.)",
    org_short: "ACTORS, Inc.",
    location: "Ames, Iowa",
    start: "Spring 2025",
    end: "2025",
    kind: "consulting",
    summary:
      "Nonprofit service-learning consulting engagement through the Ivy College of Business MBA program, partnering with Ames Community Theater to automate and improve their volunteer-management system. Team placed 2nd overall.",
    highlights: [
      "Partnered with a four-person MBA team to diagnose an operational bottleneck in volunteer management for a long-running community theater.",
      "Delivered recommendations to automate and streamline volunteer coordination, presented to faculty and organization judges.",
      "Recognized with 2nd place overall in the MBA nonprofit consulting showcase.",
    ],
    skills: ["Consulting", "Process Automation", "Stakeholder Communication", "Presentation"],
    links: [
      { label: "ACTORS, Inc.", href: "https://www.actorsinc.org/" },
    ],
    focus: ["tech-consulting", "data-analytics"],
    verification: "verified",
    reviewNote:
      "Verified via ISU Ivy College of Business posts and teammate posts (2nd place, volunteer-management automation). Confirm exact title/dates you'd like shown.",
  },
];
