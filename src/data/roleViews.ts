import type { RoleView } from "./types";

/**
 * Recruiter role views power the personalized entry experience.
 * There is ONE content source; these views only re-order and re-emphasize it.
 */
export const roleViews: RoleView[] = [
  {
    id: "data-scientist",
    label: "Data Scientist",
    short: "Data Scientist",
    blurb: "Modeling, experimentation, forecasting, and turning data into decisions.",
    heroLine: "Data scientist building forecasting, causal, and modeling pipelines that drive decisions.",
    sectionOrder: ["projects", "experience", "skills", "achievements", "education", "writing"],
  },
  {
    id: "ml-ai-engineer",
    label: "Machine Learning / Applied AI Engineer",
    short: "ML / Applied AI Engineer",
    blurb: "Training, converting, and shipping models — computer vision, deep learning, and MLOps.",
    heroLine: "ML engineer shipping computer-vision models and datasets to production (CRAN, open source).",
    sectionOrder: ["projects", "experience", "skills", "achievements", "writing", "education"],
  },
  {
    id: "nlp-llm-engineer",
    label: "NLP / LLM Engineer",
    short: "NLP / LLM Engineer",
    blurb: "Text pipelines, transformers, semantic search, RAG, and LLM-powered products.",
    heroLine: "NLP/LLM engineer building text-classification, summarization, and grounded-LLM pipelines.",
    sectionOrder: ["projects", "experience", "skills", "writing", "achievements", "education"],
  },
  {
    id: "ai-product-swe",
    label: "AI Product / Software Engineer",
    short: "AI Product / SWE",
    blurb: "Full-stack AI products — FastAPI, Next.js/React, extensions, and clean architecture.",
    heroLine: "AI product engineer shipping full-stack apps: FastAPI + React, Claude, and clean architecture.",
    sectionOrder: ["projects", "skills", "experience", "achievements", "writing", "education"],
  },
  {
    id: "data-analytics",
    label: "Data / Business Analytics",
    short: "Data / Business Analytics",
    blurb: "Analysis, visualization, A/B testing, and analytics that inform strategy.",
    heroLine: "Analytics-minded builder connecting data, visualization, and business strategy.",
    sectionOrder: ["experience", "projects", "skills", "achievements", "education", "writing"],
  },
  {
    id: "tech-consulting",
    label: "Technology Consulting",
    short: "Technology Consulting",
    blurb: "Client-facing problem solving, go-to-market strategy, and cross-functional delivery.",
    heroLine: "Consulting-minded technologist bridging strategy, stakeholders, and delivery.",
    sectionOrder: ["experience", "achievements", "projects", "skills", "education", "writing"],
  },
];

export const roleViewMap = Object.fromEntries(roleViews.map((r) => [r.id, r]));
