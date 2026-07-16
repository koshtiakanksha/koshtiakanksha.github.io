import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, Briefcase, Code2, Compass, X } from "lucide-react";
import { useView } from "../context/ViewContext";
import { roleViews } from "../content/roles";
import { profile } from "../content/profile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import type { RoleId } from "../content/types";

export function EntryExperience() {
  const { entryOpen, closeEntry, choose } = useView();
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState<"persona" | "role">("persona");

  useEffect(() => {
    if (entryOpen) setStep("persona");
  }, [entryOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && entryOpen) closeEntry();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = entryOpen ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [entryOpen, closeEntry]);

  return (
    <AnimatePresence>
      {entryOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="entry-title"
        >
          <div
            className="absolute inset-0 bg-ink-950/85 backdrop-blur-md"
            onClick={closeEntry}
            aria-hidden="true"
          />
          <motion.div
            className="surface relative z-10 w-full max-w-2xl overflow-hidden bg-ink-900/95 p-6 shadow-2xl sm:p-9"
            initial={reduced ? false : { scale: 0.96, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={reduced ? undefined : { scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={closeEntry}
              className="absolute right-4 top-4 rounded-full p-2 text-cream-200/60 transition-colors hover:bg-white/10 hover:text-cream-50"
              aria-label="Skip and view everything"
            >
              <X size={18} />
            </button>

            {step === "persona" ? (
              <div>
                <p className="eyebrow">Welcome</p>
                <h1
                  id="entry-title"
                  className="mt-3 text-2xl font-semibold text-cream-50 sm:text-3xl"
                >
                  How would you like to explore {profile.name.split(" ")[0]}&apos;s work?
                </h1>
                <p className="mt-3 text-sm text-cream-200/70">
                  Pick a lens and I&apos;ll bring the most relevant work forward. You can
                  skip this, see everything, or change it anytime.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  <PersonaCard
                    icon={<Briefcase size={22} />}
                    title="Recruiter or Hiring Manager"
                    desc="Prioritize by the role you're hiring for."
                    onClick={() => setStep("role")}
                  />
                  <PersonaCard
                    icon={<Code2 size={22} />}
                    title="Technical Collaborator"
                    desc="Lead with code, architecture, and open source."
                    onClick={() => choose("technical")}
                  />
                  <PersonaCard
                    icon={<Compass size={22} />}
                    title="Explore Everything"
                    desc="The full story, in its natural order."
                    onClick={() => choose("everything")}
                  />
                </div>

                <button
                  type="button"
                  onClick={closeEntry}
                  className="mt-6 text-sm text-cream-200/60 underline-offset-4 hover:text-cream-50 hover:underline"
                >
                  Skip — just show me everything
                </button>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => setStep("persona")}
                  className="mb-4 inline-flex items-center gap-1.5 text-sm text-cream-200/70 hover:text-cream-50"
                >
                  <ArrowLeft size={15} /> Back
                </button>
                <p className="eyebrow">Hiring for a specific role?</p>
                <h1 className="mt-3 text-2xl font-semibold text-cream-50 sm:text-3xl">
                  What are you hiring for?
                </h1>
                <p className="mt-3 text-sm text-cream-200/70">
                  I&apos;ll reorder projects and skills to match. Nothing is hidden.
                </p>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {roleViews.map((r) => (
                    <RoleButton
                      key={r.id}
                      id={r.id}
                      label={r.label}
                      onClick={() => choose("recruiter", r.id)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => choose("recruiter", null)}
                  className="mt-6 text-sm text-cream-200/60 underline-offset-4 hover:text-cream-50 hover:underline"
                >
                  Not sure yet — show a general overview
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PersonaCard({
  icon,
  title,
  desc,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-saffron-500/50 hover:bg-white/[0.06] focus-visible:border-saffron-500"
    >
      <span className="text-saffron-500 transition-transform group-hover:scale-110">
        {icon}
      </span>
      <span className="mt-3 text-sm font-semibold text-cream-50">{title}</span>
      <span className="mt-1 text-xs leading-relaxed text-cream-200/60">{desc}</span>
    </button>
  );
}

function RoleButton({
  id,
  label,
  onClick,
}: {
  id: RoleId;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-role={id}
      onClick={onClick}
      className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-sm font-medium text-cream-100 transition-all hover:-translate-y-0.5 hover:border-saffron-500/50 hover:bg-white/[0.06] focus-visible:border-saffron-500"
    >
      {label}
    </button>
  );
}
