import type { Project } from "./types";

// Featured projects. Descriptions are written from the actual repositories,
// READMEs, pull requests, and (where available) live deployments — not from the
// previous site's copy.
export const projects: Project[] = [
  {
    id: "torchvision-r",
    name: "torchvision for R (Google Summer of Code 2025)",
    tagline: "Bringing PyTorch's vision toolkit to the R deep-learning ecosystem",
    summary:
      "GSoC 2025 work adding computer-vision datasets and model architectures to mlverse/torchvision, shipped in {torchvision} 0.7.0 on CRAN.",
    problem:
      "R users doing deep learning had far fewer ready-to-use vision datasets and pretrained models than the Python ecosystem. The goal was to close that gap inside the {torch} ecosystem with clean, consistent, production-ready components.",
    approach:
      "Implemented datasets (FashionMNIST, MS COCO detection & captions, Places365, and five RF100 benchmark datasets) and model families (EfficientNet B0–B7, EfficientNetV2 S/M/L, FCN-ResNet50/101, DeepLabV3-ResNet50/101, and MaxViT) by reading the original papers and matching architectures layer by layer. Ported pretrained weights from PyTorch, added S3 classes so datasets work directly with visualization helpers, and standardized output naming and documentation across the package.",
    results:
      "12 pull requests merged into mlverse/torchvision through maintainer review, released as part of {torchvision} 0.7.0 on CRAN, with tests (testthat) and Roxygen docs so R users can build end-to-end vision pipelines.",
    tech: ["R", "{torch}", "EfficientNet", "DeepLabV3", "MaxViT", "MS COCO", "testthat", "Roxygen"],
    tags: ["Open source", "Deep learning", "Computer vision"],
    links: [
      { label: "Merged PRs", href: "https://github.com/mlverse/torchvision/pulls?q=is%3Apr+author%3Akoshtiakanksha+is%3Amerged" },
      { label: "torchvision on CRAN", href: "https://cran.r-project.org/package=torchvision" },
      { label: "My fork", href: "https://github.com/koshtiakanksha/torchvision" },
      { label: "GSoC page", href: "https://summerofcode.withgoogle.com/programs/2025/projects/GVZWEuNf" },
      { label: "Write-up", href: "https://medium.com/@koshtiakanksha12/gsoc-2025-final-reflections-and-contributions-to-the-r-project-e1b4e319e4ee" },
    ],
    image: "/assets/img/gsoc.png",
    accent: "sky",
    featured: true,
    year: "2025",
    roles: ["ml-ai-engineer", "data-scientist", "nlp-llm-engineer"],
  },
  {
    id: "vet-curriculum-mapping",
    name: "Veterinary Curriculum Competency Mapping",
    tagline: "Turning a DVM curriculum into a searchable competency map",
    summary:
      "An interactive tool that maps veterinary courses to the program's 15 competency objectives, so faculty can see coverage and gaps at a glance.",
    problem:
      "Mapping every course in a professional (DVM) program to a competency framework by hand is slow and hard to keep current — making it difficult to see which objectives are well covered and which are thin.",
    approach:
      "Built a Streamlit dashboard over a structured course dataset that lets users filter by term and course type, then renders course-to-competency alignment as heatmaps and treemap-style summaries. Course text is processed to support consistent, repeatable mapping rather than manual tagging.",
    results:
      "A working prototype that makes competency coverage legible and explorable for program staff, supporting curriculum review and accreditation work.",
    tech: ["Python", "Streamlit", "pandas", "matplotlib", "seaborn", "NLP"],
    tags: ["Analytics", "EdTech", "NLP"],
    links: [
      { label: "Prototype repo", href: "https://github.com/koshtiakanksha/mapitdummy" },
    ],
    accent: "teal",
    featured: true,
    year: "2025",
    roles: ["data-analytics", "data-scientist", "tech-consulting", "nlp-llm-engineer"],
  },
  {
    id: "clickpath-ai",
    name: "ClickPath AI",
    tagline: "Live, click-by-click AI guidance for any task on any website",
    summary:
      "Describe a task (or paste an SOP) and ClickPath walks you through it step by step, highlighting exactly what to click on the page in front of you.",
    problem:
      "Software walkthroughs go stale the moment a UI changes, and generic docs can't point at the actual button on your screen. People need guidance grounded in the live page.",
    approach:
      "A FastAPI backend uses Claude to structure a task into ordered, verifiable steps; a Chrome extension highlights the matching element on the page using the same accessibility signals screen readers rely on (ARIA roles, labels, visible text) — so no site-specific code is needed. Steps that can be checked automatically advance themselves; anything risky (submitting forms, deleting data, purchases) requires a manual click by design. It's bring-your-own-key, so no server-side API costs.",
    results:
      "An experimental beta spanning a backend, a Chrome extension, and a workflow builder, with an explicit privacy model and safety guardrails for irreversible actions.",
    tech: ["FastAPI", "Chrome Extension", "Anthropic Claude", "JavaScript", "ARIA / a11y"],
    tags: ["LLM app", "Agents", "Accessibility"],
    links: [
      { label: "GitHub", href: "https://github.com/koshtiakanksha/clickpath.ai" },
    ],
    accent: "violet",
    featured: true,
    year: "2026",
    roles: ["ai-product-engineer", "nlp-llm-engineer", "ml-ai-engineer"],
  },
  {
    id: "nudge",
    name: "Nudge — Explainable Financial Early-Warning System",
    tagline: "Forecasts where your spending lands, and explains why",
    summary:
      "A full-stack app that forecasts month-end spending, flags habit changes before they become problems, explains the risk, and recommends one concrete action.",
    problem:
      "Most budgeting tools tell you what already happened. The harder, more useful question is forward-looking: where is this month heading, what changed, and what should I do about it?",
    approach:
      "A FastAPI + Next.js monorepo pairing Prophet forecasting and Isolation Forest anomaly detection with an Anthropic Claude layer for categorization and a grounded chat interface. Transactions are stored in a TimescaleDB hypertable; Celery + Redis handle background jobs. Every external integration (Plaid, Claude, Supabase, SendGrid) has a realistic mock fallback, so the whole app runs locally with zero API keys and switches to live services as you add credentials.",
    results:
      "A deployable, CI-tested system (backend tests, frontend build, Docker images) that runs end-to-end out of the box in mock mode — forecasts, anomaly alerts, budgets, and chat included.",
    tech: ["FastAPI", "Next.js", "Prophet", "Isolation Forest", "TimescaleDB", "Celery", "Redis", "Claude", "Docker"],
    tags: ["Forecasting", "LLM app", "Full-stack"],
    links: [
      { label: "GitHub", href: "https://github.com/koshtiakanksha/nudge" },
    ],
    accent: "saffron",
    featured: true,
    year: "2026",
    roles: ["ml-ai-engineer", "ai-product-engineer", "data-scientist", "nlp-llm-engineer"],
  },
  {
    id: "fire-gap-tracker",
    name: "FIRE Gap Tracker",
    tagline: "A financial-independence simulation dashboard, not a calculator",
    summary:
      "Turns a handful of inputs into a FIRE roadmap with inflation-adjusted targets and conservative / base / optimistic timelines shown as a range, not a false-precision single number.",
    problem:
      "FIRE plans usually live in a stale spreadsheet and a vague sense of being 'on track.' A single retirement-age number also implies more certainty than the assumptions actually support.",
    approach:
      "A single-page React + TypeScript dashboard that recalculates instantly as assumptions change. Expenses (and the FIRE number) compound with inflation month over month across the full projection, and every timeline is computed three times — expected return minus 2 points, exactly, and plus 2 points — plotted together against an inflating target line.",
    results:
      "A live, responsive decision-support tool that shows both today's-dollars and future-dollars targets and an honest FIRE-age range instead of one misleading figure.",
    tech: ["TypeScript", "React", "Vite", "Data visualization"],
    tags: ["Product", "Analytics", "Finance"],
    links: [
      { label: "Live demo", href: "https://fire-gap-tracker.vercel.app/" },
      { label: "GitHub", href: "https://github.com/koshtiakanksha/FIRE-gap-tracker" },
    ],
    image: "/assets/img/fire_tracker.png",
    accent: "saffron",
    featured: true,
    year: "2026",
    roles: ["data-analytics", "ai-product-engineer", "data-scientist"],
  },
  {
    id: "accessible-ai",
    name: "Accessible AI",
    tagline: "A real-time bridge between speech, text, and sign language",
    summary:
      "An inclusive communication tool that converts between speech, text, and sign language to support people with speech or hearing disabilities.",
    problem:
      "Communication tools rarely span speech, text, and sign together in one place — leaving gaps for people who rely on more than one modality.",
    approach:
      "A Streamlit app combining speech-to-text (SpeechRecognition / Whisper), text-to-speech (gTTS), text-to-sign rendering, and webcam-based sign-gesture recognition using MediaPipe and OpenCV.",
    results:
      "A working demo that won the Creative Vision Award at Iowa State's Applied AI Challenge and advanced as a Regnier Venture Creation Challenge finalist (top 12 of 80 teams across 8 universities).",
    tech: ["Python", "Streamlit", "Whisper", "MediaPipe", "OpenCV", "gTTS"],
    tags: ["Applied AI", "Accessibility", "Computer vision"],
    links: [
      { label: "GitHub", href: "https://github.com/koshtiakanksha/Accessible_AI" },
      { label: "Live demo", href: "https://accessibleai-rsmecrot2tjcargzxvf2td.streamlit.app/" },
    ],
    image: "/assets/img/accessible_ai_home.png",
    accent: "rose",
    featured: true,
    year: "2025",
    roles: ["ml-ai-engineer", "ai-product-engineer", "nlp-llm-engineer"],
  },
  {
    id: "qtl-nlp",
    name: "NLP for QTL Genetic Research",
    tagline: "Mining genetics literature and classifying papers for curation",
    summary:
      "NLP over QTL research papers: phrase mining and word-relationship modeling, plus a classifier that flags papers relevant for QTLdb curation.",
    problem:
      "Curating quantitative-trait-locus (QTL) literature by hand doesn't scale — you need to surface the meaningful terminology and quickly separate relevant papers from noise.",
    approach:
      "Built a text pipeline (tokenization, stop-word removal, n-gram phrase extraction up to six-grams, word clouds, and a Word2Vec model) and compared extracted phrases against a trait dictionary. For classification, combined a TF-IDF + Logistic Regression baseline with a fine-tuned BERT model into a soft-voting ensemble, using class weights and threshold optimization to handle imbalance.",
    results:
      "Found that bigrams and trigrams captured most of the useful phrase signal (diminishing returns beyond trigrams), and produced an ensemble classifier for relevance prediction with per-model evaluation.",
    tech: ["Python", "BERT", "Word2Vec", "TF-IDF", "scikit-learn", "NLP"],
    tags: ["NLP", "Research", "Text classification"],
    links: [
      { label: "GitHub", href: "https://github.com/koshtiakanksha/text_analysis_for_qtl_research" },
    ],
    image: "/assets/img/qtl_graph.png",
    accent: "teal",
    featured: true,
    year: "2025",
    roles: ["nlp-llm-engineer", "data-scientist", "ml-ai-engineer"],
  },

  // ---- Selected additional work (compact cards) ----
  {
    id: "demandsync",
    name: "DemandSync",
    tagline: "Demand forecasting and inventory optimization service",
    summary:
      "A FastAPI + React application for sales-demand forecasting and inventory optimization, with auth and a forecast/inventory UI.",
    problem:
      "Small operations need forecasts and reorder guidance without standing up a heavy analytics stack.",
    approach:
      "FastAPI backend with forecasting and inventory services, SQL persistence, and a React (Vite + TypeScript) frontend with dedicated forecast and inventory-optimizer pages.",
    results: "A working full-stack prototype covering forecasting and inventory workflows end to end.",
    tech: ["FastAPI", "React", "TypeScript", "Forecasting", "SQL"],
    tags: ["Forecasting", "Full-stack"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/demandsync" }],
    accent: "sky",
    featured: false,
    year: "2025",
    roles: ["data-scientist", "ai-product-engineer", "data-analytics"],
  },
  {
    id: "portfolio-roast",
    name: "Portfolio Roast",
    tagline: "A witty, LLM-powered portfolio risk assessment",
    summary:
      "A Streamlit app that scores an investment portfolio's risk and generates a candid, humorous critique with Claude.",
    problem:
      "Risk is abstract; a memorable read gets people to actually notice concentration and hidden bets.",
    approach:
      "A rules-based risk engine scores concentration, diversification, crypto/cash exposure, and sector dominance (0–100), then Claude turns the score into a summary, red flags, hidden bets, and a safer direction.",
    results: "A deployable Streamlit app demonstrating pragmatic LLM product design (for entertainment, not financial advice).",
    tech: ["Python", "Streamlit", "Anthropic Claude"],
    tags: ["LLM app", "Finance"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/portfolio_roast" }],
    accent: "violet",
    featured: false,
    year: "2026",
    roles: ["ai-product-engineer", "nlp-llm-engineer"],
  },
  {
    id: "emergency-app",
    name: "Emergency Management App (Prototype)",
    tagline: "Real-time response coordination and dispatch",
    summary:
      "A prototype backend for coordinating emergency response with live geospatial tracking and incident logging.",
    problem: "Responders need incidents logged and the nearest available help dispatched quickly.",
    approach:
      "An asynchronous FastAPI backend with PostgreSQL for incident logging and retrieval, Folium for live geospatial tracking, plus role-based access control and rate limiting.",
    results: "A prototype demonstrating async APIs, geospatial tracking, and access-control patterns.",
    tech: ["FastAPI", "PostgreSQL", "Folium", "RBAC"],
    tags: ["Backend", "Geospatial"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/emergency_app_prototype" }],
    accent: "rose",
    featured: false,
    year: "2025",
    roles: ["ai-product-engineer", "tech-consulting"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const additionalProjects = projects.filter((p) => !p.featured);
export const projectMap = Object.fromEntries(projects.map((p) => [p.id, p]));
