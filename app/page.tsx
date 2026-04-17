import { AboutSection, Footer, Sidebar, } from "@/app/ui";
import { EducationSection, CertificationsSection, ProjectsSection, ExperienceSection } from "./ui";

export default function Home() {


  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Sidebar />

      <main className="pt-24 lg:w-[52%] lg:py-24">
        <AboutSection />
        <ExperienceSection />
        {/* <CertificationsSection /> */}
        <ProjectsSection />
        {/* <EducationSection /> */}
        <Footer />
      </main>
    </div>
  );
}
