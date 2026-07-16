import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { useView } from "../context/ViewContext";
import { roleViewMap } from "../content/roles";

const personaLabel: Record<string, string> = {
  recruiter: "Recruiter",
  technical: "Technical collaborator",
  everything: "Exploring everything",
};

export function PersonaChip() {
  const { persona, role, hasChosen, openEntry, entryOpen } = useView();
  if (!hasChosen || entryOpen) return null;

  let label = persona ? personaLabel[persona] : "General view";
  if (persona === "recruiter" && role) {
    label = `Hiring: ${roleViewMap[role]?.shortLabel ?? "role"}`;
  }

  return (
    <motion.button
      type="button"
      onClick={openEntry}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink-900/90 px-4 py-2 text-xs font-medium text-cream-100 shadow-lg backdrop-blur-md transition-colors hover:border-saffron-500/50"
      aria-label={`Currently viewing as ${label}. Click to change how you explore this portfolio.`}
    >
      <SlidersHorizontal size={13} className="text-saffron-500" />
      <span className="text-cream-200/60">Viewing as</span>
      <span className="text-saffron-500">{label}</span>
      <span className="text-cream-200/40">· change</span>
    </motion.button>
  );
}
