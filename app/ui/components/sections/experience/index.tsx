import Experience from '@/app/data/experience'
import { PLink, XpCard } from '@/app/ui'
import React from 'react'

const ExperienceSection = () => {
    return (
        <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <ul className="list-style-none">
                {Experience.map((item) => {
                    return (
                        <XpCard
                            key={item.title}
                            title={item.title}
                            company={item.company}
                            body={item.body}
                            path={item.path}
                            duration={item.duration}
                            techs={item.techs}
                            period={item.period}
                            local={item.local}
                            skills={item.skills}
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
    )
}

export default ExperienceSection