import type { WritingItem } from "./types";

// Curated, verified Medium articles. A live Medium feed is also fetched at
// runtime (see useMediumFeed); these serve as the curated set and the fallback.
export const mediumArticles: WritingItem[] = [
  {
    title: "GSoC 2025: Final Reflections and Contributions to the R Project",
    outlet: "Medium",
    date: "Aug 24, 2025",
    url: "https://medium.com/@koshtiakanksha12/gsoc-2025-final-reflections-and-contributions-to-the-r-project-e1b4e319e4ee",
    blurb:
      "A full recap of my Google Summer of Code work — the datasets and models I added to torchvision for R, what broke, and what I learned shipping to CRAN.",
  },
  {
    title: "From Proposal to Production: My GSoC Journey with Torchvision R",
    outlet: "Medium",
    date: "Aug 2025",
    url: "https://medium.com/@koshtiakanksha12/from-proposal-to-production-my-gsoc-journey-with-torchvision-r-4a491eed4b22",
    blurb:
      "The wrap-up of a blog series documenting my GSoC project week by week, from the proposal through implementation and review.",
  },
  {
    title: "How One of Google's Smartest Ideas Failed to Predict the Flu",
    outlet: "Medium",
    date: "Apr 2, 2025",
    url: "https://medium.com/@koshtiakanksha12/how-one-of-googles-smartest-ideas-failed-to-predict-the-flu-a424a9978d4a",
    blurb:
      "A closer look at Google Flu Trends — one of the most talked-about modeling failures — and why it still matters for anyone building predictive systems.",
  },
  {
    title: "The Rise and Fall of Bike Sharing in China",
    outlet: "Medium",
    date: "Apr 5, 2025",
    url: "https://medium.com/@koshtiakanksha12/the-rise-and-fall-of-bike-sharing-in-china-9f9d8b3765c0",
    blurb:
      "How misjudged models and overexpansion led to a nationwide decline — a case study in what happens when growth outruns the data.",
  },
];

// Curated LinkedIn highlights (verified post links). Not scraped at runtime.
export const linkedinHighlights: WritingItem[] = [
  {
    title: "Creative Vision Award — Applied AI Challenge win",
    outlet: "LinkedIn",
    date: "2025",
    url: "https://www.linkedin.com/posts/koshtiakanksha_we-are-excited-to-share-that-our-team-has-activity-7303672991148630017-T1uj",
    blurb:
      "Our team won the Applied AI Challenge at Iowa State for Accessible AI and received the Creative Vision Award.",
  },
  {
    title: "Regnier Venture Creation Challenge — Finalist",
    outlet: "LinkedIn",
    date: "2025",
    url: "https://www.linkedin.com/posts/koshtiakanksha_accessibleai-accessibilityforall-rvcc2025-activity-7322342436402278400-w5xb",
    blurb:
      "Top 12 of 80 teams across 8 universities — pitching Accessible AI to 20+ founders, professors, and industry leaders at UMKC.",
  },
  {
    title: "Ivy Business Model Canvas Competition",
    outlet: "LinkedIn",
    date: "2025",
    url: "https://www.linkedin.com/posts/koshtiakanksha_accessibleai-accessibilityforall-ivycollegeofbusinesss-activity-7319973465841631232-cHJ2",
    blurb:
      "Presenting Accessible AI's business model — solution, market, and revenue strategy — to a panel of business leaders.",
  },
];
