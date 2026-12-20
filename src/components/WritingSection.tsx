import { PenLine } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

/** Not on the page yet. Add <WritingSection /> to src/app/page.tsx once posts exist. */
export function WritingSection() {
  return (
    <section id="writing" className="relative py-24 md:py-32">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeading eyebrow="Notes" title="Writing" />
        <ScrollReveal>
          <div className="portfolio-card p-10 text-center">
            <span
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 text-[#0B1220]"
              style={{ background: "var(--accent-gradient)" }}
            >
              <PenLine size={24} />
            </span>
            <h3 className="text-[24px] text-text-primary mb-2">Coming Soon</h3>
            <p className="text-[15px] text-text-secondary max-w-md mx-auto">
              I am working on blog posts about data science, statistical methods, and lessons from
              building ML pipelines. Stay tuned.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
