import React, { FC } from 'react'
import Skills from '@/app/data/skills'
import { SkillCategory } from '@/app/ui'

const SkillsSection: FC = () => {
    return (
        <section id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <ul className="list-style-none flex flex-col gap-6">
                {Skills.map((item) => (
                    <SkillCategory
                        key={item.category}
                        category={item.category}
                        skills={item.skills}
                    />
                ))}
            </ul>
        </section>
    )
}

export default SkillsSection
