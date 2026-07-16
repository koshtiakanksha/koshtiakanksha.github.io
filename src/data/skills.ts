import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    id: "ml-dl",
    label: "Machine Learning & Deep Learning",
    skills: ["PyTorch", "TensorFlow / Keras", "scikit-learn", "CNNs", "GANs", "Computer Vision", "Model Training & Tuning", "Transfer Learning"],
    focus: ["ml-ai-engineer", "data-scientist"],
  },
  {
    id: "nlp-llm",
    label: "NLP & LLMs",
    skills: ["Transformers / BERT", "LLM Pipelines", "RAG", "Fine-tuning", "Text Summarization", "Semantic Similarity", "Word2Vec", "TF-IDF"],
    focus: ["nlp-llm-engineer", "data-scientist", "ml-ai-engineer"],
  },
  {
    id: "data-sci",
    label: "Data Science & Statistics",
    skills: ["Statistical Modeling", "Time Series (ARIMA)", "Forecasting (Prophet)", "A/B Testing", "Causal Analysis", "Feature Engineering", "Predictive Modeling"],
    focus: ["data-scientist", "data-analytics"],
  },
  {
    id: "eng",
    label: "Engineering & Product",
    skills: ["FastAPI", "Next.js / React", "TypeScript", "Streamlit", "REST APIs", "Docker", "Celery", "PostgreSQL / TimescaleDB", "CI/CD"],
    focus: ["ai-product-swe", "ml-ai-engineer"],
  },
  {
    id: "cloud",
    label: "Cloud & Tooling",
    skills: ["Azure AI Services", "Git / GitHub", "Open-source workflow", "Redis", "Recharts / Plotly / Folium", "Jupyter"],
    focus: ["ml-ai-engineer", "ai-product-swe", "data-analytics"],
  },
  {
    id: "langs",
    label: "Languages",
    skills: ["Python", "R", "SQL", "TypeScript / JavaScript", "MATLAB"],
    focus: ["data-scientist", "ml-ai-engineer", "nlp-llm-engineer"],
  },
  {
    id: "analytics",
    label: "Analytics & Business",
    skills: ["Business Analytics", "Data Visualization", "Tableau", "Go-to-Market Strategy", "Stakeholder Management", "Market Analysis"],
    focus: ["data-analytics", "tech-consulting"],
  },
];
