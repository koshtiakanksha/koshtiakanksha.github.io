import type { Certification, EducationEntry } from "./types";

export const education: EducationEntry[] = [
  {
    id: "isu",
    degree: "Dual Master's — MSIS + MBA",
    field: "Management Information Systems & Business Administration",
    institution: "Iowa State University — Ivy College of Business",
    location: "Ames, Iowa, USA",
    period: "2024 – 2027",
    score: "GPA 3.87 / 4.00",
    detail:
      "Coursework spans machine learning, natural language processing, data mining, healthcare & business analytics, and project management.",
  },
  {
    id: "pune",
    degree: "Master of Science",
    field: "Statistics",
    institution: "Savitribai Phule Pune University",
    location: "Pune, India",
    period: "2022 – 2024",
    score: "8.77 / 10",
    detail:
      "Foundations in probability, regression, time series, stochastic processes, sampling theory, and Bayesian inference.",
  },
  {
    id: "shivaji",
    degree: "Bachelor of Science",
    field: "Statistics",
    institution: "Shivaji University, Kolhapur",
    location: "Kolhapur, India",
    period: "2019 – 2022",
    score: "9.72 / 10",
  },
];

export const certifications: Certification[] = [
  {
    id: "cert-finetune",
    title: "Fine-Tuning for LLMs: from Beginner to Advanced",
    issuer: "LinkedIn Learning",
    year: "2025",
    link: {
      label: "Certificate",
      href: "https://www.linkedin.com/learning/certificates/93564668c8ed32686242609cc7848b6ddb96c7d0d557689f121ab0e8ddf5819a",
    },
  },
  {
    id: "cert-analytics-eng",
    title: "Hands-On Analytics Engineering Project",
    issuer: "LinkedIn Learning",
    year: "2025",
    link: {
      label: "Certificate",
      href: "https://www.linkedin.com/learning/certificates/7fc4426977a4b5ba3489c54bbdd9934b9ffa996ad30ab641e6bc927b5bbdd47f",
    },
  },
  {
    id: "cert-pytorch",
    title: "Hands-On PyTorch Machine Learning",
    issuer: "LinkedIn Learning",
    year: "2024",
    link: {
      label: "Certificate",
      href: "https://www.linkedin.com/learning/certificates/56a19c51321668814399286279aa574a030824aa9fd3146aac4750606b8d9aab",
    },
  },
  {
    id: "cert-supervised-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Stanford University / DeepLearning.AI (Coursera)",
    year: "2024",
  },
];
