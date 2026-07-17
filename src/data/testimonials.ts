import type { Testimonial } from "./types";

/**
 * Testimonials pulled from letters of recommendation, LinkedIn recommendations,
 * and things mentors and professors have said. These are PLACEHOLDERS so the
 * section renders end-to-end. Replace them with the real quotes (and set
 * verification to "verified"), and drop an optional avatar at
 * testimonials/<id>.jpg. See PR notes for sizes.
 */
export const testimonials: Testimonial[] = [
  {
    id: "mentor-gsoc",
    quote:
      "Add a real quote here from a GSoC mentor or open-source collaborator. Something specific about how you work, the quality of your contributions, or how you handled code review.",
    author: "Mentor / Open-Source Collaborator",
    role: "GSoC Mentor",
    org: "R Project / mlverse",
    verification: "needs-review",
  },
  {
    id: "professor-research",
    quote:
      "Add a quote from a research advisor or professor here. A line from a letter of recommendation works perfectly, especially one that speaks to your research and problem-solving.",
    author: "Research Advisor",
    role: "Faculty",
    org: "Iowa State University",
    verification: "needs-review",
  },
  {
    id: "mba-teammate",
    quote:
      "Add a quote from an MBA teammate, faculty judge, or client from a consulting engagement. Something about leadership, collaboration, or delivering under pressure.",
    author: "MBA Teammate / Client",
    role: "Consulting Project",
    org: "Ivy College of Business",
    verification: "needs-review",
  },
];
