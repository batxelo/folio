import React from 'react'
import edcuation from '@/app/data/education'
import { EducationCard } from '@/app/ui'

const EducationSection = () => {
    return (
        <section id="education" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <ul className="list-style-none">
                {edcuation.map((item) => {
                    return (
                        <EducationCard
                            key={item.title}
                            title={item.title}
                            instituiton={item.instituiton}
                            conclusionYear={item.conclusionYear}
                        />
                    )
                })}
            </ul>
        </section>
    )
}

export default EducationSection
