import { AboutSection, Footer, Sidebar, } from "@/app/ui";
import { EducationSection, CertificationsSection, ProjectsSection, ExperienceSection, SkillsSection } from "./ui";

export default function Home() {


  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Sidebar />

      <main className="pt-24 lg:w-[52%] lg:py-24">
        <AboutSection />
        <ExperienceSection />
        {/* <CertificationsSection /> */}
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <Footer />
      </main>
    </div>
  );
}
