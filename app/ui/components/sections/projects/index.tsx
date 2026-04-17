import Projects from '@/app/data/projects'
import { PLink, ProjectCard } from '@/app/ui'
import React from 'react'

const ProjectsSection = () => {
    return (
        <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <ul className="list-style-none">
                {Projects.slice(0, 4).map((item) => {
                    return (
                        <ProjectCard
                            key={item.title}
                            title={item.title}
                            path={item.path}
                            body={item.body}
                            thumbnail={item.thumbnail}
                            alt={item.alt}
                            builtWith={item.builtWith}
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
    )
}

export default ProjectsSection