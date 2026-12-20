"use client";

import { useEffect, useRef, useState } from "react";
import { Award, BookOpen, Briefcase, MapPin, School, Trophy } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { Sparkle } from "./Sparkle";
import {
  aboutParagraphs,
  certifications,
  personalInfo,
  quickInfo,
  sectionIntros,
  skillGroups,
  stats,
} from "@/data/portfolio";

const infoIcons: Record<string, typeof BookOpen> = {
  Program: BookOpen,
  University: School,
  GPA: Trophy,
  Location: MapPin,
  Status: Briefcase,
};

function CardTitle({ children }: { children: string }) {
  return (
    <h3 className="flex items-center gap-2.5 text-[24px] text-text-primary">
      <Sparkle size={18} className="!static !animate-none shrink-0" />
      {children}
    </h3>
  );
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1400;
    const startTime = performance.now();
    const isFloat = value % 1 !== 0;
    let frame = 0;
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = (1 - Math.pow(1 - progress, 3)) * value;
      setCount(isFloat ? parseFloat(current.toFixed(1)) : Math.floor(current));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, value]);

  return (
    <div ref={ref} className="rounded-2xl p-5 bg-white/[0.03] border border-border-subtle">
      <div className="font-display text-[38px] leading-none gradient-text inline-block">
        {count}
        {suffix}
      </div>
      <div className="mt-2 text-[14px] text-text-secondary">{label}</div>
    </div>
  );
}

export function AboutSection() {
  const intro = sectionIntros.about;
  const allSkills = Array.from(new Set(skillGroups.flatMap((g) => g.skills.map((s) => s.name))));
  const half = Math.ceil(allSkills.length / 2);
  const rows = [allSkills.slice(0, half), allSkills.slice(half)];

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-[1120px] mx-auto px-6">
        <SectionHeading eyebrow={intro.eyebrow} title={intro.title} subtitle={intro.subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Who I am */}
          <ScrollReveal className="md:col-span-2">
            <div className="portfolio-card p-7 md:p-8 h-full">
              <CardTitle>Who I Am</CardTitle>
              <p className="mt-2 text-[14px] text-text-tertiary">The short version.</p>
              <p className="mt-6 text-[17px] text-text-primary leading-relaxed">
                {personalInfo.description}
              </p>
              <div className="mt-5 space-y-4">
                {aboutParagraphs.map((p, i) => (
                  <p key={i} className="text-[15px] text-text-secondary leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Quick info */}
          <ScrollReveal delay={80}>
            <div className="portfolio-card p-7 md:p-8 h-full">
              <CardTitle>Quick Info</CardTitle>
              <ul className="mt-6 space-y-4">
                {quickInfo.map((item) => {
                  const Icon = infoIcons[item.label];
                  return (
                    <li key={item.label} className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.05] border border-border-subtle text-[color:var(--mint)]">
                        {Icon && <Icon size={16} />}
                      </span>
                      <span className="flex-1">
                        <span className="block text-[12px] uppercase tracking-[0.1em] text-text-tertiary">
                          {item.label}
                        </span>
                        <span className="block text-[15px] font-medium text-text-primary">
                          {item.value}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </ScrollReveal>

          {/* By the numbers */}
          <ScrollReveal className="md:col-span-3">
            <div className="portfolio-card p-7 md:p-8">
              <CardTitle>By the Numbers</CardTitle>
              <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Toolbox marquee */}
          <ScrollReveal className="md:col-span-2">
            <div className="portfolio-card p-7 md:p-8 h-full overflow-hidden">
              <CardTitle>My Toolbox</CardTitle>
              <p className="mt-2 text-[14px] text-text-tertiary">
                The languages, libraries and platforms I reach for.
              </p>
              <div className="mt-7 space-y-3">
                {rows.map((row, r) => (
                  <div key={r} className="marquee">
                    <div
                      className={`marquee-track ${r === 1 ? "reverse" : ""}`}
                      style={{ "--marquee-duration": `${36 + r * 8}s` } as React.CSSProperties}
                    >
                      {[...row, ...row].map((name, k) => (
                        <span
                          key={`${name}-${k}`}
                          aria-hidden={k >= row.length ? "true" : undefined}
                          className="shrink-0 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-border-subtle text-[14px] font-semibold text-text-primary whitespace-nowrap"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Certifications */}
          <ScrollReveal delay={80}>
            <div className="portfolio-card p-7 md:p-8 h-full">
              <CardTitle>Certifications</CardTitle>
              <ul className="mt-6 space-y-4">
                {certifications.map((c) => (
                  <li key={c.name} className="flex gap-3">
                    <Award size={18} className="mt-0.5 shrink-0 text-[color:var(--sky)]" />
                    <span>
                      <span className="block text-[15px] font-medium text-text-primary leading-snug">
                        {c.name}
                      </span>
                      <span className="block text-[13px] text-text-tertiary">{c.issuer}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
