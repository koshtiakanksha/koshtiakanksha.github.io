import { ArrowUpRight, Mail, FileText } from "lucide-react";
import { profile, socials } from "../data/profile";
import { socialIcon } from "../lib/icons";
import { asset } from "../lib/asset";
import { Reveal } from "./Reveal";

export function ContactSection() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal className="contact-card">
          <p className="eyebrow">Contact</p>
          <h2 className="contact-title">Let's build something worth shipping.</h2>
          <p className="contact-lead">
            {profile.availability}. Whether you're hiring, want to collaborate on open source, or just
            want to talk through a gnarly problem, I'd genuinely love to hear from you.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-accent">
              <Mail size={18} /> {profile.email}
            </a>
            {profile.resume.available ? (
              <a href={asset(profile.resume.href)} target="_blank" rel="noreferrer noopener" className="btn btn-ghost">
                <FileText size={18} /> {profile.resume.label}
              </a>
            ) : (
              <a href="https://www.linkedin.com/in/koshtiakanksha/" target="_blank" rel="noreferrer noopener" className="btn btn-ghost">
                <FileText size={18} /> Résumé on request
              </a>
            )}
          </div>

          <div className="contact-socials">
            {socials.map((s) => {
              const Icon = socialIcon[s.icon];
              return (
                <a key={s.id} href={s.href} target="_blank" rel="noreferrer noopener" className="contact-social">
                  <Icon width={18} height={18} />
                  <span className="contact-social-label">{s.label}</span>
                  <span className="contact-social-handle mono">{s.handle}</span>
                  <ArrowUpRight size={14} className="contact-social-arrow" />
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="footer-note mono">Built with React, TypeScript &amp; Framer Motion · Deployed on GitHub Pages</span>
        </div>
      </footer>
    </section>
  );
}
