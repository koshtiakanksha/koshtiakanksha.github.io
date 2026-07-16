import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { profile, socials } from "../data/profile";
import { usePersonalization } from "../context/PersonalizationContext";
import { roleViewMap } from "../data/roleViews";
import { socialIcon } from "../lib/icons";
import { HeroVisual } from "./HeroVisual";

const stats = [
  { value: "12+", label: "Merged PRs to R {torchvision}" },
  { value: "v0.7.0", label: "Shipped on CRAN" },
  { value: "MSIS + MBA", label: "Iowa State University" },
];

export function Hero() {
  const { role, mode } = usePersonalization();
  const reduce = useReducedMotion();
  const heroLine = role ? roleViewMap[role]?.heroLine : profile.tagline;

  const container = reduce
    ? {}
    : {
        initial: "hidden",
        animate: "show",
        variants: {
          hidden: {},
          show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
        },
      };
  const item = reduce
    ? {}
    : {
        variants: {
          hidden: { opacity: 0, y: 22 },
          show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
        },
      };

  return (
    <section className="hero" id="top">
      <div className="hero-aurora" aria-hidden />
      <div className="hero-grid-lines" aria-hidden />
      <div className="container hero-inner">
        <motion.div className="hero-copy" {...container}>
          <motion.p className="hero-badge" {...item}>
            <span className="hero-status-dot" /> {profile.availability}
          </motion.p>

          <motion.h1 className="hero-name" {...item}>
            {profile.name}
          </motion.h1>

          <motion.p className="hero-roles" {...item}>
            {profile.roles.map((r, i) => (
              <span key={r}>
                {r}
                {i < profile.roles.length - 1 && <span className="hero-dot">·</span>}
              </span>
            ))}
          </motion.p>

          <motion.p className="hero-line" {...item} key={heroLine}>
            {heroLine}
          </motion.p>

          {role && (
            <motion.p className="hero-personal-note" {...item}>
              <Sparkles size={14} /> Tailored for a{" "}
              <strong>{roleViewMap[role]?.short}</strong> view.
            </motion.p>
          )}
          {mode === "collaborator" && (
            <motion.p className="hero-personal-note" {...item}>
              <Sparkles size={14} /> Collaborator view — leading with code &amp; architecture.
            </motion.p>
          )}

          <motion.div className="hero-actions" {...item}>
            <a href="#projects" className="btn btn-accent">
              View selected work <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="btn btn-ghost">Get in touch</a>
          </motion.div>

          <motion.div className="hero-meta" {...item}>
            <span className="hero-meta-item"><MapPin size={15} /> {profile.location}</span>
            <span className="hero-socials">
              {socials.slice(0, 4).map((s) => {
                const Icon = socialIcon[s.icon];
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hero-social"
                    aria-label={s.label}
                    title={s.label}
                  >
                    <Icon width={18} height={18} />
                  </a>
                );
              })}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual-wrap"
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual />
        </motion.div>
      </div>

      <div className="hero-stats container">
        {stats.map((s) => (
          <div key={s.label} className="hero-stat">
            <span className="hero-stat-value text-gradient">{s.value}</span>
            <span className="hero-stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
