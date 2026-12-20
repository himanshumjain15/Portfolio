import { ArrowDown, FileText } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { Sparkle } from "./Sparkle";

const initials = personalInfo.name
  .split(" ")
  .map((part) => part[0])
  .join("");

// Decorative stars scattered around the hero. Positions are percentages of the section.
const sparkles = [
  { top: "12%", left: "14%", size: 22, o: 0.55, spin: "22s" },
  { top: "9%", left: "78%", size: 10, o: 0.4, spin: "16s" },
  { top: "28%", left: "88%", size: 18, o: 0.6, spin: "20s" },
  { top: "30%", left: "24%", size: 12, o: 0.35, spin: "14s" },
  { top: "64%", left: "6%", size: 46, o: 0.75, spin: "28s" },
  { top: "70%", left: "90%", size: 30, o: 0.5, spin: "24s" },
  { top: "86%", left: "70%", size: 14, o: 0.35, spin: "18s" },
  { top: "84%", left: "30%", size: 9, o: 0.3, spin: "12s" },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 pb-20"
    >
      {/* Orbit rings + sparkles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[420, 680, 940, 1200].map((size, i) => (
          <div
            key={size}
            className="orbit-ring"
            style={{ width: size, height: size, opacity: 1 - i * 0.18 }}
          />
        ))}
        {sparkles.map((s, i) => (
          <Sparkle
            key={i}
            size={s.size}
            style={{
              top: s.top,
              left: s.left,
              "--o": s.o,
              "--spin": s.spin,
              "--twinkle": `${3 + (i % 3)}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[760px] mx-auto px-6 text-center">
        {/* Monogram avatar */}
        <div
          className="mx-auto mb-5 w-24 h-24 rounded-full p-[2px] opacity-0 animate-scale-in"
          style={{ background: "var(--accent-gradient)" }}
        >
          <div className="w-full h-full rounded-full bg-surface-0 flex items-center justify-center">
            <span className="font-display text-[34px] gradient-text leading-none">{initials}</span>
          </div>
        </div>

        {/* Status chip */}
        <div
          className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-8 rounded-lg bg-[#0B111C] border border-white/10 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="text-[13px] font-semibold text-white/90">
            Open to {personalInfo.seeking} roles
          </span>
        </div>

        <h1
          className="text-[48px] sm:text-[64px] md:text-[76px] text-text-primary leading-[1.05] opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          {personalInfo.name}
        </h1>

        <p
          className="mt-6 font-display text-[20px] sm:text-[24px] text-text-primary opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          {personalInfo.tagline}
        </p>

        <p
          className="mt-5 text-[17px] sm:text-[18px] text-text-secondary max-w-[560px] mx-auto leading-relaxed opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          {personalInfo.degree} {personalInfo.program} @ {personalInfo.university}. Graduating{" "}
          {personalInfo.graduationDate}.
        </p>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.5s" }}
        >
          <a href="#experience" className="btn-ghost group">
            Explore my work
            <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
          <a
            href={personalInfo.resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FileText size={16} />
            View My Resume
          </a>
        </div>
      </div>
    </section>
  );
}
