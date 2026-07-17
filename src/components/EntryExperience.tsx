import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Briefcase, Code2, Compass, ArrowLeft, X } from "lucide-react";
import { usePersonalization } from "../context/PersonalizationContext";
import { roleViews } from "../data/roleViews";
import { profile } from "../data/profile";

type Step = "root" | "recruiter";

export function EntryExperience() {
  const { entryOpen, chooseRecruiter, chooseCollaborator, exploreEverything, closeEntry } =
    usePersonalization();
  const [step, setStep] = useState<Step>("root");
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!entryOpen) setStep("root");
  }, [entryOpen]);

  useEffect(() => {
    if (!entryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEntry();
    };
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [entryOpen, closeEntry]);

  const fade = reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
  const pop = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 24, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 16, scale: 0.98 },
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <AnimatePresence>
      {entryOpen && (
        <motion.div className="entry-overlay" {...fade} transition={{ duration: 0.3 }}>
          <div className="entry-backdrop" onClick={closeEntry} aria-hidden />
          <motion.div
            className="entry-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Choose how to explore this portfolio"
            tabIndex={-1}
            ref={dialogRef}
            {...pop}
          >
            <button className="entry-close" onClick={closeEntry} aria-label="Skip and view everything">
              <X size={18} />
            </button>

            <p className="eyebrow">Welcome</p>
            <h2 className="entry-title">
              Hi, I'm {profile.shortName}. <br />
              How would you like to explore?
            </h2>
            <p className="entry-sub">
              This just tailors what I show first. You can skip it, change it, or see everything at any
              time, and it never hides anything.
            </p>

            <AnimatePresence mode="wait">
              {step === "root" ? (
                <motion.div key="root" className="entry-options" {...fade} transition={{ duration: 0.25 }}>
                  <button className="entry-card" onClick={() => setStep("recruiter")}>
                    <span className="entry-card-icon"><Briefcase size={22} /></span>
                    <span className="entry-card-title">Recruiter / Hiring Manager</span>
                    <span className="entry-card-desc">Pick the role you're hiring for and I'll lead with the most relevant work.</span>
                  </button>
                  <button className="entry-card" onClick={chooseCollaborator}>
                    <span className="entry-card-icon"><Code2 size={22} /></span>
                    <span className="entry-card-title">Technical Collaborator</span>
                    <span className="entry-card-desc">Jump into code, architecture, open-source, and demos.</span>
                  </button>
                  <button className="entry-card" onClick={exploreEverything}>
                    <span className="entry-card-icon"><Compass size={22} /></span>
                    <span className="entry-card-title">Explore Everything</span>
                    <span className="entry-card-desc">The full portfolio, in its natural order.</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div key="recruiter" className="entry-roles" {...fade} transition={{ duration: 0.25 }}>
                  <button className="entry-back" onClick={() => setStep("root")}>
                    <ArrowLeft size={15} /> Back
                  </button>
                  <p className="entry-roles-label">What role are you hiring for?</p>
                  <div className="entry-roles-grid">
                    {roleViews.map((r) => (
                      <button key={r.id} className="entry-role" onClick={() => chooseRecruiter(r.id)}>
                        <span className="entry-role-title">{r.label}</span>
                        <span className="entry-role-desc">{r.blurb}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button className="entry-skip" onClick={exploreEverything}>
              Skip and just show me everything
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
