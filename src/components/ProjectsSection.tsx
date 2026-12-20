import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { projects, sectionIntros } from "@/data/portfolio";

export function ProjectsSection() {
  const intro = sectionIntros.projects;
  // A featured project, if one is flagged, leads the list.
  const ordered = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="max-w-[1120px] mx-auto px-6">
        <SectionHeading eyebrow={intro.eyebrow} title={intro.title} subtitle={intro.subtitle} />

        <div className="space-y-10 lg:space-y-16">
          {ordered.map((project, i) => (
            <div
              key={project.id}
              // On large screens the cards stack on top of each other as you scroll.
              className="lg:sticky"
              style={{ top: `calc(96px + ${i * 18}px)` }}
            >
              <ScrollReveal>
                <article className="portfolio-card overflow-hidden p-7 md:p-10 lg:p-12">
                  {/* Soft glow in the corner */}
                  <div
                    className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-[0.12] pointer-events-none"
                    style={{ background: "var(--accent-gradient)" }}
                    aria-hidden="true"
                  />

                  <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                    <div>
                      <p className="eyebrow">
                        {project.year}
                        {project.category && <> &nbsp;•&nbsp; {project.category}</>}
                      </p>
                      <h3 className="mt-3 text-[28px] md:text-[34px] text-text-primary leading-[1.15]">
                        {project.title}
                      </h3>
                      <div className="my-6 h-px bg-border-subtle" />

                      <ul className="space-y-3">
                        {project.results.slice(0, 3).map((r, j) => (
                          <li
                            key={j}
                            className="relative pl-5 text-[15px] text-text-secondary leading-relaxed"
                          >
                            <span
                              className="absolute left-0 top-[11px] w-1.5 h-1.5 rounded-full bg-white/40"
                              aria-hidden="true"
                            />
                            {r}
                          </li>
                        ))}
                      </ul>

                      {project.metrics && (
                        <div className="mt-6 flex flex-wrap gap-3">
                          {project.metrics.map((m) => (
                            <div key={m.label} className="metric-chip">
                              <span className="font-display text-[18px] leading-none gradient-text">
                                {m.value}
                              </span>
                              <span className="text-[12px] text-text-tertiary whitespace-nowrap">
                                {m.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-8 flex flex-wrap gap-3">
                        <Link href={`/projects/${project.id}`} className="btn-primary">
                          Read case study
                          <ArrowUpRight size={16} className="arrow-up-right" />
                        </Link>
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-ghost"
                          >
                            {link.label}
                            <ArrowUpRight size={16} className="arrow-up-right" />
                          </a>
                        ))}
                      </div>
                    </div>

                    {project.image && (
                      <Link
                        href={`/projects/${project.id}`}
                        className="group block rounded-2xl overflow-hidden border border-white/10 bg-black/20 shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                        aria-label={`${project.title} case study`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.image}
                          alt=""
                          loading="lazy"
                          className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </Link>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
