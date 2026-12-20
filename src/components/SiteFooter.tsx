import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const links = [
  { label: "LinkedIn", href: personalInfo.linkedin },
  { label: "GitHub", href: personalInfo.github },
  { label: "Email", href: `mailto:${personalInfo.email}` },
  { label: "Resume", href: personalInfo.resumeFile },
];

export function SiteFooter() {
  return (
    <footer className="relative">
      <div
        className="absolute inset-x-0 bottom-0 h-64 pointer-events-none"
        style={{ background: "radial-gradient(60% 100% at 50% 100%, rgba(110,231,183,0.10), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative max-w-[1120px] mx-auto px-6 pb-10 pt-8">
        <div className="pt-8 border-t border-border-subtle flex flex-col-reverse md:flex-row items-center justify-between gap-6">
          <p className="text-[14px] text-text-tertiary">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <nav aria-label="Elsewhere" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-text-primary/85 hover:text-white transition-colors"
              >
                {l.label}
                <ArrowUpRight size={14} className="arrow-up-right" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
