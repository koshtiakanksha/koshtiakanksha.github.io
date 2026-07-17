import type { Project } from "./types";

/**
 * Projects describe things Akanksha designed and built end-to-end. Roles that
 * are really *jobs* (GSoC / torchvision, the USDA curriculum-mapping research)
 * live in experiences.ts instead, so this section stays about products.
 *
 * Each project points at an optional image (projects/<id>.jpg). If the file
 * isn't there yet, the card automatically falls back to a generated on-brand
 * visual, so nothing ever looks broken. See the PR notes for image sizes.
 */
export const projects: Project[] = [
  {
    id: "nudge",
    name: "Nudge",
    tagline: "A financial early-warning system that explains itself",
    year: "2026",
    status: "Active",
    category: "Full-stack AI · ML",
    accent: "indigo",
    problem:
      "Most people spot a budget problem only after it has already happened. Nudge forecasts where your spending will land by month-end, notices when a habit quietly shifts, tells you why it matters, and suggests one concrete thing to do about it. Then it checks whether that actually helped.",
    build:
      "It's a full-stack monorepo with a FastAPI and Celery backend and a Next.js 14 frontend. Prophet handles spend forecasting, a scikit-learn Isolation Forest catches anomalies, and Claude does the human parts: categorizing transactions, reasoning about budgets, explaining anomalies, and answering questions grounded in all three.",
    detail:
      "Every external dependency (Plaid, Claude, Supabase, SendGrid) is wrapped so it falls back to deterministic mock data when no key is set. That means the whole app runs with zero credentials via docker-compose and flips to live one integration at a time. Transactions live in a PostgreSQL and TimescaleDB hypertable, and CI tests the backend while building the frontend and Docker images.",
    stack: ["FastAPI", "Next.js 14", "TypeScript", "Prophet", "scikit-learn", "Claude", "PostgreSQL/TimescaleDB", "Celery", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/nudge" }],
    focus: ["ai-product-swe", "ml-ai-engineer", "data-scientist"],
    featured: true,
    image: "projects/nudge.jpg",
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
      "Following a how-to for an unfamiliar tool means bouncing back and forth between the instructions and the actual screen. ClickPath takes a single sentence, or a whole standard operating procedure, and turns it into on-page guidance that highlights exactly what to click next.",
    build:
      "Three moving parts: a FastAPI backend that plans workflows with Claude, a Chrome extension that renders the guided walkthrough and highlights elements on the live page, and a web Workflow Builder for editing a plan before you run it.",
    detail:
      "Element grounding leans on the same accessibility signals screen readers use (ARIA labels, roles, and visible text), so the same logic works across completely different sites with no per-site code. Steps that can verify themselves advance automatically, while risky actions like purchases, deletions, and permission changes always wait for a human click. It's bring-your-own-key by design, so a public demo can never run up a bill on someone else's account.",
    stack: ["FastAPI", "Chrome Extension", "Claude", "JavaScript", "ARIA / a11y"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/clickpath.ai" }],
    focus: ["ai-product-swe", "nlp-llm-engineer", "ml-ai-engineer"],
    featured: true,
    image: "projects/clickpath-ai.jpg",
  },
  {
    id: "qtl-nlp",
    name: "Text Analysis for QTL Research",
    tagline: "NLP plus an ensemble classifier for curating science papers",
    year: "2025",
    status: "Research",
    category: "NLP · ML",
    accent: "amber",
    problem:
      "Curating QTL (quantitative trait loci) literature for a research database means manually screening papers for relevance and pulling out the terminology that actually matters. It's slow, and it's exactly the kind of thing a model should help with.",
    build:
      "A two-part pipeline. First, text mining over QTL papers: tokenization, stopword removal, n-gram phrase extraction from bigrams up to six-grams, word clouds, a Word2Vec model, and matching against a trait dictionary. Second, a relevance classifier that ensembles TF-IDF with Logistic Regression alongside a fine-tuned BERT model.",
    detail:
      "It handles class imbalance with class weights during BERT fine-tuning, tunes the decision threshold for the best validation F1, and combines the two models with soft-voting to produce final predictions for a Kaggle-style curation task.",
    stack: ["Python", "BERT", "TF-IDF", "Logistic Regression", "Word2Vec", "scikit-learn"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/text_analysis_for_qtl_research" }],
    focus: ["nlp-llm-engineer", "data-scientist", "ml-ai-engineer"],
    featured: true,
    image: "projects/qtl-graph.png",
  },
  {
    id: "fire-gap-tracker",
    name: "FIRE Gap Tracker",
    tagline: "A financial-independence simulator that's honest about uncertainty",
    year: "2026",
    status: "Live",
    category: "Data Viz · Product",
    accent: "rose",
    problem:
      "People chasing financial independence tend to keep the plan scattered across a mental estimate and a spreadsheet they last touched months ago, with no real sense of the timeline or how uncertain it is.",
    build:
      "A single-page dashboard that turns eight inputs into a full FIRE roadmap: inflation-adjusted expenses and target, conservative, base, and optimistic return paths, a multi-line portfolio-growth chart, FIRE-age range cards, and live 'what moves the needle' scenario comparisons.",
    detail:
      "Every number is computed live from your inputs, with nothing hardcoded. Inflation compounds monthly across the full projection, and timelines show up as a range instead of one falsely precise number. Scenarios autosave to localStorage and export or import as validated JSON, and the calculation, validation, and storage-migration logic is covered by Vitest.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Recharts", "Vitest"],
    links: [
      { label: "Live demo", href: "https://fire-gap-tracker.vercel.app/" },
      { label: "GitHub", href: "https://github.com/koshtiakanksha/FIRE-gap-tracker" },
    ],
    focus: ["ai-product-swe", "data-analytics", "data-scientist"],
    featured: true,
    image: "projects/fire-gap-tracker.jpg",
  },
  {
    id: "accessible-ai",
    name: "Accessible AI",
    tagline: "One tool that bridges speech, text, and sign language",
    year: "2025",
    status: "Live",
    category: "Applied AI · Accessibility",
    accent: "teal",
    problem:
      "Communication tools rarely connect speech, text, and sign language in one place, which leaves real gaps for people with different communication needs.",
    build:
      "A Streamlit app with four AI-powered modes: speech-to-text (SpeechRecognition and Whisper), text-to-speech (gTTS), text-to-sign-language rendering, and webcam-based sign-language recognition using MediaPipe and OpenCV.",
    detail:
      "It's built for inclusive, real-time interaction. Model calls were refactored to direct API calls for hosting compatibility, and the deployed demo runs on Streamlit Community Cloud (a few webcam features are happiest running locally).",
    stack: ["Python", "Streamlit", "Whisper", "gTTS", "MediaPipe", "OpenCV"],
    links: [
      { label: "Live demo", href: "https://accessibleai-rsmecrot2tjcargzxvf2td.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/koshtiakanksha/Accessible_AI" },
    ],
    focus: ["ml-ai-engineer", "ai-product-swe", "nlp-llm-engineer"],
    featured: true,
    image: "projects/accessible-ai.png",
  },
  {
    id: "emergency-app",
    name: "Emergency Management App",
    tagline: "Real-time coordination for crisis response",
    year: "2025",
    status: "Live",
    category: "Full-stack · Geospatial",
    accent: "amber",
    problem:
      "Coordinating first responders during an incident comes down to knowing where things are happening, who is available nearby, and getting alerts out fast.",
    build:
      "A prototype crisis-response system with a Streamlit frontend and a FastAPI backend: real-time incident logging, proximity-based responder assignment, and geolocation through the OpenStreetMap API, visualized with Folium and Plotly.",
    detail:
      "It converts ZIP codes and live locations into coordinates for response coordination, with an interactive dashboard for incidents and response status.",
    stack: ["Python", "Streamlit", "FastAPI", "Folium", "Plotly", "OpenStreetMap"],
    links: [
      { label: "Live demo", href: "https://emergency-management-prototype.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/koshtiakanksha/emergency_app_prototype" },
    ],
    focus: ["ai-product-swe", "data-analytics"],
    featured: false,
    image: "projects/emergency-app.jpg",
  },
  {
    id: "portfolio-roast",
    name: "Portfolio Roast",
    tagline: "AI portfolio risk assessment, with a sense of humor",
    year: "2026",
    status: "Prototype",
    category: "Applied AI",
    accent: "rose",
    problem:
      "Concentration and hidden risk in an investment portfolio are easy to miss and, let's be honest, boring to read about.",
    build:
      "A Streamlit app that scores a portfolio from 0 to 100 with a transparent, rule-based risk engine (concentration, diversification, crypto and cash exposure, sector dominance), then hands it to Claude to write a witty, specific risk roast.",
    detail:
      "The deterministic scoring in risk_engine.py stays separate from the LLM generation in llm.py, so the score is fully explainable and the narrative gets to be fun. Strictly for entertainment, not financial advice.",
    stack: ["Python", "Streamlit", "Claude"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/portfolio_roast" }],
    focus: ["ai-product-swe", "data-scientist"],
    featured: false,
    image: "projects/portfolio-roast.jpg",
  },
  {
    id: "anime-dcgan",
    name: "Anime Face Generation (DCGAN)",
    tagline: "A deep convolutional GAN for image synthesis",
    year: "2024",
    status: "Research",
    category: "Deep Learning",
    accent: "violet",
    problem:
      "Generating novel, believable anime-style faces is a classic stress test for how stable your generative-model training really is.",
    build:
      "A Deep Convolutional GAN trained on thousands of anime images, with preprocessing for uniformity and a mix of Leaky ReLU and ReLU activations to keep the discriminator and generator in balance.",
    detail:
      "I visualized generated samples after each epoch to watch the model progress and to refine the architecture toward more stable, higher-fidelity output.",
    stack: ["Python", "PyTorch", "GANs", "Deep Learning"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/anime-dcgan" }],
    focus: ["ml-ai-engineer", "data-scientist"],
    featured: false,
    image: "projects/anime-dcgan.jpg",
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
      "Sorting facial expressions into emotion categories is a well-known and famously noisy computer-vision benchmark.",
    build:
      "A CNN trained on the FER2013 dataset to classify seven emotions, with resizing, normalization, and grayscale preprocessing.",
    detail:
      "I evaluated it with precision, recall, F1, and a confusion matrix, then dug into the misclassifications and training curves to understand overfitting and where better data balance would help.",
    stack: ["Python", "TensorFlow/Keras", "CNN", "Computer Vision"],
    links: [{ label: "GitHub", href: "https://github.com/koshtiakanksha/facial_recognition" }],
    focus: ["ml-ai-engineer", "data-scientist"],
    featured: false,
    image: "projects/facial-recognition.jpg",
  },
];
