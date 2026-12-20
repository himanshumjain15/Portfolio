import { MeshAurora } from "@/components/MeshAurora";
import { FloatingNav } from "@/components/FloatingNav";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResearchSection } from "@/components/ResearchSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <MeshAurora />
      <FloatingNav />

      <main id="main" className="relative z-10">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <ResearchSection />
        <AboutSection />
        <SkillsSection />
        <LeadershipSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </>
  );
}
