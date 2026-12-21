// All site copy lives here. Edit this file to change what the site says.
//
// PHOTOS: every photo slot already points at a file in /public/photos (e.g. "photos/workshop-1.jpg").
// Just add a .jpg with that exact name. Until the file exists, the slot shows a placeholder.
// Edit a caption here to change the text under a photo.

export type Photo = { src: string | null; caption: string };
export type Link = { label: string; href: string };

export const me = {
  name: "Akanksha Koshti",
  first: "Akanksha",
  email: "akanksha.v.koshti@gmail.com",
  location: "Ames, Iowa",
  timeZone: "America/Chicago",
  line: "I build AI tools people actually use, and I'm at my best when there's no clear direction yet.",
  status: "Open to new-grad roles in AI, ML & data · May 2027",
};

export const resumeRequestHref =
  `mailto:${me.email}?subject=${encodeURIComponent("Resume request")}&body=${encodeURIComponent("Hi Akanksha,\n\nCould you send me your resume? I'm reaching out about:\n\n")}`;

export const socials: Link[] = [
  { label: "GitHub", href: "https://github.com/koshtiakanksha" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/koshtiakanksha/" },
  { label: "Medium", href: "https://medium.com/@koshtiakanksha12" },
];

export const heroPhoto: Photo = { src: "photos/me.jpg", caption: "behind the camera" };
// The "hats" switcher in the hero.
export const hats = [
  { id: "engineer", label: "engineer", icon: "⌘", text: "I shipped computer-vision datasets and models to R's {torchvision} through Google Summer of Code. They're live on CRAN." },
  { id: "researcher", label: "researcher", icon: "∑", text: "I'm building MAPIT, an NLP tool that maps a whole vet-school curriculum to the competencies students need." },
  { id: "mba", label: "MBA", icon: "$", text: "I lead go-to-market for Fluxient, a hardware-security startup out of Iowa State." },
];

/* ---------------- Experience ---------------- */

export type Experience = {
  id: string;
  role: string;
  org: string;
  when: string;
  kind: "research" | "open source" | "teaching" | "startup" | "consulting";
  story: string;
  highlights: string[];
  demo?: "mapit" | "torchvision";
  links: Link[];
  photos: Photo[];
  color: string;
};

export const experience: Experience[] = [
  {
    id: "mapit",
    role: "Graduate Research Assistant",
    org: "Iowa State · College of Veterinary Medicine",
    when: "Nov 2025 – now",
    kind: "research",
    story:
      "USDA-funded project. Nobody could easily see which lecture teaches which competency, so I'm building MAPIT: an NLP pipeline and web tool that maps hundreds of lecture transcripts to the skills vet students need.",
    highlights: [
      "Compared rule-based, embedding and LLM methods against faculty-made mappings",
      "Moved the dashboard to a FastAPI backend so it loads fast for faculty and students",
      "Planned the rollout testing: internal testers, then expert reviewers, then faculty and students",
    ],
    demo: "mapit",
    links: [{ label: "ISU Vet Med", href: "https://vetmed.iastate.edu/" }],
    photos: [
      { src: "photos/mapit-1.jpg", caption: "presenting MAPIT" },
      { src: "photos/mapit-2.jpg", caption: "the MAPIT dashboard" },
    ],
    color: "#c8102e",
  },
  {
    id: "gsoc",
    role: "Google Summer of Code Developer",
    org: "The R Project / mlverse",
    when: "May – Aug 2025",
    kind: "open source",
    story:
      "R users couldn't use many modern vision models without leaving R. I ported model families block by block so PyTorch's pretrained weights load in R, and added dataset loaders like COCO and Places365.",
    highlights: [
      "12+ merged pull requests, shipped in {torchvision} v0.7.0 on CRAN",
      "EfficientNet, MaxViT, Faster R-CNN, FCN and DeepLabV3 models",
    ],
    demo: "torchvision",
    links: [
      { label: "Merged PRs", href: "https://github.com/mlverse/torchvision/pulls?q=is%3Apr+author%3Akoshtiakanksha+is%3Amerged" },
      { label: "CRAN", href: "https://cran.r-project.org/package=torchvision" },
      { label: "GSoC blog series", href: "https://medium.com/@koshtiakanksha12/gsoc-2025-final-reflections-and-contributions-to-the-r-project-e1b4e319e4ee" },
    ],
    photos: [{ src: "photos/gsoc-1.jpg", caption: "GSoC summer" }],
    color: "#1f9d6b",
  },
  {
    id: "ta",
    role: "Graduate Teaching Assistant",
    org: "Iowa State · Ivy College of Business",
    when: "Aug 2025 – now",
    kind: "teaching",
    story:
      "I TA four information systems courses and run their hands-on labs. My favorite part is designing agentic AI labs with my professor, where business students with no coding background build a working AI agent in one sitting.",
    highlights: [
      "Built CatalogGuard, a no-code lab in Dify where students build a team of AI agents that read supplier PDFs, check product photos, and approve, hold or reject each listing, with a human making the final call",
      "Turned it into a 45-minute Business AI Learning Hub workshop for Ivy College grad students and ran it live in two sessions",
      "Grade, give feedback and help students use tech to solve real business problems in MIS 5010, 3200, 3100 and 4350",
    ],
    links: [],
    photos: [
      { src: "photos/workshop-2.jpg", caption: "Learning Hub workshop" },
      { src: "photos/workshop-3.jpg", caption: "lab in action" },
    ],
    color: "#5b6cff",
  },
  {
    id: "fluxient",
    role: "Business Lead",
    org: "Fluxient · hardware security startup",
    when: "May 2026 – now",
    kind: "startup",
    story:
      "Fluxient is an Iowa State startup building a magnetic, non-RFID access card that can't be cloned, closing a security gap in the badges most buildings use today. I own the go-to-market side: who buys it, why, and how we reach them.",
    highlights: [
      "Ran customer discovery with 25+ people across security, facilities and defense, and turned it into priority markets and buyer personas",
      "Focused outreach on healthcare, data centers and government across the Midwest",
      "Built the outreach playbook, templates and a CRM-style tracker the team runs on",
      "Sized the market and set positioning and pricing",
    ],
    links: [],
    photos: [{ src: "photos/fluxient-1.jpg", caption: "Fluxient" }],
    color: "#d39b2a",
  },
  {
    id: "actors",
    role: "MBA Nonprofit Consultant",
    org: "Ames Community Theater",
    when: "Spring 2025",
    kind: "consulting",
    story:
      "ACTORS has put on almost 300 shows in Ames since 1956, all powered by volunteers. But volunteer sign-ups were typed in by hand, tracked in a spreadsheet, and every shift was filled by picking people one by one. Our four-person MBA team rebuilt it so everything runs in one place.",
    highlights: [
      "Replaced manual sign-ups, spreadsheet tracking and hand-picked shifts with one connected Google Workspace setup",
      "Wrote a handover guide so the theater could run and update the system on their own",
      "The theater adopted it, and our team placed 2nd in the MBA nonprofit consulting showcase",
    ],
    links: [{ label: "ACTORS, Inc.", href: "https://www.actorsinc.org/" }],
    photos: [{ src: "photos/actors-1.jpg", caption: "our team at the showcase" }],
    color: "#8a5cf6",
  },
];

/* ---------------- Projects ---------------- */

export type Project = {
  id: "nudge" | "clickpath" | "fire";
  name: string;
  year: string;
  oneLiner: string;
  story: string;
  tags: string[];
  links: Link[];
  color: string;
};

export const projects: Project[] = [
  {
    id: "nudge",
    name: "Nudge",
    year: "2026",
    oneLiner: "A money app that warns you before you overspend, not after.",
    story:
      "Forecasts month-end spend with Prophet, flags habit changes with an Isolation Forest, and uses Claude to explain the risk and suggest one action. Runs fully on mock data with zero API keys.",
    tags: ["FastAPI", "Next.js", "Prophet", "Claude"],
    links: [
      { label: "Live demo", href: "https://nudge-three-eta.vercel.app/" },
      { label: "Code", href: "https://github.com/koshtiakanksha/nudge" },
    ],
    color: "#ff6b3d",
  },
  {
    id: "clickpath",
    name: "ClickPath AI",
    year: "2026",
    oneLiner: "Click-by-click guidance for any task, on any website.",
    story:
      "A Chrome extension that turns a sentence or a whole SOP into on-page steps and highlights exactly what to click. It finds elements the way screen readers do, so it works on sites it has never seen.",
    tags: ["Chrome extension", "Claude", "FastAPI", "a11y"],
    links: [
      { label: "Watch demo", href: "https://www.youtube.com/watch?v=nLYo4Ano56o" },
      { label: "Code", href: "https://github.com/koshtiakanksha/clickpath.ai" },
    ],
    color: "#5b6cff",
  },
  {
    id: "fire",
    name: "FIRE Gap Tracker",
    year: "2026",
    oneLiner: "How far are you from financial independence? An honest range, not one fake number.",
    story:
      "Eight inputs become a full roadmap: inflation-adjusted targets, return ranges, a Monte Carlo view and 'what moves the needle' what-ifs. Every number is computed live and tested with Vitest.",
    tags: ["React", "TypeScript", "Recharts", "Vitest"],
    links: [
      { label: "Live demo", href: "https://fire-gap-tracker.vercel.app/" },
      { label: "Code", href: "https://github.com/koshtiakanksha/FIRE-gap-tracker" },
    ],
    color: "#d39b2a",
  },
];

export const alsoBuilt: Link[] = [
  { label: "Accessible AI · speech ↔ text ↔ sign language", href: "https://github.com/koshtiakanksha/Accessible_AI" },
  { label: "QTL paper classifier · BERT + TF-IDF ensemble", href: "https://github.com/koshtiakanksha/text_analysis_for_qtl_research" },
  { label: "Portfolio Roast · an AI that roasts your stocks", href: "https://github.com/koshtiakanksha/portfolio_roast" },
  { label: "Anime faces · DCGAN", href: "https://github.com/koshtiakanksha/anime-dcgan" },
];

/* ---------------- Awards ---------------- */

export type Award = { title: string; org: string; year: string; story: string; photo: Photo; photos?: Photo[]; link?: Link };

export const awards: Award[] = [
  {
    title: "MBA Ethics Award",
    org: "Iowa State · Ivy MBA",
    year: "2026",
    story: "Recognized in the MBA program for ethics.",
    photo: { src: "photos/award-ethics.jpg", caption: "MBA Ethics Award" },
  },
  {
    title: "1st place, 22nd Ivy MBA Internal Case Competition",
    org: "Iowa State · Ivy College of Business",
    year: "",
    story: "Took first place with teammates Eli Troshynski, Lauren Beyer and Jack Newton.",
    photo: { src: "photos/award-internal-case.jpg", caption: "Internal Case Competition, 1st place" },
  },
  {
    title: "1st place, Supply Chain Case Competition",
    org: "Iowa State · Executive Analysis & Presentation",
    year: "2025",
    story: "Won the internal supply chain case competition that caps the course.",
    photo: { src: "photos/award-supply-chain.jpg", caption: "winning team" },
  },
  {
    title: "2nd place, MBA Nonprofit Consulting Showcase",
    org: "Ivy College of Business × Ames Community Theater",
    year: "2025",
    story: "For our plan to automate the theater's volunteer management.",
    photo: { src: "photos/award-nonprofit.jpg", caption: "showcase day" },
  },
  {
    title: "Google Summer of Code, selected developer",
    org: "Google · The R Project",
    year: "2025",
    story: "Selected to extend R's {torchvision} under mentors Toby Dylan Hocking and Christophe Regouby.",
    photo: { src: "photos/award-gsoc.jpg", caption: "GSoC 2025" },
    link: { label: "Announcement", href: "https://www.linkedin.com/posts/koshtiakanksha_gsoc-opensource-rstats-activity-7332633691535441923-sAp-" },
  },
  {
    title: "Represented Iowa State at TCU & Carlson",
    org: "Graduate case competitions",
    year: "2025 – 26",
    story: "TCU Graduate Supply Chain Case Competition (Operation Smile) and a 24-hour case scrimmage at Minnesota's Carlson School (Saudia).",
    photo: { src: null, caption: "case comp team" },
    photos: [
      { src: "photos/award-tcu.jpg", caption: "TCU Graduate Supply Chain Case Competition" },
      { src: "photos/award-carlson.jpg", caption: "Carlson 24-hour Case Scrimmage" },
    ],
  },
];

/* ---------------- Certifications ---------------- */

export type Cert = { title: string; issuer: string; year: string; href: string | null };

export const certifications: Cert[] = [
  { title: "Bloomberg Market Concepts", issuer: "Bloomberg for Education", year: "2026", href: "https://portal.bloombergforeducation.com/certificates/paPXE5agjc9vsFNtZSkV1SCr" },
  { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic", year: "2026", href: "https://verify.skilljar.com/c/edovihnipqov" },
  { title: "Claude 101", issuer: "Anthropic", year: "2026", href: "https://verify.skilljar.com/c/ywimn54u2nsw" },
  { title: "Fine-Tuning for LLMs: Beginner to Advanced", issuer: "LinkedIn Learning", year: "2025", href: "https://www.linkedin.com/learning/certificates/93564668c8ed32686242609cc7848b6ddb96c7d0d557689f121ab0e8ddf5819a" },
  { title: "Hands-On Analytics Engineering Project", issuer: "LinkedIn Learning", year: "2025", href: "https://www.linkedin.com/learning/certificates/7fc4426977a4b5ba3489c54bbdd9934b9ffa996ad30ab641e6bc927b5bbdd47f" },
  { title: "Hands-On PyTorch Machine Learning", issuer: "LinkedIn Learning", year: "2024", href: "https://www.linkedin.com/learning/certificates/56a19c51321668814399286279aa574a030824aa9fd3146aac4750606b8d9aab" },
  { title: "Supervised Machine Learning: Regression and Classification", issuer: "Stanford · DeepLearning.AI", year: "2023", href: "https://coursera.org/share/e52ba97c3b7496a7173346bc3a628f1c" },
];

/* ---------------- About ---------------- */

export const aboutText = [
  "I started in statistics, fell into machine learning, and then got curious about the business side, so now I'm doing an MS in Information Systems and an MBA at the same time.",
  "The work I like best is messy at the start: no spec, no clear owner, just a problem. I like figuring out the shape of it, building the thing, and then making sure someone actually uses it.",
  "I speak English, Hindi, and Marathi.",
];

export const education = [
  { what: "MS Information Systems + MBA (Finance)", where: "Iowa State University", when: "Aug 2024 – May 2027" },
  { what: "MS Statistics", where: "Savitribai Phule Pune University", when: "2022 – 2024" },
  { what: "BS Statistics", where: "Shivaji University, Kolhapur", when: "2019 – 2022" },
];

// Photos for the draggable "off the clock" board.
export const lifePhotos: Photo[] = [
  { src: "photos/life-1.jpg", caption: "somewhere I traveled" },
  { src: "photos/life-2.jpg", caption: "with friends" },
  { src: "photos/life-3.jpg", caption: "a hobby" },
  { src: "photos/life-4.jpg", caption: "a favorite moment" },
];

/* ---------------- Kind words (testimonials) ---------------- */

export type Quote = { quote: string | null; name: string; role: string; context: string; photo: string | null; link?: string };

export const quotes: Quote[] = [
  {
    quote: "Your contribution to the project was massive, with highly reflected code proposals. The merged pull-request diversity and quantity speaks by itself.",
    name: "Christophe Regouby",
    role: "GSoC 2025 mentor · mlverse / R Project",
    context: "Final evaluation, Google Summer of Code 2025",
    photo: null,
  },
  {
    quote: "Akanksha has an active willingness to progress in code quality and in the project quality overall. She is an attentive listener to remarks.",
    name: "Toby Dylan Hocking",
    role: "GSoC 2025 mentor · R Project",
    context: "Midterm evaluation, Google Summer of Code 2025",
    photo: null,
  },
  {
    quote: "Her efforts showed not only technical skill, but also a willingness to engage with unfamiliar problems and contribute meaningful solutions. She approaches her work with focus and discipline.",
    name: "Dr. Rui Chen",
    role: "Associate Professor, Information Systems · Iowa State",
    context: "From a letter of recommendation",
    photo: null,
  },
  {
    quote: "Akanksha brings energy into every room. She's full of ideas, stays positive through the longest nights before a deadline, and keeps the whole team motivated and engaged until the very end.",
    name: "Himanshi Mendiratta",
    role: "Case competition teammate · Ivy MBA",
    context: "",
    photo: null,
  },
];