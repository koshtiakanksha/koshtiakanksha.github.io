import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  aboutText, alsoBuilt, awards, certifications, education, experience, hats, heroPhoto,
  lifePhotos, me, projects, quotes, resumeRequestHref, socials,
} from "../data/content";
import type { Award, Experience, Photo, Project, Quote } from "../data/content";
import { asset } from "../lib/asset";
import { Img, Polaroid } from "./Polaroid";
import { NudgeDemo } from "./demos/NudgeDemo";
import { ClickPathDemo } from "./demos/ClickPathDemo";
import { TorchvisionDemo } from "./demos/TorchvisionDemo";
import { MapitDemo } from "./demos/MapitDemo";
import { FireDemo } from "./demos/FireDemo";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

/* ---------------- Nav ---------------- */

function useLocalTime(tz: string) {
  const fmt = () => new Date().toLocaleTimeString("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Nav() {
  const time = useLocalTime(me.timeZone);
  return (
    <header className="nav">
      <a href="#top" className="logo" aria-label="Home">ak.</a>
      <span className="nav-time">{time}</span>
      <nav>
        <a href="#experience">experience</a>
        <a href="#work">projects</a>
        <a href="#awards">awards</a>
        <a href="#about">about</a>
        <a href={resumeRequestHref} className="nav-cta">resume</a>
      </nav>
    </header>
  );
}

/* ---------------- Hero ---------------- */

export function Hero() {
  const [hat, setHat] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 120, damping: 12 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-10, 10]), { stiffness: 120, damping: 12 });

  const onMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section id="top" className="hero" onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <div className="hero-text">
        <p className="status"><span className="pulse" /> {me.status}</p>
        <h1>
          <Wiggle text="Hi, I'm" /><br /><em><Wiggle text={me.first + "."} /></em>
        </h1>
        <p className="lede">{me.line}</p>

        <div className="hats">
          <span className="hats-q">I wear a few hats:</span>
          {hats.map((h, i) => (
            <button key={h.id} className={i === hat ? "hat on" : "hat"} onClick={() => setHat(i)} aria-pressed={i === hat}>
              <span className="hat-ico">{h.icon}</span>{h.label}
            </button>
          ))}
        </div>
        <motion.p key={hat} className="hat-text" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          {hats[hat].text}
        </motion.p>
      </div>

      <motion.div className="hero-photo" style={{ rotateX: rx, rotateY: ry }} drag dragSnapToOrigin whileTap={{ scale: 1.04 }}>
        <Polaroid src={heroPhoto.src} caption={heroPhoto.caption} />
        <span className="sticker">drag me</span>
      </motion.div>
    </section>
  );
}

function Wiggle({ text }: { text: string }) {
  return (
    <span className="wiggle" aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden="true">{ch === " " ? "\u00A0" : ch}</span>
      ))}
    </span>
  );
}

/* ---------------- Photo strip + lightbox ---------------- */

function PhotoStrip({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<Photo | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  if (!photos.length) return null;
  return (
    <>
      <div className="strip">
        {photos.map((p, i) => (
          <button
            key={i}
            className="strip-item"
            style={{ ["--r" as string]: `${(i % 2 ? 1 : -1) * (2 + (i % 3))}deg` }}
            onClick={(ev) => p.src && ev.currentTarget.querySelector("img") && setOpen(p)}
            aria-label={p.src ? `Open photo: ${p.caption}` : `Photo placeholder: ${p.caption}`}
          >
            <Polaroid src={p.src} caption={p.caption} />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="lightbox" onClick={() => setOpen(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.figure initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}>
              <img src={asset(open.src!)} alt={open.caption} />
              <figcaption>{open.caption}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------------- Experience ---------------- */

const EXP_DEMOS = { mapit: MapitDemo, torchvision: TorchvisionDemo };

export function ExperienceSection() {
  const [filter, setFilter] = useState<string>("all");
  const kinds = ["all", ...Array.from(new Set(experience.map((e) => e.kind)))];
  const shown = experience.filter((e) => filter === "all" || e.kind === filter);

  return (
    <section id="experience" className="experience">
      <h2 className="section-title"><span>01</span> Experience</h2>
      <p className="section-sub">Research, open source, teaching, a startup, and a little consulting.</p>
      <div className="filters" role="tablist" aria-label="Filter experience">
        {kinds.map((k) => (
          <button key={k} role="tab" aria-selected={k === filter} className={k === filter ? "on" : ""} onClick={() => setFilter(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="exp-list">
        <AnimatePresence mode="popLayout">
          {shown.map((e) => <ExpItem key={e.id} e={e} />)}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ExpItem({ e }: { e: Experience }) {
  const Demo = e.demo ? EXP_DEMOS[e.demo] : null;
  return (
    <motion.article
      layout
      className={`exp ${Demo ? "has-demo" : ""}`}
      style={{ ["--accent" as string]: e.color }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35 }}
    >
      <div className="exp-when">
        <span>{e.when}</span>
        <span className="kind">{e.kind}</span>
      </div>
      <div className="exp-body">
        <h3>{e.role}</h3>
        <p className="exp-org">{e.org}</p>
        <p className="story">{e.story}</p>
        <ul className="exp-hl">
          {e.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        {e.links.length > 0 && (
          <div className="links">
            {e.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
          </div>
        )}
        <PhotoStrip photos={e.photos} />
      </div>
      {Demo && <div className="exp-demo"><Demo /></div>}
    </motion.article>
  );
}

/* ---------------- Projects ---------------- */

const DEMOS: Record<Project["id"], () => JSX.Element> = { nudge: NudgeDemo, clickpath: ClickPathDemo, fire: FireDemo };

export function Work() {
  return (
    <section id="work" className="work">
      <h2 className="section-title"><span>02</span> Projects</h2>
      <p className="section-sub">Things I built on my own. Every one has something you can poke at.</p>
      {projects.map((p, i) => <ProjectRow key={p.id} p={p} i={i} />)}
            <div className="also">
        <a href="https://github.com/koshtiakanksha" target="_blank" rel="noreferrer" className="more">More projects on GitHub →</a>
      </div>
    </section>
  );
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const Demo = DEMOS[p.id];
  return (
    <motion.article className={`project ${i % 2 ? "flip" : ""}`} style={{ ["--accent" as string]: p.color }} {...reveal}>
      <div className="project-text">
        <div className="project-meta"><span className="num">0{i + 1}</span><span>{p.year}</span></div>
        <h3>{p.name}</h3>
        <p className="one-liner">{p.oneLiner}</p>
        <p className="story">{p.story}</p>
        <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="links">
          {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
        </div>
      </div>
      <div className="project-demo"><Demo /></div>
    </motion.article>
  );
}

/* ---------------- Awards ---------------- */

export function Awards() {
  return (
    <section id="awards" className="awards">
      <h2 className="section-title"><span>03</span> Awards</h2>
      <p className="section-sub">Tap a card to flip it.</p>
      <div className="award-grid">
        {awards.map((a, i) => <AwardCard key={a.title} a={a} i={i} />)}
      </div>
    </section>
  );
}

function AwardCard({ a, i }: { a: Award; i: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div className="award" {...reveal} transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}>
      <button className={`award-inner ${flipped ? "flipped" : ""}`} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={`${a.title}, ${flipped ? "show photo" : "show details"}`}>
        <div className="award-face front">
          {a.photos ? (
            <div className="award-pair">
              {a.photos.map((p) => (
                <div key={p.caption} className="award-pair-item">
                  <Img src={p.src} alt={p.caption} />
                  <span className="award-pair-cap">{p.caption}</span>
                </div>
              ))}
            </div>
          ) : (
            <Img src={a.photo.src} alt={a.photo.caption} />
          )}
          <div className="award-cap">
            <span className="award-year">{a.year}</span>
            <strong>{a.title}</strong>
          </div>
        </div>
        <div className="award-face back">
          <span className="award-year">{a.year}</span>
          <strong>{a.title}</strong>
          <span className="award-org">{a.org}</span>
          <p>{a.story}</p>
          <span className="flip-hint">tap to flip back ↺</span>
        </div>
      </button>
      {a.link && <a className="award-link" href={a.link.href} target="_blank" rel="noreferrer">{a.link.label} ↗</a>}
    </motion.div>
  );
}

/* ---------------- Certifications ---------------- */

export function Certifications() {
  return (
    <section id="certifications" className="certs">
      <h2 className="section-title"><span>04</span> Certifications</h2>
      <ul className="cert-list">
        {certifications.map((c) => {
          const inner = (
            <>
              <span className="cert-issuer">{c.issuer}</span>
              <span className="cert-title">{c.title}</span>
              <span className="cert-year">{c.year}</span>
              <span className="cert-go">{c.href ? "view ↗" : ""}</span>
            </>
          );
          return (
            <li key={c.title}>
              {c.href ? <a href={c.href} target="_blank" rel="noreferrer">{inner}</a> : <div>{inner}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------------- About ---------------- */

const TILTS = [-6, 4, -3, 7];
const SPOTS = [[2, 2], [54, 6], [6, 52], [56, 56]];

export function About() {
  const board = useRef<HTMLDivElement>(null);
  return (
    <section id="about" className="about">
      <h2 className="section-title"><span>05</span> About</h2>
      <div className="about-grid">
        <div className="about-text">
          {aboutText.map((t, i) => <p key={i}>{t}</p>)}
          <h4>School</h4>
          <ul className="timeline">
            {education.map((e) => (
              <li key={e.what}>
                <span className="when">{e.when}</span>
                <span className="what">{e.what}</span>
                <span className="where">{e.where}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="board-wrap">
          <p className="board-hint">off the clock · drag them around</p>
          <div className="board" ref={board}>
            {lifePhotos.map((ph, i) => (
              <motion.div
                key={i}
                className="board-item"
                drag
                dragConstraints={board}
                dragElastic={0.15}
                whileDrag={{ scale: 1.06, zIndex: 10, rotate: 0 }}
                initial={{ rotate: TILTS[i % 4] }}
                style={{ left: `${SPOTS[i % 4][0]}%`, top: `${SPOTS[i % 4][1]}%` }}
              >
                <Polaroid src={ph.src} caption={ph.caption} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Kind words ---------------- */

export function KindWords() {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".quote-card");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 20), behavior: "smooth" });
  };
  return (
    <section id="kind-words" className="kind-words">
      <div className="kw-head">
        <h2 className="section-title"><span>06</span> Kind words</h2>
        <div className="kw-nav">
          <button onClick={() => go(-1)} aria-label="Previous quote">←</button>
          <button onClick={() => go(1)} aria-label="Next quote">→</button>
        </div>
      </div>
      <p className="section-sub">From people I've worked with.</p>
      <div
        className="kw-track"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        aria-label="Quotes, scroll sideways"
      >
        {quotes.map((q, i) => <QuoteCard key={i} q={q} />)}
      </div>
    </section>
  );
}

function initials(name: string) {
  return name.replace("Dr. ", "").split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function Avatar({ q }: { q: Quote }) {
  const [failed, setFailed] = useState(false);
  if (q.photo && !failed) return <img className="avatar" src={asset(q.photo)} alt="" onError={() => setFailed(true)} />;
  return <span className="avatar avatar-initials" aria-hidden="true">{initials(q.name)}</span>;
}

function QuoteCard({ q }: { q: Quote }) {
  if (!q.quote) return null;
  return (
    <figure className="quote-card">
      <span className="kw-mark" aria-hidden="true">“</span>
      <blockquote>{q.quote}</blockquote>
      <figcaption>
        <Avatar q={q} />
        <span className="kw-who">
          <strong>{q.name}</strong>
          <span>{q.role}</span>
          {q.context && <em>{q.context}</em>}
        </span>
      </figcaption>
    </figure>
  );
}

/* ---------------- Contact ---------------- */

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${me.email}`;
    }
  };
  return (
    <section id="contact" className="contact">
      <h2 className="section-title"><span>07</span> Say hi</h2>
      <p className="contact-big">
        Got a messy problem?<br />
        <button className="email" onClick={copy} title="Click to copy">
          {copied ? "copied ✓" : me.email}
        </button>
      </p>
      <div className="socials">
        <a href={resumeRequestHref} className="resume-btn">Request my resume</a>
        {socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
      </div>
      <footer>© {new Date().getFullYear()} {me.name}</footer>
    </section>
  );
}
