import type { SkillGroup } from "./types";

// Skills grouped by category. Kept to technologies that appear in the actual
// repositories and contributions rather than aspirational tooling.
export const skillGroups: SkillGroup[] = [
  {
    category: "Machine Learning & Deep Learning",
    items: [
      "PyTorch / {torch}",
      "scikit-learn",
      "Keras / TensorFlow",
      "CNNs & Vision Transformers",
      "Semantic segmentation",
      "Time-series forecasting (Prophet)",
      "Anomaly detection (Isolation Forest)",
      "Model implementation from papers",
    ],
    roles: ["ml-ai-engineer", "data-scientist"],
  },
  {
    category: "NLP & LLMs",
    items: [
      "Transformers / BERT",
      "Word2Vec & TF-IDF",
      "Text pipelines & phrase mining",
      "Anthropic Claude API",
      "LLM app design & grounding",
      "Prompt & workflow design",
    ],
    roles: ["nlp-llm-engineer", "ml-ai-engineer"],
  },
  {
    category: "Programming Languages",
    items: ["Python", "R", "SQL", "TypeScript / JavaScript", "Bash"],
    roles: ["data-scientist", "ml-ai-engineer", "ai-product-engineer"],
  },
  {
    category: "Data & Analytics",
    items: [
      "pandas & NumPy",
      "Statistical analysis",
      "Predictive modeling",
      "matplotlib / seaborn",
      "Plotly",
      "Data storytelling",
    ],
    roles: ["data-analytics", "data-scientist"],
  },
  {
    category: "Backend & APIs",
    items: [
      "FastAPI",
      "SQLAlchemy & Pydantic",
      "PostgreSQL / TimescaleDB",
      "Redis & Celery",
      "REST API design",
      "Streamlit",
    ],
    roles: ["ai-product-engineer", "ml-ai-engineer"],
  },
  {
    category: "Frontend & Product",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Chrome extensions", "Accessibility (ARIA)"],
    roles: ["ai-product-engineer", "data-analytics"],
  },
  {
    category: "MLOps & Infrastructure",
    items: [
      "Docker & docker-compose",
      "GitHub Actions (CI/CD)",
      "Alembic migrations",
      "Cloud model-weight hosting",
      "Testing (pytest, testthat)",
    ],
    roles: ["ml-ai-engineer", "ai-product-engineer"],
  },
  {
    category: "Practices",
    items: [
      "Open-source collaboration",
      "Code review & iteration",
      "Documentation (Roxygen, READMEs)",
      "Reproducible pipelines",
      "Technical writing",
    ],
    roles: ["tech-consulting", "ml-ai-engineer"],
  },
];
