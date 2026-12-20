import { GraduationCap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { experiences, education, sectionIntros } from "@/data/portfolio";

function companyInitials(name: string) {
  return name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export function ExperienceSection() {
  const intro = sectionIntros.experience;

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeading eyebrow={intro.eyebrow} title={intro.title} subtitle={intro.subtitle} />

        {/* Timeline */}
        <div className="relative pl-7 md:pl-12">
          <div
            className="absolute left-0 md:left-2 top-2 bottom-2 w-[3px] rounded-full"
            style={{ background: "linear-gradient(180deg, var(--mint), var(--sky), transparent)" }}
            aria-hidden="true"
          />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <ScrollReveal key={exp.company} delay={i * 80}>
                <article className="portfolio-card is-interactive p-6 md:p-8">
                  {/* Node on the timeline */}
                  <span
                    className="absolute -left-[35px] md:-left-[45px] top-9 w-3.5 h-3.5 rounded-full border-[3px] border-background"
                    style={{ background: "var(--mint)", boxShadow: "0 0 0 4px rgba(110,231,183,0.15)" }}
                    aria-hidden="true"
                  />

                  <header className="flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow !text-[12px]">{exp.role}</p>
                      <h3 className="mt-1.5 font-body text-[20px] font-bold text-text-primary tracking-normal">
                        {exp.company}
                      </h3>
                      <p className="mt-1 text-[14px] text-text-secondary">
                        {exp.dates} <span className="mx-1.5 text-white/20">|</span> {exp.location}
                      </p>
                    </div>
                    <div
                      className="hidden sm:flex shrink-0 items-center justify-center w-14 h-14 rounded-2xl bg-white text-[#0F1623] font-display text-[20px]"
                      aria-hidden="true"
                    >
                      {companyInitials(exp.company)}
                    </div>
                  </header>

                  {exp.metrics && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {exp.metrics.map((m) => (
                        <div key={m.label} className="metric-chip">
                          <span className="font-display text-[20px] leading-none gradient-text">
                            {m.value}
                          </span>
                          <span className="text-[12px] text-text-tertiary">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <ul className="mt-6 space-y-3">
                    {exp.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="relative pl-5 text-[15px] text-text-secondary leading-relaxed"
                      >
                        <span
                          className="absolute left-0 top-[11px] w-1.5 h-1.5 rounded-full"
                          style={{ background: "var(--mint)" }}
                          aria-hidden="true"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tag-link">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-20">
          <ScrollReveal className="text-center mb-8">
            <p className="eyebrow">Education</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {education.map((edu, i) => (
              <ScrollReveal key={edu.institution} delay={i * 80}>
                <div className="portfolio-card is-interactive p-6 h-full">
                  <div className="flex items-start gap-4">
                    <div
                      className="flex shrink-0 items-center justify-center w-11 h-11 rounded-xl text-[#0F1623]"
                      style={{ background: "var(--accent-gradient)" }}
                    >
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <h4 className="font-body text-[17px] font-bold text-text-primary tracking-normal">
                        {edu.institution}
                      </h4>
                      <p className="text-[14px] text-text-secondary">{edu.degree}</p>
                      <p className="mt-1 text-[13px] text-text-tertiary">
                        {edu.dates} · {edu.location}
                      </p>
                    </div>
                  </div>
                  {edu.gpa && (
                    <p className="mt-3 text-[13px] font-semibold gradient-text inline-block">
                      GPA: {edu.gpa}
                    </p>
                  )}
                  {edu.coursework && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {edu.coursework.map((c) => (
                        <span key={c} className="tag-link">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
