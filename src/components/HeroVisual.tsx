import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/profile";
import { asset } from "../lib/asset";

/**
 * A personal hero visual: Akanksha's portrait (with a tasteful monogram
 * fallback until a real photo is dropped in) plus a compact "currently" card
 * so the very first thing a visitor sees is a person and what she's up to,
 * not a mock code editor.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = profile.portrait.available && !imgFailed;

  return (
    <div className="hero-visual">
      <div className="hero-portrait">
        {showPhoto ? (
          <img
            className="hero-portrait-img"
            src={asset(profile.portrait.src)}
            alt={profile.portrait.alt}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="hero-portrait-fallback" role="img" aria-label={profile.portrait.alt}>
            <span className="hero-monogram">AK</span>
            <span className="hero-portrait-hint">Your photo goes here</span>
          </div>
        )}
        <div className="hero-portrait-badge">
          <span className="hero-status-dot" /> {profile.location}
        </div>
      </div>

      <div className="hero-now">
        <p className="hero-now-head mono">Right now</p>
        <dl className="hero-now-list">
          {profile.currently.map((c, i) => (
            <motion.div
              key={c.label}
              className="hero-now-row"
              initial={reduce ? undefined : { opacity: 0, x: 10 }}
              whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
            >
              <dt className="hero-now-label">{c.label}</dt>
              <dd className="hero-now-value">{c.value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </div>
  );
}
