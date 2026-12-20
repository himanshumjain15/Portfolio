import { ArrowUpRight, Award } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { research, sectionIntros } from "@/data/portfolio";

export function ResearchSection() {
  const intro = sectionIntros.research;

  return (
    <section id="research" className="relative py-24 md:py-32">
      <div className="max-w-[1000px] mx-auto px-6">
        <SectionHeading eyebrow={intro.eyebrow} title={intro.title} subtitle={intro.subtitle} />

        <div className="space-y-8">
          {research.map((paper) => (
            <ScrollReveal key={paper.id}>
              <article className="portfolio-card is-interactive overflow-hidden p-7 md:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  {paper.award && (
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold text-[#0B1220]"
                      style={{ background: "var(--accent-gradient)" }}
                    >
                      <Award size={13} />
                      {paper.award}
                    </span>
                  )}
                  <span className="eyebrow !text-[12px]">
                    {paper.status} &nbsp;•&nbsp; {paper.year}
                  </span>
                </div>

                <h3 className="mt-5 text-[26px] md:text-[32px] text-text-primary leading-[1.2]">
                  {paper.title}
                </h3>
                <p className="mt-3 text-[14px] text-text-tertiary">
                  {paper.authors} · {paper.venue}
                </p>

                <div className="my-6 h-px bg-border-subtle" />

                <p className="text-[16px] text-text-secondary leading-relaxed">{paper.summary}</p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {paper.findings.map((finding, j) => (
                    <div key={j} className="rounded-2xl p-5 bg-white/[0.03] border border-border-subtle">
                      <span className="font-display text-[28px] leading-none gradient-text">
                        0{j + 1}
                      </span>
                      <p className="mt-3 text-[14px] text-text-secondary leading-relaxed">{finding}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {paper.tags.map((tag) => (
                      <span key={tag} className="tag-link">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {paper.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        Read the {link.label.toLowerCase()}
                        <ArrowUpRight size={16} className="arrow-up-right" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
