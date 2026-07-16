import type { LinkRef } from "./types";

// Verified, canonical links.
export const social = {
  github: "https://github.com/koshtiakanksha",
  linkedin: "https://www.linkedin.com/in/koshtiakanksha/",
  medium: "https://medium.com/@koshtiakanksha12",
  leetcode: "https://leetcode.com/Akankshakoshti/",
  // Email is not published publicly anywhere I could verify — add it here to
  // enable a direct mailto in the contact section.
  email: "" as string,
};

export const contactLinks: LinkRef[] = [
  { label: "GitHub", href: social.github },
  { label: "LinkedIn", href: social.linkedin },
  { label: "Medium", href: social.medium },
  { label: "LeetCode", href: social.leetcode },
];
