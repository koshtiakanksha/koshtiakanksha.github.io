import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { usePersonalization } from "../context/PersonalizationContext";
import { roleViewMap, roleViews } from "../data/roleViews";

const modeLabel: Record<string, string> = {
  recruiter: "Recruiter",
  collaborator: "Technical Collaborator",
  everything: "Exploring everything",
};

export function PersonalizationBar() {
  const { mode, role, entryOpen, chooseRecruiter, resetPersonalization, openEntry } = usePersonalization();
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();

  if (entryOpen || mode === null) return null;

  const label = role ? `${modeLabel[mode]} · ${roleViewMap[role]?.short}` : modeLabel[mode];

  return (
    <AnimatePresence>
      <motion.div
        className="pbar"
        initial={reduce ? undefined : { opacity: 0, y: 20 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        {expanded && role !== undefined && (
          <div className="pbar-roles">
            <span className="pbar-roles-label mono">Prioritize for:</span>
            {roleViews.map((r) => (
              <button
                key={r.id}
                className={`pbar-role ${role === r.id ? "pbar-role--active" : ""}`}
                onClick={() => {
                  chooseRecruiter(r.id);
                  setExpanded(false);
                }}
              >
                {r.short}
              </button>
            ))}
          </div>
        )}
        <div className="pbar-main">
          <span className="pbar-dot" aria-hidden />
          <span className="pbar-label">
            <span className="pbar-label-key mono">View</span>
            {label}
          </span>
          <div className="pbar-actions">
            <button className="pbar-btn" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
              <SlidersHorizontal size={14} /> {expanded ? "Hide roles" : "Change role"}
            </button>
            <button className="pbar-btn" onClick={openEntry}>
              Change view
            </button>
            <button className="pbar-btn pbar-btn--icon" onClick={resetPersonalization} aria-label="Reset personalization">
              <RotateCcw size={14} />
            </button>
          </div>
          <button className="pbar-close" onClick={resetPersonalization} aria-label="Dismiss and reset">
            <X size={15} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
