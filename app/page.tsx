import { PLink, ProjectCard, Sidebar, XpCard } from "@/app/ui";
import { projectProps, xpProps } from "@/app/types";

export default function Home() {
  const currentEmployer = "Webtech_"
  const employerPath = "https://Webtech.ao"
  const xpList: xpProps[] = [
    {
      title: "Data Analist ·> Centro Infantil Progredir",
      body: "sdfdafrferfaf rfaggae gfergergea geragergeg grgregagre gregergerag graegregeavaevagaegregvera gaergergrageagreg gergreg gregegaecfrafreafera",
      path: "https://centroprogredir.com",
      duration: "2025 - Present",
    },
    {
      title: "Junior Developer ·> Webtech_",
      body: "sdfdafrferfaf rfaggae gfergergea geragergeg grgregagre gregergerag graegregeavaevagaegregvera gaergergrageagreg gergreg gregegaecfrafreafera",
      path: employerPath,
      duration: "2022 - Present",
      techs: ['JavaScript', 'TypeScript', 'PHP', 'SwiftUI'],
    },
    // {
    //   title: "IT Support ·> Centro Infantil Progredir",
    //   body: "sdfdafrferfaf rfaggae gfergergea geragergeg grgregagre gregergerag graegregeavaevagaegregvera gaergergrageagreg gergreg gregegaecfrafreafera",
    //   path: "https://centroprogredir.com",
    //   durantion: "2022 - 2025",
    // },
  ]
  const projectsList: projectProps[] = [
    {
      title: "SWEG",
      body: "CRM Web App focused on Associations",
      techs: ["Next.js", "TypeScript", "C#"]
    },
    // {condomini}
    // {
    //   title: "Gaminho Chamaleon - PT/EN",
    //   body: "A web companion of a fun game, built to practice the fundamentals of website building",
    //   techs: ["JavaScript", "CSS", "HTML"]
    // },
    {
      title: "Centro infantil Progredir",
      body: "",
      techs: ["Next,js", "TypeScript"],
      path: "https://centroprogredir.com"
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
          <p className="mb-6">I&apos;m passionate about building systems and turning ideas into real, working solutions. While my main interests lean toward backend development and data analysis, I enjoy stepping into frontend work when a project calls for it.
            My work often sits at the intersection of design and engineering, where functionality, clarity, and usability come together.
          </p>
          <p className="mb-4">Right now, I&apos;m a Junior Software Developer at <PLink title={currentEmployer} path={employerPath} newTab={true} />, contributing to the development and maintenance of three ongoing projects. The role has given me hands-on experience across different areas and a clearer sense of how real-world systems fit together.
          </p>
          <p className="mb-4">In my spare time, I&apos;m usually playing sports, experimenting with side projects, or diving into something new to learn. I like staying curious and exploring anything that helps me grow both as a developer and as a person.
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
                  duration={item.duration}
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
              path="/resume.pdf"
              newTab={true} />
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
          <p>something.something & my boss inspired me to do it.</p>
          <p>made it using <PLink title="VS CODE" path="https://code.visualstudio.com" newTab={true} /> | <PLink title="Next.js" path="https://nextjs.org" newTab={true} /></p>
          <p>this layout was <b>HEAVILY</b> inspired on B. Chiang</p>
        </footer>
      </main>
    </div>
  );
}
