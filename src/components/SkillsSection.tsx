import { BarChart3, Brain, Code2, LineChart, TrendingUp, Wrench } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { sectionIntros, skillGroups } from "@/data/portfolio";

const groupIcons: Record<string, typeof BarChart3> = {
  "Core Methods": BarChart3,
  "Languages & Libraries": Code2,
  "ML & Deep Learning": Brain,
  "Data Visualization": LineChart,
  "Statistical Methods": TrendingUp,
  "Infrastructure & Tools": Wrench,
};

const levelLabel = { expert: "Expert", proficient: "Proficient", familiar: "Familiar" } as const;

function LevelDot({ level = "familiar" }: { level?: keyof typeof levelLabel }) {
  const fill = level === "expert" ? "100%" : level === "proficient" ? "50%" : "0%";
  return (
    <span
      className="w-2 h-2 rounded-full border border-[color:var(--mint)] shrink-0"
      style={{ background: `linear-gradient(90deg, var(--mint) ${fill}, transparent ${fill})` }}
      aria-hidden="true"
    />
  );
}

export function SkillsSection() {
  const intro = sectionIntros.skills;

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="max-w-[1120px] mx-auto px-6">
        <SectionHeading eyebrow={intro.eyebrow} title={intro.title} subtitle={intro.subtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => {
            const Icon = groupIcons[group.title];
            return (
              <ScrollReveal key={group.title} delay={(i % 3) * 70}>
                <div className="portfolio-card is-interactive p-6 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    {Icon && (
                      <span
                        className="flex items-center justify-center w-10 h-10 rounded-xl text-[#0B1220]"
                        style={{ background: "var(--accent-gradient)" }}
                      >
                        <Icon size={18} />
                      </span>
                    )}
                    <h3 className="text-[20px] text-text-primary">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="tag-link"
                        title={`${levelLabel[skill.level ?? "familiar"]}${skill.proof ? ` · ${skill.proof}` : ""}`}
                      >
                        <LevelDot level={skill.level} />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-5 text-[13px] text-text-tertiary">
          {(["expert", "proficient", "familiar"] as const).map((l) => (
            <span key={l} className="inline-flex items-center gap-2">
              <LevelDot level={l} />
              {levelLabel[l]}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
