import { ArrowUpRight } from "lucide-react";
import { articles, linkedInPosts } from "../data/writing";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { MediumIcon, LinkedInIcon } from "../lib/icons";
import type { Article } from "../data/types";

export function WritingSection() {
  return (
    <section className="section" id="writing">
      <div className="container">
        <SectionHeader
          eyebrow="Writing & Community"
          title="I like to write about what I build"
          lead="Long-form write-ups on Medium and a few favorite moments from LinkedIn. Every link is real and verified, nothing is scraped at runtime."
        />

        <div className="writing-layout">
          <div className="writing-col">
            <div className="writing-col-head">
              <MediumIcon width={20} height={20} /> <span>Medium · @koshtiakanksha12</span>
            </div>
            <div className="writing-list">
              {articles.map((a, i) => (
                <ArticleCard key={a.id} a={a} index={i} />
              ))}
            </div>
            <a className="writing-all" href="https://medium.com/@koshtiakanksha12" target="_blank" rel="noreferrer noopener">
              All articles on Medium <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="writing-col">
            <div className="writing-col-head">
              <LinkedInIcon width={20} height={20} /> <span>LinkedIn · curated posts</span>
            </div>
            <div className="writing-list">
              {linkedInPosts.map((a, i) => (
                <ArticleCard key={a.id} a={a} index={i} />
              ))}
            </div>
            <a className="writing-all" href="https://www.linkedin.com/in/koshtiakanksha/" target="_blank" rel="noreferrer noopener">
              Connect on LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ a, index }: { a: Article; index: number }) {
  return (
    <Reveal as="article" delay={index * 0.04} className="article-card card card--hover">
      <a href={a.href} target="_blank" rel="noreferrer noopener" className="article-link-wrap">
        <div className="article-top">
          <span className="article-date mono">{a.date}</span>
          <ArrowUpRight size={16} className="article-arrow" />
        </div>
        <h3 className="article-title">{a.title}</h3>
        {a.subtitle && <p className="article-sub">{a.subtitle}</p>}
        <div className="article-tags">
          {a.tags.map((t) => (
            <span key={t} className="chip chip--mono">{t}</span>
          ))}
        </div>
      </a>
    </Reveal>
  );
}
