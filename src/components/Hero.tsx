import { motion } from "framer-motion";
import { ArrowRight, FileText, Github, Linkedin, PenLine } from "lucide-react";
import { profile } from "../content/profile";
import { social } from "../content/social";
import { roleViewMap } from "../content/roles";
import { useView } from "../context/ViewContext";
import { RotatingRole } from "./RotatingRole";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function Hero() {
  const { role } = useView();
  const reduced = usePrefersReducedMotion();
  const headline = role ? roleViewMap[role]?.headline : null;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const item = reduced
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-16"
    >
      {/* animated backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-noise opacity-60" />
        <div
          className={`absolute -left-32 top-24 h-[32rem] w-[32rem] rounded-full bg-saffron-500/20 blur-[120px] ${
            reduced ? "" : "animate-float"
          }`}
        />
        <div className="absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-teal-500/15 blur-[120px]" />
      </div>

      <div className="section-wrap relative grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow">
            {profile.location}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 text-4xl font-bold leading-[1.05] text-cream-50 text-balance sm:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-display text-xl text-cream-100 sm:text-2xl"
          >
            <span className="text-cream-200/70">I&apos;m a </span>
            <RotatingRole />
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream-200/80 text-balance"
          >
            {headline ?? profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-saffron-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:-translate-y-0.5"
            >
              View selected work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-cream-100 transition-colors hover:border-saffron-500/50 hover:text-saffron-500"
            >
              <FileText size={16} /> Résumé
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-4">
            <SocialIcon href={social.github} label="GitHub"><Github size={18} /></SocialIcon>
            <SocialIcon href={social.linkedin} label="LinkedIn"><Linkedin size={18} /></SocialIcon>
            <SocialIcon href={social.medium} label="Medium"><PenLine size={18} /></SocialIcon>
          </motion.div>
        </motion.div>

        {/* Portrait card */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden w-full max-w-xs lg:block"
        >
          <div className="surface overflow-hidden p-2">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="aspect-[4/5] w-full rounded-xl object-cover"
              loading="eager"
            />
          </div>
          <div className="surface absolute -bottom-5 -left-6 bg-ink-900/95 px-4 py-3">
            <p className="font-mono text-[0.65rem] uppercase tracking-widest text-saffron-500">
              GSoC 2025
            </p>
            <p className="text-sm font-medium text-cream-50">R Project / mlverse</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-cream-200/80 transition-all hover:-translate-y-0.5 hover:border-saffron-500/50 hover:text-saffron-500"
    >
      {children}
    </a>
  );
}
