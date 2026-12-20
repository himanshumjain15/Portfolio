import { Trophy } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { leadership, sectionIntros } from "@/data/portfolio";

export function LeadershipSection() {
  const intro = sectionIntros.leadership;

  return (
    <section id="leadership" className="relative py-24 md:py-32">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeading eyebrow={intro.eyebrow} title={intro.title} subtitle={intro.subtitle} />

        <div className="space-y-8">
          {leadership.map((item) => (
            <ScrollReveal key={item.organization}>
              <article className="portfolio-card is-interactive p-6 md:p-8">
                <header className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow !text-[12px]">{item.role}</p>
                    <h3 className="mt-1.5 font-body text-[20px] font-bold text-text-primary tracking-normal">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-[14px] text-text-secondary">{item.dates}</p>
                  </div>
                  <span
                    className="hidden sm:flex shrink-0 items-center justify-center w-14 h-14 rounded-2xl text-[#0B1220]"
                    style={{ background: "var(--accent-gradient)" }}
                    aria-hidden="true"
                  >
                    <Trophy size={22} />
                  </span>
                </header>

                {item.metrics && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {item.metrics.map((m) => (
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
                  {item.bullets.map((bullet, j) => (
                    <li key={j} className="relative pl-5 text-[15px] text-text-secondary leading-relaxed">
                      <span
                        className="absolute left-0 top-[11px] w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--mint)" }}
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
