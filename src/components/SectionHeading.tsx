import { ScrollReveal } from "./ScrollReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/** Centered section intro: gradient eyebrow, serif title, muted one-liner. */
export function SectionHeading({ eyebrow, title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <ScrollReveal className={`text-center mb-14 md:mb-20 ${className}`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-[36px] md:text-[52px] text-text-primary">{title}</h2>
      {subtitle && (
        <p className="mt-5 text-[17px] md:text-[18px] text-text-secondary max-w-[560px] mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
