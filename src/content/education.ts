import type { EducationItem } from "./types";

// Education as previously stated by the owner. GPAs are shown on the scales
// originally provided (4.0 in the US; 10.0 in India).
export const education: EducationItem[] = [
  {
    degree: "M.S. Information Systems & M.B.A.",
    institution: "Iowa State University",
    location: "Ames, Iowa, USA",
    period: "Aug 2024 — May 2027",
    detail: "GPA 3.86 / 4.0",
  },
  {
    degree: "M.S. Statistics",
    institution: "Savitribai Phule Pune University",
    location: "Pune, India",
    period: "Aug 2022 — Jun 2024",
    detail: "GPA 8.77 / 10",
  },
  {
    degree: "B.S. Statistics",
    institution: "Shivaji University",
    location: "Kolhapur, India",
    period: "Aug 2019 — Jun 2022",
    detail: "GPA 9.72 / 10",
  },
];
