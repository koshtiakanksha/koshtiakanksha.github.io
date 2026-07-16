import { Github, Linkedin, Mail, PenLine, Code2, ArrowUpRight } from "lucide-react";
import { profile } from "../content/profile";
import { social } from "../content/social";
import { Reveal } from "./motion";

const links = [
  { label: "GitHub", href: social.github, icon: Github },
  { label: "LinkedIn", href: social.linkedin, icon: Linkedin },
  { label: "Medium", href: social.medium, icon: PenLine },
  { label: "LeetCode", href: social.leetcode, icon: Code2 },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/5 py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-saffron-500/15 blur-[120px]" />
      </div>
      <div className="section-wrap relative text-center">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold text-cream-50 text-balance sm:text-4xl">
            Let&apos;s build something worth shipping.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream-200/80">
            I&apos;m open to roles and collaborations in data science, ML / AI engineering,
            and applied NLP. The fastest way to reach me is LinkedIn.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-saffron-500 px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:-translate-y-0.5"
          >
            <Linkedin size={16} /> Connect on LinkedIn
          </a>
          {social.email && (
            <a
              href={`mailto:${social.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-cream-100 transition-colors hover:border-saffron-500/50"
            >
              <Mail size={16} /> Email me
            </a>
          )}
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm text-cream-200/70 transition-colors hover:text-saffron-500"
            >
              <Icon size={15} />
              {label}
              <ArrowUpRight
                size={13}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="section-wrap flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-cream-200/50">
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript &amp;
          Tailwind CSS.
        </p>
        <p className="text-xs text-cream-200/50">
          Designed &amp; developed for clarity, speed, and accessibility.
        </p>
      </div>
    </footer>
  );
}
