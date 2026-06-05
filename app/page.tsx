import {
    AboutSection, CertificationsSection, EducationSection,
    ExperienceSection, Footer, ProjectsSection, Sidebar, SkillsSection,
} from "@/app/ui";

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
