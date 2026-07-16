import type { Project } from "./types";

/**
 * Projects are written from what is actually implemented in each repository
 * (source, READMEs, architecture, deployment) — not from the old portfolio.
 * Beginner/tutorial-style repositories are intentionally excluded.
 */
export const projects: Project[] = [
  {
    id: "nudge",
    name: "Nudge",
    tagline: "Explainable financial early-warning system",
    year: "2026",
    status: "Active",
    category: "Full-stack AI · ML",
    accent: "indigo",
    problem:
      "People notice budget problems only after they've happened. Nudge forecasts where spending will land by month-end, catches habit changes early, explains the risk, and recommends one concrete action — then tracks whether it helped.",
    build:
      "A full-stack monorepo: a FastAPI + Celery backend and a Next.js 14 (App Router) frontend. Spend forecasting uses Prophet; anomaly detection uses a scikit-learn Isolation Forest; Claude powers categorization, budget reasoning, anomaly explanations, and a grounded chat over all three.",
    detail:
      "Every external dependency (Plaid, Claude, Supabase, SendGrid) is wrapped in a service that falls back to deterministic mock data when no key is set, so the whole app runs with zero credentials via docker-compose and switches to live per-integration. Transactions are stored in a PostgreSQL/TimescaleDB hypertable; CI tests the backend and builds the frontend and Docker images.",
    stack: ["FastAPI", "Next.js 14", "TypeScript", "Prophet", "scikit-learn", "Claude", "PostgreSQL/TimescaleDB", "Celery", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/nudge" }],
    focus: ["ai-product-swe", "ml-ai-engineer", "data-scientist"],
    featured: true,
  },
  {
    id: "clickpath-ai",
    name: "ClickPath AI",
    tagline: "Live, click-by-click guidance for any task on any website",
    year: "2026",
    status: "Prototype",
    category: "Applied AI · Browser",
    accent: "teal",
    problem:
      "Following a how-to for an unfamiliar tool means constantly switching between instructions and the actual screen. ClickPath turns a sentence or a full SOP into on-page, step-by-step guidance that highlights exactly what to click.",
    build:
      "Three parts: a FastAPI backend that plans workflows with Claude, a Chrome extension that renders the guided walkthrough and highlights elements on the live page, and a web Workflow Builder for editing a plan before running it.",
    detail:
      "Element grounding relies on the same accessibility signals screen readers use — ARIA labels, roles, and visible text — so the same logic generalizes across completely different sites with no per-site code. Auto-verifiable steps advance themselves; risky actions (purchases, deletions, permission changes) require a manual click by design. It's bring-your-own-key, so public deployment can't run up charges on someone else's account.",
    stack: ["FastAPI", "Chrome Extension", "Claude", "JavaScript", "ARIA / a11y"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/clickpath.ai" }],
    focus: ["ai-product-swe", "nlp-llm-engineer", "ml-ai-engineer"],
    featured: true,
  },
  {
    id: "torchvision-r",
    name: "torchvision for R",
    tagline: "Computer-vision datasets & models for the R deep-learning stack",
    year: "2025",
    status: "Shipped",
    category: "Open Source · Computer Vision",
    accent: "violet",
    problem:
      "R users lacked native access to many of the datasets and model architectures that Python's torchvision makes routine, forcing them out of their stack for modern vision work.",
    build:
      "As a GSoC 2025 developer with mlverse, contributed dataset loaders (Fashion-MNIST, MS COCO detection & captions, Places365, RF100 domains) and model families (EfficientNet B0–B7 / V2, MaxViT, Faster R-CNN, FCN ResNet-50/101, DeepLabV3) to the R {torchvision} package.",
    detail:
      "Ported architectures block-by-block, matching layer naming, dropout positions, and channel dimensions so PyTorch pretrained weights load correctly in R after state-dict key matching and shape validation. Emphasis on consistent APIs, GPU-friendly paths, tests, and documentation. Delivered across 12+ merged PRs and shipped in {torchvision} v0.7.0 on CRAN.",
    stack: ["R", "torch", "PyTorch", "Computer Vision", "CRAN"],
    links: [
      { label: "Merged PRs", href: "https://github.com/mlverse/torchvision/pulls?q=is%3Apr+author%3Akoshtiakanksha+is%3Amerged" },
      { label: "CRAN", href: "https://cran.r-project.org/package=torchvision" },
      { label: "Write-up", href: "https://medium.com/@koshtiakanksha12/from-proposal-to-production-my-gsoc-journey-with-torchvision-r-d4301a825e15" },
    ],
    focus: ["ml-ai-engineer", "data-scientist", "ai-product-swe"],
    featured: true,
  },
  {
    id: "curriculum-mapping",
    name: "Veterinary Curriculum Mapping",
    tagline: "NLP + LLM pipelines to map a teaching curriculum",
    year: "2025–26",
    status: "Research",
    category: "NLP / LLM · Research",
    accent: "emerald",
    problem:
      "A veterinary medical curriculum spans hundreds of hours of lectures, making it hard to see what is taught where, find overlaps and gaps, and compare content against accreditation competencies.",
    build:
      "As a graduate research assistant (USDA-funded, ISU College of Veterinary Medicine), builds NLP and LLM pipelines that ingest lecture transcripts and produce structured, searchable maps of curriculum content.",
    detail:
      "Automated workflows for text summarization and semantic-similarity scoring, built on Azure-based AI services, let faculty compare and align content across the curriculum. Developed in collaboration with veterinary educators.",
    stack: ["Python", "NLP", "LLMs", "Text Summarization", "Semantic Similarity", "Azure AI"],
    links: [
      { label: "ISU College of Veterinary Medicine", href: "https://vetmed.iastate.edu/" },
    ],
    focus: ["nlp-llm-engineer", "data-scientist", "ml-ai-engineer"],
    featured: true,
  },
  {
    id: "qtl-nlp",
    name: "Text Analysis for QTL Research",
    tagline: "NLP + ensemble classifier for scientific-paper curation",
    year: "2025",
    status: "Research",
    category: "NLP · ML",
    accent: "amber",
    problem:
      "Curating QTL (quantitative trait loci) literature for a research database means manually screening papers for relevance and extracting the terminology that matters.",
    build:
      "Two-part pipeline: (1) text mining over QTL papers — tokenization, stopword removal, n-gram phrase extraction (bi- to six-grams), word clouds, a Word2Vec model, and matching against a trait dictionary; (2) a relevance classifier that ensembles TF-IDF + Logistic Regression with a fine-tuned BERT model.",
    detail:
      "Handles class imbalance with class weights during BERT fine-tuning, tunes the decision threshold for best validation F1, and combines the two models with soft-voting to produce final predictions for a Kaggle-style curation task.",
    stack: ["Python", "BERT", "TF-IDF", "Logistic Regression", "Word2Vec", "scikit-learn"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/text_analysis_for_qtl_research" }],
    focus: ["nlp-llm-engineer", "data-scientist", "ml-ai-engineer"],
    featured: true,
    image: "/projects/qtl-graph.png",
  },
  {
    id: "fire-gap-tracker",
    name: "FIRE Gap Tracker",
    tagline: "Financial-independence simulation dashboard",
    year: "2026",
    status: "Live",
    category: "Data Viz · Product",
    accent: "rose",
    problem:
      "People pursuing financial independence keep their plan scattered across a mental estimate and a stale spreadsheet, with no honest sense of the timeline or its uncertainty.",
    build:
      "A single-page dashboard that turns eight inputs into a FIRE roadmap: inflation-adjusted expenses and target, conservative/base/optimistic return paths, a multi-line portfolio-growth chart, FIRE-age range cards, and live 'what moves the needle' scenario comparisons.",
    detail:
      "Every number is computed live from user inputs — no hardcoding. Inflation compounds monthly over the full projection; timelines are shown as a range instead of one falsely precise number. Scenarios autosave to localStorage and export/import as validated JSON. Calculation, validation, and storage-migration logic are covered by Vitest.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Recharts", "Vitest"],
    links: [
      { label: "Live demo", href: "https://fire-gap-tracker.vercel.app/" },
      { label: "GitHub", href: "https://github.com/koshtiakanksha/FIRE-gap-tracker" },
    ],
    focus: ["ai-product-swe", "data-analytics", "data-scientist"],
    featured: true,
  },
  {
    id: "accessible-ai",
    name: "Accessible AI",
    tagline: "Bridging speech, text, and sign language",
    year: "2025",
    status: "Live",
    category: "Applied AI · Accessibility",
    accent: "teal",
    problem:
      "Communication tools rarely bridge speech, text, and sign language together, leaving gaps for people with different communication needs.",
    build:
      "A Streamlit app with four AI-powered modes: speech-to-text (SpeechRecognition / Whisper), text-to-speech (gTTS), text-to-sign-language rendering, and webcam-based sign-language recognition using MediaPipe and OpenCV.",
    detail:
      "Designed for inclusive, real-time interaction. Model calls were refactored to direct API calls for hosting compatibility; the deployed demo runs on Streamlit Community Cloud (some webcam features run best locally).",
    stack: ["Python", "Streamlit", "Whisper", "gTTS", "MediaPipe", "OpenCV"],
    links: [
      { label: "Live demo", href: "https://accessibleai-rsmecrot2tjcargzxvf2td.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/koshtiakanksha/Accessible_AI" },
    ],
    focus: ["ml-ai-engineer", "ai-product-swe", "nlp-llm-engineer"],
    featured: true,
    image: "/projects/accessible-ai.png",
  },
  {
    id: "emergency-app",
    name: "Emergency Management App",
    tagline: "Real-time crisis-response coordination",
    year: "2025",
    status: "Live",
    category: "Full-stack · Geospatial",
    accent: "amber",
    problem:
      "Coordinating first responders during an incident requires knowing where events are, who is available nearby, and getting alerts out quickly.",
    build:
      "A prototype crisis-response system with a Streamlit frontend and FastAPI backend: real-time incident logging, proximity-based responder assignment, and geolocation via the OpenStreetMap API, visualized with Folium and Plotly.",
    detail:
      "Converts ZIP codes / live locations into coordinates for response coordination, with an interactive dashboard for incidents and response status.",
    stack: ["Python", "Streamlit", "FastAPI", "Folium", "Plotly", "OpenStreetMap"],
    links: [
      { label: "Live demo", href: "https://emergency-management-prototype.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/koshtiakanksha/emergency_app_prototype" },
    ],
    focus: ["ai-product-swe", "data-analytics"],
    featured: false,
  },
  {
    id: "portfolio-roast",
    name: "Portfolio Roast",
    tagline: "AI-powered portfolio risk assessment (with a sense of humor)",
    year: "2026",
    status: "Prototype",
    category: "Applied AI",
    accent: "rose",
    problem:
      "Concentration and hidden risk in an investment portfolio are easy to miss and boring to read about.",
    build:
      "A Streamlit app that scores a portfolio 0–100 with a transparent rule-based risk engine (concentration, diversification, crypto/cash exposure, sector dominance), then uses Claude to generate a witty, specific risk write-up.",
    detail:
      "Separates deterministic scoring (risk_engine.py) from LLM generation (llm.py) so the score is explainable and the narrative is flavorful. For entertainment, not financial advice.",
    stack: ["Python", "Streamlit", "Claude"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/portfolio_roast" }],
    focus: ["ai-product-swe", "data-scientist"],
    featured: false,
  },
  {
    id: "anime-dcgan",
    name: "Anime Face Generation (DCGAN)",
    tagline: "Deep convolutional GAN for image synthesis",
    year: "2024",
    status: "Research",
    category: "Deep Learning",
    accent: "violet",
    problem:
      "Generating novel, realistic anime-style faces is a classic test of generative-model training stability.",
    build:
      "A Deep Convolutional GAN trained on thousands of anime images, with preprocessing for uniformity and Leaky ReLU / ReLU activations to balance the discriminator and generator.",
    detail:
      "Visualized generated samples each epoch to monitor progression and refine the architecture toward stable, higher-fidelity output.",
    stack: ["Python", "PyTorch", "GANs", "Deep Learning"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/anime-dcgan" }],
    focus: ["ml-ai-engineer", "data-scientist"],
    featured: false,
  },
  {
    id: "facial-recognition",
    name: "Facial Expression Recognition",
    tagline: "CNN emotion classification on FER2013",
    year: "2025",
    status: "Research",
    category: "Computer Vision",
    accent: "indigo",
    problem:
      "Classifying facial expressions into emotion categories is a well-known, noisy computer-vision benchmark.",
    build:
      "A CNN trained on the FER2013 dataset to classify seven emotions, with resizing, normalization, and grayscale preprocessing.",
    detail:
      "Evaluated with precision, recall, F1, and a confusion matrix; analyzed misclassifications and training curves to study overfitting and data-balance improvements.",
    stack: ["Python", "TensorFlow/Keras", "CNN", "Computer Vision"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/facial_recognition" }],
    focus: ["ml-ai-engineer", "data-scientist"],
    featured: false,
  },
];
