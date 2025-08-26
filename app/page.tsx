import { PLink, ProjectCard, Sidebar, XpCard } from "@/app/ui";
import { projectProps, xpProps } from "@/app/types";

export default function Home() {
  const currentEmployer = process.env.EMPLOYER ?? "Your Employer"
  const employerPath = process.env.EMPLOYERPATH ?? "#"
  const xpList: xpProps[] = [
    {
      title: "Junior Developer ·> Webtech_",
      body: "sdfdafrferfaf rfaggae gfergergea geragergeg grgregagre gregergerag graegregeavaevagaegregvera gaergergrageagreg gergreg gregegaecfrafreafera",
      path: employerPath,
      durantion: "2022 - Present",
      techs: ['JavaScript', 'TypeScript', 'PHP', 'SwiftUI'],
    },
    {
      title: "IT Support ·> Centro Infantil Progredir",
      body: "sdfdafrferfaf rfaggae gfergergea geragergeg grgregagre gregergerag graegregeavaevagaegregvera gaergergrageagreg gergreg gregegaecfrafreafera",
      path: "https://centroprogredir.com",
      durantion: "2022 - Present",
    },
  ]
  const projectsList: projectProps[] = [
    {
      title: "SWEG",
      body: "CRM Web App focused on Associations",
      techs: ["Next.js", "TypeScript", "C#"]
    },
    {
      title: "Gaminho",
      body: "A web companion of a fun game, built to practice the fundamentals of website building",
      techs: ["JavaScript", "CSS", "HTML"]
    },
    {
      title: "Personal Website",
      body: "",
      techs: ["Next.js", "TypeScript"]
    },
    {
      title: "myLello - IOS",
      body: "IOS version of the myLello mobile App",
      techs: ["SwiftUI"],
    },
    {
      title: "SWEG - IOS",
      body: "IOS version of the SWEG mobile App",
      techs: ["SwiftUI"],
    },
  ]

  return (
    <div className="lg:flex lg:justify-between lg:gap-4">
      <Sidebar />

      <main className="pt-24 lg:w-[52%] lg:py-24">
        <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
          <p className="mb-4">I'm a dev passionate about putting together innovative and disrupting systems,
            I really like to work with backend development and analise data.
          </p>
          <p className="mb-4">At the moment, I'm a Junior Software Dev at <PLink title={currentEmployer} path={employerPath} newTab={true} />,
            Contributing in the development and maintenance of 2 IOS apps and a Web App.
          </p>
          <p className="mb-4">In my spare time, I'm often having fun with friends or working on side projects,
            or
          </p>
        </section>
        <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
          <ul className="list-style-none">
            {xpList.map((item) => {
              return (
                <XpCard
                  key={item.title}
                  title={item.title}
                  body={item.body}
                  path={item.path}
                  durantion={item.durantion}
                  techs={item.techs}
                />
              )
            })
            }
          </ul>
          <div className="mt-12">
            <PLink
              className="hover:underline underline-offset-6"
              title="View Résumé"
              path="/"
              newTab={false} />
          </div>
        </section>
        <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
          <ul className="list-style-none">
            {projectsList.map((item) => {
              return (
                <ProjectCard
                  key={item.title}
                  title={item.title}
                  path={item.path}
                  body={item.body}
                  thumbnail={item.thumbnail}
                  alt={item.alt}
                  techs={item.techs}
                />
              )
            })}
          </ul>
          <div className="mt-12">
            <PLink
              className="hover:underline underline-offset-6"
              title="View Project Archive"
              path="/archive"
              newTab={false} />
          </div>
        </section>
        <footer>
          <p>somethiing.something & my boss inspired me to do it.</p>
          <p>made it using <PLink title="VS CODE" path="https://code.visualstudio.com" newTab={true} /> | <PLink title="Next.js" path="https://nextjs.org" newTab={true} /></p>
          <p><PLink title="why would you want to use this?" path="https://github.com/mbstxs/folio" newTab={true} /></p>
        </footer>
      </main>
    </div>
  );
}
