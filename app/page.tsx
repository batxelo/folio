import Image from "next/image";
import { PLink, XpCard } from "./ui";

export default function Home() {
  const currentEmployer = process.env.EMPLOYER ?? "Your Employer"
  const employerPath = process.env.EMPLOYERPATH ?? "#"

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 lg:w-[52%]">
      <main className="flex flex-col gap-[32px] row-start-2 sm:items-start">
        <section id="about" className="flex flex-col scroll-mb-16">
          <p className="mb-4">I'm a Dev passionate about putting together innovative and disrupting systems,
            I really like to work with backend development and analise data.
          </p>
          <p className="mb-4">At the moment, I'm a Junior Software Dev at <PLink title={currentEmployer} path={employerPath} />,
            Contributing in the development and maintenance of 2 IOS apps and a Web App.
          </p>
          <p className="mb-4">In my spare time, I'm often having fun with friends or working on side projects,
            or
          </p>
        </section>
        <section id="experience">
          <XpCard
            title="Junior Developer ~ Lello"
            body="sdfdafrferfaf rfaggae gfergergea geragergeg grgregagre gregergerag graegregeavaevagaegregvera gaergergrageagreg gergreg gregegaecfrafreafera"
            path={employerPath}
            durantion="2022 - Present"
            techs={['JavaScript', 'TypeScript', 'PHP', 'SwiftUI']}
          />
        </section>
      </main>
    </div>
  );
}
