import type { Experience } from "./types";

/**
 * Experience is grounded in verified sources: Akanksha's LinkedIn profile,
 * merged pull requests on mlverse/torchvision, the {torchvision} CRAN release,
 * her Medium write-ups, and the Ivy College of Business MBA program record.
 * Copy is written to sound like a person, not a job posting.
 *
 * Each role can carry a small proof image (experience/<id>.jpg): a logo, an
 * event photo, or a screenshot. If the file isn't there yet the card simply
 * hides the image, so nothing looks broken. See PR notes for sizes.
 */
export const experiences: Experience[] = [
  {
    id: "isu-vetmed",
    role: "Graduate Research Assistant",
    organization: "Iowa State University, College of Veterinary Medicine",
    org_short: "Iowa State University",
    location: "Ames, Iowa",
    start: "Nov 2025",
    end: "Present",
    kind: "primary",
    summary:
      "I'm the applied-NLP researcher on a USDA-funded effort to make a huge veterinary teaching curriculum searchable and comparable. In plain terms: hundreds of hours of lectures, and my job is to help faculty actually see what's taught where.",
    highlights: [
      "Build NLP and LLM pipelines that read veterinary lecture transcripts and map what's taught across the whole curriculum.",
      "Design automated text-summarization and semantic-similarity workflows on Azure-based AI services.",
      "Work directly with faculty and researchers to turn fuzzy curriculum-mapping needs into reproducible data pipelines.",
    ],
    skills: ["NLP", "LLMs", "Text Summarization", "Semantic Similarity", "Azure AI", "Python"],
    focus: ["nlp-llm-engineer", "data-scientist", "ml-ai-engineer"],
    verification: "verified",
    image: "experience/isu-vetmed.jpg",
    imageAlt: "Iowa State University College of Veterinary Medicine",
    links: [
      { label: "ISU College of Veterinary Medicine", href: "https://vetmed.iastate.edu/" },
    ],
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
      "I spent the summer as a GSoC developer with the R Project, working inside the mlverse team to close the gap between Python and R for deep learning by extending the {torchvision} package. Mentored by Toby Dylan Hocking and Christophe Regouby, and yes, the work shipped to CRAN.",
    highlights: [
      "Added native dataset loaders (Fashion-MNIST, MS COCO detection and captions, Places365, RF100 domains) and model families (EfficientNet, MaxViT, Faster R-CNN, FCN, DeepLabV3) to R {torchvision}.",
      "Aligned pretrained PyTorch weights to R by matching state-dict keys and validating tensor shapes, then hosted the converted weights so they load seamlessly.",
      "Kept the focus on consistent APIs, GPU-friendly paths, tests, and docs, iterating through open code review across 12+ merged pull requests.",
      "Everything I contributed shipped in {torchvision} v0.7.0, released on CRAN.",
    ],
    skills: ["R", "PyTorch", "Computer Vision", "Open Source", "Deep Learning", "Testing", "Documentation"],
    links: [
      { label: "Merged PRs", href: "https://github.com/mlverse/torchvision/pulls?q=is%3Apr+author%3Akoshtiakanksha+is%3Amerged" },
      { label: "{torchvision} on CRAN", href: "https://cran.r-project.org/package=torchvision" },
      { label: "GSoC recap (Medium)", href: "https://medium.com/@koshtiakanksha12/gsoc-2025-final-reflections-and-contributions-to-the-r-project-e1b4e319e4ee" },
    ],
    focus: ["ml-ai-engineer", "ai-product-swe", "data-scientist"],
    verification: "verified",
    image: "experience/gsoc-2025.jpg",
    imageAlt: "Google Summer of Code 2025 with the R Project",
  },
  {
    id: "isu-ta",
    role: "Graduate Teaching Assistant",
    organization: "Iowa State University, Ivy College of Business",
    org_short: "Iowa State University",
    location: "Ames, Iowa",
    start: "Aug 2025",
    end: "Present",
    kind: "teaching",
    summary:
      "I'm a teaching assistant for management information systems courses, which mostly means helping students connect the theory to something they can actually use, and giving feedback I'd have wanted as a student.",
    highlights: [
      "Support instruction for MIS 5010 (graduate) and assist with MIS 3200 and MIS 4350.",
      "Give detailed, consistent feedback that ties concepts back to real, practical application.",
    ],
    skills: ["Teaching", "MIS", "Communication", "Mentoring"],
    focus: ["data-analytics", "tech-consulting"],
    verification: "verified",
    image: "experience/isu-ta.jpg",
    imageAlt: "Iowa State University Ivy College of Business",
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
      "I lead the business side of Fluxient, an Iowa State venture building a magnetic, non-RFID access credential designed to kill card-cloning attacks. I own how a hardware-security startup actually gets to market.",
    highlights: [
      "Own go-to-market strategy: market sizing, competitive positioning, pricing, and how we approach channel partners.",
      "Pulled together customer-discovery interviews across 7+ stakeholders in security, facilities, and defense-adjacent industries to define priority verticals and buyer personas.",
      "Built the outreach machinery: communication templates, a discovery-call playbook, and a CRM-style tracking system.",
      "Drive partner and customer outreach across the Midwest, targeting healthcare, data-center, and government buyers.",
    ],
    skills: ["Go-to-Market", "Customer Discovery", "Market Analysis", "Stakeholder Management", "Hardware Security"],
    focus: ["tech-consulting", "data-analytics"],
    verification: "verified",
    image: "experience/fluxient.jpg",
    imageAlt: "Fluxient venture",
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
      "A service-learning consulting engagement through the Ivy MBA program, where my team partnered with Ames Community Theater to fix and automate their volunteer-management system. We placed 2nd overall.",
    highlights: [
      "Teamed up with a four-person MBA group to diagnose an operational bottleneck in volunteer management for a long-running community theater.",
      "Delivered recommendations to automate and streamline volunteer coordination, presented to faculty and organization judges.",
      "Earned 2nd place overall in the MBA nonprofit consulting showcase.",
    ],
    skills: ["Consulting", "Process Automation", "Stakeholder Communication", "Presentation"],
    links: [
      { label: "ACTORS, Inc.", href: "https://www.actorsinc.org/" },
    ],
    focus: ["tech-consulting", "data-analytics"],
    verification: "verified",
    image: "experience/actors.jpg",
    imageAlt: "Ames Community Theater consulting project",
    reviewNote:
      "Verified via ISU Ivy College of Business posts and teammate posts (2nd place, volunteer-management automation). Confirm exact title and dates you'd like shown.",
  },
];
